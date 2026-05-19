import TimelineCard from "./TimelineCard";
import { items } from "./items";

export function MemoryTimeline() {
  return (
    <main className='min-h-screen'>
      <header className='mx-auto max-w-3xl px-6 pt-28 pb-20 text-center md:pt-40'>
        <p className='mb-4 font-mono text-xs uppercase tracking-[0.4em] '>
          Your collection of
        </p>
        <h1 className='font-serif text-5xl font-light leading-tight tracking-tight text-foreground md:text-7xl'>
          the things worth <em className='italic text-white'>remembering</em>
        </h1>
      </header>

      <section className='relative mx-auto max-w-5xl px-6 pb-32'>
        <div className='absolute bg-white left-6 top-0 hidden h-full w-px md:left-1/2 md:block' />
        <div className='md:relative'>
          {items.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} />
          ))}
        </div>
      </section>

      <footer className='border-t border-border py-10 text-center'>
        <p className='font-mono text-xs uppercase tracking-[0.3em]'>
          End of the memory. Click to keep adding.
        </p>
      </footer>
    </main>
  );
}
