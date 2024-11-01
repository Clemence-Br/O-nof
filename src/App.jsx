import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen.jsx";
import Home from "./pages/Home.jsx";
import Settings from "./pages/Settings.jsx";
import Bestiary from "./pages/Bestiary.jsx";
import BestiaryDetail from "./pages/BestiaryDetail.jsx";
import Credit from "./pages/Credit.jsx";
import GameMode from "./pages/GameMode.jsx";
import OtherPage from "./pages/OtherPage.jsx";
import GameLoop from "./pages/GameLoop.jsx";
import GameLoopRandom from "./pages/GameLoopRandom.jsx";
import CustomPage from "./pages/CustomPage.jsx";

export default function App() {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 3000);

  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) {
  //   return <SplashScreen />;
  // }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/main_window" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/credit" element={<Credit />} />
        <Route path="/bestiary" element={<Bestiary />} />
        <Route path="/bestiary/:bestiaryId" element={<BestiaryDetail />} />
        <Route path="/bestiary" element={<Bestiary />} />
        <Route path="/game_mode" element={<GameMode />} />
        <Route path="/game_loop" element={<GameLoop />} />
        <Route path="/game_loop_random" element={<GameLoopRandom />} />
        <Route path="/other_page" element={<OtherPage />} />
        <Route path="/custom_page" element={<CustomPage />} />
      </Routes>
    </BrowserRouter>
  );
}
