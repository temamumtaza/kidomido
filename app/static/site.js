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
