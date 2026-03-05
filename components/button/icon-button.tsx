import React from 'react';

function IconButton({ children, onClick, title, color = "hover:text-indigo-500" }) {
    return (
        <button
            title={title}
            onClick={onClick}
            className={`
                p-1 rounded-md
                text-slate-500
                transition
                hover:bg-slate-200/60
                ${color}
            `}
        >
            {children}
        </button>
    );
}

export default IconButton;