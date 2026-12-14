export function Brand({home=false}:{home?:boolean}){
 return <header className="flex mx-auto max-w-6xl items-center justify-between px-5 py-4">
 <a href="/" className="inline-flex gap-2 items-center font-display text-2xl font-semibold"><img alt="" width="36" height="36" src="/brand/logo-mark.svg"/>Kidomido</a>
 {home&&<a href="/dashboard" className="rounded-full bg-[#163633] text-white px-5 py-3 text-sm font-medium">Masuk member</a>}
 </header>
}
