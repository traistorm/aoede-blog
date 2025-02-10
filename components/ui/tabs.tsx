import {useState} from "react";
import classNames from "classnames/bind";
import styles from "./tabs.module.scss";
import {TabsProps} from "../../model/component";

const cx = classNames.bind(styles);

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className={cx("tabs-container")}>
            <div className={cx("tabs-header", '')}>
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
                {tabs[activeTab] && tabs[activeTab].component && (
                    (() => {
                        // Trả về component
                        return tabs[activeTab].component;
                    })()
                )}
            </div>
        </div>
    );
};

export default Tabs;
