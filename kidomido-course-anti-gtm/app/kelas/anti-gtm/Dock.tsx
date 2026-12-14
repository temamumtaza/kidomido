"use client"
import {useEffect,useState} from 'react'
export function Dock({price}:{price:string}){
 const [show,setShow]=useState(false)
 useEffect(()=>{
   function update(){
     const hero=document.querySelector('.hero .buy')?.getBoundingClientRect()
     const plans=document.getElementById('paket')?.getBoundingClientRect()
     setShow(!!hero&&hero.bottom<0&&!!plans&&plans.top>innerHeight)
   }
   update()
   window.addEventListener('scroll',update,{passive:true})
   return ()=>window.removeEventListener('scroll',update)
 },[])
 return show?<a className="dock" href="#paket"><span>Mulai <b>{price}</b></span><b>Pilih paket →</b></a>:null
}
