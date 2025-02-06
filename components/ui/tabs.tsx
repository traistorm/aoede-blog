import { useState } from "react";
import classNames from "classnames/bind";
import styles from "./tabs.module.scss";

const cx = classNames.bind(styles);

const Tabs = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className={cx("tabs-container")}>
            <div className={cx("tabs-header")}>
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        className={cx("tab-button", { active: activeTab === index })}
                        onClick={() => setActiveTab(index)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className={cx("tabs-content")}>
                {tabs[activeTab] && <div>{tabs[activeTab].component}</div>}
            </div>
        </div>
    );
};

export default Tabs;