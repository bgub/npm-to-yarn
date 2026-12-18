import { parse } from './command'

function convertInstallArgs (args: string[]): string[] {
  // vlt saves to dependencies by default and rejects --save / -S.
  return args.map(item => {
    switch (item) {
      case '--save':
      case '-S':
        return ''
      default:
        return item
    }
  })
}

export function npmToVlt (_m: string, command: string): string {
  const normalizedCommand = (command || '').trim()
  let args = parse(normalizedCommand)

  // vlt has no flag to skip the lockfile; keep npm rather than change the meaning.
  if (args.includes('--no-package-lock')) {
    return `npm ${normalizedCommand}\n# couldn't auto-convert command`
  }

  let cmd = 'vlt'
  switch (args[0]) {
    case 'install':
    case 'i':
      args = convertInstallArgs(args)
      break
    case 'uninstall':
    case 'un':
    case 'remove':
    case 'r':
    case 'rm':
      // `vlt r` is `vlt run`, so always spell out uninstall.
      args[0] = 'uninstall'
      args = convertInstallArgs(args)
      break
    case 'ci':
    case 'outdated':
    case 'ls':
    case 'list':
    case 'pack':
    case 'publish':
    case 'version':
    case 'view':
    case 'login':
    case 'logout':
    case 'whoami':
      break
    case 'update':
    case 'up':
      args[0] = 'update'
      break
    case 'run':
    case 'run-script':
      args[0] = 'run'
      break
    case 'test':
    case 't':
    case 'tst':
      args = ['run', 'test'].concat(args.slice(1))
      break
    case 'start':
    case 'stop':
      args.unshift('run')
      break
    case 'init':
    case 'create':
      // `npm init <initializer>` runs create-<initializer>, like `vlt create`.
      args[0] = args[1] && !args[1].startsWith('-') ? 'create' : 'init'
      break
    case 'exec':
      cmd = 'vlx'
      args.splice(0, 1)
      break
    default:
      cmd = 'npm'
      break
  }

  // Unlike other managers, `vlt run` needs the `--` before script args that
  // start with `-`, just like npm. Only vlx drops it.
  const filtered = args.filter(Boolean).filter(arg => cmd !== 'vlx' || arg !== '--')
  return `${cmd} ${filtered.join(' ')}${
    cmd === 'npm' ? "\n# couldn't auto-convert command" : ''
  }`.trim()
}
