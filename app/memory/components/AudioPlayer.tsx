"use client";
import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

export default function AudioPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      a.play();
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  };
  return (
    <div className='flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur'>
      <button
        onClick={toggle}
        className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#bb8375] text-background transition-transform hover:scale-105'
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? (
          <Pause className='h-5 w-5' />
        ) : (
          <Play className='h-5 w-5 translate-x-0.5' />
        )}
      </button>
      <div className='flex-1'>
        <div className='h-1 w-full overflow-hidden rounded-full bg-muted'>
          <div
            className={`h-full  transition-all ${
              playing ? "w-full duration-[30000ms]" : "w-0 duration-300"
            }`}
          />
        </div>
        <p className='mt-2 text-xs uppercase tracking-widest text-muted-foreground'>
          {playing ? "Playing" : "Tap to listen"}
        </p>
      </div>
      <audio
        ref={ref}
        src={src}
        onEnded={() => setPlaying(false)}
        preload='none'
      />
    </div>
  );
}
