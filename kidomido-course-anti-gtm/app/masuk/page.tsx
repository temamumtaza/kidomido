import {StoreCard,primary} from '../StoreCard'
import {account} from '@/lib/shop'
import {redirect} from 'next/navigation'
export default async function Login({searchParams}:{searchParams:Promise<{error?:string,baru?:string,paket?:string}>}){
 if(await account())redirect('/checkout')
 const {error,baru,paket}=await searchParams
 const suffix=paket?"paket="+encodeURIComponent(paket):""
 return <StoreCard title={baru?'Buat akun belajar':'Masuk ke Kidomido'}>
 <p>Gunakan email contoh dan kata sandi khusus untuk uji coba ini.</p>
 {error&&<p role="alert" className="text-red-700">{error==='limit'?'Coba lagi dalam 10 menit.':'Akun tidak dapat diproses. Periksa email dan kata sandi, atau masuk jika sudah terdaftar.'}</p>}
 <form action="/aksi" method="post" className="grid gap-4">
 {paket&&<input type="hidden" name="plan" value={paket}/>}
 <label>Email<input className="block w-full border border-slate-300 rounded-xl p-3" type="email" autoComplete="email" required name="email" placeholder="bunda@example.com"/></label>
 <label>Kata sandi<input className="block w-full border border-slate-300 rounded-xl p-3" type="password" autoComplete={baru?'new-password':'current-password'} required minLength={10} maxLength={128} name="password" placeholder="Minimal 10 karakter"/></label>
 <button className={primary} name="action" value={baru?'register':'login'}>{baru?'Daftar dan lanjutkan':'Masuk'}</button></form>
 <a className="text-center underline" href={baru?'/masuk?'+suffix:'/masuk?baru=1&'+suffix}>{baru?'Sudah punya akun? Masuk':'Belum punya akun? Daftar'}</a>
 </StoreCard>
}
