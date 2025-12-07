import React, {useEffect, useState} from 'react';
import DefaultLayout from "../layout/defaultlayout/default-layout";
import Head from "next/head";
import {getAllTwitchChanel} from "../services/twitch-chanel.api";
import Link from "next/link";
import {useTranslation} from "next-i18next";
import DropdownSingle from "../components/ui/dropdown-single";
import {Option} from "../model/component";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

interface TwitchProps {
}

export default function Twitch(twitchProps: TwitchProps)  {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const { t: tTranslation } = useTranslation();
    const [twitchChannels, setTwitchChannels] = useState([])
    useEffect(() => {
        getAllTwitchChanel().then((res) => {
            setTwitchChannels(res);
        }, (err) => {
        })
    }, []);

    const [columns, setColumns] = useState(3); // Mặc định là 3 cột

    const handleMoveLeft = (id) => {
        setTwitchChannels((prev) => {
            const index = prev.findIndex((channel) => channel.id === id);
            if (index > 0) {
                const updated = [...prev];
                const [movedItem] = updated.splice(index, 1);
                updated.splice(index - 1, 0, movedItem);
                return updated;
            }
            return prev;
        });
    };

// Di chuyển sang phải
    const handleMoveRight = (id) => {
        setTwitchChannels((prev) => {
            const index = prev.findIndex((channel) => channel.id === id);
            if (index < prev.length - 1) {
                const updated = [...prev];
                const [movedItem] = updated.splice(index, 1);
                updated.splice(index + 1, 0, movedItem);
                return updated;
            }
            return prev;
        });
    };

// Xóa channel
    const handleDelete = (id) => {
        setTwitchChannels((prev) => prev.filter((channel) => channel.id !== id));
    };

    const handleMenuClick = (e: { key: string }) => {
        console.log(e)
    };

    const [options, setOptions] = useState<Option[]>([
        {label: '1', value: 1},
        {label: '2', value: 2},
        {label: '3', value: 3},
    ])

    const [selectedOption, setSelectedOption] = useState(null)

    const handleSelectViews = (value) => {
        if (value) {
            setColumns(value);
        }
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
                <title>AoE DE Twitch Streams - Watch Live Age of Empires: DE Content</title>
                <meta name="description"
                      content="Discover live streams from top Age of Empires: Definitive Edition players on Twitch. Watch strategic gameplay, pro tips, and live matches to improve your skills."/>
                <meta property="og:title" content="AoE DE Twitch Streams - Live Gameplay and Tips"/>
                <meta property="og:description"
                      content="Browse through top Twitch channels dedicated to Age of Empires: Definitive Edition. Watch live matches, learn strategies, and join the AoE community."/>
                <meta property="og:image" content="/images/aoe-de-twitch-thumbnail.jpg"/>
                <meta property="og:url" content={`${domain}/twitch/aoe-de`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="AoE DE Twitch Streams - Watch Live Matches"/>
                <meta name="twitter:description"
                      content="Tune in to live streams of Age of Empires: Definitive Edition and improve your gameplay with expert strategies and tips from top players."/>
                <meta name="twitter:image" content="/images/aoe-de-twitch-thumbnail.jpg"/>
                <link rel="canonical" href={`${domain}/twitch`}/>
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

            <div>
                <div className="mb-10">
                    <p className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                        {tTranslation('twitch.title')}
                    </p>
                </div>
                <div className="relative">
                    {/* Dropdown Select cho chọn số cột */}
                    <div className="hidden md:block w-full ml-5">
                        <div className="w-60 flex justify-start ml-4">
                            <DropdownSingle
                                onChange={handleSelectViews}
                                options={options}
                                placeholder={tTranslation('twitch.selectViews')}
                                selectedOption={selectedOption}
                                setSelectedOption={setSelectedOption}
                                errors={{}}
                            />
                        </div>
                    </div>


                    {/* Grid container */}
                    <div className={`grid grid-cols-1 md:grid-cols-${columns} lg:grid-cols-${columns} gap-5 p-5`}>
                        {twitchChannels.map((channel) => (
                            <div
                                key={channel.id}
                                className="relative bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
                            >
                                {/* Iframe */}
                                <div className="relative w-full aspect-w-16 aspect-h-9 mb-4 overflow-hidden rounded-lg">
                                    <iframe
                                        loading="lazy"
                                        src={`https://player.twitch.tv/?channel=${channel.login}&parent=${baseUrl}`} // Cập nhật domain thật nếu cần
                                        title={`Twitch Embed for ${channel.displayName}`}
                                        frameBorder="0"
                                        allowFullScreen
                                        className="absolute inset-0 w-full h-full"
                                    ></iframe>
                                </div>

                                {/* Các button ở dưới iframe */}
                                <div className="absolute bottom-2 right-2 flex space-x-2 z-10">
                                    {/* Button di chuyển sang trái */}
                                    <button
                                        data-tooltip-id={`tooltip-left-${channel.id}`}
                                        data-tooltip-content="Move left"
                                        onClick={() => handleMoveLeft(channel.id)}
                                        className="text-gray-500 hover:text-blue-500 p-2 rounded-full"
                                    >
                                        <i className="bi bi-arrow-left-circle"/>
                                    </button>
                                    <Tooltip className="z-50" id={`tooltip-left-${channel.id}`}/>

                                    {/* Button di chuyển sang phải */}
                                    <button
                                        data-tooltip-id={`tooltip-right-${channel.id}`}
                                        data-tooltip-content="Move right"
                                        onClick={() => handleMoveRight(channel.id)}
                                        className="text-gray-500 hover:text-blue-500 p-2 rounded-full"
                                    >
                                        <i className="bi bi-arrow-right-circle"/>
                                    </button>
                                    <Tooltip id={`tooltip-right-${channel.id}`}/>

                                    {/* Button xoá */}
                                    <button
                                        data-tooltip-id={`tooltip-delete-${channel.id}`}
                                        data-tooltip-content="Delete channel"
                                        onClick={() => handleDelete(channel.id)}
                                        className="text-gray-500 hover:text-red-500 p-2 rounded-full"
                                    >
                                        <i className="bi bi-trash"/>
                                    </button>
                                    <Tooltip id={`tooltip-delete-${channel.id}`} place="left"/>
                                </div>

                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                                    {channel.displayName}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                    {channel.description || "No description available."}
                                </p>
                                <Link
                                    data-tooltip-id={`tooltip-visit-twitch-${channel.id}`}
                                    data-tooltip-content="Visit channel"
                                    href={channel.twitchUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-block text-blue-500 dark:text-blue-400 hover:underline"
                                >
                                    Visit Channel
                                </Link>
                                <Tooltip id={`tooltip-visit-twitch-${channel.id}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

Twitch.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}