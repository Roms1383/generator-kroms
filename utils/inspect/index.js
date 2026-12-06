const { readdirSync } = require('fs')
const { readdirpPromise: readdirp } = require('readdirp')

const excluded = new Set([
  '.git',
  'node_modules',
  'coverage',
  'my-tests'
])

const file = async (filename, root = '.', recursive = false) => recursive
  ? readdirp(root, {
    fileFilter: filename,
    type: 'files_directories'
  }).then(results => results.length > 0)
  : readdirSync(root).includes(filename)

const files = async (extension, root = '.') => readdirp(root, {
  fileFilter: ({ basename }) => basename.endsWith(`.${extension}`),
  directoryFilter: ({ basename }) => !excluded.has(basename)
}).then(results => results.length > 0)

module.exports = { file, files }
