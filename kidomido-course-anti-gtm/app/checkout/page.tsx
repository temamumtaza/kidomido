import {StoreCard,primary} from '../StoreCard'
import {account,money} from '@/lib/shop'
import {offer,parsePlan,titles} from '@/lib/offer'
import {redirect} from 'next/navigation'
export default async function Checkout({searchParams}:{searchParams:Promise<{paket?:string,refresh?:string}>}){
 const u=await account()
 if(u?.receipt)redirect('/dashboard')
 const {paket,refresh}=await searchParams
 const plan=parsePlan(paket)
 const q=await offer()
 if(!q)return <StoreCard title="Harga belum tersedia">Coba lagi setelah harga terhubung ke Midtrans.</StoreCard>
 const price=q.prices[plan]
 return <StoreCard title="Ringkasan pesanan">
 <div className="bg-[#eaf8f4] p-5 rounded-2xl"><strong className="text-xl font-display">Anti-GTM · {titles[plan]}</strong><p>27 unit belajar{plan!=='belajar'&&' · 4 worksheet PDF'}{plan==='lengkap'&&' · 6 alat digital'}</p><a className="underline" href="/kelas/anti-gtm#paket">Ganti paket</a></div>
 {refresh&&<p role="alert">Periksa kembali pilihan dan harga terbaru sebelum melanjutkan.</p>}
 <div className="flex justify-between text-lg"><span>Sekali bayar</span><b>{money(price)}</b></div>
 {q.demo?<p className="bg-amber-50 p-4 rounded-xl">Simulasi Midtrans · Harga contoh. Tidak ada tagihan atau pembayaran nyata.</p>:<p>Pembayaran belum dibuka.</p>}
 {q.demo&&(u?<form action="/aksi" method="post" className="grid gap-3">
 <p className="break-all">Akses untuk <b>{u.email}</b></p>
 <input type="hidden" name="plan" value={plan}/><input type="hidden" name="amount" value={price}/>
 <fieldset><legend className="mb-2 font-semibold">Metode pembayaran</legend>
 {['QRIS','VA','GoPay'].map(m=><label key={m} className="flex p-3 border border-slate-200 rounded-xl mb-2 gap-3 cursor-pointer has-checked:bg-teal-50"><input type="radio" name="method" value={m} defaultChecked={m==='QRIS'}/>{m==='VA'?'Virtual account bank':m}</label>)}</fieldset>
 <button className={primary} name="action" value="demo">Simulasikan bayar {money(price)}</button></form>:<><a href={'/masuk?baru=1&paket='+plan} className={primary}>Buat akun untuk membeli</a><a className="underline text-center" href={'/masuk?paket='+plan}>Sudah punya akun? Masuk</a></>)}
 </StoreCard>
}
