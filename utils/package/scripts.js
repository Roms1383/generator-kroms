import * as R from 'ramda'
import fs from 'node:fs'
export default context => ({
  get: (alias) => alias
  ? R.path(['scripts', alias], fs(context).readJSON())
  : fs(context).get('scripts'),
  set: (alias, command) => fs(context).merge('scripts', { [alias]: command }),
  unset: aliases => fs(context).unset('scripts', aliases)
})
