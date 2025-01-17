import {Suspense, useEffect, useState} from "react";
import Container from "../../components/container";
import Loading from "../../components/loading";
import Pagination from "../../components/pagination";
import PostList from "../../components/post-list";
import {getCategoryCombobox, getPosts} from "../../api/blogs.api";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import About from "../about";
import { useRouter } from 'next/router'
import {useTranslation} from "react-i18next";
import DropdownSearch from "../../components/ui/dropdown-search";
import Head from "next/head";

export default function Post({}) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();

    const router = useRouter()
    const [page, setPage] = useState(0);
    const [sizePerPage, setSizePerPage] = useState(9);
    const [posts, setPosts] = useState([]);
    const [isFirstPage, setIsFirstPage] = useState(true)
    const [isLastPage, setIsLastPage] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const [searchValue, setSearchValue] = useState('');
    const [searchValueTemp, setSearchValueTemp] = useState('');

    // Drop down
    const [categoryOptions, setCategoryOptions] = useState([])
    const [selectedOptions, setSelectedOptions] = useState([])

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchValue(searchValueTemp); // Cập nhật giá trị searchValue sau 200ms
        }, 200);

        // Xóa timeout nếu `searchValueTemp` thay đổi trước khi 200ms kết thúc
        return () => {
            clearTimeout(handler);
        };
    }, [searchValueTemp]);

    useEffect(() => {
        const selectedIds = [...new Set(
            categoryOptions
                .filter(option => selectedOptions.includes(option.label))
                .map(option => option.value)
        )];
        if (router.query.page) {
            getPosts(router.query.page, sizePerPage, searchValue, selectedIds).then((res) => {
                setPosts(res.data)
                setPage(parseInt(router.query.page as string, 10))

                // Check end page
                setIsFirstPage(router.query.page as string === "0");
                setIsLastPage(res.data.length < sizePerPage);
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        } else {
            // Get page 0
            getPosts(0, sizePerPage, searchValue, selectedIds).then((res) => {
                setPosts(res.data)
                setPage(0);

                // Check end page
                setIsFirstPage(true);
                setIsLastPage(res.data.length < sizePerPage);
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        }

    }, [router.query.page, selectedOptions, searchValue]); // Chỉ chạy khi tham số trang thay đổi

    useEffect(() => {
        // Get categories for search
        getCategoryCombobox().then((res) => {
            setCategoryOptions(res)
        }, (err) => {
        })
    }, [])

    const onSelectCategory = (selectedOptions) => {
        // console.log(selectedOptions)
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
                <title>Age of Empires Blog - Master Strategies & Skills in AoE</title>
                <meta name="description"
                      content="Discover top-notch strategies, advanced skills, and tips to dominate Age of Empires (AoE). Build your empire and become a pro today!"/>
                <meta property="og:title" content="Age of Empires Blog - Strategies & Skills to Dominate AoE"/>
                <meta property="og:description"
                      content="Comprehensive guides on Age of Empires (AoE) strategies, tips, and expert advice to enhance your gameplay and build the ultimate empire."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/article`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Age of Empires Blog - All About AoE Strategies"/>
                <meta name="twitter:description"
                      content="Get expert tips and strategies to master Age of Empires (AoE) and dominate your opponents with ease."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/article`}/>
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
            <Container className="relative">
                <h1 className="playpen-sans-font text-center text-xl font-semibold tracking-tight text-black dark:text-white lg:text-2xl lg:leading-snug">
                    {tTranslation('blog.description.blog.tacticsSkillsAndMore')}
                </h1>
                <div className="text-center">
                    <p className="playpen-sans-font mt-2 text-lg text-black dark:text-white">
                        {tTranslation('blog.description.blog.readWhatYouLikeHere')}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    <div className="flex space-x-2 col-span-2">
                        <input
                            id="search_value"
                            type="text"
                            placeholder={tTranslation('blog.description.article.search')}
                            name="email"
                            onChange={e => setSearchValueTemp(e.target.value)}
                            value={searchValueTemp}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 
      border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0`}
                        />
                        {/*<button
                            onClick={searchPosts}
                            className="cursor-pointer w-28 p-2 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black ">
                            Search
                        </button>*/}
                    </div>
                    <DropdownSearch onChange={onSelectCategory} options={categoryOptions}
                                    placeholder={tTranslation('blog.description.article.selectCategory')}
                                    selectedOptions={selectedOptions} setSelectedOptions={setSelectedOptions}
                                    errors={{}}/>
                </div>
                {/*<div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">

                </div>*/}
                {posts && posts?.length === 0 && (
                    <div className="flex h-40 items-center justify-center">
                                <span className="text-lg text-gray-500">
                                    End of the result!
                                </span>
                    </div>
                )}
                <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
                {
                        isLoading ? (
                            Array.from({length: 9}).map((_, index) => (
                                <div
                                    key={index}
                                    className="group cursor-pointer overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800"
                                >
                                    <div
                                        className="overflow-hidden rounded-md bg-gray-100 transition-all animate-pulse dark:bg-gray-800">
                                        <div className="h-64 w-full bg-gray-300 dark:bg-gray-700"/>
                                        <div className="p-4 space-y-3">
                                            <div className="h-6 bg-gray-300 dark:bg-gray-700 w-3/4 rounded"/>
                                            <div className="h-4 bg-gray-300 dark:bg-gray-700 w-1/2 rounded"/>
                                            <div className="h-4 bg-gray-300 dark:bg-gray-700 w-2/3 rounded"/>
                                            <div className="flex items-center space-x-3">
                                                <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-gray-700"/>
                                                <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"/>
                                                <span className="text-xs text-gray-300 dark:text-gray-600">&bull;</span>
                                                <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded"/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            posts.map(post => (
                                <PostList key={post.id} post={post} aspect="square" isLoading={isLoading}
                                          minimal={undefined} pathPrefix={undefined} preloadImage={undefined}
                                          fontSize={undefined} fontWeight={undefined}/>
                            ))
                        )
                    }
                </div>
                <Pagination
                    page={page}
                    setPage={setPage}
                    isFirstPage={isFirstPage}
                    isLastPage={isLastPage}
                />
            </Container>
        </>
    );
}

Post.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}
