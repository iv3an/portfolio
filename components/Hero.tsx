"use client";
import { Pause, Play } from "lucide-react";

import { Signature } from "./Handwriting";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const sideImages = [
  "/medina/rif.jpg",
  "/jersey.webp",
  "/madrid.webp",
  "/medina/steps.webp",
];
export function HeroSection() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setScrollProgress(0);
        return;
      }
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = Math.max(1, rect.height - window.innerHeight);
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Text fades out first (0 to 0.2)
  const textOpacity = Math.max(0, 1 - scrollProgress / 0.2);

  // Image transforms start after text fades (0.2 to 1)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));

  // Smooth interpolations - More balanced distribution
  const centerWidth = 100 - imageProgress * 80; // 100% to 20% (same as each side image)
  const sideWidth = imageProgress * 40; // 0% to 40% (20% per image, 2 images = 40%)
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + imageProgress * 100; // -100% to 0%
  const sideTranslateRight = 100 - imageProgress * 100; // 100% to 0%

  const group = (left: boolean) => (
    <div
      className="pair"
      style={{
        width: sideWidth + "%",
        opacity: sideOpacity,
        transform:
          "translateX(" +
          (left ? sideTranslateLeft : sideTranslateRight) +
          "%)",
      }}
    >
      {sideImages.slice(left ? 0 : 2, left ? 2 : 4).map((src, i) => (
        <div
          key={src}
          style={{
            transform:
              "translateY(" +
              ((i === 0) === left ? 1 : -1) * (1 - imageProgress) * 28 +
              "%)",
          }}
        >
          <Image src={src} alt="" fill unoptimized />
        </div>
      ))}
    </div>
  );
  return (
    <section ref={sectionRef} className="opening">
      <div className="pinned">
        <h1 className="sr-only">Iwan Outmani</h1>
        <div className="film">
          {group(true)}
          <div className="centerShot" style={{ width: centerWidth + "%" }}>
            <picture className="blueHour" hidden={started}>
              <source media="(max-width:700px)" srcSet="/medina/oranges.webp" />
              <img
                fetchPriority="high"
                src="/medina/courtyard.webp"
                alt="A blue courtyard in Chefchaouen, Morocco"
              />
            </picture>
            <video
              preload="none"
              style={{ opacity: started ? 1 : 0 }}
              ref={video}
              muted
              playsInline
              loop

              onPlaying={() => {
                setPlaying(true);
                setStarted(true);
              }}
              onPause={() => setPlaying(false)}
            >
              <source media="(max-width:700px)" src="/medina/walk-960.mp4" />
              <source src="/medina/walk-1920.mp4" />
              <source src="/medina/walk.webm" />
            </video>
            <div
              className="caption"
              style={{
                opacity: textOpacity,
                visibility: textOpacity ? "visible" : "hidden",
              }}
            >
              <div className="introduction">
                <em>salam, I’m</em>
                <Signature />
                <p>
                  I build software and study
                  <br />
                  how to keep it secure.
                </p>
              </div>
              <a className="explore" href="#about">
                Scroll to explore ↓
              </a>
              <button
                className="videoControl"
                aria-label={playing ? "Pause video" : "Play walk"}
                onClick={() =>
                  playing
                    ? video.current?.pause()
                    : video.current?.play().catch(() => {})
                }
              >
                {playing ? (
                  <>
                    <Pause size={14} /> Pause walk
                  </>
                ) : (
                  <>
                    <Play size={14} /> Play walk
                  </>
                )}
              </button>
            </div>
          </div>
          {group(false)}
        </div>
      </div>
    </section>
  );
}
