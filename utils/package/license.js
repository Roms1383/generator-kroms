import fs from 'node:fs'
export default context => ({
  get: () => fs(context).get('license'),
  set: license => fs(context).override('license', license)
})
