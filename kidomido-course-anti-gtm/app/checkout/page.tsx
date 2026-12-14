import {StoreCard,primary} from '../StoreCard'
import {account,money,price} from '@/lib/shop'
import {redirect} from 'next/navigation'
export default async function Checkout(){
 const u=await account()
 if(u?.receipt)redirect('/dashboard')
 return <StoreCard title="Ringkasan pesanan">
 <div className="bg-[#eaf8f4] p-5 rounded-2xl"><strong className="text-xl font-display">Kursus Anti-GTM</strong><p>27 unit belajar · 6 alat praktik · 4 PDF</p></div>
 <div className="flex justify-between text-lg"><span>Sekali bayar</span><b>{money(price)}</b></div>
 <p className="bg-amber-50 p-4 rounded-xl">Simulasi checkout. Tidak ada uang yang ditagih. Materi masih dalam peninjauan klinis.</p>
 {u?<><p className="break-all">Akses untuk <b>{u.email}</b></p>
 {process.env.ENABLE_DEMO==='1'?<form action="/aksi" method="post"><button className={primary} name="action" value="demo">Simulasikan pembayaran berhasil</button></form>:<p>Pembayaran belum dibuka.</p>}</>:<><a href="/masuk?baru=1" className={primary}>Buat akun untuk membeli</a><a className="underline text-center" href="/masuk">Sudah punya akun? Masuk</a></>}
 </StoreCard>
}
