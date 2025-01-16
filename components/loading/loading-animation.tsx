import React from "react";
import styles from "./loading-animation.module.scss";
import classNames from "classnames";

const LoadingAnimation: React.FC = () => {
    return (
        <div className={styles.loadingContainer}>
            <div className={styles.loadingLine}></div>
            <div className={styles.loadingLine}></div>
            <div className={styles.loadingLine}></div>
        </div>
    );
};

export default LoadingAnimation;