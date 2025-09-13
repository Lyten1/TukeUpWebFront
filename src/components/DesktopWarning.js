import React, { useState, useEffect } from "react";
import HomePage from "../images/HomePage.png";

const DesktopWarning = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024); // 1024px - планшети/ПК

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.matchMedia("(max-width: 1024px)").matches);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isMobile) {
    return (
      <div className="home-pagePK">
        <div className="containerPK">
          <div className="home-content">
            <div className="home-text">
              <h1>Coddu</h1>
              <p>Вибачте за незручності, зараз доступна лише мобільна версія</p>
            </div>
            <div className="home-img">
              <img src={HomePage} alt="HomePage" width={416} height={416} />

            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default DesktopWarning;
