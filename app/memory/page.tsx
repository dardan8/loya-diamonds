"use client";
import { useState } from "react";

export default function Page() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <div className='flex flex-col items-center justify-center w-full h-100'>
      Memory Timeline
      {loggedIn ? (
        <p>VView your memory</p>
      ) : (
        <div>
          <p>you are not logged in</p>
          <button
            className='bg-amber-900 text-white px-4 py-2 rounded'
            onClick={() => setLoggedIn(!loggedIn)}
          >
            {loggedIn ? "Logout" : "Login"}
          </button>
        </div>
      )}
    </div>
  );
}
