const REMOVE = /[\s{}']/gm
const REPLACE = /[:]/gm
export default function (output, versioned = true) {
  if (!output) return []
  const peers = output
  .replace(REMOVE, '')
  .replace(REPLACE, '@')
  .split(',')
  return versioned
  ? peers
  : peers.map(peer => peer.substr(0, peer.lastIndexOf('@')))
}
