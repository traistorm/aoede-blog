import {useEffect, useRef, useState} from "react";
import useFormValidate from "../../hook/use-form-validate";
import {useTranslation} from "react-i18next";

interface ChangePasswordPopupProps {
    isOpen: boolean;
    onClose: () => void;
    setIsOpen: (isOpen: boolean) => void;
    changePasswordUser: ({}, doneChangePassword: () => void) => void;
}

const initDataFrom = {
    fields: ["currentPassword", "newPassword", "newPasswordRe"],
    value: {
        currentPassword: '',
        newPassword: '',
        newPasswordRe: '',
    },
    rules: {
        currentPassword: { required: true, notMatchFieldRecheck: {fieldName: "newPassword", message: "SignUp.newPasswordMatchCurrentPassword"}, minLength: 8, maxLength: 30, pattern: {value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/, message: "SignUp.PasswordWeak", isTranslate: true} },
        newPassword: { required: true, notMatchFieldRecheckSelf: {fieldName: "currentPassword", message: "SignUp.newPasswordMatchCurrentPassword"}, matchFieldRecheck: {fieldName: "newPasswordRe", message: "SignUp.PasswordNotMatch"}, minLength: 8, maxLength: 30, pattern: {value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/, message: "SignUp.PasswordWeak", isTranslate: true} },
        newPasswordRe: { required: true, matchFieldValue: { fieldName: "newPassword", message: "SignUp.PasswordNotMatch" }, minLength: 8, maxLength: 30, pattern: {value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/, message: "SignUp.PasswordWeak", isTranslate: true} },
    },
    types: {
        currentPassword: 'input',
        newPassword: 'input',
        newPasswordRe: 'input'
    },

};

const ChangePasswordPopup: React.FC<ChangePasswordPopupProps> = ({ isOpen, setIsOpen, onClose, changePasswordUser }) => {
    const popupRef = useRef<HTMLDivElement>(null);
    const { t: tTranslation } = useTranslation();
    const [updatingPassword, setUpdatingPassword] = useState(false);

    const {
        values,
        errors,
        setErrors,
        register,
        handleSubmit,
        isValid,
        setValues,
        reloadForm
    } = useFormValidate(initDataFrom);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                onClose(); // Gọi hàm đóng popup
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [onClose]);

    const changePassword = () => {
        if (!isValid()) {
            return;
        }
        setUpdatingPassword(true);
        changePasswordUser({...values}, doneChangePassword);
    }

    const doneChangePassword = () => {
        setUpdatingPassword(false);
    }

    useEffect(() => {
        if (!isOpen) {
            reloadForm();
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className={`change-password-popup fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 transition-all duration-500 ease-in-out transform ${
            isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
            <div ref={popupRef}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl text-center font-bold mb-4 text-gray-700 dark:text-gray-200">
                    {tTranslation("blog.changePasswordPopup.changePasswordTitle")}
                </h2>
                <div>
                    <div className="mb-4">
                        <label
                            htmlFor="current-password"
                            className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1"
                        >
                            {tTranslation("blog.changePasswordPopup.currentPassword")}
                        </label>
                        <input
                            type="text"
                            placeholder={tTranslation("blog.changePasswordPopup.currentPassword")}
                            value={values.currentPassword}
                            {...register('currentPassword', 'input', initDataFrom.rules.currentPassword)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors?.currentPassword
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}
                        />
                        {errors?.currentPassword && (
                            <div className="mt-1 text-red-600">
                                <small>{errors?.currentPassword}</small>
                            </div>
                        )}
                        {/*<input
                            id="current-password"
                            type="password"
                            className="w-full mt-1 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />*/}
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="new-password"
                            className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1"
                        >
                            {tTranslation("blog.changePasswordPopup.newPassword")}
                        </label>
                        <input
                            type="text"
                            placeholder={tTranslation("blog.changePasswordPopup.newPassword")}
                            value={values.newPassword}
                            {...register('newPassword', 'input', initDataFrom.rules.newPassword)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors?.newPassword
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}
                        />
                        {errors?.newPassword && (
                            <div className="mt-1 text-red-600">
                                <small>{errors?.newPassword}</small>
                            </div>
                        )}
                        {/*<input
                            id="new-password"
                            type="password"
                            className="w-full mt-1 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />*/}
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="confirm-password"
                            className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1"
                        >
                            {tTranslation("blog.changePasswordPopup.newPasswordRe")}
                        </label>
                        <input
                            type="text"
                            placeholder={tTranslation("blog.changePasswordPopup.newPasswordRe")}
                            value={values.newPasswordRe}
                            {...register('newPasswordRe', 'input', initDataFrom.rules.newPasswordRe)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors?.newPasswordRe
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}
                        />
                        {errors?.newPasswordRe && (
                            <div className="mt-1 text-red-600">
                                <small>{errors?.newPasswordRe}</small>
                            </div>
                        )}
                        {/*<input
                            id="confirm-password"
                            type="password"
                            className="w-full mt-1 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />*/}
                    </div>
                    <button
                        disabled={!isValid() || updatingPassword}
                        onClick={changePassword}
                        className={`cursor-pointer w-full py-4 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black 
                                    ${!isValid() || updatingPassword ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {tTranslation("blog.changePasswordPopup.changePasswordButton")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChangePasswordPopup;