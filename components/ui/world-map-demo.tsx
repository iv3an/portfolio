"use client";
import { useReducedMotion } from "motion/react";
import { ShieldCheck } from "lucide-react";

// North American crop of the dotted-map grid.
const cities = [
  [50.5,43.3,"Tampa"], [54.5,35.5,"New York"], [27.5,37.4,"San Francisco"]
] as const;
const route = "M50.5 43.3 Q56 41 54.5 35.5 Q41 26 27.5 37.4";
export default function WorldMapDemo() {
  const reduce = useReducedMotion();
  return <div className="routePanel">
    <div className="routeHeading"><ShieldCheck size={18}/>WireGuard<span>Sample route</span></div>
    <svg viewBox="19 25 45 26" className="atlas">
      <image width="198" height="100" href="/map.svg" opacity=".46"/>
      <path d={route} fill="none" stroke="#3b82f6" strokeWidth=".68" opacity=".3"/>
      <path d={route} fill="none" stroke="#5de6ff" strokeWidth=".13"/>
      {!reduce && <circle r=".23" fill="white"><animateMotion path={route} dur="4s" repeatCount="indefinite"/></circle>}
      {cities.map(([x,y,name])=><g key={name} transform={`translate(${x} ${y})`}>
        {!reduce && <circle fill="#22d3ee"><animate attributeName="r" from=".4" to="1.8" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" from=".65" to="0" dur="2.4s" repeatCount="indefinite"/></circle>}
        <circle r=".36" fill="white" stroke="#3b82f6" strokeWidth=".16"/>
        <text y={name==="New York"?-1.2:2.1} x={name==="New York"?1.7:0} fill="white" textAnchor="middle" fontWeight="650" fontSize="1.26" stroke="#06162b" strokeWidth=".42" paintOrder="stroke">{name}</text>
      </g>)}
    </svg>
    <div className="routeFooter">Tampa → New York → San Francisco</div>
  </div>
}
