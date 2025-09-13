import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./LoginPage.module.css";
import BGmain from "../BGmain/BGmain";

const LoginPage = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const response = await axios.post("http://localhost:1337/api/auth/local", {
        identifier,
        password,
      });

      setToken(response.data.jwt);

    } catch (error) {
      console.error("An error occurred:", error.response);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/schedule", { state: { token } });
    }
  }, [token, navigate]);

  return (
    <BGmain shadowed={true}>
      <div className={styles.mainPage}>
        <div className={styles.mainContent}>
          <h1 className={styles.textH}>Вхід</h1>
          <div className={styles.containerLog}>
            <div className={styles.formStyle}>
              <div className={styles.contLabel}>
                <label><b>Логін</b></label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>

              <div className={styles.contLabel}>
                <label><b>Пароль</b></label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className={styles.contBut}>
                <button className={styles.containerButton} onClick={handleSubmit}>Увійти</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BGmain>
  );
};

export default LoginPage;
