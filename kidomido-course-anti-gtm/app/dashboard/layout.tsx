import {guard,account} from "@/lib/shop"
import {redirect} from "next/navigation"
export default async function Layout({children}:{children:React.ReactNode}){
 if(!(await account())) redirect("/masuk")
 return children
}
