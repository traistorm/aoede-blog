import React from 'react';

interface ButtonProps {
    label: string;  // Label là text hiển thị trên button
    onClick: () => void;  // Hàm xử lý sự kiện khi click
    icon?: string;  // Icon (tuỳ chọn)
    className?: string;  // Các class tuỳ chọn để thêm vào button
    hasBackground?: boolean;  // Kiểm tra xem có nền background không
}

const Button: React.FC<ButtonProps> = ({ label, onClick, icon, className, hasBackground }) => {
    const buttonClasses = `btn d-flex align-items-center ${className || ''} 
    ${hasBackground ? 'bg-blue-600' : ''} 
    transition-colors duration-500 ease-in-out text-white rounded p-1 hover:bg-blue-500 hover:scale-105`;

    return (
        <button className={buttonClasses} onClick={onClick}>
            {icon && <i className={`${icon} me-2`}></i>} {/* Hiển thị icon nếu có */}
            {label} {/* Hiển thị label text */}
        </button>
    );
};

export default Button;
