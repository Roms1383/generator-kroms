const fs = require('../fs')
import parse from './parse.js'
export default context => ({
  get: () => {
    const repository = fs(context).get('repository')
    if (typeof repository === 'string') return parse(repository)
    const { url = undefined } = repository || {}
    return parse(url)
  }
})
