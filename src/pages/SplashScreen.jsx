import React, { useState, useEffect } from "react";

/**
 * SplashScreen page renders a full-screen splash screen with a loading message.
 *
 * @function SplashScreen
 * @returns {JSX.Element} The rendered SplashScreen component.
 */
export default function SplashScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(interval);
          return 100;
        }
        const diff = 100 / (5 * 2); // 5 seconds, interval runs every 500ms
        return Math.min(oldProgress + diff, 100);
      });
    }, 500);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900 flex flex-col justify-center items-center text-white p-4 transition-all duration-500">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">O'nof</h1>
      <p className="text-xl md:text-2xl mb-8">
        Le jeu qui vous fait comprendre la création de formations universitaires
      </p>

      <div className="w-1/2 h-2 bg-white rounded-full overflow-hidden">
        <div
          className="w-full h-full bg-yellow-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="mt-4 text-sm">Chargement en cours...</p>
    </div>
  );
}
