import React from "react";
import { Link } from "react-router-dom";
import styles from "./ProgrammingPage.module.css";
import arrowImage from "../../images/menuArrow.svg";
import BGmain from "../BGmain/BGmain";
const ProgrammingPage = () => {
  return (
    <BGmain shadowed={true}>
      <div className={styles.mainForma}>
        <div className={styles.container}>
          <div className={styles.progContent}>
            {/* Верхнє меню */}
            <div className={styles.upMenu}>
              <Link to="/learn" className={styles.backArrowContainer}>
                <img src={arrowImage} alt="arrowBTN" className={styles.backArrow} />
              </Link>
              <h2 className={styles.upMenuText}>Програмування</h2>
            </div>

            <div className={styles.mainForma}>
              <div className={styles.typeClass}>
                <h3 className={styles.subtitleForma}>Мови</h3>
                <div className={styles.typeItems}>
                  <div className={styles.typeItem} id={styles.smallItem}>
                    <p>C</p>
                  </div>
                  <div className={styles.typeItem}>
                    <p>Java</p>
                  </div>
                </div>
              </div>

              <div className={styles.formStudy}>
                <h3>Форма навчання</h3>
                <div className={styles.typeItem}>
                  <p>Онлайн</p>
                </div>
              </div>
              <div className={styles.formPrice}>
                <h3>Ціна</h3>
                <p>Індивідуальні</p>
                <div className={styles.typeItem}>
                  <p>20€ - 1,5год</p>
                </div>
                <p>
                  Групові <sup>(набір)</sup>
                </p>
                <div className={`${styles.typeItem} ${styles.bigItem}`}>
                  <p>200€ - 30год</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BGmain>
  );
};

export default ProgrammingPage;