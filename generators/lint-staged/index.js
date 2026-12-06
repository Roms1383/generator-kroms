import Generator from '../../utils/generator/index.js'
export default class extends Generator {
  initializing () {
    this.introduce('🚫 lint-staged')
  }

  async copyTemplates () {
    this.fs.copyTpl(this.templatePath('conf'), this.destinationPath('.lintstagedrc'))
  }

  async syncDependencies () {
    const dependencies = await this.dependencies('lint-staged')
    this.package.devDependencies.set(dependencies)
  }
}
