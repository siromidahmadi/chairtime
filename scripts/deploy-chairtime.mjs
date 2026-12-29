import {execFileSync} from 'node:child_process'
import {generateKeyPairSync, randomBytes} from 'node:crypto'
import {mkdtempSync, writeFileSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

// Only run from the production deploy command, never on a preview build.
const wrangler = (...args) => execFileSync(process.execPath, ['node_modules/wrangler/bin/wrangler.js', ...args, '--config', 'dist/server/wrangler.json'], {encoding:'utf8'})
const names = JSON.parse(wrangler('secret','list','--format','json')).map(s=>s.name)
const missing = {}
if (!names.includes('CHAIR_CONTACT_KEY')) missing.CHAIR_CONTACT_KEY = randomBytes(32).toString('base64')
if (!names.includes('CHAIR_VAPID')) missing.CHAIR_VAPID = JSON.stringify(generateKeyPairSync('ec',{namedCurve:'prime256v1'}).privateKey.export({format:'jwk'}))
const dir=mkdtempSync(join(tmpdir(),'chairtime-'))
try {
  const args=['deploy']
  if (Object.keys(missing).length) {
    const path=join(dir,'secrets.json')
    writeFileSync(path,JSON.stringify(missing),{mode:0o600})
    args.push('--secrets-file',path)
  }
  console.log(wrangler(...args))
} finally { rmSync(dir,{recursive:true,force:true}) }
