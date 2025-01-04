import React from "react";
import images from "../public/images";
import Image from "next/image";
import Head from "next/head";
import DefaultLayout from "../layout/defaultlayout/default.layout";

export default function Custom403() {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    return (
        <>
            <Head>
                <title>403 - Forbidden | Age of Empires Blog</title>
                <meta name="description"
                      content="You do not have permission to access this page. Explore other strategies and guides on Age of Empires!"/>
                <meta property="og:title" content="403 - Forbidden | Age of Empires Blog"/>
                <meta property="og:description"
                      content="Oops! You don't have permission to view this page. Check out our Age of Empires guides instead."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/403`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="403 - Forbidden | Age of Empires Blog"/>
                <meta name="twitter:description"
                      content="You don't have permission to access this page. Browse our AoE guides instead."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}`}/>
                <link rel="icon" href="/favicon-48x48.ico" type="image/x-icon" sizes="48x48"/>
                <link rel="icon" href="/favicon-96x96.ico" type="image/x-icon" sizes="96x96"/>
                <link rel="icon" href="/favicon-144x144.ico" type="image/x-icon" sizes="144x144"/>
                <link rel="icon" href="/favicon.ico" type="image/x-icon"/>
            </Head>
            <div className="flex flex-col items-center justify-start">
                {/* Hình ảnh và tiêu đề */}
                <div className="w-full sm:w-8/12 md:w-6/12 lg:w-4/12 xl:w-4/12">
                    <Image className="w-full h-auto object-contain" src={images.forbidden} alt={"forbidden"}/>
                </div>

                {/* Tiêu đề thông báo */}
                <h1 className="mt-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-semibold text-gray-700 dark:text-gray-300">
                    Oops! You don't have permission to access this page.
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

Custom403.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}