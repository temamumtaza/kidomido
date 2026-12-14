const $=s=>document.querySelector(s)
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
const pixel=$('[data-pixel]')?.dataset.pixel, consent=$('#ads')
function track(name){
 if(!pixel||!/^\d+$/.test(pixel)||localStorage.kmAds!=='yes')return
 if(!window.fbq){
 const f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)}
 f.queue=[];f.loaded=true;f.version='2.0';f('set','autoConfig',false,pixel);f('init',pixel)
 const s=document.createElement('script');s.src='https://connect.facebook.net/en_US/fbevents.js';s.defer=true;document.head.append(s)
 }
 window.fbq('track',name,{},{eventID:crypto.randomUUID()})
}
function visit(){track('PageView');track($('[data-view]')?.dataset.view)}
if(consent){consent.checked=localStorage.kmAds==='yes';consent.onchange=()=>{localStorage.kmAds=consent.checked?'yes':'no';if(consent.checked)visit();else location.reload()}}
if(pixel)visit()
if($('#marketing'))$('#marketing').value=localStorage.kmAds||'no'
if($('#choose'))$('#choose').onclick=()=>{$('dialog').showModal();track('InitiateCheckout')}
const journal=$('#journal')
if(journal){
 const values=JSON.parse(sessionStorage.kmJournal||'{}')
 for(const key of ['note','time'])journal.elements[key].value=values[key]||''
 journal.onsubmit=e=>{e.preventDefault();sessionStorage.kmJournal=JSON.stringify(Object.fromEntries(new FormData(journal)));journal.querySelector('span').textContent='Tersimpan selama sesi ini.'}
}
$('form[action="/logout"]')?.addEventListener('submit',()=>sessionStorage.removeItem('kmJournal'))
const complete=$('#complete')
if(complete){
 const path=complete.getAttribute('hx-post'),status=$('[role=status]'),key='pending-'+$('[data-scope]').dataset.scope+'-'
 function result(ok){
 if(ok)localStorage.removeItem(key+path);else localStorage.setItem(key+path,'1')
 status.textContent=ok?'Progres tersimpan.':'Menunggu koneksi untuk menyimpan progres.'
 }
 complete.addEventListener('htmx:afterRequest',e=>result(e.detail.successful))
 complete.addEventListener('click',e=>{if(!navigator.onLine){e.stopImmediatePropagation();result(false)}},true)
 async function sync(){
 for(const item of Object.keys(localStorage).filter(i=>i.startsWith(key))){
 const url=item.slice(key.length)
 if(!/^\/progress\/\d+\.\d+$/.test(url))continue
 try{const res=await fetch(url,{method:'POST'});if(res.status===204){localStorage.removeItem(item);if(url===path)result(true)}}catch{}
 }}
 addEventListener('online',sync);sync()
}
