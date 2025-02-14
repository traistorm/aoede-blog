import {useEffect, useState} from 'react';
import {useTranslation} from "next-i18next";

type InputType = 'input' | 'input-react-quill' | 'react-select' | 'dropdown' | 'image' | 'datePicker' | 'editor-tinymce';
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
    const { t: tTranslation } = useTranslation();
    const [types, setTypes] = useState(initialData.types);
    const [values, setValues] = useState(initialData.value);
    const [fields, setFields] = useState(initialData.fields);
    const [errors, setErrors] = useState(initialData.errors);
    const [rulesData, setRulesData] = useState(initialData.rules);
    const [isFirstFocus, setIsFirstFocus] = useState({});
    const [isReloading, setIsReloading] = useState(false);

    //console.log(t('form.requiredField'))
    const validate = (name, value, rules) => {
        const newErrors = {  };
        // Check value
        if (types[name] === 'input') {
            //console.log(name, value, rules);
            if (rules.required && (value == null || value.trim() == "")) {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else if (types[name] === "input-react-quill") {
            if (rules.required && value === "<p><br></p>") {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else if (types[name] === "editor-tinymce") {
            if (rules.required && value?.trim() === "") {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else if (types[name] === "dropdown") {
            if (rules.required && Array.isArray(value) && value.length === 0) {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else if (types[name] === "dropdown-single") {
            if (rules.required && value == null) {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else if (types[name] === "upload-image") {
            if (rules.required && value == null) {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        } else {
            if (rules.required && value == null) {
                newErrors[name] = tTranslation('form.requiredField');
            } else {
                newErrors[name] = null;
            }
        }
        if (newErrors[name] == null) {
            if (rules.minLength && value.length < rules.minLength) {
                newErrors[name] = tTranslation('form.minLength').replace("${variable}", rules.minLength);
            } else if (rules.maxLength && value.length > rules.maxLength) {
                newErrors[name] = tTranslation('form.maxLength').replace("${variable}", rules.maxLength);
            } else if (rules.pattern?.value && !rules.pattern?.value.test(value)) {
                if (rules.pattern?.isTranslate) {
                    newErrors[name] = tTranslation(rules.pattern.message);
                } else {
                    newErrors[name] = rules.pattern.message;
                }
            } else if (rules.matchFieldValue?.fieldName) {
                if ((values[rules.matchFieldValue?.fieldName] != null || values[rules.matchFieldValue?.fieldName] != undefined)
                    && values[rules.matchFieldValue?.fieldName] != value) {
                    newErrors[name] = tTranslation(rules.matchFieldValue.message);
                } else {
                    newErrors[name] = null;
                }
            } else if (rules.matchFieldRecheck?.fieldName && value != values[rules.matchFieldRecheck?.fieldName]) {
                newErrors[rules.matchFieldRecheck?.fieldName] = tTranslation(rules.matchFieldRecheck.message);
            } else if (rules.notMatchFieldRecheck?.fieldName && value == values[rules.notMatchFieldRecheck?.fieldName]) {
                newErrors[rules.notMatchFieldRecheck?.fieldName] = tTranslation(rules.notMatchFieldRecheck.message);
                /*if (value == values[rules.notMatchFieldRecheck?.fieldName]) {
                    newErrors[rules.notMatchFieldRecheck?.fieldName] = t(rules.notMatchFieldRecheck.message);
                } else {
                    delete newErrors[rules.notMatchFieldRecheck?.fieldName];
                }*/
            } else if (rules.notMatchFieldRecheckSelf?.fieldName && value == values[rules.notMatchFieldRecheckSelf?.fieldName]) {
                newErrors[rules.notMatchFieldRecheckSelf?.fieldName] = tTranslation(rules.notMatchFieldRecheckSelf.message);
               /* if (value == values[rules.notMatchFieldRecheckSelf?.fieldName]) {
                    newErrors[rules.notMatchFieldRecheckSelf?.fieldName] = t(rules.notMatchFieldRecheckSelf.message);
                } else {
                    delete newErrors[rules.notMatchFieldRecheckSelf?.fieldName];
                }*/
            } else {
                newErrors[name] = null;
                if (rules.matchFieldRecheck?.fieldName) {
                    delete newErrors[rules.matchFieldRecheck?.fieldName];
                }
                if (rules.notMatchFieldRecheck?.fieldName) {
                    newErrors[rules.notMatchFieldRecheck?.fieldName] = null;
                }
                if (rules.notMatchFieldRecheckSelf?.fieldName) {
                    newErrors[rules.notMatchFieldRecheckSelf?.fieldName] = null;
                }
            }
        } else {
            // console.log(name, value, rules);
        }
        // Kiểm tra điều kiện maxLength
        setErrors((prevErrors) => ({
            ...prevErrors, // Giữ lại các lỗi cũ
            ...newErrors,  // Ghi đè lỗi mới nếu trùng khóa
        }));
        if (Object.keys(newErrors).length === 0 || !Object.values(newErrors).some(value => value != null)) {
            return true;
        } else {
            return false;
        }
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
            let value = e.target.value;
            if (value === '' && type === 'datePicker') {
                value = null;
            }
            validate(name, value, rules);
            setTypes((prevTypes) => ({
                ...prevTypes,
                [name]: type
            }));

            setValues((prevValues) => ({
                ...prevValues,
                [name]: value
            }));

            setRulesData((prevRulesData) => ({
                ...prevRulesData,
                [name]: rules
            }));

            if (isFirstFocus[name] || type === 'image') {
                validate(name, value, rules);
            }

            if (!isFirstFocus[name]) {
                setIsFirstFocus((prev) => ({ ...prev, [name]: true }));
                if (types[name] === "dropdown") {
                    validate(name, value, rules);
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
            /*if (isFirstFocus[name]) {
                validate(name, values[name], rules);
            }*/
        },
    });

    const handleSubmit = (callback) => (e) => {
        e.preventDefault();
        Object.keys(values).forEach((key) => {
            if (!validate(key, values[key], rulesData || {})) {
                return false;
            }
        });
        return true;

        /*if (Object.keys(newErrors).length === 0) {
            callback(values);
        } else {
            setErrors(newErrors);
        }*/
    };

    const validateForm = (e) => {
        e.preventDefault();
        const isValid = !Object.keys(values).some((key) => {
            return !validate(key, values[key], rulesData[key] || {});
        });

        return isValid;
    };

    const isValid = () => {
        // Giả định rằng `rulesData` và `types` đã được khai báo và chứa dữ liệu hợp lệ
        /*for (let key of fields) {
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
        }*/

        // Nếu tất cả đều hợp lệ, trả về true
        // console.log("True")
        if (errors == null) {
            return true;
        }
        return Object.keys(errors).length === 0 || Object.values(errors).every(value => value === null);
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
        reloadForm,
        validateForm
    };
};

export default useFormValidate;
