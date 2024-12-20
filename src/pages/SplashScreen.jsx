import React, { useState, useEffect } from "react";

/**
 * SplashScreen page renders a full-screen splash screen
 *
 * @function SplashScreen
 * @returns {JSX.Element} The rendered SplashScreen component.
 */
export default function SplashScreen() {
  return (
    <div className="min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900 flex flex-col justify-center items-center text-white p-4 transition-all duration-500">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">O'nof</h1>
      <p className="text-xl md:text-2xl mb-8">
        Le jeu qui vous fait comprendre la création de formations universitaires
      </p>
    </div>
  );
}
