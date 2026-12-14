import {WorksheetDownloadsCard} from "@/app/components/course/WorksheetDownloadsCard"
import {guard,account} from "@/lib/shop"
import {redirect} from "next/navigation"
export default async function Layout({children}:{children:React.ReactNode}){
 await guard()
 const plan=(await account())?.plan
 if(plan==='belajar')redirect('/belajar/anti-gtm')
 if(plan==='cetak')return <main className="max-w-4xl mx-auto p-6"><a href="/belajar/anti-gtm">← Kembali ke kelas</a><WorksheetDownloadsCard/></main>
 return children
}
