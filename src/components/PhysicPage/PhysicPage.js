import React from "react";
import { Link } from "react-router-dom";
import styles from "./PhysicPage.module.css";
import arrowImage from "../../images/menuArrow.svg";
import BGmain from "../BGmain/BGmain";
const PhysicPage = () => {
  return (
    <BGmain shadowed={true}>
      <div className={styles.mainPage}>
        <div className={styles.container}>
          <div className={styles.physicContent}>
            {/* Верхнє меню */}
            <div className={styles.upMenu}>
              <Link to="/learn" className={styles.backArrowContainer}>
                <img src={arrowImage} alt="arrowBTN" className={styles.backArrow} />
              </Link>
              <h2 className={styles.upMenuText}>Фізика</h2>
            </div>
            <div className={styles.mainForma}>
              <div className={styles.typeClass}>
                <h3 className={styles.subtitleForma}>Тип</h3>
                <div className={styles.typeItems}>
                  <div className={styles.typeItem}>
                    <p>Вища</p>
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
                <div className={styles.typeItem}>
                  <p>15€ - 15год</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BGmain>
  );
};

export default PhysicPage;
