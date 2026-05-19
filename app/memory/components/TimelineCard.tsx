"use client";

import { useEffect, useRef, useState } from "react";
import { ItemType } from "./items";
import AudioPlayer from "./AudioPlayer";
import { Quote } from "lucide-react";

export default function TimelineCard({
  item,
  index,
}: {
  item: ItemType;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative mb-20 grid md:grid-cols-2 md:gap-12 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div
        className={`pl-10 md:pl-0 ${isLeft ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}
      >
        <span className='absolute left-[0.6rem] top-2 h-4 w-4 rounded-full border-2 bg-white md:left-1/2 md:-translate-x-1/2' />
        <p className='mb-2 font-mono text-xs uppercase tracking-[0.2em] ]'>
          {item.date}
        </p>
        <h3 className='mb-4 text-2xl'>{item.title}</h3>

        <div
          className='overflow-hidden rounded-3xl border border-[#bb8375]'
          style={{ background: "var(--gradient-card)" }}
        >
          {item.kind === "photo" && (
            <img
              src={item.src}
              alt={item.title}
              loading='lazy'
              width={1280}
              height={896}
              className='aspect-[4/3] w-full object-cover'
            />
          )}
          {item.kind === "video" && (
            <video
              src={item.src}
              controls
              playsInline
              preload='metadata'
              className='aspect-video w-full bg-black'
            />
          )}
          {item.kind === "audio" && (
            <div className='p-6'>
              <AudioPlayer src={item.src} />
            </div>
          )}
          {item.kind === "quote" && (
            <div className='p-8 md:p-10'>
              <Quote className='mb-4 h-8 w-8 opacity-60' />
              <p className='font-serif text-xl italic leading-relaxed text-foreground md:text-2xl'>
                {item.text}
              </p>
              <p className='mt-4 font-mono text-xs uppercase '>{item.author}</p>
            </div>
          )}
          {item.kind !== "quote" && (
            <p className='p-5 text-sm leading-relaxed'>
              {"caption" in item ? item.caption : ""}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
