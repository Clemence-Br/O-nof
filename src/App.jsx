import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen.jsx";
import Home from "./pages/Home.jsx";
import Settings from "./pages/Settings.jsx";
import OtherPage from "./pages/OtherPage.jsx";
import Credit from "./pages/Credit.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/main_window" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/credit" element={<Credit />} />
        <Route path="/otherpage" element={<OtherPage />} />
      </Routes>
    </BrowserRouter>
  );
}
