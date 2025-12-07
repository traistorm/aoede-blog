import React, {useEffect, useState} from "react";
import Head from "next/head";
import Container from "../components/container";
import {useTranslation} from "next-i18next";
import styles from "./notification.module.scss";
import classNames from "classnames/bind";
const cx = classNames.bind(styles)
import DefaultLayout from "../layout/defaultlayout/default-layout";
import Link from "next/link";
import {getUNotifications, maskAsReadNotification} from "../services/notification.api";
import {Notification, RootState} from "../model/model";
import {useDispatch, useSelector} from "react-redux";
import {setUser} from "../redux/action";
import {calculateElapsedTimeAsString} from "../utils/dateUtils";
import {useRouter} from "next/router";

import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

const Notifications = () => {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();

    const router = useRouter();
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.user);

    const [notifications, setNotifications] = useState<Notification[]>([])
    const [page, setPage] = useState(0);
    const [sizePerPage, setSizePerPage] = useState(5);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        getUNotifications(page, sizePerPage).then((res) => {
            setNotifications(res.content);
            setTotalPages(res.totalPages);
            setIsLoading(false);
        }, (err) => {
            setIsLoading(false);
        })
    }, [user, page]);

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }

    const handlePageChange = (page: number) => {
        setPage(page);
    }

    const handleUpdateNotification = (notification: Notification) => {
        if (notification.isRead === 0) {
            maskAsReadNotification(notification.id).then((res) => {
                let newCount = user.notificationCount - 1;
                dispatch(setUser({...user, notificationCount: newCount}));
            }, (err) => {
            })
        }
    }

    if (user === null) {
        // Chuyển hướng người dùng tới trang 403
        router.push('/');
        return null;
    }

    return (
        <>
            <Head>
                <title>Notification - AoE DE</title>
                <meta name="description"
                      content="Stay updated with the latest notifications from AoE DE. Get information on events, announcements, and important news related to Age of Empires: Definitive Edition."/>
                <meta property="og:title" content="Notification - AoE DE"/>
                <meta property="og:description"
                      content="Get important notifications about events and the latest updates from AoE DE. Don't miss any important information from the Age of Empires community."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/notifications`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Notification - AoE DE"/>
                <meta name="twitter:description"
                      content="Stay up to date with the latest information and important notifications about Age of Empires: Definitive Edition from the community and developers."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/notifications`}/>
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
                <div className="mb-5">
                    <p className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                        {tTranslation('notification.notificationTitle')}
                    </p>
                </div>
                {isLoading ? (
                    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-md border border-gray-300">
                        <ul className="space-y-4">
                            {Array.from({ length: sizePerPage }).map((_, index) => (
                                <li key={index} className="p-3 border-b border-gray-300 pb-4 animate-pulse">
                                    <div className="h-6 bg-gray-300 dark:bg-gray-700 w-3/4 rounded mb-2"></div>
                                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-2/3 rounded mb-2"></div>
                                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-1/2 rounded"></div>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-md border border-gray-300">
                            {notifications.length > 0 ? (
                                <ul className="space-y-4">
                                    {notifications.map((notification) => (
                                        <li key={notification.id}
                                            onClick={(e) => handleUpdateNotification(notification)}
                                            className={cx(
                                                "cursor-pointer p-3 border-b border-gray-300 pb-4 transition-colors duration-300",
                                                {
                                                    "bg-gray-100 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600": !(notification.isRead === 1),
                                                    "bg-white dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700": notification.isRead === 1,
                                                }
                                            )}
                                        >
                                            <Link href={notification.href}>
                                                <p className="font-semibold text-lg text-black dark:text-white">
                                                    {notification.title}
                                                </p>
                                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                                    {notification.content}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {calculateElapsedTimeAsString(notification.created)}
                                                </p>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-center text-gray-500">No notifications at the moment</p>
                            )}
                        </div>
                        {
                            notifications.length > 0 && (
                                <>
                                    <div>
                                        <div className="flex items-center justify-center mt-4 space-x-2">
                                            <button
                                                onClick={() => handlePageChange(page - 1)}
                                                disabled={page === 0}
                                                className={`px-3 py-1 border rounded ${page === 0 ? 'text-gray-300' : 'bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white'}`}
                                            >
                                                {tTranslation("table.pagination.previous")}
                                            </button>
                                            {Array.from({length: totalPages}).map((_, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => handlePageChange(index)}
                                                    className={`px-3 py-1 border rounded ${page === index
                                                        ? 'bg-blue-500 text-white dark:bg-blue-700 dark:text-white'
                                                        : 'bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white'}`}
                                                >
                                                    {index + 1}
                                                </button>
                                            ))}
                                            <button
                                                onClick={() => handlePageChange(page + 1)}
                                                disabled={page === totalPages - 1}
                                                className={`px-3 py-1 border rounded ${page === totalPages - 1 ? 'text-gray-300' : 'bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white'}`}
                                            >
                                                {tTranslation("table.pagination.next")}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )
                        }
                    </>
                )}
            </Container>
        </>
    )
}

export default Notifications;

Notifications.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}