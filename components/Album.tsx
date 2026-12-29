"use client";
import {useRef,useState} from "react";
import {ArrowLeft,ArrowRight,X} from "lucide-react";
export function Album(){
 const dialog=useRef<HTMLDialogElement>(null),[index,set]=useState(0);
 return <><button className="albumLink" onClick={()=>dialog.current?.showModal()}>Me, elsewhere ↗</button>
 <dialog className="album" ref={dialog} aria-label="Travel photographs">
 <button aria-label="Close gallery" onClick={()=>dialog.current?.close()}><X/></button>
 <img src={index?"/madrid.webp":"/jersey.webp"} alt={index?"Iwan in Plaza Mayor":"Iwan in the blue medina"}/>
 <div><button aria-label="Previous photo" onClick={()=>set(1-index)}><ArrowLeft/></button>{index?"Madrid, Spain":"Chefchaouen, Morocco"}<button aria-label="Next photo" onClick={()=>set(1-index)}><ArrowRight/></button></div></dialog></>
}
