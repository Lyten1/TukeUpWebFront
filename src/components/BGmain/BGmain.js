import React from "react";
import styles from "./BGmain.module.css";

const BGmain = ({ children, shadowed }) => {
    return (
        <div className={`${styles.mainPage} ${shadowed ? styles.shadowed : ""}`}>
            {children}
        </div>
    );
};

export default BGmain;

