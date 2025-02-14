import React from "react";
import images from "../public/images";
import Image from "next/image";
import Head from "next/head";
import DefaultLayout from "../layout/defaultlayout/default-layout";

import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getStaticProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function Custom404() {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    return (
        <>
            <Head>
                <title>404 - Page Not Found | Age of Empires Blog</title>
                <meta name="description"
                      content="The page you're looking for doesn't exist. Check out our strategies and guides on Age of Empires!"/>
                <meta property="og:title" content="404 - Page Not Found | Age of Empires Blog"/>
                <meta property="og:description"
                      content="Oops! We couldn't find the page you were looking for. Explore our Age of Empires strategies instead."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/404`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="404 - Page Not Found | Age of Empires Blog"/>
                <meta name="twitter:description"
                      content="Oops! We couldn't find the page you were looking for. Check out our AoE guides instead."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}`}/>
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
            <div className="flex flex-col items-center justify-start">
                {/* Hình ảnh và tiêu đề */}
                <div className="w-full sm:w-8/12 md:w-6/12 lg:w-4/12 xl:w-4/12">
                    <Image className="w-full h-auto object-contain" src={images.notFound} alt={"not-found"}/>
                </div>

                {/* Tiêu đề thông báo */}
                <h1 className="mt-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-semibold text-gray-700 dark:text-gray-300">
                    Oops! The page you're looking for doesn't exist.
                </h1>

                {/* Nội dung hướng dẫn */}
                <p className="mt-4 text-sm sm:text-base md:text-lg text-center text-gray-500 dark:text-gray-400">
                    Don't worry! Check out our <a href={`${domain}`}
                                                  className="text-blue-500 underline dark:text-blue-400">strategies and
                    guides</a> on Age of Empires to get started.
                </p>

                {/* Dưới cùng sẽ căn xuống */}
                <div className="mt-auto">
                    {/* Thêm phần header hoặc các phần cần thiết cho layout */}
                </div>
            </div>
        </>
    )
}
Custom404.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}