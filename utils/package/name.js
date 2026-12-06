import fs from 'node:fs'
export default context => ({
  get: () => fs(context).get('name')
})
