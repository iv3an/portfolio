"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Sun, Tile, Arrow } from "./Ink";

const photos = [
  {
    src: "/jersey.webp",
    label: "Chefchaouen, Morocco",
    alt: "Iwan in a red Morocco jersey in a blue courtyard in Chefchaouen",
  },
  {
    src: "/madrid.webp",
    label: "Madrid, Spain",
    alt: "Iwan in a black T-shirt in the sunlit Plaza Mayor in Madrid",
  },
];
export function Doorway() {
  const [index, setIndex] = useState(0);
  const touch = useRef<number | null>(null);
  function change(step: number) {
    setIndex((i) => (i + step + photos.length) % photos.length);
  }

  return (
    <figure
      className="scene"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}
    >
      <div
        className="print"
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const delta = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(delta) > 60) change(delta > 0 ? -1 : 1);
          touch.current = null;
        }}
      >
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className={i === index ? "postcard active" : "postcard"}
            aria-hidden={i !== index}
            fill
            sizes="(max-width: 750px) 90vw, 48vw"
            priority={i === 0}
          />
        ))}
        <Sun />
        <Tile />
        <span className="tape" aria-hidden="true" />
      </div>
      <figcaption>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => change(-1)}
        >
          <Arrow />
        </button>
        <span aria-live="polite" aria-atomic="true">
          {photos[index].label}
          <span className="sr-only">
            , photo {index + 1} of {photos.length}
          </span>
        </span>
        <button type="button" aria-label="Next photo" onClick={() => change(1)}>
          <Arrow />
        </button>
      </figcaption>
    </figure>
  );
}
