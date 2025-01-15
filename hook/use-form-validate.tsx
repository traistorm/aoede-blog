import {useEffect, useState} from 'react';
import {useTranslation} from "react-i18next";

type InputType = 'input' | 'input-react-quill' | 'react-select' | 'dropdown' | 'image';
type Rule = {
    required?: boolean;

    minLength?: number;

    maxLength?: number;

    pattern?: any;

    matchFieldRecheck?: any; // when change this field, recheck the field must match (Change password new  => recheck password new re)

    notMatchFieldRecheck?: any;

    notMatchFieldRecheckSelf?: any; // Check chinh no voi truong khac

    matchFieldValue?: any; // For repeat password new = password new
};

const useFormValidate = (initialData) => {
    const { t, i18n } = useTranslation('translation');
    const [types, setTypes] = useState(initialData.types);
    const [values, setValues] = useState(initialData.value);
    const [fields, setFields] = useState(initialData.fields);
    const [errors, setErrors] = useState(initialData.errors);
    const [rulesData, setRulesData] = useState(initialData.rules);
    const [isFirstFocus, setIsFirstFocus] = useState({});
    const [isReloading, setIsReloading] = useState(false);
    //console.log(t('form.requiredField'))
    const validate = (name, value, rules) => {
        const newErrors = { ...errors };
        // Kiểm tra điều kiện required
        if (types[name] === "input-react-quill") {
            if (rules.required && value === "<p><br></p>") {
                newErrors[name] = t('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else if (types[name] === "dropdown") {
            if (rules.required && Array.isArray(value) && value.length === 0) {
                newErrors[name] = t('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else {
            if (rules.required && !value) {
                newErrors[name] = t('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        }
        if (newErrors[name] == null) {
            if (rules.minLength && value.length < rules.minLength) {
                newErrors[name] = t('form.minLength').replace("${variable}", rules.minLength);
            } else if (rules.maxLength && value.length > rules.maxLength) {
                newErrors[name] = t('form.maxLength').replace("${variable}", rules.maxLength);
            } else if (rules.pattern?.value && !rules.pattern?.value.test(value)) {
                if (rules.pattern?.isTranslate) {
                    newErrors[name] = t(rules.pattern.message);
                } else {
                    newErrors[name] = rules.pattern.message;
                }
            } else if (rules.matchFieldValue?.fieldName) {
                if ((values[rules.matchFieldValue?.fieldName] != null || values[rules.matchFieldValue?.fieldName] != undefined)
                    && values[rules.matchFieldValue?.fieldName] != value) {
                    newErrors[name] = t(rules.matchFieldValue.message);
                } else {
                    delete newErrors[name];
                }
            } else if (rules.matchFieldRecheck?.fieldName && value != values[rules.matchFieldRecheck?.fieldName]) {
                newErrors[rules.matchFieldRecheck?.fieldName] = t(rules.matchFieldRecheck.message);
            } else if (rules.notMatchFieldRecheck?.fieldName && value == values[rules.notMatchFieldRecheck?.fieldName]) {
                newErrors[rules.notMatchFieldRecheck?.fieldName] = t(rules.notMatchFieldRecheck.message);
                /*if (value == values[rules.notMatchFieldRecheck?.fieldName]) {
                    newErrors[rules.notMatchFieldRecheck?.fieldName] = t(rules.notMatchFieldRecheck.message);
                } else {
                    delete newErrors[rules.notMatchFieldRecheck?.fieldName];
                }*/
            } else if (rules.notMatchFieldRecheckSelf?.fieldName && value == values[rules.notMatchFieldRecheckSelf?.fieldName]) {
                newErrors[rules.notMatchFieldRecheckSelf?.fieldName] = t(rules.notMatchFieldRecheckSelf.message);
               /* if (value == values[rules.notMatchFieldRecheckSelf?.fieldName]) {
                    newErrors[rules.notMatchFieldRecheckSelf?.fieldName] = t(rules.notMatchFieldRecheckSelf.message);
                } else {
                    delete newErrors[rules.notMatchFieldRecheckSelf?.fieldName];
                }*/
            } else {
                delete newErrors[name];
                if (rules.matchFieldRecheck?.fieldName) {
                    delete newErrors[rules.matchFieldRecheck?.fieldName];
                }
                if (rules.notMatchFieldRecheck?.fieldName) {
                    delete newErrors[rules.notMatchFieldRecheck?.fieldName];
                }
                if (rules.notMatchFieldRecheckSelf?.fieldName) {
                    delete newErrors[rules.notMatchFieldRecheckSelf?.fieldName];
                }
            }
        }
        // Kiểm tra điều kiện maxLength
        setErrors(newErrors);
    };

    useEffect(() => {
        if (isReloading) {
            // Khi trạng thái reload form đang là true, bạn có thể đảm bảo không validate
            setErrors({}); // Xóa lỗi trước khi reload
            setIsReloading(false);
        }
    }, [isReloading]);

    const register = (name, type: InputType, rules: Rule) => ({
        name,
        value: values[name] || '',
        onChange: (e) => {
            const value = e.target.value;

            setTypes({
                ...types,
                [name]: type
            })

            setValues({
                ...values,
                [name]: value,
            });

            setRulesData({
                ...rulesData,
                [name]: rules
            })

            if (isFirstFocus[name] || type === 'image') {
                validate(name, value, rules);
            }

            if (!isFirstFocus[name]) {
                setIsFirstFocus((prev) => ({ ...prev, [name]: true }));
                if (types[name] === "dropdown") {
                    validate(name, values[name], rules);
                }
            }
        },
        onFocus: (event) => {
            /*if (!isFirstFocus[name]) {
                setIsFirstFocus((prev) => ({ ...prev, [name]: true }));
                if (types[name] === "dropdown") {
                    validate(name, values[name], rules);
                }
            }*/
        },
        onBlur: (event) => {
            if (isFirstFocus[name]) {
                validate(name, values[name], rules);
            }
        },
    });

    const handleSubmit = (callback) => (e) => {
        e.preventDefault();
        const newErrors = {};

        Object.keys(values).forEach((key) => {
            validate(key, values[key], errors[key] || {});
        });

        if (Object.keys(newErrors).length === 0) {
            callback(values);
        } else {
            setErrors(newErrors);
        }
    };
    const isValid = () => {
        // Giả định rằng `rulesData` và `types` đã được khai báo và chứa dữ liệu hợp lệ
        for (let key of fields) {
            // Kiểm tra điều kiện required
            if (types[key] === "input-react-quill") {
                if (rulesData[key]?.required && values[key] === "<p><br></p>") {
                    return false; // Trả về false nếu vi phạm điều kiện required
                }
            } else {
                if (rulesData[key]?.required && (!values[key] || values[key]?.length === 0)) {
                    return false; // Trả về false nếu vi phạm điều kiện required
                }
            }

            // Kiểm tra điều kiện minLength
            if (rulesData[key]?.minLength && values[key]?.length < rulesData[key]?.minLength) {
                return false; // Trả về false nếu vi phạm điều kiện minLength
            }

            // Kiểm tra điều kiện maxLength
            if (rulesData[key]?.maxLength && values[key]?.length > rulesData[key]?.maxLength) {
                return false; // Trả về false nếu vi phạm điều kiện maxLength
            }
        }

        // Nếu tất cả đều hợp lệ, trả về true
        // console.log("True")
        return true;
    };

    const reloadForm = () => {
        setValues({})
        setIsFirstFocus({});
        setErrors({})
        setIsReloading(true);  // Đánh dấu form đang bị reset
        // setIsReloading(false); // Đặt lại isReloading thành false sau khi xong
    }

    return {
        values,
        errors,
        setErrors,
        register,
        handleSubmit,
        isValid,
        setValues,
        reloadForm
    };
};

export default useFormValidate;
