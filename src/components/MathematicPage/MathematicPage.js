import React from "react";
import { Link } from "react-router-dom";
import styles from "./MathematicPage.module.css";

import arrowImage from "../../images/menuArrow.svg";
import BGmain from "../BGmain/BGmain";

const MathematicPage = () => {
  return (
    <BGmain shadowed={true}>
      <div className={styles.mainForma}>
        <div className={styles.container}>
          <div className={styles.mathContent}>

            {/* Верхнє меню */}
            <div className={styles.upMenu}>
              <Link to="/learn" className={styles.backArrowContainer}>
                <img src={arrowImage} alt="arrowBTN" className={styles.backArrow} />
              </Link>
              <h2 className={styles.upMenuText}>Математика</h2>
            </div>

            <div className={styles.mainForma}>
              <div className={styles.typeClass}>
                <h3 className={styles.subtitleForma}>Тип</h3>
                <div className={styles.typeItems}>
                  <div className={styles.typeItem}>
                    <p>Класична</p>
                  </div>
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

export default MathematicPage;
