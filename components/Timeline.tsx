"use client";
import { useEffect, useRef } from "react";
import { Highlight } from "./Ink";

const entries = [
  ["Aug 2025", 0, "Computer science at USF", "Still figuring out Florida summers."],
  ["Apr 2026", 8, "Proxmox home server", "Turned a spare computer into my home lab."],
  ["May 2026", 9, "AWS IAM review", "Built a tool to explore how permissions work in AWS."],
  ["Sep 2026", 13, "Competitive programming", "Joined the executive board as treasurer."],
  ["Sep 2026", 13, "RecMate", "Finding a gym partner shouldn’t be this hard."],
  ["Oct 2026", 14, "Machine learning research", "Started working with the AI for Bio Lab at USF."],
] as const;

export function Timeline() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("arrived");
      observer.disconnect();
    });
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="lately">
      <h2>What I’m doing now<span>.</span></h2>
      <ol ref={list}>
        {entries.map(([date, offset, title, detail], index) => (
          <li key={title}>
            <div><strong>{title}</strong><p>{detail}</p></div>
            <div className="timeTrack">
              <span style={{width: (100 - offset * 5) + "%", animationDelay: index * 75 + "ms"}}>{date}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="asideNote">Yes, all at once. No, I don’t know why either.</p>
      <aside>
        <h3>
          <Highlight>What’s next?</Highlight>
        </h3>
        <p>
          I want to build things people actually use, become a better engineer,
          and eventually start something of my own. I don’t have it all figured
          out yet, but that’s part of the fun.
        </p>
      </aside>
    </section>
  );
}
