// Publishes dist/ to the gh-pages branch.
//
// The gh-pages npm package clones the repo again under node_modules/.cache, and
// on Windows that path can exceed the filename limit, which fails the deploy.
// This does the same work with git plumbing instead: build a tree from dist/,
// commit it on top of origin/gh-pages and push. No second working copy.
import { execFileSync } from 'node:child_process'
import { existsSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const indexFile = join(root, '.git', 'gh-pages-index')

const git = (args, opts = {}) =>
  // stdio: 'inherit' makes execFileSync return null
  (execFileSync('git', args, { cwd: root, encoding: 'utf8', ...opts }) ?? '').trim()

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html is missing — run `npm run build` first.')
  process.exit(1)
}

// Stops GitHub Pages running the output through Jekyll
writeFileSync(join(dist, '.nojekyll'), '')

git(['fetch', 'origin', 'gh-pages'])

const env = { ...process.env, GIT_INDEX_FILE: indexFile }
rmSync(indexFile, { force: true })
try {
  git(['--work-tree=dist', 'add', '-A', '-f', '.'], { env })
  const tree = git(['write-tree'], { env })
  const message = process.argv[2] ?? `Deploy ${git(['rev-parse', '--short', 'HEAD'])}`
  const commit = git(['commit-tree', tree, '-p', 'origin/gh-pages', '-m', message])
  git(['push', 'origin', `${commit}:refs/heads/gh-pages`], { stdio: 'inherit' })
  console.log(`\nPublished ${commit.slice(0, 7)} to gh-pages.`)
  console.log('https://fezu22.github.io/Portfolio/ updates within a minute or two.')
} finally {
  rmSync(indexFile, { force: true })
}
