import Head from "next/head";
import React, {useEffect, useState} from "react";
import {useTranslation} from "next-i18next";
import DefaultLayout from "../layout/defaultlayout/default-layout";
import Twitch from "./twitch";
import Container from "../components/container";

import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function Tournament() {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();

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
                <title>AoE DE Tournament - Upcoming and Past Tournament for Age of Empires: DE</title>
                <meta name="description"
                      content="Stay updated on upcoming and past Age of Empires: Definitive Edition tournaments. Explore top-tier competitions, event details, and champion results."/>
                <meta property="og:title" content="AoE DE Tournament - All About Age of Empires: DE Competitions"/>
                <meta property="og:description"
                      content="Browse through the latest and past tournaments for Age of Empires: Definitive Edition. Get tournament schedules, results, and information about your favorite AoE DE players."/>
                <meta property="og:image" content="/images/aoe-de-tournament-thumbnail.jpg"/>
                <meta property="og:url" content={`${domain}/tournaments/aoe-de`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="AoE DE Tournament - Stay Updated on Age of Empires: DE Competitions"/>
                <meta name="twitter:description"
                      content="Get all the details about Age of Empires: Definitive Edition tournaments, including schedules, results, and top players in the AoE DE community."/>
                <meta name="twitter:image" content="/images/aoe-de-tournament-thumbnail.jpg"/>
                <link rel="canonical" href={`${domain}/tournament`}/>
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
                <div className="mb-10">
                    <p className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                        {tTranslation('tournament.noTournament')}
                    </p>
                </div>
            </Container>
        </>
    )
}

Tournament.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}