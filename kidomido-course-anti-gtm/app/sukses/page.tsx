import {StoreCard,primary} from '../StoreCard'
import {guard,account} from '@/lib/shop'
export default async function Success(){
 await guard()
 return <StoreCard title="Kelas sudah terbuka!">
 <p>Simulasi berhasil. Kursus Anti-GTM sekarang tersedia di Kelasku.</p>
 <div>Pesanan #{(await account())?.receipt?.slice(0,8)}</div>
 <a href="/belajar/anti-gtm" className={primary}>Mulai belajar</a><a href="/dashboard" className="text-center underline">Buka Kelasku</a>
 </StoreCard>
}
