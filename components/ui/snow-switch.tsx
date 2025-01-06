import { useState } from "react";

const SnowSwitch: React.FC = () => {
    const [isOn, setIsOn] = useState<boolean>(true);

    const toggleSwitch = () => {
        setIsOn(!isOn);
    };

    return (
        <div
            className={`relative inline-flex items-center h-8 w-16 cursor-pointer rounded-full transition-colors duration-300 ${
                isOn ? "bg-blue-500" : "bg-gray-300"
            }`}
            onClick={toggleSwitch}
        >
            {/* Snowflake effect */}
            <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-white transition-opacity duration-500 ${
                    isOn ? "opacity-100" : "opacity-0"
                }`}
            >
                ❄️
            </div>

            {/* Switch thumb */}
            <span
                className={`absolute left-1 top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                    isOn ? "translate-x-8" : "translate-x-0"
                }`}
            />
        </div>
    );
};

export default SnowSwitch;
