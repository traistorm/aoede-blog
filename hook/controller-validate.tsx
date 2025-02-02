import { ReactElement, useCallback } from "react";

interface ControllerValidateProps {
    name?: string; // Tên trường
    type?: string; // Loại trường (ví dụ: 'antd-date-picker')
    rules?: Record<string, any>; // Các quy tắc validation
    register?: any; // Hàm register từ react-hook-form
    render?: (props: any) => ReactElement; // Component được render
    onChangeCallBack?: (...args: any[]) => void; // Hàm callback khi thay đổi giá trị
    dependencies?: any[]; // Mảng dependencies để theo dõi thay vì chỉ value, onChange, onBlur, onFocus
}

const ControllerValidate = ({
                                name,
                                type,
                                rules,
                                register,
                                render: Component,
                                onChangeCallBack,
                                dependencies = [],
                            }: ControllerValidateProps) => {
    const { value, onChange, onBlur, onFocus } = register(name, type, rules);

    const handleOnChange = (val) => {
        if (type === "antd-date-picker") {
            const dateLong = val ? val.valueOf() : "";
            onChange({ target: { value: dateLong } });
        } else {
            onChange({ target: { value: val } });
        }
        if (onChangeCallBack) onChangeCallBack(val);
    };

    // Sử dụng useCallback với mảng dependencies từ prop
    const memoizedRender = useCallback(
        (props) => (
            <Component
                {...props}
                type={type}
                value={value}
                onChange={handleOnChange}
                onFocus={(val) => onFocus({ target: { value: val } })}
                onBlur={(val) => onBlur({ target: { value: val } })}
            />
        ),
        [...dependencies] // Bao gồm cả các dependencies nhận từ prop
    );

    return memoizedRender({
        value,
        onChange: handleOnChange,
        onFocus: (val) => onFocus({ target: { value: val } }),
        onBlur: (val) => onBlur({ target: { value: val } }),
    });
};

export default ControllerValidate;