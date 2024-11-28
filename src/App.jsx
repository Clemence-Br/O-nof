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
import VictoryFight from "./pages/VictoryFight.jsx";
import DefeatFight from "./pages/DefeatFight.jsx";
import BattleChoice from "./pages/BattleChoice.jsx";
import Library from "./pages/Library.jsx";
// import CustomMode from "./pages/CustomMode.jsx";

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
        <Route path="/battle_choice" element={<BattleChoice />} />
        <Route path="/library" element={<Library />} />
        {/* <Route path="/custom_mode" element={<CustomMode />} /> */}
        <Route path="/game_loop/:fightId" element={<GameLoop />} />
        <Route path="/game_loop/:fightId/victory" element={<VictoryFight />} />
        <Route path="/game_loop/:fightId/defeat" element={<DefeatFight />} />
        <Route path="/other_page" element={<OtherPage />} />
      </Routes>
    </BrowserRouter>
  );
}
