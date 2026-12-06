import { execaSync } from 'execa'

export default dependency =>
  execaSync('npm', ['view', dependency, 'peerDependencies']).stdout.trim()
