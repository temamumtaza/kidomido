import { NextRequest,NextResponse } from "next/server"

export function middleware(req:NextRequest){
 const path=req.nextUrl.pathname
 const marketing=path==='/' || /^\/kelas\/[^/]+\/?$/.test(path)
 const host=req.headers.get('host')?.split(':')[0]
 if(path==='/katalog')return new NextResponse(null,{status:307,headers:{location:host==='member.kidomido.id'?'https://kidomido.id/#katalog':'/#katalog'}})
 if(host==='member.kidomido.id' && path==='/') return NextResponse.redirect('https://member.kidomido.id/dashboard')
 const target=marketing?'kidomido.id':'member.kidomido.id'
 if((host==='kidomido.id'||host==='member.kidomido.id'||host==='www.kidomido.id') && host!==target){
   if(req.method!=='GET' && req.method!=='HEAD') return new NextResponse(null,{status:404})
   return NextResponse.redirect('https://'+target+path+req.nextUrl.search)
 }
 const headers=new Headers(req.headers)
 headers.set('x-km-area',marketing?'marketing':'member')
 if(marketing) headers.delete('cookie')
 return NextResponse.next({request:{headers}})
}
export const config={matcher:['/((?!_next/|favicon.ico|brand/|fonts/|videos/).*)']}
