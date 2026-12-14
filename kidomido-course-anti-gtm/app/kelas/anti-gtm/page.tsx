import {Dock} from './Dock'
import Image from 'next/image'
import {ArrowRight,Check,Clock3,Plus} from 'lucide-react'
import {offer,plans,titles} from '@/lib/offer'
import {money} from '@/lib/shop'
import {Brand} from '@/app/Brand'
import Timer from './Timer'
import './sales.css'

export const metadata={title:'Kursus Anti-GTM untuk orang tua anak 6–36 bulan | Kidomido'}
const questions=[
 ['Kalau anak baru mulai MPASI, apakah kelas ini cocok?','Ya. Modul MPASI membahas tanda kesiapan, tekstur, dan cara mengenalkan makanan untuk anak yang baru mulai belajar makan.'],
 ['Apa bedanya alat digital dan worksheet?','Worksheet berupa empat PDF untuk dicetak. Alat digital bisa digunakan dari ponsel, misalnya untuk menyusun jadwal makan atau mengisi jurnal. Dalam demo ini, catatan tersimpan di perangkat masing-masing.'],
 ['Apakah ada biaya bulanan?','Tidak. Pilih satu paket dan bayar sekali untuk kelas Anti-GTM. Semua paket mencakup 27 unit belajar yang sama.'],
 ['Apakah anak dijamin langsung mau makan?','Tidak ada jaminan waktu atau hasil tertentu. Kelas ini membantu orang tua mengamati pola makan dan mengenali kapan perlu berkonsultasi dengan dokter anak.']
]
export default async function Sales(){
 const q=await offer()
 const deadline=q?.end?new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(q.end-1):''
 return <div className="sales">
 {q?.end?<a href="#paket" className="ribbon"><Clock3 size={16}/>Harga naik dalam <Timer now={Date.now()} end={q.end}/></a>:null}
 <Brand/>
 <main>
 <section className="hero wrap">
 <div className="copy">
 <div className="kicker">Kursus Anti-GTM &nbsp; / &nbsp; 6–36 bulan</div>
 <h1>Baru dua suap,<br/>mulut sudah <em>terkunci?</em></h1>
 <p>Suapan ketiga mulai jadi ajang tawar-menawar. Kapan sebaiknya berhenti, kapan mencoba lagi?</p>
 <p>Pelajari cara membaca isyarat si kecil dan menyusun rutinitas makan tanpa mengejar atau memaksa.</p>
 <a className="buy" href="#paket">Pilih paket {q&&'mulai '+money(q.prices.belajar)} <ArrowRight size={20}/></a>
 <small>Bayar sekali · 27 unit belajar · Bisa diakses dari HP</small>
 </div>
 <Image priority unoptimized src="/brand/bunda.webp" alt="Bunda berhijab menemani si kecil yang memalingkan wajah saat makan" width={1254} height={1254}/>
 </section>
 <section className="practice"><div className="wrap demo">
 <div><div className="kicker">Cuplikan kelas &nbsp; / &nbsp; Modul 4</div><h2>Kalau sendoknya ditepis, coba kalimat ini.</h2>
 <p>Berikan jeda dan amati respons si kecil. Kalau ia terus menolak, Bunda bisa mengakhiri sesi makan dengan tenang.</p></div>
 <blockquote>“Sudah cukup, ya? Bunda simpan dulu makanannya. Nanti kita makan lagi di jam camilan.”<img alt="" src="/brand/illo-bowl.svg" width="90"/></blockquote>
 </div></section>
 <section className="wrap learn"><div><div className="kicker">Isi kelas</div><h2>Dari mencari penyebab sampai mencoba di rumah.</h2><p>Mulai dari masalah yang paling sering muncul di meja makan keluarga.</p></div>
 <div>{[['Kenali pola penolakan','Bedakan momen kenyang, distraksi, dan penolakan yang berulang.'],['Telusuri kemungkinan penyebab','Catat perubahan tekstur, jadwal susu, atau tanda tidak nyaman.'],['Susun menu dan tekstur MPASI','Pilih tekstur yang sesuai dengan tahap belajar makan anak.'],['Latih rutinitas di meja makan','Bagi peran dengan pengasuh dan coba rencana praktik 14 hari.'],['Kenali tanda bahaya','Siapkan catatan pertumbuhan dan pertanyaan sebelum ke dokter.']].map(([title,body],i)=><div className="module" key={title}><b>0{i+1}</b><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></section>
 <section id="paket"><div className="wrap">
 <div className="kicker">Sekali bayar · Tanpa langganan</div>
 <h2>Pilih cara belajar Bunda.</h2>
 {q?<>{q.end>0&&<p>Harga peluncuran sampai {deadline} pukul 23.59 WIB.<br/>{q.demo&&<small>Simulasi promo · Harga contoh</small>}</p>}
 <div className="tiers">{plans.map((plan,i)=><article key={plan} className={i===2?'best':''}>
 {i===2&&<strong>Rekomendasi Kidomido</strong>}
 <h3>{titles[plan]}</h3>
 <div className="amount">{money(q.prices[plan])}</div>
 <small>{q.end?'Setelah promo '+money(q.regular[plan]):'Harga reguler'}</small>
 <ul><li><Check/>27 unit belajar Anti-GTM</li><li><Check/>Kuis dan sertifikat</li>{i>0&&<li><Check/>4 worksheet siap cetak</li>}{i===2&&<li><Check/>6 alat praktik digital</li>}</ul>
 <p>{i===2?'Tambah '+money(q.prices.lengkap-q.prices.cetak)+' dari paket Cetak untuk semua alat digital.':i===1?'Untuk Bunda yang lebih nyaman mencatat di kertas.':'Untuk Bunda yang hanya ingin mengikuti materi kelas.'}</p>
 <a className="buy" href={'/checkout?paket='+plan}>Pilih {i===1?'paket Cetak':titles[plan]} <ArrowRight size={18}/></a>
 </article>)}</div>
 <p className="note">Paket Lengkap mencakup jurnal makan, kalkulator susu dan energi MPASI, penyusun jadwal, pemeriksa tanda bahaya, serta panduan mengenalkan makanan baru.</p></>:<p>Harga belum dapat dimuat dari Midtrans. Silakan coba lagi nanti.</p>}
 </div></section>
 <section className="wrap faq"><h2>Sebelum memilih kelas</h2>
 {questions.map(([title,a])=><details key={title}><summary>{title}<Plus size={20}/></summary><p>{a}</p></details>)}
 <a className="buy" href="#paket">Lihat pilihan paket <ArrowRight size={20}/></a>
 </section>
 </main>
 <footer>Kidomido · Materi edukasi orang tua. Peninjauan klinis masih berlangsung.<br/>Untuk diagnosis dan perawatan anak, konsultasikan dengan dokter.</footer>
 {q&&<Dock price={money(q.prices.belajar)}/>}
 </div>
}
