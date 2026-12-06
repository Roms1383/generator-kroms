const fs = require('../fs')
import parse from './parse.js'
module.exports = context => {
  const get = () => {
    const author = fs(context).get('author')
    if (!author) return undefined
    if (typeof author === 'string') return parse(author)
    return author
  }
  return { get }
}
