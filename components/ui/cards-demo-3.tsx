"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Hexagon, Search, Code2, Gauge, Check, ArrowUp } from "lucide-react";

const agents = [
  {name:"Research", Icon:Search, duration:36},
  {name:"Code review", Icon:Code2, duration:58},
  {name:"Performance", Icon:Gauge, duration:74},
];
export default function CardDemo(){
  const reduce=useReducedMotion();
  const [tick,setTick]=useState(0);
  useEffect(()=>{
    if(reduce)return;
    const id=setInterval(()=>setTick(t=>(t+1)%110),100);
    return ()=>clearInterval(id);
  },[reduce]);
  const time=reduce?90:tick;
  const finished=time>=82;
  return <div className="hiveDemo">
    <div className="hmWindow">
      <div className="hmTop"><Hexagon/>HiveMind <span>DEMO / 01</span></div>
      <div className="hmPrompt">Review my API for bottlenecks <ArrowUp/></div>
      {agents.map(({name,Icon,duration})=>{
        const progress=Math.max(0,Math.min(100,Math.round((time-8)*100/duration)));
        return <div key={name} className="hmRow" data-done={progress===100}>
          <Icon/>{name}<div className="hmBar"><div style={{width:progress+"%"}}/></div>
          <span>{progress===100?<Check/>:progress+"%"}</span>
        </div>
      })}
      <div className="hmStatus" data-done={finished}>
        {finished?<Check/>:<i/>}{finished?"Report ready":time<8?"Submitting task…":"3 agents assigned"}
        <span>WebSocket</span>
      </div>
    </div>
  </div>
}
