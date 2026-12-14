import {guard,account} from '@/lib/shop'
import {readFile} from 'node:fs/promises'
export async function GET(_:Request,{params}:{params:Promise<{file:string}>}){
 await guard()
 if((await account())?.plan==='belajar')return new Response(null,{status:403})
 const {file}=await params
 if(!/^[a-z0-9-]+\.pdf$/.test(file))return new Response(null,{status:404})
 try{return new Response(new Uint8Array(await readFile('worksheets/'+file)),{headers:{'Content-Type':'application/pdf','Cache-Control':'private, no-store'}})}
 catch{return new Response(null,{status:404})}
}
