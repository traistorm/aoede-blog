import { useEffect, useRef, useState } from "react";
import { IoChevronDown, IoChevronUp, IoClose } from "react-icons/io5";

type Props = {
    options: any[];
    valueField?: string;
    displayField?: string;
    placeholder?: string;
    selectedOption: any;
    setSelectedOption: (v: any) => void;
    onOpenChange?: (open: boolean) => void;
};

export default function DropdownSingle({
                                           options,
                                           valueField = "id",
                                           displayField = "name",
                                           placeholder = "Select",
                                           selectedOption,
                                           setSelectedOption,
                                           onOpenChange,
                                       }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    const selectedItem = options.find(
        o => o[valueField] === selectedOption
    );

    const toggle = () => {
        setIsOpen(v => {
            onOpenChange?.(!v);
            return !v;
        });
    };

    const close = () => {
        setIsOpen(false);
        onOpenChange?.(false);
    };

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) {
                close();
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div ref={ref} className="relative w-full">
            {/* Trigger */}
            <button
                type="button"
                onClick={toggle}
                className="
                    w-full px-3 py-2
                    flex items-center justify-between gap-2
                    rounded-lg
                    bg-white/70 backdrop-blur-xl
                    border border-white/40
                    shadow-sm
                    text-sm
                    transition
                    hover:bg-white/80
                "
            >
                <span className={selectedItem ? "text-slate-800" : "text-slate-400"}>
                    {selectedItem
                        ? selectedItem[displayField]
                        : placeholder}
                </span>

                <div className="flex items-center gap-1">
                    {selectedOption && (
                        <IoClose
                            size={18}
                            className="text-slate-400 hover:text-rose-500 cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedOption(null);
                                close();
                            }}
                        />
                    )}
                    {isOpen ? <IoChevronUp size={16} /> : <IoChevronDown size={16} />}
                </div>
            </button>

            {/* Menu wrapper (luôn tồn tại để animation không gãy) */}
            <div className="absolute left-0 right-0 mt-2 z-[9999] pointer-events-none">
                <div
                    className={`
                        rounded-xl
                        bg-white/80 backdrop-blur-xl
                        border border-white/40
                        shadow-[0_20px_40px_rgba(0,0,0,0.15)]
                        overflow-hidden
                        transform transition-all duration-200 ease-out
                        ${isOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 -translate-y-1"
                    }
                    `}
                >
                    <ul className="max-h-60 overflow-y-auto">
                        {options.map(option => (
                            <li
                                key={option[valueField]}
                                onClick={() => {
                                    setSelectedOption(option[valueField]);
                                    close();
                                }}
                                className="
                                    px-4 py-2
                                    text-sm text-slate-700
                                    hover:bg-indigo-50
                                    cursor-pointer
                                    transition
                                "
                            >
                                {option[displayField]}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
