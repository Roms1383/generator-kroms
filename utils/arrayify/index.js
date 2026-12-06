import * as R from 'ramda'
export default variable => R.isNil(variable) || Array.isArray(variable)
? variable
: typeof variable === 'string' && variable.indexOf('.')
  ? variable.split('.')
  : [variable]
