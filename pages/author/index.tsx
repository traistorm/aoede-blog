import React, { useEffect, useState } from "react"
import styles from "./author.module.scss"
import classNames from "classnames/bind";
import Head from "next/head";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
const cx = classNames.bind(styles)

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function Author () {
    // Detail article
    return (
        <>
            <Head>
                <title>Profile</title>
                <link rel="icon" href="/static/traistorm.ico"/>
            </Head>
        </>
    )

}

Author.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}