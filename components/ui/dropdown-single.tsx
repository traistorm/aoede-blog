import { useEffect, useRef, useState } from 'react';

interface Option {
    value: string;
    label: string;
}

interface DropdownProps {
    options: Option[];
    placeholder: string;
    errors: any;
    selectedOption: string | null;
    setSelectedOption: (selectedOption: string | null) => void;
    onChange?: (selectedOption: string) => void; // Hàm gọi khi thay đổi
    onFocus?: () => void; // Hàm gọi khi focus
    onBlur?: () => void; // Hàm gọi khi blur
}

const DropdownSingle: React.FC<DropdownProps> = ({
                                                     options,
                                                     placeholder,
                                                     onChange,
                                                     onFocus,
                                                     onBlur,
                                                     errors,
                                                     selectedOption,
                                                     setSelectedOption
                                                 }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [displayOptions, setDisplayOptions] = useState<Option[]>([...options]); // Tạo bản sao của options
    const dropdownRef = useRef<HTMLDivElement | null>(null); // Reference để kiểm tra click ra ngoài

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const handleOptionChange = (value: string) => {
        setSelectedOption(value); // Cập nhật giá trị đã chọn
        setIsOpen(false); // Đóng dropdown

        // Gọi onChange nếu có
        if (onChange) {
            onChange(value);
        }
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
            if (onBlur) {
                onBlur();
            }
        }
    };

    const handleFocus = () => {
        if (onFocus) {
            onFocus();
        }
    };

    const handleRemoveSelected = () => {
        setSelectedOption(null); // Xóa lựa chọn đã chọn
        if (onChange) {
            onChange(null as any); // Gọi onChange với null
        }
    };

    useEffect(() => {
        // Thêm sự kiện click để kiểm tra click ra ngoài
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            // Xóa sự kiện khi component unmount
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        // Cập nhật lại displayOptions mỗi khi selectedOption thay đổi
        setDisplayOptions(options.filter((option) => option.value !== selectedOption));
    }, [selectedOption, options]);

    return (
        <div
            className={`relative w-full border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                errors?.categories
                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
            }`}
            ref={dropdownRef}
        >
            <button
                onClick={toggleDropdown}
                onFocus={handleFocus}
                className="p-3 flex w-full h-full overflow-x-auto space-x-2 placeholder:text-gray-800"
            >
                {selectedOption ? (
                    <div className="flex items-center rounded-md w-full">
                        <div className="whitespace-nowrap dark:text-white">
                            {options.find((option) => option.value === selectedOption)?.label}
                        </div>
                        <div className="cursor-pointer w-full">
                            <div className="flex justify-end">
                                <div
                                    onClick={handleRemoveSelected}
                                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="h-4 w-4 dark:text-white"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18 18 6M6 6l12 12"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <span className="text-gray-800 dark:text-gray-200">{placeholder}</span>
                )}
            </button>
            <div
                className={`dark:bg-gray-200 absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
                style={{
                    transition: 'max-height 0.3s ease-in-out, opacity 0.3s ease-in-out',
                    overflow: isOpen ? 'visible' : 'hidden'
                }}
            >
                {displayOptions.map((option) => (
                    <label
                        key={option.value}
                        className="dark:text-black flex items-center justify-between p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleOptionChange(option.value)}
                    >
                        <span>{option.label}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default DropdownSingle;
