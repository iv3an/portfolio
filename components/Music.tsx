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
import "./player.css";
import { Play, Pause, Square, Volume2, VolumeX } from "lucide-react";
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
        src="/reflections.mp3"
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
  const [muted, mute] = useState(false);
  return (
    <section className="player" aria-label="Music player" data-on={sound}>
      <div className="deck">
        <div className="song">
          <div className="cover" aria-hidden="true" />
          <div className="credits">
            <strong>
              Reflections{" "}
              <span className="levels" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </strong>
            <small>The Neighbourhood</small>
          </div>
          <button
            onClick={() => {
              audio.current!.muted = !muted;
              mute(!muted);
            }}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            aria-label="Stop and rewind"
            onClick={() => {
              const a = audio.current!;
              a.pause();
              a.currentTime = 0;
            }}
          >
            <Square size={12} fill="currentColor" />
          </button>
          <button
            aria-label={sound ? "Pause Reflections" : "Play Reflections"}
            className="musicPlay"
            onClick={toggleSound}
          >
            {sound ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </button>
        </div>
        {soundError ? (
          <small role="status">Audio unavailable</small>
        ) : (
          <Seek audio={audio} />
        )}
      </div>
    </section>
  );
}
const clock = (v: number) =>
  Math.floor(v / 60) + ":" + String(Math.floor(v % 60)).padStart(2, "0");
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
    <div className="waveSeek">
      <span>{clock(time)}</span>
      <div className="rail">
        <div
          className="elapsed"
          style={{ width: (100 * time) / (duration || 1) + "%" }}
        />
        <input
          type="range"
          aria-label="Song position"
          aria-valuetext={clock(time)}
          max={duration || 1}
          step={0.1}
          value={time}
          disabled={!duration}
          onChange={(e) =>
            setTime((audio.current!.currentTime = e.target.valueAsNumber))
          }
        />
      </div>
      <span>{duration ? clock(duration) : "–:––"}</span>
    </div>
  );
}
