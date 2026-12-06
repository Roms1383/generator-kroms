const fetch = require('./fetch')
import parse from './parse.js'
module.exports = async dependency => {
  const output = await fetch(dependency)
  return parse(output)
}
