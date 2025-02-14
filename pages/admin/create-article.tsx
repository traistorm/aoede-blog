import Container from "../../components/container";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import ContainerPage from "../../components/container-page";
import React, {useEffect, useState} from "react";
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import {useRouter} from "next/router";
import {useTranslation} from "next-i18next";
import {useSelector} from "react-redux";
import Head from "next/head";
import {RootState} from "../../model/model";
import EditArticle from "../../components/article/edit-article";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function CreateArticle({setAlertDataFunction, handleErrorFunction}) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN; // Lấy giá trị từ biến môi trường
    const [post, setPost] = useState({});
    const { t, i18n } = useTranslation('translation');
    const router = useRouter();
    const user = useSelector((state: RootState) => state.user);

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

    const callBackCreatePost = () => {

    }

    const cancelEditPost = () => {

    }

    return (
        <>
            <Head>
                <title>Create Post - Age of Empires Blog</title>
                <meta name="description"
                      content="Create a new post on Age of Empires Blog. Share your strategies, tips, and gameplay experiences with the community."/>
                <meta property="og:title" content="Create Post - Age of Empires Blog"/>
                <meta property="og:description"
                      content="Share your expert tips and strategies by creating a new post on Age of Empires Blog."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/create-post`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Create Post - Age of Empires Blog"/>
                <meta name="twitter:description"
                      content="Contribute your insights and strategies by creating a post on Age of Empires Blog."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/create-post`}/>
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
                    <div className="text-center mb-5">
                        <p className="playpen-sans-font text-center text-xl font-semibold tracking-tight dark:text-white lg:text-2xl lg:leading-snug">
                            Your Space to Create a Blog Post Begins Here!
                        </p>
                    </div>
                    <EditArticle post={post} setAlertDataFunction={setAlertDataFunction} callBackCreatePost={callBackCreatePost} />
                </ContainerPage>
            </Container>
        </>
    );
}

CreateArticle.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}