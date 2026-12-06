import Generator from '../../utils/generator/index.js'
export default class extends Generator {
  initializing () {
    this.introduce('🤖 renovate')
  }

  async copyTemplates () {
    this.fs.copyTpl(this.templatePath('conf'), this.destinationPath('.renovaterc'))
  }
}
