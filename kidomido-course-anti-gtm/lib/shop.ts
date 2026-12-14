import {DatabaseSync} from 'node:sqlite'
import {mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import {cache} from 'react'


export const money = (v:number)=>'Rp'+v.toLocaleString('id-ID')
export function db(){
  const dir=process.env.DATA_DIR || '.data'
  mkdirSync(dir,{recursive:true,mode:0o700})
  const d=new DatabaseSync(dir+'/demo.sqlite')
  d.exec(`PRAGMA busy_timeout=3000;
  CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE,hash TEXT);
  CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT,expires INTEGER);
  CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,uid TEXT UNIQUE,amount INTEGER,created INTEGER);
  CREATE TABLE IF NOT EXISTS attempts(email TEXT PRIMARY KEY,n INTEGER,until INTEGER);`)
  if(!d.prepare('PRAGMA table_info(orders)').all().some(c=>c.name==='plan')){
    d.exec("ALTER TABLE orders ADD COLUMN plan TEXT NOT NULL DEFAULT 'lengkap'")
  }
  return d
}
export const digest=(v:string)=>createHash('sha256').update(v).digest('hex')
export const account=cache(async()=>{
 const token=(await cookies()).get('km')?.value
 if(!token)return null
 const d=db()
 try{
 return d.prepare(`SELECT sessions.uid,email,orders.id as receipt,orders.plan FROM sessions JOIN users ON sessions.uid=users.id
 LEFT JOIN orders USING(uid) WHERE token=? AND expires>?`).get(digest(token),Date.now()) as {uid:string,email:string,receipt:string|null,plan:string|null}|undefined
 }finally{d.close()}
})
export async function guard(){
 if(!(await account())?.receipt)redirect('/checkout')
}
