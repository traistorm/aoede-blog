import React from "react";
import images from "../public/images";
import Image from "next/image";
import Head from "next/head";
import DefaultLayout from "../layout/defaultlayout/default.layout";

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
                <meta property="og:url" content={`${domain}/404`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="404 - Page Not Found | Age of Empires Blog"/>
                <meta name="twitter:description"
                      content="Oops! We couldn't find the page you were looking for. Check out our AoE guides instead."/>
                <link rel="canonical" href={`${domain}`}/>
                <link rel="icon" href="/aoe-icon.ico"/>
            </Head>
            <div className="flex justify-center">
                <Image className="w-6/12 h-auto" src={images.notFound} alt={"not-found"} />
            </div>
        </>
    )
}
Custom404.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}