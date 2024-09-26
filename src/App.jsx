import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SplashScreen from './SplashScreen.jsx';
import Home from './Home.jsx';
import OtherPage from './OtherPage.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if(loading) {
    return <SplashScreen />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/main_window' element={<Home/>} />
        <Route path='/otherpage' element={<OtherPage/>} />
      </Routes>
    </BrowserRouter>
  )
}
