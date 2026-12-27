"use client";
import { useEffect, useRef, useState } from "react";
import { Name } from "./Ink";

export function Signature() {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Resume name animation" : "Pause name animation";
  return <button type="button" onClick={()=>setPaused(!paused)} title={label}
    aria-label={label} className={paused ? "signature paused" : "signature"}><Name /></button>;
}

export function Languages({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("written");
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <span ref={ref} className="languages">
      {value.split(", ").map((lang, i) => (
        <span key={lang} style={{ animationDelay: i * 135 + "ms" }}>
          {i > 0 ? ", " : ""}
          {lang}
        </span>
      ))}
    </span>
  );
}
