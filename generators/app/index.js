import 'dotenv/config'

import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import * as R from 'ramda'
import chalk from 'chalk'
import yosay from 'yosay'
import semver from 'semver'
import lockfile from '@yarnpkg/lockfile'

import Generator from '../../utils/generator/index.js'

export default class extends Generator {
  _validate () {
    const none = !this.package.fs.exists()
    if (none) this.fail('no package.json could be found', 'please initialize your repository first', 'yarn init -y')
    const missing = array => array
    .reduce((searched, field) => {
      if (!this.package[field].get()) searched.push(field)
      return searched
    }, [])
    const mandatory = missing(['name', 'author', 'license', 'repository'])
    if (mandatory.length > 0) this.fail(mandatory, 'please fill mandatory field(s) in package.json')
    const recommended = missing(['main', 'files', 'description', 'keywords'])
    if (recommended.length > 0) this.warn(recommended, 'please consider filling recommended field(s) in package.json')
  }

  async _version () {
    const at = {}
    const file = {}
    const folder = {}
    const lens = {}
    const itself = this.package.fs.get('name') === 'generator-kroms'
    lens.dependency = ['dependencies', 'generator-kroms']
    lens.devDependency = ['devDependencies', 'generator-kroms']
    lens.peerDependency = ['peerDependencies', 'generator-kroms']
    lens.symlinks = ['linkedModules']
    at.generator = this.destinationPath('node_modules', 'generator-kroms')
    at.pkg = this.destinationPath('node_modules', 'generator-kroms', 'package.json')
    at.lock = this.destinationPath('yarn.lock')
    at.integrity = this.destinationPath('node_modules', '.yarn-integrity')
    file.pkg = this.fs.exists(at.pkg) && this.fs.readJSON(at.pkg)
    file.lock = this.fs.exists(at.lock) && lockfile.parse(this.fs.read(at.lock))
    file.integrity = this.fs.exists(at.integrity) && this.fs.readJSON(at.integrity)
    folder.generator = fs.existsSync(at.generator)
    // generator is used with symlink
    const symlinked = {}
    symlinked.inside = itself
    && file.integrity
    && R.pathOr([], lens.symlinks, file.integrity)
    .find(dependency => dependency === 'generator-kroms') !== undefined
    symlinked.outside = !itself
    && folder.generator
    && fs.lstatSync(at.generator).isSymbolicLink()
    if (symlinked.inside || symlinked.outside) return 'symlinked'
    // generator has already been specified in project's package.json
    const wanted = !itself
    && (this.package.fs.get(lens.devDependency)
        || this.package.fs.get(lens.peerDependency)
        || this.package.fs.get(lens.dependency))
    if (!wanted) return 'missing in package.json'
    // generator is specified in project's yarn.lock and folder exists in project's node_modules
    const installed = !itself
    && folder.generator
    && file.lock
    && R.pathOr(false, ['object', `generator-kroms@${wanted}`, 'version'], file.lock)
    if (installed) return installed
    // generator is specified but no first install yet
    const versions = this.npm.list('generator-kroms')
    const found = versions
    .reduce((found, version) => semver.satisfies(version, wanted) ? version : found, undefined)
    if (found) return found
    // there might be missing files/folders
    return 'unknown'
  }

  async initializing () {
    this.log(yosay(`welcome to kroms scaffolding utility !\n${chalk.grey(`(${await this._version()})`)}`))
    this.box('INITIALIZING')
    // validate package.json fields
    this.task('validating package.json fields...')
    this._validate()
    // retrieve options
    this.task('retrieving options...')
    const tested = await this.inspect.files('test.js')
    const covered = R.isNil(this.config.get('coverage')) || this.config.get('coverage')
    const released = R.isNil(this.config.get('release')) || this.config.get('release')
    const options = { tested, covered, released }
    this.info('found *.test.js files in project')
    this.info(`this project ${covered ? '' : "doesn't "}use coverage`)
    this.info(`this project ${released ? '' : "doesn't "}use release`)
    // compose generators
    this.task('this generator is composed of these utilities')
    // license
    this.composeWith(fileURLToPath(new URL('../license')), options)
    // readme
    this.composeWith(fileURLToPath(new URL('../readme')), options)
    // gitignore
    this.composeWith(fileURLToPath(new URL('../gitignore')), options)
    // node version manager
    this.composeWith(fileURLToPath(new URL('../nvm')), options)
    // dependency manager
    this.composeWith(fileURLToPath(new URL('../renovate')), options)
    // files lint
    this.composeWith(fileURLToPath(new URL('../lint')), options)
    // code tests
    this.composeWith(fileURLToPath(new URL('../jest')), options)
    // code coverage
    this.composeWith(fileURLToPath(new URL('../codacy')), options)
    // automated actions on git staged files
    this.composeWith(fileURLToPath(new URL('../lint-staged')), options)
    // commit message compliancy
    this.composeWith(fileURLToPath(new URL('../commitlint')), options)
    // CI/CD
    this.composeWith(fileURLToPath(new URL('../travis')), options)
    // semantic release
    this.composeWith(fileURLToPath(new URL('../semantic-release')), options)
    // automated git hooks
    this.composeWith(fileURLToPath(new URL('../husky')), options)
  }

  configuring () {
    this.box('CONFIGURING')
    super.configuring()
  }

  install () {
    this.box('INSTALL')
    this.installDependencies({ yarn: true, npm: false, bower: false })
  }

  end () {
    this.step('finished !')
    this.log(`⚠️  don't forget to run ${chalk.cyan('nvm use')} at least once to avoid inconsistencies`)
  }
}
