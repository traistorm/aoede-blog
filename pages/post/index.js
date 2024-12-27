import {Suspense, useEffect, useState} from "react";
import Container from "../../components/container";
import Loading from "../../components/loading";
import Pagination from "../../components/pagination";
import PostList from "../../components/postlist";
import {getPosts} from "../../api/blogs.api";
import DefaultLayout from "../../layout/defaultlayout/default.layout";
import About from "../about";
import { useRouter } from 'next/router'
import {useTranslation} from "react-i18next";

export default function Post({}) {
    const { t: tTranslation } = useTranslation();

    const router = useRouter()
    const [page, setPage] = useState(0);
    const [sizePerPage, setSizePerPage] = useState(9);
    const [posts, setPosts] = useState([]);
    const [isFirstPage, setIsFirstPage] = useState(true)
    const [isLastPage, setIsLastPage] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    useEffect(() => {
        if (router.query.page) {
            getPosts(router.query.page, sizePerPage).then((res) => {
                setPosts(res.data)
                setPage(parseInt(router.query.page, 10))

                // Check end page
                setIsFirstPage(router.query.page == 0);
                setIsLastPage(res.data.length < sizePerPage);
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        } else {
            // Get page 0
            getPosts(0, sizePerPage).then((res) => {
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
    }, [router.query.page]); // Chỉ chạy khi tham số trang thay đổi

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }
    return (
        <>
            <Container className="relative">
                <h1 className="playpen-sans-font text-center text-xl font-semibold tracking-tight dark:text-white lg:text-2xl lg:leading-snug">
                    {tTranslation('blog.description.blog.tacticsSkillsAndMore')}
                </h1>
                <div className="text-center">
                    <p className="playpen-sans-font mt-2 text-lg">
                        {tTranslation('blog.description.blog.readWhatYouLikeHere')}
                    </p>
                </div>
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
                            Array.from({ length: 9 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="group cursor-pointer overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800"
                                >
                                    <div className="overflow-hidden rounded-md bg-gray-100 transition-all animate-pulse dark:bg-gray-800">
                                        <div className="h-64 w-full bg-gray-300 dark:bg-gray-700" />
                                        <div className="p-4 space-y-3">
                                            <div className="h-6 bg-gray-300 dark:bg-gray-700 w-3/4 rounded" />
                                            <div className="h-4 bg-gray-300 dark:bg-gray-700 w-1/2 rounded" />
                                            <div className="h-4 bg-gray-300 dark:bg-gray-700 w-2/3 rounded" />
                                            <div className="flex items-center space-x-3">
                                                <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-gray-700" />
                                                <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded" />
                                                <span className="text-xs text-gray-300 dark:text-gray-600">&bull;</span>
                                                <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            posts.map(post => (
                                <PostList key={post.id} post={post} aspect="square" isLoading={isLoading} />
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
