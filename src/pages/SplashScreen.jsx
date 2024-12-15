import React from "react";

/**
 * SplashScreen component renders a full-screen splash screen with a loading message.
 *
 * @returns {JSX.Element} The rendered SplashScreen component.
 */
export default function SplashScreen() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <h1 className="font-bold text-white">Application Is Starting...</h1>
    </div>
  );
}
