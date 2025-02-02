import React from 'react';

interface ButtonProps {
    label: string;  // Label hiển thị trên button
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;  // Hàm xử lý click
    icon?: string;  // Icon (tuỳ chọn)
    className?: string;  // Các class tuỳ chỉnh
    hasBackground?: boolean;  // Kiểm tra có nền không
    type?: 'primary' | 'secondary' | 'danger' | 'success'; // Loại button để thay đổi màu nền
}

const Button: React.FC<ButtonProps> = ({ label, onClick, icon, className, hasBackground, type = 'primary' }) => {
    // Xác định màu nền theo type
    const typeClasses = {
        primary: 'bg-blue-600 hover:bg-blue-500',
        secondary: 'bg-gray-600 hover:bg-gray-500',
        danger: 'bg-red-600 hover:bg-red-500',
        success: 'bg-green-600 hover:bg-green-500',
    };

    const buttonClasses = `btn d-flex align-items-center ${className || ''} 
    ${hasBackground ? typeClasses[type] : ''} 
    transition duration-200 ease-in-out text-white rounded pl-3 pr-3 p-1 hover:scale-105`;

    return (
        <button className={buttonClasses} onClick={onClick}>
            {icon && <i className={`${icon} me-2`}></i>} {/* Hiển thị icon nếu có */}
            {label} {/* Hiển thị label text */}
        </button>
    );
};

export default Button;