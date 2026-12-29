"use client";
// Short, panel-scoped adaptation of @jahed's Cinematic Landing Hero.
import { gsap } from "gsap";
import { useRef, useEffect } from "react";
import { Dumbbell, Check, MapPin } from "lucide-react";
export function CinematicHero({ active }: { active: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active || !root.current) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const introTl = gsap.timeline({ paused: true });
        introTl
          .from(".mockup-scroll-wrapper", {
            y: 65,
            rotateY: 36,
            rotation: 8,
            opacity: 0,
            duration: 1.15,
            ease: "expo.out",
          })
          .from(
            ".phone-widget",
            {
              y: 30,
              autoAlpha: 0,
              scale: 0.95,
              stagger: 0.14,
              ease: "back.out(1.2)",
              duration: 0.7,
            },
            "-=.65",
          )
          .from(
            ".card-left-text",
            { filter: "blur(10px)", y: 16, opacity: 0, duration: 0.9 },
            0.25,
          )
          .from(
            ".matched",
            {
              scale: 0.65,
              autoAlpha: 0,
              y: 30,
              duration: 0.75,
              ease: "back.out(1.5)",
            },
            2.3,
          )
          .to(
            ".mockup-scroll-wrapper",
            { rotation: -3, duration: 2, ease: "sine.inOut" },
            2.7,
          );
        const observer = new IntersectionObserver(
          ([e]) => {
            if (e.isIntersecting) introTl.play();
            else introTl.pause();
          },
          { threshold: 0.3 },
        );
        observer.observe(root.current!);
        return () => observer.disconnect();
      },
      root,
    );
    return () => mm.revert();
  }, [active]);
  return (
    <div className="cinema" ref={root}>
      <div className="card-left-text">
        <Dumbbell />
        <b>RecMate</b>
        <span>
          Find your
          <br />
          spotter.
        </span>
      </div>
      <div className="mockup-scroll-wrapper">
        <div className="device">
          <div className="phone-widget">
            RecMate <Dumbbell size={19} />
          </div>
          <div className="session phone-widget">
            Leg day<small>Today · 5:30 PM</small>
          </div>
          <div className="phone-widget">
            <MapPin size={14} /> Campus gym
          </div>
          {["Sam", "Alex", "Jordan"].map((s, i) => (
            <div className="phone-widget" key={s}>
              <i>{s[0]}</i>
              {s}
              <small>{[98, 92, 85][i]}%</small>
            </div>
          ))}
        </div>
        <div className="matched">
          <Check size={17} /> You matched with Sam
        </div>
      </div>
    </div>
  );
}
