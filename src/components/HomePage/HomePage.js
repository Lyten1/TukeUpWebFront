import React from "react";
import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";
import BGmain from "../BGmain/BGmain";

import profileBTN from "../../images/profileBTN.svg";

const HomePage = () => {
    return (
        <>
            <BGmain shadowed={false}>
                <div className={styles.mainPage}>
                    <div className={styles.container}>
                        <div className={styles.mainContent}>
                            <div className={styles.mainText}>
                                <h1>Coddu</h1>
                                <p>тут починається ваш успіх</p>
                            </div>
                            <div className={styles.mainButtons}>
                                <Link to="/learn" className={styles.studyBtn}>Навчатись</Link>
                                <Link to="/profile">
                                    <img
                                        src={profileBTN}
                                        alt="arrowBTN"
                                        className={styles.loginBtn}
                                        width={80}
                                        height={80}
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </BGmain>
        </>
    );
};

export default HomePage;