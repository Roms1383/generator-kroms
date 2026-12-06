import { readdirSync } from 'node:fs'
import { readdirp } from 'readdirp'

const excluded = new Set([
  '.git',
  'node_modules',
  'coverage',
  'my-tests'
])

export const file = async (filename, root = '.', recursive = false) => {
  if (!recursive) {
    return readdirSync(root).includes(filename)
  }

  for await (const entry of readdirp(root, {
    fileFilter: ({ basename }) => basename === filename,
    type: 'files_directories'
  })) {
    return true
  }

  return false
}

export const files = async (extension, root = '.') => {
  for await (const entry of readdirp(root, {
    fileFilter: ({ basename }) => basename.endsWith(`.${extension}`),
    directoryFilter: ({ basename }) => !excluded.has(basename)
  })) {
    return true
  }

  return false
}
