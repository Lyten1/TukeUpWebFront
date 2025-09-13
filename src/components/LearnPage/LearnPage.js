import React from "react";
import { Link } from "react-router-dom";
import styles from "./LearnPage.module.css";

import arrowImage from "../../images/menuArrow.svg";
import BGmain from "../BGmain/BGmain";


const LearnPage = () => {
  return (
    <BGmain shadowed={true}>
      <div className={styles.mainPage}>
        <div className={styles.container}>
          <div className={styles.learnContent}>

            {/* Верхнє меню */}
            <div className={styles.upMenuLearn}>
              <Link to="/" className={styles.backArrowContainer}>
                <img src={arrowImage} alt="arrowBTN" className={styles.backArrow} />
              </Link>
              <h2 className={styles.upMenuText}>Ми</h2>
              <p className={styles.subText}>Готові Вас навчити</p>
            </div>

            {/* Секція предметів */}
            <div className={styles.subjectContainer}>
              <ul className={styles.subjectList}>
                <li className={styles.subjectItem}>
                  <Link to="/programming">Програмування</Link>
                </li>
                <li className={styles.subjectItem}>
                  <Link to="/mathematik">Математика</Link>
                </li>
                <li className={styles.subjectItem}>
                  <Link to="/physic">Фізика</Link>
                </li>
              </ul>
            </div>

            {/* Секція подачі заявки */}
            <div className={styles.learnItems}>
              <p>Подайте вашу заявку <br /> тут</p>
              <img src={arrowImage} alt="arrowBTN" className={styles.arrowDown} />
              <Link to="/profile">
                <button className={styles.studyReq}>Подати заявку</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </BGmain>
  );
};

export default LearnPage;
