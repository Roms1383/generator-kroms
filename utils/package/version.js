import fs from 'node:fs'
export default context => ({
  get: () => fs(context).get('version'),
  set: version => fs(context).override('version', version)
})
