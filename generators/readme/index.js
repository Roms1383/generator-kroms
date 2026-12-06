import Generator from '../../utils/generator/index.js'
export default class extends Generator {
  initializing () {
    this.introduce('📖 readme')
  }

  configuring () {
    this.task('generating README.md...')
    const { tested, covered, released } = this
    this.readme.generate({ tested, covered, released })
  }
}
