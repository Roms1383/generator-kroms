import fs from 'node:fs'
export default context => ({
  get: () => fs(context).get('peerDependencies'),
  set: dependencies => fs(context).merge('peerDependencies', dependencies, true),
  unset: dependencies => fs(context).unset('peerDependencies', Object.keys(dependencies))
})
