import {strict as assert} from 'node:assert'
import {offer,plans} from '../lib/offer.ts'
for(const k of Object.keys(process.env))if(k.startsWith('MIDTRANS_'))delete process.env[k]
process.env.ENABLE_DEMO='1'
process.env.MIDTRANS_ENV='sandbox'
process.env.MIDTRANS_SERVER_KEY='test-only'
process.env.MIDTRANS_PROMO_END='2099-01-01T00:00:00+07:00'
const prices=new Map()
for(const phase of ['PROMO','REGULAR']){
 plans.forEach((p,i)=>{
 const id=phase+'-'+p
 prices.set(id,(phase==='PROMO'?100:200)+i)
 process.env['MIDTRANS_'+phase+'_'+p.toUpperCase()]=id
 })
}
let expectedKey='test-only',host='api.sandbox.midtrans.com'
global.fetch=async (url,options)=>{
 assert.equal(options.headers.Authorization,'Basic '+Buffer.from(expectedKey+':').toString('base64'))
 assert.ok(url.startsWith('https://'+host+'/v1/payment-links/'))
 assert.equal(options.cache,'no-store')
 const order_id=url.split('/').pop()
 return Response.json({order_id,gross_amount:prices.get(order_id),payment_link_type:'FIXED_AMOUNT'})
}
const promo=await offer()
assert.equal(promo.demo,false)
assert.equal(promo.prices.cetak,101)
process.env.MIDTRANS_PROMO_END='2020-01-01T00:00:00Z'
assert.equal((await offer()).prices.cetak,201)
process.env.MIDTRANS_SANDBOX_SERVER_KEY=expectedKey='sandbox-test'
assert.equal((await offer()).prices.belajar,200)
process.env.MIDTRANS_ENV='production'
assert.equal(await offer(),null)
host='api.midtrans.com'
process.env.MIDTRANS_PRODUCTION_SERVER_KEY=expectedKey='production-test'
assert.equal((await offer()).prices.lengkap,202)
global.fetch=async()=>Response.json({gross_amount:99})
assert.equal(await offer(),null)
global.fetch=async()=>new Response(null,{status:500})
assert.equal(await offer(),null)
delete process.env.MIDTRANS_SERVER_KEY
assert.equal(await offer(),null)
console.log('Promo, expiry and unavailable Midtrans checks passed')
