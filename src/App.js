// import React from "react";
import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import "./reset.css";


import HomePage from "./components/HomePage/HomePage";
import LearnPage from "./components/LearnPage/LearnPage";
import LoginPage from "./components/LoginPage/LoginPage";
import ProgrammingPage from "./components/ProgrammingPage/ProgrammingPage";
import MathematicPage from "./components/MathematicPage/MathematicPage";
import PhysicPage from "./components/PhysicPage/PhysicPage";
import SchedulePage from "./components/ShedulePage/SchedulePage";

import DesktopWarning from "./components/DesktopWarning";



const App = () => {
  return (
    <Router>
      <DesktopWarning />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/profile" element={<LoginPage />} />
        <Route path="/programming" element={<ProgrammingPage />} />
        <Route path="/mathematik" element={<MathematicPage />} />
        <Route path="/physic" element={<PhysicPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
      </Routes>
    </Router>
  );
};

export default App;
