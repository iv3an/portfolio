"use client";
// Adapted from @minhxthanh's Interactive Image Accordion.
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/content";
import { CinematicHero } from "./cinematic-landing-hero";
import { Terminal } from "./terminal";
import WorldMapDemo from "./world-map-demo";
import CardDemo from "./cards-demo-3";
import "./showcase.css";
const accordionItems = projects.map((p, i) => ({
  ...p,
  name: ["RecMate", "AWS IAM", "Proxmox", "HiveMind"][i],
  imageUrl: [
    "/gym.jpg",
    "/1451187580459-43490279c0fa.jpg",
    "/1558494949-ef010cbdcc31.jpg",
    "/1462331940025-496dfbfc7564.jpg",
  ][i],
}));
function AccordionItem({
  i,
  isActive,
  choose,
}: {
  i: number;
  isActive: boolean;
  choose: (i: number) => void;
}) {
  const item = accordionItems[i],
    timer = useRef<number | undefined>(undefined);
  function cancel() {
    window.clearTimeout(timer.current);
  }
  useEffect(() => cancel, [choose]);
  return (
    <div
      className="slice"
      data-open={isActive}
      onPointerMove={(e) => {
        cancel();
        if (
          !isActive &&
          e.pointerType === "mouse" &&
          matchMedia("(hover:hover)").matches
        )
          timer.current = window.setTimeout(() => choose(i), 275);
      }}
      onPointerLeave={cancel}
    >
      <img alt="" src={item.imageUrl} loading="lazy" />
      <div className="previewLayer" aria-hidden="true">
        {i === 0 ? (
          <CinematicHero active={isActive} />
        ) : (
          isActive &&
          (i === 1 ? (
            <Terminal
              className="audit"
              username="iwan"
              typingSpeed={21}
              initialDelay={350}
              delayBetweenCommands={200}
              commands={["iam-review scan --read-only", "iam-review plan"]}
              outputs={{
                0: [
                  "✓ Loaded IAM roles into Neo4j",
                  "! Indirect access path found",
                  "  dev → deploy → admin",
                ],
                1: ["✓ Terraform draft ready", "  No changes applied"],
              }}
            />
          ) : i === 2 ? (
            <WorldMapDemo />
          ) : (
            <CardDemo />
          ))
        )}
      </div>
      <button
        type="button"
        aria-pressed={isActive}
        aria-label={item.title}
        onClick={() => {
          cancel();
          choose(i);
        }}
      >
        <span>{item.name}</span>
      </button>
    </div>
  );
}
export function LandingAccordionItem() {
  const [activeIndex, setActiveIndex] = useState(0),
    [more, expand] = useState(false);
  const start = useRef(0),
    group = useRef<HTMLDivElement>(null);
  const p = accordionItems[activeIndex];
  function choose(i: number, focus = false) {
    const next = (i + projects.length) % projects.length;
    if (next !== activeIndex) {
      setActiveIndex(next);
      expand(false);
    }
    if (focus)
      group.current
        ?.querySelectorAll("button")
        [next].focus({ preventScroll: true });
  }
  return (
    <section className="showcase" id="work">
      <div className="workhead">
        <h2>What I’ve built</h2>
        <div>
          <button
            aria-label="Previous project"
            onClick={() => choose(activeIndex - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next project"
            onClick={() => choose(activeIndex + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="accordion"
        ref={group}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - start.current;
          if (Math.abs(d) > 55) choose(activeIndex - Math.sign(d));
        }}
        onKeyDown={(e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            const focused = Array.from(
              e.currentTarget.querySelectorAll("button"),
            ).indexOf(e.target as HTMLButtonElement);
            choose(
              (focused < 0 ? activeIndex : focused) +
                (e.key === "ArrowRight" ? 1 : -1),
              true,
            );
          }
        }}
      >
        {accordionItems.map((item, i) => (
          <AccordionItem
            key={item.title}
            i={i}
            isActive={activeIndex === i}
            choose={choose}
          />
        ))}
      </div>
      <div className="description" key={activeIndex} aria-live="polite">
        <div>
          <h3>{p.title}</h3>
          <em>{p.tools.join(" · ")}</em>
        </div>
        <div>
          <p>{p.summary}</p>
          {more && p.details.map((line) => <p key={line}>{line}</p>)}
          {more && <small>Illustrative preview with sample data.</small>}
        </div>
        <button aria-expanded={more} onClick={() => expand(!more)}>
          {more ? "Close notes −" : "Project notes +"}
        </button>
      </div>
    </section>
  );
}
export default LandingAccordionItem;
