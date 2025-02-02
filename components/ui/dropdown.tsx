import { useEffect, useRef, useState } from 'react';

interface Option {
    value: string;
    label: string;
}

interface SelectedOption {
    value?: string;
    label?: string;
}

interface DropdownProps {
    valueField?: string;
    displayField?: string;
    options?: Option[];
    placeholder?: string;
    errors?: any;
    selectedOptions?: any;
    setSelectedOptions?: React.Dispatch<React.SetStateAction<SelectedOption[]>>;
    onChange?: (selectedOptions: SelectedOption[]) => any; // Hàm gọi khi thay đổi
    onFocus?: (param: any) => any; // Hàm gọi khi focus
    onBlur?: (param: any) => any; // Hàm gọi khi blur
}

const Dropdown: React.FC<DropdownProps> = ({ valueField, displayField, options, placeholder, onChange, onFocus, onBlur, errors, selectedOptions, setSelectedOptions }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const handleOptionChange = (option: Option) => {
        setSelectedOptions((prev) => {
            const exists = prev.some((selected) => selected[displayField] === option[displayField]);
            const newSelectedOptions = exists
                ? prev.filter((selected) => selected[valueField] !== option[valueField])
                : [...prev, { [valueField]: option[valueField], [displayField]: option[displayField] }];

            if (onChange) {
                onChange(newSelectedOptions);
            }
            return newSelectedOptions;
        });
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
            if (onBlur) {
                onBlur(null);
            }
        }
    };

    const handleFocus = () => {
        if (onFocus) {
            onFocus(null);
        }
    };

    const handleRemoveSelected = (value: string) => {
        setSelectedOptions((prev) => {
            const newSelectedOptions = prev.filter((selected) => selected[valueField] !== value);
            if (onChange) {
                onChange(newSelectedOptions);
            }
            return newSelectedOptions;
        });
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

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
                className="p-3 flex w-full overflow-x-auto space-x-2 placeholder:text-gray-800"
            >
                {selectedOptions?.length > 0 ? (
                    selectedOptions.map((selected) => (
                        <div key={selected[valueField]} className="flex items-center p-1 space-x-2 bg-gray-200 rounded-md dark:bg-gray-200">
                            <div className="whitespace-nowrap dark:text-black">{selected[displayField]}</div>
                            <div
                                className="cursor-pointer"
                                onClick={() => {
                                    handleRemoveSelected(selected[valueField]);
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-4 w-4 dark:text-black">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </div>
                        </div>
                    ))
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
                    overflow: isOpen ? 'visible' : 'hidden',
                }}
            >
                {options.map((option) => (
                    <label
                        key={option[valueField]}
                        className="dark:text-black flex items-center justify-between p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleOptionChange(option)}
                    >
                        <span>{option[displayField]}</span>
                        {selectedOptions?.some((selected) => selected[valueField] === option[valueField]) && (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6 text-green-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                        )}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default Dropdown;
