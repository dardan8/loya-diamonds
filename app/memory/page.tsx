"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MemoryTimeline } from "./components/MemoryTimeline";

export default function Page() {
  const [loggedIn, setLoggedIn] = useState(true);
  return (
    <div className='flex flex-col items-center justify-center w-full min-h-screen bg-[#deb2a6] text-[#201714]'>
      {loggedIn ? (
        <MemoryTimeline />
      ) : (
        <div className='flex flex-col gap-6 items-center'>
          <h1 className='scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance'>
            Welome to LOYA
          </h1>
          <p>Start your memory page now. Please sign up below.</p>
          <Button
            className='bg-white text-black px-4 py-2 rounded'
            onClick={() => setLoggedIn(!loggedIn)}
          >
            {loggedIn ? "Logout" : "Login"}
          </Button>
        </div>
      )}
    </div>
  );
}
