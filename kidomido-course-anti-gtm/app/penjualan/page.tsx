import {titles,parsePlan} from "@/lib/offer"
import {db,account,money} from '@/lib/shop'
import {redirect} from 'next/navigation'
export default async function Sales(){
 const u=await account()
 if(!u||u.email!==process.env.ADMIN_EMAIL)redirect('/masuk')
 const d=db()
 try{
 const rows=d.prepare('SELECT * FROM orders ORDER BY created DESC').all()
 const gross=rows.reduce((v,r)=>v+Number(r.amount),0)
 return <main className="mx-auto max-w-5xl px-5 py-10">
 <a href="/">← Kidomido</a><h1 className="font-display text-4xl font-bold mt-7 mb-3">Penjualan</h1>
 <p>Semua transaksi di sini merupakan simulasi. Tidak ada dana masuk.</p>
 <div className="grid sm:grid-cols-3 gap-4 my-7">{[['Pesanan berhasil',rows.length],['Nilai simulasi',money(gross)],['Dana nyata',money(0)]].map(([label,value])=><div key={label} className="rounded-2xl bg-[#1a2744] p-6 text-white">{label}<div className="font-display text-3xl mt-2">{value}</div></div>)}</div>
 <section className="rounded-2xl bg-white p-6"><h2 className="font-display text-2xl mb-4">Kursus Anti-GTM</h2>
 {!rows.length&&<p>Belum ada pesanan uji.</p>}
 {rows.map(r=><div key={String(r.id)} className="grid sm:grid-cols-4 gap-2 border-t border-gray-200 py-4 text-sm"><b>#{String(r.id).slice(0,8)}</b><span>{new Date(Number(r.created)).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})} WIB</span><span>{money(Number(r.amount))}</span><span className="text-emerald-700">{titles[parsePlan(r.plan)]} · Aktif</span></div>)}</section></main>
 }finally{d.close()}
}
