import {useState} from "react";
import classNames from "classnames/bind";
import styles from "./tabs.module.scss";
import {TabsProps} from "../../model/component";

const cx = classNames.bind(styles);

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className={cx("tabs-container")}>
            <div className="tabs-header flex space-x-2 border-b border-gray-300 dark:border-gray-800 ml-auto mr-auto">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        className={cx(
                            "tab-button px-4 py-2 rounded-t-lg transition-colors duration-200",
                            "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700",
                            {"border-b-2 border-blue-500 font-semibold dark:border-blue-400": activeTab === index}
                        )}
                        onClick={() => setActiveTab(index)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div
                className="tabs-content bg-gray-50 mt-5 dark:bg-gray-800 dark:text-white p-5 rounded-lg shadow-md dark:shadow-lg">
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
