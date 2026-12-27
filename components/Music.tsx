"use client";
import {
  createContext,
  useEffect,
  useContext,
  useState,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { Play, Pause } from "lucide-react";
const Music = createContext<{
  audio: RefObject<HTMLAudioElement | null>;
  sound: boolean;
  soundError: boolean;
  toggleSound: () => void;
} | null>(null);
export function useMusic() {
  const ctx = useContext(Music);
  if (!ctx) throw Error("Missing MusicProvider");
  return ctx;
}
export function MusicProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [sound, setSound] = useState(false);
  const [soundError, setError] = useState(false);
  function toggleSound() {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) {
      a.pause();
      return;
    }
    setError(false);
    a.play().catch((e) => {
      if (e.name !== "AbortError") setError(true);
    });
  }
  return (
    <Music.Provider value={{ audio, sound, toggleSound, soundError }}>
      <audio
        ref={audio}
        preload="metadata"
        src="/mrs-magic.mp3"
        onPlay={() => setSound(true)}
        onPause={() => setSound(false)}
        onEnded={() => setSound(false)}
        onError={() => {
          setError(true);
          setSound(false);
        }}
      />
      {children}
    </Music.Provider>
  );
}
export function Listening() {
  const { audio, sound, soundError, toggleSound } = useMusic();
  return (
    <div className="listening" data-playing={sound}>
      <div className="music-label">Listening to</div>
      <div className="flex items-center gap-4">
        <button
          className="record"
          type="button"
          aria-label={sound ? "Pause Mrs Magic" : "Play Mrs Magic"}
          onClick={toggleSound}
        >
          {sound ? (
            <Pause size={17} fill="currentColor" />
          ) : (
            <Play size={17} fill="currentColor" />
          )}
        </button>
        <div className="track">
          <div className="flex items-center gap-2">
            <strong>Mrs Magic</strong>
            <span>· Piano Glow</span>
            <span className="equalizer" aria-hidden="true">
              {[9, 17, 12, 19, 8].map((h, i) => (
                <i
                  key={i}
                  style={{ height: h, animationDelay: -i * 0.34 + "s" }}
                />
              ))}
            </span>
          </div>
          {soundError ? (
            <small role="status">Audio unavailable</small>
          ) : (
            <Seek audio={audio} />
          )}
        </div>
      </div>
    </div>
  );
}
function Seek({ audio }: { audio: RefObject<HTMLAudioElement | null> }) {
  const [time, setTime] = useState(0),
    [duration, setDuration] = useState(0);
  useEffect(() => {
    const a = audio.current!;
    const sync = () => {
      setTime(a.currentTime);
      setDuration(Number.isFinite(a.duration) ? a.duration : 0);
    };
    sync();
    a.addEventListener("timeupdate", sync);
    a.addEventListener("durationchange", sync);
    return () => {
      a.removeEventListener("timeupdate", sync);
      a.removeEventListener("durationchange", sync);
    };
  }, [audio]);
  return (
    <input
      type="range"
      aria-label="Song position"
      min={0}
      max={duration || 1}
      step={0.1}
      disabled={!duration}
      style={{
        backgroundImage: `linear-gradient(90deg,var(--yellow) ${(100 * time) / (duration || 1)}%,#c9d4ed 0)`,
      }}
      value={time}
      onChange={(e) => {
        setTime((audio.current!.currentTime = e.target.valueAsNumber));
      }}
    />
  );
}
