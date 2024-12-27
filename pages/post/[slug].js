import DefaultLayout from "../../layout/defaultlayout/default.layout";
import {useRouter} from "next/router";
import {useEffect, useState} from "react";
import {getPostByTitle} from "../../api/blogs.api";
import Container from "../../components/container";
import CategoryLabel from "../../components/category";
import Link from "next/link";
import {formatDatePattern} from "../../utils/dateUtils";
import Image from "next/image";
import { PortableText as PortableTextComponent } from "@portabletext/react";
import AuthorCard from "../../components/authorCard";
import {useTranslation} from "react-i18next";

export default function PostDetail ({}) {
    const { t: tTranslation } = useTranslation();
    const [post, setPost] = useState({})
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        if (router.query.slug) {
            // Get post when slug ready
            getPostByTitle(router.query.slug).then((res) => {
                setIsLoading(false);
                setPost(res.data);
            }, (err) => {
                setIsLoading(false);
            })
        }
    }, [router.query.slug]); // Chạy khi slug thay đổi

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }
    if (isLoading) {
        return (
            <>
                <Container className="!pt-0">
                    <div className="mx-auto max-w-screen-md">
                        {/* Skeleton cho Category Label */}
                        <div className="flex justify-center mb-2">
                            <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                        </div>

                        {/* Skeleton cho Title */}
                        <div className="h-8 w-3/4 bg-gray-300 dark:bg-gray-700 mx-auto rounded mb-4 animate-pulse"></div>

                        {/* Skeleton cho Author và Date */}
                        <div className="mt-3 flex justify-center space-x-3 text-gray-500">
                            <div className="flex items-center gap-3">
                                {/* Skeleton cho Avatar */}
                                <div className="h-10 w-10 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse"></div>
                                {/* Skeleton cho Author Name và Date */}
                                <div>
                                    <div className="h-4 w-24 bg-gray-300 dark:bg-gray-700 rounded mb-2 animate-pulse"></div>
                                    <div className="flex items-center space-x-2 text-sm">
                                        <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                                        <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>

                {/* Skeleton cho Thumbnail Image */}
                <div className="relative z-0 mx-auto aspect-video max-w-screen-lg overflow-hidden bg-gray-300 dark:bg-gray-700 lg:rounded-lg animate-pulse"></div>

                <Container>
                    <article className="mx-auto max-w-screen-md">
                        {/* Skeleton cho nội dung bài viết */}
                        <div className="prose mx-auto my-3 space-y-4">
                            <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-4 w-5/6 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-4 w-2/3 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-4 w-4/5 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                        </div>

                        {/* Skeleton cho nút View All Posts */}
                        <div className="mb-7 mt-7 flex justify-center">
                            <div className="bg-gray-300 dark:bg-gray-700 rounded-full px-5 py-2 text-sm w-32 h-8 animate-pulse"></div>
                        </div>

                        {/* Skeleton cho Author Card */}
                        <div className="flex gap-4 items-center mt-5">
                            <div className="w-16 h-16 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                                <div className="h-4 w-1/3 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                            </div>
                        </div>
                    </article>
                </Container>
            </>
        );
    }
    return (
        <>
            <Container className="!pt-0">
                <div className="mx-auto max-w-screen-md ">
                    <div className="flex justify-center">
                        <CategoryLabel categories={post.categories} />
                    </div>

                    <h1 className="text-brand-primary mb-3 mt-2 text-center text-3xl font-semibold tracking-tight dark:text-white lg:text-4xl lg:leading-snug">
                        {post.title}
                    </h1>

                    <div className="mt-3 flex justify-center space-x-3 text-gray-500 ">
                        <div className="flex items-center gap-3">
                            <div className="relative h-10 w-10 flex-shrink-0">
                                {post?.author && (
                                    <Link href={`/author/${JSON.parse(post?.author).username}`}>
                                        <Image
                                            src={JSON.parse(post?.author).avatarUrl}
                                            alt={JSON.parse(post?.author).fullName}
                                            className="rounded-full object-cover"
                                            fill
                                            sizes="40px"
                                        />
                                    </Link>
                                )}
                            </div>
                            <div>
                                <p className="text-gray-800 dark:text-gray-400">
                                    {
                                        post?.author && (
                                            <Link href={`/author/${JSON.parse(post?.author).username}`}>
                                                {JSON.parse(post?.author).fullName}
                                            </Link>
                                        )
                                    }
                                </p>
                                <div className="flex items-center space-x-2 text-sm">
                                    <time
                                        className="truncate text-sm"
                                        dateTime={post?.created || post.created}>
                                        {formatDatePattern(post?.created, "MMMM dd, yyyy")}
                                    </time>
                                    <span>· {post.readingTimeMinute || "5"} min read</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>

            <div className="relative z-0 mx-auto aspect-video max-w-screen-lg overflow-hidden lg:rounded-lg">
                {post?.thumbnailImageUrl && (
                    <Image
                        src={post.thumbnailImageUrl}
                        alt={"Thumbnail"}
                        loading="eager"
                        fill
                        sizes="100vw"
                        className="object-cover"
                    />
                )}
            </div>

            <Container>
                <article className="mx-auto max-w-screen-md">
                    {
                        post?.content && (
                            <div className="prose mx-auto my-3 dark:prose-invert prose-a:text-blue-600" dangerouslySetInnerHTML={{ __html: post.content }}></div>
                        )
                    }
                    <div className="mb-7 mt-7 flex justify-center">
                        <Link
                            href="/"
                            className="bg-brand-secondary/20 rounded-full px-5 py-2 text-sm text-blue-600 dark:text-blue-500 ">
                            ← {tTranslation('blog.footer.viewOtherPosts')}
                        </Link>
                    </div>
                    {post.author && <AuthorCard author={post.author} />}
                </article>
            </Container>
        </>
    )
}

PostDetail.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}