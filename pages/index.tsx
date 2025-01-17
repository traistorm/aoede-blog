import Head from 'next/head';
import classNames from "classnames/bind";
import styles from "./home.module.scss";
import DefaultLayout from "../layout/defaultlayout/default-layout";
import Container from "../components/container";
import Link from "next/link";
import {useEffect, useState} from "react";
import {getPosts} from "../api/blogs.api";
import PostList from "../components/post-list";
import {useTranslation} from "react-i18next";
import {countVisit} from "../api/visit.api";
const cx = classNames.bind(styles)

export default function Home({user}) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN; // Lấy giá trị từ biến môi trường
    const { t: tTranslation } = useTranslation();
    const [sizePerPage, setSizePerPage] = useState(12)
    const [hasMorePost, setHasMorePost] = useState(true);
    const [postPage, setPostPage] = useState(0)
    const [posts, setPosts] = useState([])
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        getPosts(postPage, sizePerPage, null, null).then((res) => {
            setPosts(prevState => [...prevState, ...res.data])
            if (res.data.length < 10) {
                // Load 10 article per Call API
                setHasMorePost(false);
            }
            setIsLoading(false);
        }, (err) => {
            setIsLoading(false);
        })
        countVisit().then((res) => {
        })
    }, [postPage]);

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
                <title>Age of Empires Blog - Master Strategies & Skills in AoE</title>
                <meta name="description"
                      content="Discover top-notch strategies, advanced skills, and tips to dominate Age of Empires (AoE). Build your empire and become a pro today!"/>
                <meta property="og:title" content="Age of Empires Blog - Strategies & Skills to Dominate AoE"/>
                <meta property="og:description"
                      content="Comprehensive guides on Age of Empires (AoE) strategies, tips, and expert advice to enhance your gameplay and build the ultimate empire."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Age of Empires Blog - All About AoE Strategies"/>
                <meta name="twitter:description"
                      content="Get expert tips and strategies to master Age of Empires (AoE) and dominate your opponents with ease."/>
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
            {isLoading ? (
                <Container>
                    <div className="mb-10">
                        <p className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                            {tTranslation('blog.description.home.helloHopeYouFindSomethingInteresting')}
                        </p>
                    </div>
                    {/* First skeleton grid for landscape */}
                    <div className="grid gap-10 md:grid-cols-2 lg:gap-10">
                        {Array.from({length: 2}).map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse group cursor-pointer overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800"
                            >
                                <div className="h-64 w-full bg-gray-300 dark:bg-gray-700"/>
                                <div className="p-4 space-y-3">
                                    <div className="h-6 bg-gray-300 dark:bg-gray-700 w-3/4 rounded"/>
                                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-1/2 rounded"/>
                                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-2/3 rounded"/>
                                    <div className="flex items-center space-x-3">
                                        <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-gray-700"/>
                                        <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"/>
                                        <span className="text-xs text-gray-300 dark:text-gray-600">
                                    &bull;
                                </span>
                                        <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded"/>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Second skeleton grid for square */}
                    <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
                        {Array.from({length: 12}).map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse group cursor-pointer overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800"
                            >
                                <div className="h-64 w-full bg-gray-300 dark:bg-gray-700"/>
                                <div className="p-4 space-y-3">
                                    <div className="h-6 bg-gray-300 dark:bg-gray-700 w-3/4 rounded"/>
                                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-1/2 rounded"/>
                                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-2/3 rounded"/>
                                    <div className="flex items-center space-x-3">
                                        <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-gray-700"/>
                                        <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"/>
                                        <span className="text-xs text-gray-300 dark:text-gray-600">
                                    &bull;
                                </span>
                                        <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded"/>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* View all posts link skeleton */}
                    <div className="mt-10 flex justify-center">
                        <Link
                            href="#"
                            className="relative inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-2 pl-4 text-sm font-medium text-black dark:text-white hover:bg-gray-50 focus:z-20 disabled:pointer-events-none disabled:opacity-40 dark:border-gray-500 dark:bg-gray-800">
                            <span>{tTranslation('blog.footer.viewOtherPosts')}</span>
                        </Link>
                    </div>
                </Container>
            ) : (
                <Container>
                    <div className="mb-10">
                        <p className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                            {tTranslation('blog.description.home.helloHopeYouFindSomethingInteresting')}
                        </p>
                    </div>
                    {/* First grid for landscape */}
                    <div className="grid gap-10 md:grid-cols-2 lg:gap-10">
                        {posts.slice(0, 2).map(post => (
                            <PostList
                                key={post.id}
                                post={post}
                                aspect="landscape"
                                preloadImage={true} minimal={undefined} pathPrefix={undefined} fontSize={undefined}
                                fontWeight={undefined} isLoading={undefined}                            />
                        ))}
                    </div>
                    {/* Second grid for square */}
                    <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
                        {posts.slice(2, 11).map(post => (
                            <PostList key={post.id} post={post} aspect="square" minimal={undefined}
                                      pathPrefix={undefined} preloadImage={undefined} fontSize={undefined}
                                      fontWeight={undefined} isLoading={undefined} />
                        ))}
                    </div>
                    {/* View all posts link */}
                    <div className="mt-10 flex justify-center">
                        <Link
                            href="/article"
                            className="relative inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-2 pl-4 text-sm font-medium text-black dark:text-white hover:bg-gray-50 focus:z-20 disabled:pointer-events-none disabled:opacity-40 dark:border-gray-500 dark:bg-gray-800 ">
                            <span>{tTranslation('blog.footer.viewOtherPosts')}</span>
                        </Link>
                    </div>
                </Container>
            )}
        </>
  );
}

Home.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}
