import {DatabaseSync} from 'node:sqlite'
import {randomBytes,randomUUID,scryptSync} from 'node:crypto'
import {mkdirSync} from 'node:fs'
const dir=process.env.DATA_DIR||'.data'
mkdirSync(dir,{recursive:true,mode:0o700})
const d=new DatabaseSync(dir+'/demo.sqlite')
const email=process.env.ADMIN_EMAIL
if(!email)throw Error('ADMIN_EMAIL required')
const pw=randomBytes(18).toString('base64url'),id=randomUUID()
d.exec('CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE,hash TEXT)')
d.prepare('INSERT INTO users VALUES(?,?,?)').run(id,email,scryptSync(pw,id,64).toString('hex'))
d.close()
console.log(email+'\n'+pw)
