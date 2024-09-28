import React from "react";

export default function SplashScreen() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <h1 className="font-bold text-white">Application Is Starting...</h1>
      <h2 className="font-bold text-white">
        {localStorage.getItem("Bonjour")}
      </h2>
    </div>
  );
}
