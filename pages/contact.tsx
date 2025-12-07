import Container from "../components/container";
import {useEffect, useState} from "react";
import useWeb3Forms from "@web3forms/react";
import {
    MapPinIcon,
    EnvelopeIcon,
    PhoneIcon,
    HeartIcon
} from "@heroicons/react/24/outline";
import DefaultLayout from "../layout/defaultlayout/default-layout";
import useFormValidate from "../hook/use-form-validate";
import ContainerPage from "../components/container-page";
import {useTranslation} from "next-i18next";
import Head from "next/head";
import {createContact} from "../services/contact.api";

import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

const initDataFrom = {
    fields: ["name", "email", "content"],
    value: {
        name: '',
        email: '',
        content: "",
    },
    rules: {
        name: { required: true, minLength: 5, maxLength: 50 },
        email: { required: true, minLength: 5, maxLength: 50 },
        content: { required: true, minLength: 50, maxLength: 2000 }
    },
    types: {
        name: 'input',
        email: 'input', // Thêm description nếu bạn cần loại này
        content: 'input'
    },
};

export default function Contact({ settings, setAlertDataFunction, handleErrorFunction }) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();
    /*const { t, i18n } = useTranslation('translation');
    console.log(t)*/
    const {
        values,
        errors,
        register,
        handleSubmit,
        isValid,
        setValues,
        reloadForm
    } = useFormValidate(initDataFrom);

    const [isSuccess, setIsSuccess] = useState(false);
    const [message, setMessage] = useState(false);
    const [onSubmitting, setOnSubmitting] = useState(false);
    // Please update the Access Key in the Sanity CMS - Site Congig Page

    const sendContact = () => {
        let contactData = {
            name: values.name,
            email: values.email,
            content: values.content,
        }
        setOnSubmitting(true);
        createContact(contactData).then((res) => {
            setAlertDataFunction("success", tTranslation("contact.submitContactSuccess"));
            setOnSubmitting(false);
            reloadForm();
        }, (err) => {
            setAlertDataFunction("error", tTranslation("contact.submitContactError"));
            //console.log(err);
        })
    }

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }

    return (
        <>
            <Head>
                <title>Contact Us - Get in Touch with Age of Empires Blog</title>
                <meta name="description"
                      content="Have questions or feedback? Get in touch with us at Age of Empires Blog for inquiries, support, or collaboration."/>
                <meta property="og:title" content="Contact Us - Age of Empires Blog"/>
                <meta property="og:description"
                      content="Reach out to us for inquiries, support, or collaboration. We're here to help you!"/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/contact`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Contact Us - Age of Empires Blog"/>
                <meta name="twitter:description"
                      content="Have questions or need help? Get in touch with Age of Empires Blog for any inquiries or support."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/contact`}/>
                <link rel="icon" href="/favicon-16x16.ico" sizes="16x16"/>
                <link rel="icon" href="/favicon-32x32.ico" sizes="32x32"/>
                <link rel="icon" href="/favicon-48x48.ico" sizes="48x48"/>
                <link rel="icon" href="/favicon-96x96.ico" sizes="96x96"/>
                <link rel="icon" href="/favicon-144x144.ico" sizes="144x144"/>
                <link rel="icon" href="/favicon-192x192.ico" sizes="192x192"/>
                <link rel="icon" href="/favicon-256x256.ico" sizes="256x256"/>
                <link rel="icon" href="/favicon.ico"/>
                <link rel="manifest" href="/manifest.json"/>
            </Head>
            <Container>
                <ContainerPage>
                    <h1 className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                        {tTranslation('blog.description.contact.weWouldLoveToHearFromYou')}
                    </h1>
                    <div className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                        <p className="text-lg">
                            {tTranslation('blog.description.contact.letUsKnowHowWeCanHelpYou')}
                        </p>
                    </div>

                    <div className="grid my-10 md:grid-cols-2 grid-cols-1">
                        <div className="my-10 hidden md:block">
                            <h2 className="text-2xl font-semibold dark:text-white">
                                {tTranslation("contact.GiveUsAShout")}
                            </h2>
                            <p className="max-w-sm mt-5">
                                {tTranslation("contact.HaveQuestion")}
                            </p>

                            <div className="mt-5">
                                <div className="flex items-center mt-2 space-x-2 text-dark-600 dark:text-gray-400">
                                    <HeartIcon className="w-4 h-4"/>
                                    <span>{tTranslation("contact.LetConnect")}</span>
                                </div>
                                {settings?.email && (
                                    <div className="flex items-center mt-2 space-x-2 text-dark-600 dark:text-gray-400">
                                        <EnvelopeIcon className="w-4 h-4"/>
                                        <a href={`mailto:${settings.email}`}>
                                            {settings.email}
                                        </a>
                                    </div>
                                )}
                                {settings?.phone && (
                                    <div className="flex items-center mt-2 space-x-2 text-dark-600 dark:text-gray-400">
                                        <PhoneIcon className="w-4 h-4"/>
                                        <a href={`tel:${settings.phone}`}>{settings.phone}</a>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div>
                            <div className="my-10">
                                {/*<input
                            type="checkbox"
                            id=""
                            value={values.name}
                            {...register('name', 'input', initDataFrom.rules.name)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors.name
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}*/}

                                <div className="mb-5">
                                    <input
                                        type="text"
                                        placeholder={tTranslation("contact.YourName")}
                                        value={values?.name}
                                        {...register('name', 'input', initDataFrom.rules.name)}
                                        className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                            errors?.name
                                                ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                                : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                        }`}
                                    />
                                    {errors?.name && (
                                        <div className="mt-1 text-red-600">
                                            <small>{errors?.name}</small>
                                        </div>
                                    )}
                                </div>

                                <div className="mb-5">
                                    <label htmlFor="email_address" className="sr-only">
                                        Email Address
                                    </label>
                                    <input
                                        id="email_address"
                                        type="email"
                                        placeholder={tTranslation("contact.YourEmail")}
                                        name="email"
                                        value={values?.email}
                                        {...register('email', 'input', initDataFrom.rules.email)}
                                        className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                            errors?.email
                                                ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                                : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                        }`}
                                    />
                                    {errors?.email && (
                                        <div className="mt-1 text-red-600">
                                            <small>{errors?.email}</small>
                                        </div>
                                    )}
                                </div>

                                <div className="mb-3">
                            <textarea
                                name="message"
                                placeholder={tTranslation("contact.Content")}
                                value={values?.content}
                                {...register('content', 'input', initDataFrom.rules.content)}
                                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                    errors?.content
                                        ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                        : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                }`}
                            />
                                    {errors?.content && (
                                        <div className="mt-1 text-red-600">
                                            {" "}
                                            <small>{errors?.content}</small>
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={sendContact}
                                    disabled={!isValid() || onSubmitting}
                                    type="submit"
                                    className={`cursor-pointer w-full py-4 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black 
                                    ${!isValid() || onSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                    {/*{isSubmitting ? (
                                    <svg
                                        className="w-5 h-5 mx-auto text-white dark:text-black animate-spin"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24">
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"></circle>
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : (
                                    "Send"
                                )}*/}
                                    {tTranslation("contact.sendButton")}
                                </button>
                            </div>

                            {/*{isSubmitSuccessful && isSuccess && (
                        <div className="mt-3 text-sm text-center text-green-500">
                            {message || "Success. Message sent successfully"}
                        </div>
                    )}
                    {isSubmitSuccessful && !isSuccess && (
                        <div className="mt-3 text-sm text-center text-red-500">
                            {message || "Something went wrong. Please try later."}
                        </div>
                    )}*/}
                        </div>
                    </div>
                </ContainerPage>
            </Container>
        </>
    );
}

Contact.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}