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
        <Button variant='outline' href='/email-password'>
          Sign Up
        </Button>
      </main>
    </div>
  );
}
