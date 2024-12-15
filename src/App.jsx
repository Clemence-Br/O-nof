import React, { useEffect, useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen.jsx";
import Home from "./pages/Home.jsx";
import Settings from "./pages/Settings.jsx";
import Bestiary from "./pages/Bestiary.jsx";
import Credit from "./pages/Credit.jsx";
import GameMode from "./pages/GameMode.jsx";
import OtherPage from "./pages/OtherPage.jsx";
import GameLoop from "./pages/GameLoop.jsx";
import VictoryFight from "./pages/VictoryFight.jsx";
import DefeatFight from "./pages/DefeatFight.jsx";
import BattleChoice from "./pages/BattleChoice.jsx";
import Library from "./pages/Library.jsx";

/**
 * The main application component that sets up the routing for the app.
 *
 * @returns {JSX.Element} The rendered component.
 *
 *
 * @remarks
 * This component uses `HashRouter` from `react-router-dom` to handle routing.
 * The routes are defined using the `Routes` and `Route` components.
 *
 * @route / - Renders the `Home` component.
 * @route /settings - Renders the `Settings` component.
 * @route /credit - Renders the `Credit` component.
 * @route /bestiary - Renders the `Bestiary` component.
 * @route /bestiary/:bestiaryId - Renders the `BestiaryDetail` component.
 * @route /game_mode - Renders the `GameMode` component.
 * @route /battle_choice - Renders the `BattleChoice` component.
 * @route /library - Renders the `Library` component.
 * @route /game_loop/:fightId - Renders the `GameLoop` component.
 * @route /game_loop/:fightId/victory - Renders the `VictoryFight` component.
 * @route /game_loop/:fightId/defeat - Renders the `DefeatFight` component.
 * @route /other_page - Renders the `OtherPage` component.
 */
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
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/credit" element={<Credit />} />
        <Route path="/bestiary" element={<Bestiary />} />
        <Route path="/game_mode" element={<GameMode />} />
        <Route path="/battle_choice" element={<BattleChoice />} />
        <Route path="/library" element={<Library />} />
        <Route path="/game_loop/:fightId" element={<GameLoop />} />
        <Route path="/game_loop/:fightId/victory" element={<VictoryFight />} />
        <Route path="/game_loop/:fightId/defeat" element={<DefeatFight />} />
        <Route path="/other_page" element={<OtherPage />} />
      </Routes>
    </HashRouter>
  );
}
