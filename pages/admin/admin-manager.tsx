import React, {ReactNode, useEffect, useState} from "react";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import Tabs from "../../components/ui/tabs";
import Head from "next/head";
import Container from "../../components/container";
import {useTranslation} from "next-i18next";
import {Tab, TabsProps} from "../../model/component";
import ImageManager from "../../components/admin/image-manager";
import AdminDashboard from "../../components/admin/admin-dashboard";
import {useSelector} from "react-redux";
import {RootState} from "../../model/model";
import {useRouter} from "next/router";
import UserManager from "../../components/admin/user-manager";
import styles from "./admin-manager.module.scss";
import classNames from "classnames/bind";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
const cx = classNames.bind(styles);

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

const AdminManager = ({setAlertDataFunction, handleErrorFunction}) => {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();
    const user = useSelector((state: RootState) => state.user);
    const router = useRouter();

    const tabList: Tab[] = [
        { label: "Admin dashboard", component: <AdminDashboard /> },
        { label: "Image manager", component: <ImageManager setAlertDataFunction={setAlertDataFunction} handleErrorFunction={handleErrorFunction} /> },
        { label: "User manager", component: <UserManager setAlertDataFunction={setAlertDataFunction} handleErrorFunction={handleErrorFunction} /> },
    ];

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }

    if (user === null) {
        // Chuyển hướng người dùng tới trang 403
        router.push('/403');
        return null;
    }
    if (user && !user?.isAdmin) {
        // Chuyển hướng người dùng tới trang 403
        router.push('/403');
        return null;
    }

    return (
        <>
            <Head>
                <title>Admin Manager - Age of Empires Blog</title>
                <meta name="description" content="Admin Manager - Age of Empires Blog"/>
                <meta property="og:title" content="Admin Manager - Age of Empires Blog"/>
                <meta property="og:description" content="Admin Manager - Age of Empires Blog"/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/admin/admin-manager`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Admin Manager - Age of Empires Blog"/>
                <meta name="twitter:description" content="Admin Manager - Age of Empires Blog"/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/admin/admin-manager`}/>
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
                <Tabs tabs={tabList} />
            </Container>
        </>
    )
}

export default AdminManager

AdminManager.getLayout = (page: ReactNode) => {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}