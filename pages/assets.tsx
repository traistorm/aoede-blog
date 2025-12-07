import React, {useEffect, useState} from "react";
import Head from "next/head";
import Container from "../components/container";
import {useTranslation} from "next-i18next";
import styles from "./notification.module.scss";
import classNames from "classnames/bind";
const cx = classNames.bind(styles)
import DefaultLayout from "../layout/defaultlayout/default-layout";
import {Notification, RootState} from "../model/model";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {downloadFile, getAIMods, getAudioFile, getMusics} from "../services/file.api";
import Table from "../components/table/table";
import {Tooltip} from "react-tooltip";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

const Assets = () => {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();

    const router = useRouter();
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.user);

    const [musicData, setMusicData] = useState([]);
    const [musicPage, setMusicPage] = useState(0);
    const [musicTotalPage, setMusicTotalPage] = useState(1);
    const [musicSizePerPage, setMusicSizePerPage] = useState(10);

    const [isPlaying, setIsPlaying] = useState(false);
    const [audio, setAudio] = useState(null); // Audio đang phát
    const [currentPath, setCurrentPath] = useState("");

    const musicColumns = [
        { key: "fileName", label: tTranslation("imageManager.fileName") },
        {
            key: "action",
            label: tTranslation("imageManager.action"),
            body: (row, index) => (
                <div className="">
                    {/* Play Button */}
                    {
                        isPlaying && currentPath === row.path ? (
                            <>
                                {/* Pause Button */}
                                <button
                                    data-tooltip-id={`tooltip-play-${index}`}
                                    data-tooltip-content={tTranslation("assets.playMusicBtn")}
                                    className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                                    onClick={() => handlePause()}
                                >
                                    <i className="bi bi-pause-circle-fill text-red-500 hover:text-blue-500"></i>
                                </button>
                                <Tooltip className="z-50" id={`tooltip-play-${index}`}/>
                            </>
                        ) : (
                            <>
                                {/* Play Button */}
                                <button
                                    data-tooltip-id={`tooltip-play-${index}`}
                                    data-tooltip-content={tTranslation("assets.playMusicBtn")}
                                    className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                                    onClick={() => handlePlay(row.path)}
                                >
                                    <i className="bi bi-play-circle-fill text-red-500 hover:text-blue-500"></i>
                                </button>
                                <Tooltip className="z-50" id={`tooltip-play-${index}`}/>
                            </>
                        )
                    }

                    {/* View Button */}
                    <button
                        data-tooltip-id={`tooltip-download-${index}`}
                        data-tooltip-content={tTranslation("assets.downloadMusicBtn")}
                        className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                        onClick={() => handleDownloadFile(row.path)}
                    >
                        <i className="bi bi-download text-green-500 hover:text-blue-500"></i>
                    </button>
                    <Tooltip className="z-50" id={`tooltip-download-${index}`} />
                </div>
            ),
        }
    ];

    const [aiModData, setAiModData] = useState([]);
    const [aiModPage, setAiModPage] = useState(0);
    const [aiModTotalPage, setAiModTotalPage] = useState(1);
    const [aiModSizePerPage, setAiModSizePerPage] = useState(10);
    const aiModColumns = [
        { key: "fileName", label: tTranslation("imageManager.fileName") },
        {
            key: "action",
            label: tTranslation("imageManager.action"),
            body: (row, index) => (
                <div className="">
                    {/* View Button */}
                    <button
                        data-tooltip-id={`tooltip-download-${index}`}
                        data-tooltip-content={tTranslation("assets.downloadMusicBtn")}
                        className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                        onClick={() => handleDownloadFile(row.path)}
                    >
                        <i className="bi bi-download text-green-500 hover:text-blue-500"></i>
                    </button>
                    <Tooltip className="z-50" id={`tooltip-download-${index}`} />
                </div>
            ),
        }
    ];

    useEffect(() => {
        getMusics(musicPage, musicSizePerPage).then((res) => {
            setMusicData(res.content);
            setMusicTotalPage(res.totalPages);
        }, (err) => {
        })
    }, [musicPage]);

    useEffect(() => {
        getAIMods(aiModPage, aiModSizePerPage).then((res) => {
            setAiModData(res.content);
            setAiModTotalPage(res.totalPages);
        }, (err) => {
        })
    }, [aiModPage]);

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }

    const handleDownloadFile = (path: string) => {
        downloadFile(path).then((res) => {

        }, (err) => {
        })
    }

    const handlePlay = async (path) => {
        try {
            // Nếu có bài nhạc đang phát thì dừng nó
            if (audio && audio.paused && currentPath === path) {
                audio.play(); // Nếu bài nhạc này đã được tạm dừng thì phát lại
                setIsPlaying(true);
                return;
            }

            // Nếu không có bài nhạc nào hoặc bài nhạc khác, dừng bài hiện tại rồi phát bài mới
            if (audio) {
                audio.pause(); // Dừng bài nhạc hiện tại
                setIsPlaying(false);
            }

            // Lấy file nhạc và phát nhạc mới
            const audioBlob = await getAudioFile(path);
            const audioUrl = URL.createObjectURL(audioBlob);
            const audioElement = new Audio(audioUrl);

            // Phát nhạc
            audioElement.play();
            setAudio(audioElement);
            setIsPlaying(true);
            setCurrentPath(path); // Lưu đường dẫn hiện tại

            // Dừng nhạc khi kết thúc
            audioElement.onended = () => {
                setIsPlaying(false);
            };

        } catch (error) {
            console.error('Error playing audio:', error);
        }
    };

    const handlePause = () => {
        if (audio) {
            audio.pause(); // Dừng bài nhạc
            setIsPlaying(false); // Cập nhật trạng thái
        }
    };

    return (
        <>
            <Head>
                <title>AoE DE Assets Library</title>
                <meta name="description"
                      content="Download music, mods, graphics, and other assets for Age of Empires: Definitive Edition. Enhance your game experience with high-quality resources."/>
                <meta property="og:title" content="AoE DE Assets Library"/>
                <meta property="og:description"
                      content="Access and download various assets such as music, mods, and graphical enhancements for Age of Empires: Definitive Edition."/>
                <meta property="og:image" content="/images/bg-home.jpg" />
                <meta property="og:url" content={`${domain}/assets`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="AoE DE Assets Library"/>
                <meta name="twitter:description"
                      content="Find and download high-quality assets like music, mods, and graphics for Age of Empires: Definitive Edition."/>
                <meta name="twitter:image" content="/images/bg-home.jpg" />
                <link rel="canonical" href={`${domain}/assets`}/>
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
                <div className="text-xl font-bold mb-4">{tTranslation("assets.thisSiteDeveloping")}</div>
                <div>
                    <h1 className="text-xl font-bold mb-4">{tTranslation("assets.downloadMusicTitle")}</h1>
                    <Table
                        data={musicData}
                        columns={musicColumns}
                        withPagination={true}
                        itemsPerPage={musicSizePerPage}
                        page={musicPage}
                        onPageChange={(page) => setMusicPage(page)}
                        sttColumn={true}
                        totalPages={musicTotalPage}
                    />
                </div>
                <div className="mt-5">
                    <div className="text-xl font-bold mb-4">{tTranslation("assets.downloadAIMode")}</div>
                    <Table
                        data={aiModData}
                        columns={aiModColumns}
                        withPagination={true}
                        itemsPerPage={aiModSizePerPage}
                        page={aiModPage}
                        onPageChange={(page) => setAiModPage(page)}
                        sttColumn={true}
                        totalPages={aiModTotalPage}
                    />
                </div>
            </Container>
        </>
    )
}

export default Assets;

Assets.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}