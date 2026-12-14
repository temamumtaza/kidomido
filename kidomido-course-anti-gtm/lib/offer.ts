import {cache} from 'react'
export const plans=['belajar','cetak','lengkap'] as const
export type Plan=typeof plans[number]
export const titles={belajar:'Belajar',cetak:'Belajar + Cetak',lengkap:'Lengkap'}
export const parsePlan=(id:unknown):Plan=>id==='belajar'||id==='cetak'?id:'lengkap'
export const isDemo=()=>process.env.ENABLE_DEMO==='1'&&!process.env.MIDTRANS_ENV&&!process.env.MIDTRANS_SERVER_KEY&&!process.env.MIDTRANS_SANDBOX_SERVER_KEY&&!process.env.MIDTRANS_PRODUCTION_SERVER_KEY
// Isolated preview fixtures only. Never fall back to them for a configured merchant.
const demoEnd=Date.parse('2026-12-21T00:00:00+07:00')
async function readAmount(plan:Plan,phase:string){
 const mode=process.env.MIDTRANS_ENV
 const sandbox=process.env.MIDTRANS_SANDBOX_SERVER_KEY
 const production=process.env.MIDTRANS_PRODUCTION_SERVER_KEY
 const key=sandbox||production ? (mode==='sandbox'?sandbox:production) : process.env.MIDTRANS_SERVER_KEY
 const id=process.env['MIDTRANS_'+phase+'_'+plan.toUpperCase()]
 if(!key||!id||!/^[-a-zA-Z0-9_.]+$/.test(id)||(mode!=='sandbox'&&mode!=='production'))throw Error('Configuration incomplete')
 const host=mode==='production'?'api.midtrans.com':'api.sandbox.midtrans.com'
 const r=await fetch('https://'+host+'/v1/payment-links/'+encodeURIComponent(id),{
   cache:'no-store',signal:AbortSignal.timeout(5000),redirect:'error',
   headers:{Accept:'application/json',Authorization:'Basic '+Buffer.from(key+':').toString('base64')}
 })
 if(!r.ok)throw Error('Unavailable')
 const body=await r.json()
 if(body.order_id!==id||body.payment_link_type!=='FIXED_AMOUNT'||!Number.isSafeInteger(body.gross_amount)||body.gross_amount<=0)throw Error('Invalid quote')
 return body.gross_amount as number
}
export const offer=cache(async()=>{
 const demo=isDemo()
 const end=demo?demoEnd:Date.parse(process.env.MIDTRANS_PROMO_END||'')||0
 const active=Date.now()<end
 async function amounts(phase:string){
  if(demo){
    const fixture=JSON.parse(process.env.DEMO_PRICE_FIXTURE||'{}')[phase] as Record<Plan,number>
    if(plans.some(p=>!Number.isSafeInteger(fixture[p])||fixture[p]<=0))throw Error('No mock amounts')
    return fixture
  }
  const [belajar,cetak,lengkap]=await Promise.all(plans.map(p=>readAmount(p,phase)))
  if(!(belajar<cetak&&cetak<lengkap))throw Error('Check plan configuration')
  return {belajar,cetak,lengkap}
 }
 try{
  const [regular,promo]=await Promise.all([amounts('REGULAR'),active?amounts('PROMO'):null])
  if(promo&&plans.some(p=>promo[p]>=regular[p]))throw Error('Invalid promo')
  return {prices:promo||regular,regular,end:active?end:0,demo}
 }catch{return null}
})
