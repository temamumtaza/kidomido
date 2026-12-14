import {CourseHeader} from './components/course/CourseHeader'
export function StoreCard({title,children}:{title:string,children:React.ReactNode}){
 return <><CourseHeader/><main className="mx-auto max-w-lg px-4 py-8 sm:py-14">
 <section className="rounded-3xl border border-[#e3e7df] bg-white p-6 shadow-sm sm:p-9">
 <img width="78" height="78" src="/brand/illo-bowl.svg" alt=""/>
 <h1 className="font-display text-3xl font-semibold mt-4 mb-5">{title}</h1>
 <div className="grid gap-5 text-sm leading-6">{children}</div>
 </section></main></>
}
export const primary="km-btn-primary block text-center cursor-pointer w-full p-3 rounded-xl"
