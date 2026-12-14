import {offer,parsePlan,isDemo} from '@/lib/offer'
import {account,db,digest} from '@/lib/shop'
import {randomBytes,randomUUID,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {cookies} from 'next/headers'
const derive=promisify(scrypt)
const go=(location:string)=>new Response(null,{status:303,headers:{location}})
export async function POST(req:Request){
 const origin=req.headers.get('origin')
 if(!origin||(origin!==process.env.PREVIEW_ORIGIN&&new URL(origin).host!==req.headers.get('host'))||Number(req.headers.get('content-length'))>4096||!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return new Response(null,{status:403})
 const f=await req.formData(),action=f.get('action'),jar=await cookies(),d=db()
 const now=Date.now()
 const plan=parsePlan(f.get('plan'))
 try{
 if(action==='logout'){
 d.prepare('DELETE FROM sessions WHERE token=?').run(digest(jar.get('km')?.value||''))
 jar.delete('km')
 return go('/')
 }
 if(action==='demo'){
 const u=await account()
 if(!u)return go('/masuk')
 if(!isDemo())return new Response(null,{status:403})
 const price=(await offer())?.prices[plan]
 const method=String(f.get("method"))
 if(!price||plan!==f.get("plan")||Number(f.get("amount"))!==price || !["QRIS","VA","GoPay"].includes(method))return go('/checkout?refresh=1&paket='+plan)
 d.prepare('INSERT INTO orders(id,uid,amount,created,plan) VALUES(?,?,?,?,?) ON CONFLICT(uid) DO NOTHING').run(randomUUID(),u.uid,price,now,plan)
 return go('/sukses')
 }
 if(action!=='login'&&action!=='register')return new Response(null,{status:400})
 const email=String(f.get('email')||'').trim().toLowerCase(),pw=String(f.get('password')||'')
 const fail='/masuk?error=1&paket='+plan
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||pw.length<10||pw.length>128)return go(fail)
 d.prepare('DELETE FROM attempts WHERE until<?').run(now)
 d.prepare('DELETE FROM sessions WHERE expires<?').run(now)
 const count=d.prepare('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(email) DO UPDATE SET n=n+1 RETURNING n').get(email,now+600000)
 if(Number(count?.n)>8)return go('/masuk?error=limit')
 const user=d.prepare('SELECT id,hash FROM users WHERE email=?').get(email) as {id:string,hash:string}|undefined
 const uid=user?.id||randomUUID()
 const hash=await derive(pw,uid,64) as Buffer
 if(action==='register'){
 if(email===process.env.ADMIN_EMAIL||!d.prepare('INSERT OR IGNORE INTO users VALUES(?,?,?)').run(uid,email,hash.toString('hex')).changes)return go(fail)
 }else if(!user||!timingSafeEqual(hash,Buffer.from(user.hash,'hex')))return go(fail)
 d.prepare('DELETE FROM attempts WHERE email=?').run(email)
 const token=randomBytes(32).toString('hex')
 d.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token),uid,now+86400000)
 jar.set('km',token,{httpOnly:true,sameSite:'lax',secure:origin.startsWith('https:'),maxAge:86400,path:'/'})
 return go(email===process.env.ADMIN_EMAIL?'/penjualan':f.get('plan')?'/checkout?paket='+plan:'/dashboard')
 }finally{d.close()}
}
