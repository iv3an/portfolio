"use client";

// Arrival Palace Scroll, adapted for Iwan's Chefchaouen opening.
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { profile, projects } from "@/content";
import { Signature } from "@/components/Handwriting";
import { Tile } from "@/components/Ink";
import { useMusic } from "../Music";
import { Doorway } from "@/components/Doorway";
import "@fontsource-variable/albert-sans";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./arrival-palace-scroll.css";

type Beat = {
  enter: readonly [number, number];
  exit: readonly [number, number];
};

const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 3] as const;
const BEATS = {
  title: { enter: SHOWN, exit: [0.09, 0.23] },
  noteNumber: { enter: [0.31, 0.4], exit: [0.56, 0.65] },
  noteText: { enter: [0.36, 0.45], exit: [0.56, 0.65] },
  kicker2: { enter: [0.71, 0.79], exit: NEVER },
  title2: { enter: [0.74, 0.83], exit: NEVER },
  cta: { enter: [0.78, 0.87], exit: NEVER },
} satisfies Record<string, Beat>;

type Name = keyof typeof BEATS;

/** Frames a second in the film; seeks are asked for in whole frames. */
const FRAME_RATE = 24;
/** Seconds into the take where the camera is held: a frame short of the end,
    because seeking onto the very last one fires `ended`, and some browsers
    then show the first. */
const HALT = 7.89;

const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.18, 0.12],
  [0.32, 1.2],
  [0.44, 3.1],
  [0.56, 4.75],
  [0.74, 7.6],
  [0.95, HALT],
];
/** Where the film is held and the zoom takes over. */
const FILM_END = TRAVEL[TRAVEL.length - 1][0];

const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push(
      (TRAVEL[i + 1][1] - TRAVEL[i][1]) / (TRAVEL[i + 1][0] - TRAVEL[i][0]),
    );
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1)
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const q = a * a + b * b;
    if (q > 9) {
      const t = 3 / Math.sqrt(q);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return m;
})();

/** The film second for a share of the drive. */
const filmTime = (p: number) => {
  if (p >= FILM_END) return HALT;
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1][0]) i += 1;
  const [x0, y0] = TRAVEL[i];
  const [x1, y1] = TRAVEL[i + 1];
  const h = x1 - x0;
  const t = Math.min(1, Math.max(0, (p - x0) / h));
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * y0 +
    (t3 - 2 * t2 + t) * h * TANGENTS[i] +
    (-2 * t3 + 3 * t2) * y1 +
    (t3 - t2) * h * TANGENTS[i + 1]
  );
};

/** How far the last frame has grown by the time it has left the window, and
    how many pixels it lifts on the way. About a third of it happens while
    the frame still fills the screen, the rest while the page below is
    already coming up over it and hiding the lower half, where the take's own
    resolution would first begin to show. */
const ZOOM = 0.055;
const HUB = 4;

const DUSK: (Beat & { coverage: number })[] = [
  { enter: [0.2, 0.36], exit: [0.58, 0.67], coverage: 0.42 },
  { enter: [0.63, 0.78], exit: NEVER, coverage: 0.36 },
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

/** Slow at the end, the way a thing settling into place stops. */
const arrive = (t: number) =>
  t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3);
/** Slow at the start, the way a thing leaving picks up. */
const walk = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** The zoom starts at a pace and slows to a quarter of it, but never to
    nothing: a picture that stops growing while it is still on screen reads
    as a video that has ended, and this one is meant to still be moving when
    it is gone. */
const driveOn = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * (1.6 - 0.6 * t));

const GRAIN = { bright: 0.034, dark: 0.056, tile: 256 };

/** One tile of white noise: every pixel independently light or dark, each at
    its own small opacity. Drawn once; the page repeats it. */
const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(
      Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255,
    );
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

export function ArrivalPalaceScroll() {
  // Render the same static first frame on the server and during hydration.
  const [calm, setCalm] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [albumOpen, setAlbumOpen] = useState(false);
  const album = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const blende = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});
  const { sound, soundError, toggleSound } = useMusic();
  const lane = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    [],
  );

  useEffect(() => {
    if (calm) setVideoReady(false);
  }, [calm]);
  useEffect(() => {
    if (albumOpen) album.current?.showModal();
  }, [albumOpen]);

  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = GRAIN.tile / (window.devicePixelRatio || 1);
    el.style.backgroundImage = `url(${tile})`;
    el.style.backgroundSize = `${side}px ${side}px`;
  }, []);

  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;
    const v = film.current;

    let kicked = false;
    const wake = () => {
      if (kicked || !v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      const run = v.play();
      if (!run) return;
      run
        .then(() => {
          kicked = true;
          v.pause();
        })
        .catch(() => {});
    };
    wake();
    window.addEventListener("touchend", wake, { passive: true });
    window.addEventListener("pointerup", wake, { passive: true });

    const pointer = { x: 0, y: 0, shown: false };
    const remember = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.shown = true;
    };
    const forget = () => {
      pointer.shown = false;
    };
    window.addEventListener("pointermove", remember, { passive: true });
    window.addEventListener("pointerleave", forget);

    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (el: HTMLElement, property: string, value: string) => {
      let alt = last.get(el);
      if (!alt) last.set(el, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      el.style.setProperty(property, value);
    };

    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const t = BEATS[name];
      const enter = arrive(clamp((p - t.enter[0]) / (t.enter[1] - t.enter[0])));
      const exit = walk(clamp((p - t.exit[0]) / (t.exit[1] - t.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 3 + exit * 1.5;
      write(target, "opacity", visibility.toFixed(3));
      write(
        target,
        "transform",
        `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`,
      );
      // No filter at all once a piece is sharp: a blur of nothing is still
      // a filter the browser has to apply.
      write(
        target,
        "filter",
        blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`,
      );
      write(target, "visibility", visibility < 0.002 ? "hidden" : "visible");
    };

    let frame = 0;
    let running = false;
    let erst = true;
    let actual = 0;
    let angle = 0;
    let lastZoom = "";
    let zoomActual = 0;
    let lastTime = 0;
    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.pow(1 - 0.12, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;
      const ctaRect = cta.current?.getBoundingClientRect();

      const range = Math.max(1, r.height - high);
      const goal = clamp(-r.top / range);
      // A page reloaded halfway down starts where it is, not at the top.
      if (erst) {
        actual = goal;
        erst = false;
      }
      actual += (goal - actual) * follow;
      if (Math.abs(goal - actual) < 0.0004) actual = goal;
      const p = actual;

      const time = filmTime(p);
      const imageTime = Math.min(
        (Math.floor(time * FRAME_RATE) + 0.5) / FRAME_RATE,
        HALT,
      );

      if (v) {
        if (
          v.readyState >= 1 &&
          !v.seeking &&
          Math.abs(v.currentTime - imageTime) > 0.03
        ) {
          v.currentTime = imageTime;
        }
        const zoomTarget = clamp(
          (-r.top - FILM_END * range) / ((1 - FILM_END) * range + high),
        );
        zoomActual += (zoomTarget - zoomActual) * follow;
        if (Math.abs(zoomTarget - zoomActual) < 0.0004) zoomActual = zoomTarget;
        const z = driveOn(zoomActual);
        const size = `translate3d(0, ${(-HUB * z).toFixed(2)}px, 0) scale(${(1 + ZOOM * z).toFixed(4)})`;
        if (size !== lastZoom) {
          v.style.transform = size;
          lastZoom = size;
        }
      }

      for (const name of Object.keys(BEATS) as Name[]) set(name, p);
      const arch = walk(clamp((p - 0.16) / 0.16));
      const hills = walk(clamp((p - 0.58) / 0.15));
      write(image, "--arch", (1 - arch).toFixed(4));
      write(image, "--zoom", (1 + 0.65 * walk(clamp(p / 0.36))).toFixed(4));
      write(image, "--hills", hills.toFixed(4));
      write(
        image,
        "--rise",
        (1 + 0.13 * walk(clamp((p - 0.56) / 0.44))).toFixed(4),
      );
      write(image, "--progress", p.toFixed(4));
      const dark = blende.current;
      if (dark) {
        let coverage = 0;
        for (const d of DUSK) {
          const enter = walk(
            clamp((p - d.enter[0]) / (d.enter[1] - d.enter[0])),
          );
          const exit = walk(clamp((p - d.exit[0]) / (d.exit[1] - d.exit[0])));
          coverage = Math.max(coverage, enter * (1 - exit) * d.coverage);
        }
        write(dark, "opacity", coverage.toFixed(3));
      }

      const arrowEl = arrow.current;
      if (arrowEl && ctaRect && ctaRect.width > 0) {
        let target = 0;
        if (pointer.shown) {
          const dx = pointer.x - (ctaRect.left + ctaRect.width / 2);
          const dy = pointer.y - (ctaRect.top + ctaRect.height / 2);
          const nah = 1 - clamp((Math.hypot(dx, dy) - ctaRect.width / 2) / 340);
          target = nah > 0 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
          target *= nah;
        }
        let travel = target - angle;
        while (travel > 180) travel -= 360;
        while (travel < -180) travel += 360;
        angle += travel * 0.1;
        write(arrowEl, "transform", `rotate(${angle.toFixed(2)}deg)`);
      }
    };
    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    let inImage = false;
    const awake = new IntersectionObserver(
      ([entry]) => {
        inImage = !!entry?.isIntersecting;
        if (inImage) start();
        else pause();
      },
      { rootMargin: "35% 0px" },
    );
    awake.observe(el);

    return () => {
      awake.disconnect();
      for (const node of Object.values(parts.current))
        node?.removeAttribute("style");
      image.removeAttribute("style");
      blende.current?.removeAttribute("style");
      arrow.current?.removeAttribute("style");
      pause();
      window.removeEventListener("pointermove", remember);
      window.removeEventListener("pointerleave", forget);
      window.removeEventListener("touchend", wake);
      window.removeEventListener("pointerup", wake);
    };
  }, [calm]);

  return (
    <section
      className="arrival-palace-scroll"
      aria-label="Introduction"
      ref={segment}
    >
      <div className="aps-frame" ref={frameBox}>
        <div aria-hidden="true" className="aps-landscape">
          {!calm && (
            <video
              className={videoReady ? "aps-film ready" : "aps-film"}
              ref={film}
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              onLoadedData={() => setVideoReady(true)}
              onError={() => setVideoReady(false)}
            >
              <source
                src="/medina/walk-1920.mp4"
                media="(min-width: 1000px)"
                type="video/mp4"
              />
              <source src="/medina/walk-960.mp4" type="video/mp4" />
              <source src="/medina/walk.webm" type="video/webm" />
            </video>
          )}
          <img
            className="aps-arch"
            src="/medina/arch.jpg"
            fetchPriority="high"
            alt=""
          />
          {!calm && (
            <img
              className="aps-hills"
              src="/medina/rif.jpg"
              fetchPriority="low"
              alt=""
            />
          )}
          <div className="aps-veil" />
          <div className="aps-dusk" ref={blende} />
          <div className="aps-grain" ref={grain} />
        </div>
        <header className="aps-nav">
          <a className="brand" href="#top" aria-label="Iwan home">
            <Tile />
            iwan.
          </a>
          <nav aria-label="Portfolio">
            <a href="#about">About</a>
            {projects.length > 0 && <a href="#work">Work</a>}
            <a href="#contact">Contact</a>
          </nav>
          <button
            type="button"
            className="aps-sound"
            aria-label="Mrs Magic music"
            aria-pressed={sound}
            onClick={toggleSound}
            disabled={soundError}
          >
            {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
            <span>
              {soundError
                ? "Sound unavailable"
                : sound
                  ? "Music on"
                  : "Music off"}
            </span>
          </button>
        </header>
        <div className="aps-opening" ref={hold("title")}>
          <p className="salam">salam, I’m</p>
          <h1>
            <span className="sr-only">{profile.name}</span>
            <Signature />
          </h1>
          <p className="aps-lead">{profile.intro}</p>
        </div>
        <div className="aps-story">
          <p ref={hold("noteNumber")}>{profile.journey[0]}</p>
          <p ref={hold("noteText")}>
            <em>{profile.journey[1]}</em>
          </p>
        </div>
        <div className="aps-story aps-close">
          <p ref={hold("kicker2")} className="aps-small">
            {profile.education}
          </p>
          <p ref={hold("title2")}>
            <em>{profile.focus}</em>
          </p>
          <div ref={hold("cta")}>
            <a
              href={projects.length ? "#work" : "#about"}
              className="aps-cta"
              ref={cta}
              aria-label={projects.length ? "Explore my work" : "About me"}
            >
              <svg
                className="aps-ring"
                viewBox="0 0 132 132"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id={`aps-${lane}`}
                    d="M66 14a52 52 0 1 1-.1 0"
                    fill="none"
                  />
                </defs>
                <text>
                  <textPath
                    href={`#aps-${lane}`}
                    textLength="326.7"
                    lengthAdjust="spacing"
                  >
                    {projects.length
                      ? "SEE MY WORK · SEE MY WORK · "
                      : "ABOUT ME · ABOUT ME · "}
                  </textPath>
                </text>
              </svg>
              <span ref={arrow} aria-hidden="true">
                <ArrowRight size={29} strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>
        <div className="aps-foot">
          <a href="#about">
            <ArrowDown size={20} strokeWidth={1.6} />
            <span>Scroll to explore</span>
          </a>
          <button
            type="button"
            aria-label="Me, elsewhere — open two photos"
            aria-haspopup="dialog"
            onClick={() => setAlbumOpen(true)}
          >
            <span className="mini-photos" aria-hidden="true">
              <img alt="" src="/jersey.webp" />
              <img alt="" src="/madrid.webp" />
            </span>
            <span>Me, elsewhere</span>
            <ArrowUpRight size={18} />
          </button>
        </div>
        <div className="aps-progress" aria-hidden="true" />
      </div>
      {albumOpen && (
        <dialog
          ref={album}
          className="aps-album"
          aria-label="Me, elsewhere"
          onClose={() => setAlbumOpen(false)}
          onClick={(e) => {
            if (e.target === album.current) album.current?.close();
          }}
        >
          <motion.div
            initial={calm ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <button
              className="aps-dismiss"
              type="button"
              aria-label="Close album"
              onClick={() => album.current?.close()}
            >
              <X />
            </button>
            <Doorway />
          </motion.div>
        </dialog>
      )}
    </section>
  );
}

export default ArrivalPalaceScroll;
