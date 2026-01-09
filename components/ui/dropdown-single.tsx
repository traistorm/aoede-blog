import {useEffect, useRef, useState} from 'react';
import {IoChevronDown, IoChevronUp, IoClose} from 'react-icons/io5';

interface DropdownProps {
    valueField?: string;
    displayField?: string;
    options: any[];
    placeholder: string;
    errors: any;
    selectedOption: string | number | null;
    setSelectedOption: (selectedOption: any) => void;
    onChange?: (selectedOption: string) => void; // Hàm gọi khi thay đổi
    onFocus?: () => void; // Hàm gọi khi focus
    onBlur?: () => void; // Hàm gọi khi blur
}

const DropdownSingle: React.FC<DropdownProps> = ({
                                                     valueField,
                                                     displayField,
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
    const [displayOptions, setDisplayOptions] = useState<any>([...options]); // Tạo bản sao của options
    const dropdownRef = useRef<HTMLDivElement | null>(null); // Reference để kiểm tra click ra ngoài

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const handleOptionChange = (value) => {
        setSelectedOption(value[valueField]); // Cập nhật giá trị đã chọn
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
        console.log(selectedOption)
        setDisplayOptions(options.filter((option) => option[valueField] !== selectedOption));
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
                className="py-2 px-3 flex w-full h-full overflow-x-auto space-x-2 placeholder:text-gray-800 items-center justify-between"
            >
                {/* Bên trái: text */}
                <div className="flex items-center space-x-2">
                    {selectedOption ? (
                        <span className="whitespace-nowrap dark:text-white">
                            {options.find((option) => option?.[valueField] === selectedOption)?.[displayField]}
                        </span>
                    ) : (
                        <span className="text-gray-800 dark:text-gray-200">{placeholder}</span>
                    )}
                </div>

                {/* Bên phải: X + Chevron */}
                <div className="flex items-center space-x-2">

                    {/* Icon clear (X) */}
                    {selectedOption && (
                        <IoClose
                            size={25}
                            className="text-gray-500 dark:text-white cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full p-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveSelected();
                            }}
                        />
                    )}

                    {/* Chevron icon */}
                    {isOpen ? (
                        <IoChevronUp size={18} className="text-gray-500 dark:text-white transition-all"/>
                    ) : (
                        <IoChevronDown size={18} className="text-gray-500 dark:text-white transition-all"/>
                    )}
                </div>
            </button>
            <div
                className={`overflow-y-auto dark:bg-gray-200 absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
                style={{
                    transition: 'max-height 0.3s ease-in-out, opacity 0.3s ease-in-out',
                }}
            >
                {displayOptions.map((option) => (
                    <label
                        key={option[valueField]}
                        className="dark:text-black flex items-center justify-between px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleOptionChange(option)}
                    >
                        <span>{option[displayField]}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default DropdownSingle;
