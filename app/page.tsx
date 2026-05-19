import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className='flex flex-col flex-1 items-center justify-center'>
      <main className='flex flex-1 w-full max-w-3xl flex-col items-center gap-4 justify-center py-32 px-16'>
        {/* <Image
          className='dark:invert'
          src='/next.svg'
          alt='Next.js logo'
          width={100}
          height={20}
          priority
        /> */}
        <h1>LOYA</h1>
        <h1>Welcome to LOYA Diamonds</h1>
        <a
          className='inline-flex items-center justify-center rounded-full border border-[#deb2a6] px-4 py-2.5 text-sm font-semibold text-[#deb2a6] shadow-lg shadow-[#deb2a6]/30 transition hover:bg-[#deb2a6]/10'
          href='/email-password'
        >
          Sign Up
        </a>
      </main>
    </div>
  );
}
