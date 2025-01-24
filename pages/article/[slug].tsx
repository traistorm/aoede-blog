import DefaultLayout from "../../layout/defaultlayout/default-layout";
import {useRouter} from "next/router";
import React, {useEffect, useState} from "react";
import {getPostByTitle, getPostSuggest} from "../../api/blogs.api";
import Container from "../../components/container";
import CategoryLabel from "../../components/category";
import Link from "next/link";
import {formatDatePattern} from "../../utils/dateUtils";
import Image from "next/image";
import AuthorCard from "../../components/author-card";
import {useTranslation} from "react-i18next";
import useFormValidate from "../../hook/use-form-validate";
import {createComment, getCommentsForPost} from "../../api/comment.api";
import 'react-quill/dist/quill.snow.css';
import dynamic from "next/dynamic";
import {useSelector} from "react-redux";
import Head from "next/head";
import { Tooltip } from 'react-tooltip'
import HtmlLoading from "../../components/html-load/html-loading";
import {Post, RootState, User, Comment} from "../../model/model";
import images from "../../public/images";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import PostList from "../../components/post-list";
import PostListSuggest from "../../components/post-list-suggest";
import CustomEditor from "../../components/html-load/custom-editor";
import Button from "../../components/ui/button";
import Dropdown from "../../components/ui/dropdown";
import UploadImage from "../../components/ui/upload-image";
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const initDataFrom = {
    fields: ["comment"],
    value: {
        comment: ''
    },
    rules: {
        comment: { required: true, minLength: 10, maxLength: 255 },
    },
    types: {
        name: 'input',
    },
};

export default function PostDetail ({}) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const {
        values,
        errors,
        setErrors,
        register,
        handleSubmit,
        isValid,
        setValues,
        reloadForm
    } = useFormValidate(initDataFrom);

    const { t: tTranslation } = useTranslation();
    const [post, setPost] = useState<Post>({})
    const [suggestPosts, setSuggestPosts] = useState<Post[]>([]);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [submittingComment, setSubmittingComment] = useState(false);
    const [comments, setComments] = useState<Comment[]>([]);
    const user = useSelector((state: RootState) => state.user);
    const [tooltipShareText, setTooltipShareText] = useState("Share this article");
    const [tooltipReportText, setTooltipReportText] = useState("Report this article");
    const [articleNotFound, setArticleNotFound] = useState(false);

    const [isEditArticle, setIsEditArticle] = useState(false);

    useEffect(() => {
        if (router.query.slug) {
            // Get article when slug ready
            getPostByTitle(router.query.slug).then((res) => {
                if (res.data) {
                    setPost(res.data);
                    // Get post suggest
                    getPostSuggest(res.data.id).then((res) => {
                        setSuggestPosts(res);
                    }, (err) => {
                    })
                } else {
                    setArticleNotFound(true);
                }
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        }
    }, [router.query.slug]); // Chạy khi slug thay đổi
    useEffect(() => {
        if (post.id) {
            getCommentsForPost(post.id).then(comments => {
                setComments(comments);
            })
        }
    }, [post]);

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    const submitComment = () => {
        // Build comment
        let comment = {
            content: values.comment as string,
            postId: post.id,
            userId: user.id
        }
        setSubmittingComment(true);
        createComment(comment).then((res) => {
            setSubmittingComment(false);
            setComments(prevComments  => [...prevComments, res]);
            reloadForm();
        })
    }

    const copyLinkThisPost = () => {
        let postUrl = `${domain}/article/${router.query.slug}`
        navigator.clipboard.writeText(postUrl).then(() => {
            setTooltipShareText("Copied!");
            setTimeout(() => {
                setTooltipShareText("Share this article");
            }, 2000);
        });
    }

    const reportThisArticle = () => {
        setTooltipReportText("Reported this article!");
        setTimeout(() => {
            setTooltipReportText("Report this article");
        }, 2000);
    }

    const saveArticle = () => {
        setIsEditArticle(false);
    }

    const editArticle = () => {
        setIsEditArticle(true);
    }

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }
    if (isLoading) {
        return (
            <>
                <Head>
                    <title>{post.title} - Age of Empires Blog</title>
                    <meta name="description"
                          content="Discover top-notch strategies, advanced skills, and tips to dominate Age of Empires (AoE). Build your empire and become a pro today!"/>
                    <meta property="og:title" content="Age of Empires Blog - Strategies & Skills to Dominate AoE"/>
                    <meta property="og:description"
                          content="Comprehensive guides on Age of Empires (AoE) strategies, tips, and expert advice to enhance your gameplay and build the ultimate empire."/>
                    <meta property="og:image" content="/images/bg-home.jpg.jpg"/>
                    <meta property="og:url" content={`${domain}/article/${post.title}`}/>
                    <meta property="og:type" content="website"/>
                    <meta name="twitter:card" content="summary_large_image"/>
                    <meta name="twitter:title" content="Age of Empires Blog - All About AoE Strategies"/>
                    <meta name="twitter:description"
                          content="Get expert tips and strategies to master Age of Empires (AoE) and dominate your opponents with ease."/>
                    <meta name="twitter:image" content="/images/bg-home.jpg.jpg"/>
                    <link rel="canonical" href={`${domain}/article/${post.title}`}/>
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
                <Container className="!pt-0">
                    <div className="mx-auto max-w-screen-md">
                        {/* Skeleton cho Category Label */}
                        <div className="flex justify-center mb-2">
                            <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                        </div>

                        {/* Skeleton cho Title */}
                        <div
                            className="h-8 w-3/4 bg-gray-300 dark:bg-gray-700 mx-auto rounded mb-4 animate-pulse"></div>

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
            <Head>
                <title>{post.title} - Age of Empires Blog</title>
                <meta name="description"
                      content="Discover top-notch strategies, advanced skills, and tips to dominate Age of Empires (AoE). Build your empire and become a pro today!"/>
                <meta property="og:title" content="Age of Empires Blog - Strategies & Skills to Dominate AoE"/>
                <meta property="og:description"
                      content="Comprehensive guides on Age of Empires (AoE) strategies, tips, and expert advice to enhance your gameplay and build the ultimate empire."/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content="https://traistorm.io.vn"/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Age of Empires Blog - All About AoE Strategies"/>
                <meta name="twitter:description"
                      content="Get expert tips and strategies to master Age of Empires (AoE) and dominate your opponents with ease."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/article/${post.title}`}/>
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
            {
                articleNotFound ? (
                    <>
                        <Container className="!pt-0 min-h-[70vh]">
                            <div className="mx-auto max-w-screen-md">
                                <div className="p-5 flex items-center justify-center h-[60vh] rounded-lg">
                                    <div className="text-center">
                                        <img
                                            src="/images/not-found-article-no-bg.gif"
                                            alt="Article Not Found"
                                            className="mx-auto mb-5"
                                            style={{ maxWidth: '100%', maxHeight: '300px' }}
                                        />
                                        <h2 className="text-4xl font-bold text-red-500 mb-4">
                                            {tTranslation('blog.description.article.notFoundArticle')}
                                        </h2>
                                        <Link
                                            href="/"
                                            className="text-blue-500 hover:text-blue-700 transition duration-300"
                                        >
                                            {tTranslation('blog.description.article.notFoundArticleGoHome')}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </>
                ) : (
                    <>
                        <div className="text-center">
                            <Button
                                label={isEditArticle ? 'Save Article' : 'Edit Article'}
                                onClick={isEditArticle ? saveArticle : editArticle}
                                icon={isEditArticle ? 'bi bi-check2-square' : 'bi bi-pencil-fill'}
                                hasBackground={true}  // Có nền
                                className=""
                            />
                        </div>
                        {
                            !isEditArticle ? (
                                <>
                                    <Container className="!pt-0">
                                        <div className="mx-auto max-w-screen-md">
                                            <div className="flex justify-center">
                                                <CategoryLabel categories={post.categories}/>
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
                                                                    src={JSON.parse(post?.author)?.avatarUrl || images.avtarDefault}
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
                                                                dateTime={post?.created.toString() || post.created.toString()}>
                                                                {formatDatePattern(post?.created, "MMMM dd, yyyy")}
                                                            </time>
                                                            <span className="italic">· {post?.readingTimeMinute || "5"} min read</span>
                                                            <span className="italic flex items-center gap-2 text-sm leading-none text-black dark:text-white">
                                                    · {post?.viewCount}
                                                    <i className="bi bi-eye text-base"></i>
                                                </span>
                                                            <span className="italic">· {post?.viewCount} views</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Container>

                                    <div
                                        className="relative z-0 mx-auto aspect-w-16 aspect-h-4 max-w-screen-lg overflow-hidden lg:rounded-lg">
                                        {post?.thumbnailImageUrl && (
                                            <Image
                                                src={post.thumbnailImageUrl || images.bgLoginSub}
                                                alt={"Thumbnail"}
                                                loading="eager"
                                                fill
                                                sizes="100vw"
                                                className="object-cover w-full h-full"
                                            />
                                        )}
                                    </div>

                                    <Container>
                                        <article className="mx-auto max-w-screen-md">
                                            {
                                                post?.content && (
                                                    <HtmlLoading htmlContent={post.content} className={"prose mx-auto my-3 dark:prose-invert dark:text-white prose-a:text-blue-600 article-content"} />
                                                )
                                            }
                                            <div className="prose mx-auto my-3 dark:prose-invert prose-a:text-blue-600 space-x-4">
                                                <i
                                                    id={"share-icon"}
                                                    onClick={copyLinkThisPost}
                                                    className="bi bi-share text-xl cursor-pointer text-gray-600 dark:text-white hover:text-blue-500 transition-colors duration-300"
                                                ></i>
                                                <i
                                                    id={"report-icon"}
                                                    onClick={reportThisArticle}
                                                    className="bi bi-flag text-xl cursor-pointer text-gray-600 dark:text-white hover:text-blue-500 transition-colors duration-300"
                                                ></i>
                                                <Tooltip anchorSelect="#share-icon" place="top">
                                                    {tooltipShareText}
                                                </Tooltip>
                                                <Tooltip anchorSelect="#report-icon" place="top">
                                                    {tooltipReportText}
                                                </Tooltip>
                                            </div>

                                            <div className="mb-7 mt-7 flex justify-center">
                                                <Link
                                                    href="/article"
                                                    className="bg-brand-secondary/20 rounded-full px-5 py-2 text-sm text-blue-600 dark:text-blue-500 ">
                                                    ← {tTranslation('blog.footer.viewOtherPosts')}
                                                </Link>
                                            </div>
                                            {post.author && <AuthorCard author={post.author}/>}
                                        </article>
                                    </Container>
                                </>
                            ) : (
                                <>
                                    <Container className="!pt-0 mt-2">
                                        <div className="mb-2">
                                            <Dropdown
                                                selectedOptions={selectedCategories}
                                                setSelectedOptions={setSelectedCategories}
                                                errors={errors}
                                                options={categoryOptions}
                                                placeholder={"Select a article category"}
                                                onChange={(selectedOptions) => {
                                                    const event = {
                                                        target: {name: 'categories', value: selectedOptions || []},
                                                    };
                                                    register('categories', 'dropdown', {required: true}).onChange(event);
                                                }}
                                                onFocus={(selectedOptions) => {
                                                    const event = {
                                                        target: {name: 'categories', value: selectedOptions || []},
                                                    };
                                                    register('categories', 'dropdown', {required: true}).onFocus(event);
                                                }}
                                                onBlur={(selectedOptions) => {
                                                    const event = {
                                                        target: {name: 'categories', value: selectedOptions || []},
                                                    };
                                                    register('categories', 'dropdown', {required: true}).onBlur(event);
                                                }}
                                            >
                                            </Dropdown>
                                            {errors?.categories && (
                                                <div className="mt-1 text-red-600">
                                                    <small>{errors?.categories}</small>
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-2">
                                            <input
                                                type="text"
                                                placeholder={tTranslation("contact.YourName")}
                                                value={values?.name}
                                                {...register('name', 'input', initDataFrom.rules.name)}
                                                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                                    errors?.name
                                                        ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                                        : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                                }`}
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <input
                                                type="text"
                                                placeholder={tTranslation("contact.YourName")}
                                                value={values?.name}
                                                {...register('name', 'input', initDataFrom.rules.name)}
                                                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                                    errors?.name
                                                        ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                                        : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                                }`}
                                            />
                                        </div>
                                        <div>
                                            <UploadImage
                                                setAlertDataFunction={setAlertDataFunction}
                                                value={values?.thumbnailImage}
                                                placeholder="Choose a thumbnail"
                                                error={errors?.thumbnailImage}
                                                field={"thumbnailImageUrl"}
                                                setValues={setValues}
                                                onChange={(value) => {
                                                    // Gọi onChange từ register
                                                    const event = {
                                                        target: {name: 'thumbnailImage', value: value || null},
                                                    };
                                                    register('thumbnailImage', 'image', {required: true,}).onChange({target: {value}});
                                                }}
                                                onFocus={(value) => {
                                                    // Gọi onChange từ register
                                                    const event = {
                                                        target: {name: 'thumbnailImage', value: value || null},
                                                    };
                                                    register('thumbnailImage', 'image', {required: true,}).onFocus({target: {value}});
                                                }}
                                            >

                                            </UploadImage>
                                            {errors?.thumbnailImage && (
                                                <div className="mt-1 text-red-600">
                                                    <small>{errors?.thumbnailImage}</small>
                                                </div>
                                            )}
                                        </div>
                                    </Container>

                                    {/*<div
                                        className="relative z-0 mx-auto aspect-w-16 aspect-h-4 max-w-screen-lg overflow-hidden lg:rounded-lg">
                                        {post?.thumbnailImageUrl && (
                                            <Image
                                                src={post.thumbnailImageUrl || images.bgLoginSub}
                                                alt={"Thumbnail"}
                                                loading="eager"
                                                fill
                                                sizes="100vw"
                                                className="object-cover w-full h-full"
                                            />
                                        )}
                                    </div>*/}

                                    <Container>
                                        <article className="mx-auto max-w-screen-md">
                                            <CustomEditor initContent={post?.content}/>
                                        </article>
                                    </Container>
                                </>
                            )
                        }
                        <div className="mx-auto max-w-screen-md border-t"></div>
                        <Container>
                            <div className="mx-auto max-w-screen-md space-y-5">
                                {comments?.length > 0 ? (
                                    comments.map((comment) => (
                                        <div className="flex gap-3" key={comment.id}>
                                            <Link href={`/author/${comment.fullName}`}>
                                                <img
                                                    src={comment.avatarUrl || "/images/avatar-default.png"}
                                                    alt={"avatar"}
                                                    className="rounded-full object-cover h-10 w-10"
                                                />
                                            </Link>
                                            <div>
                                                <div className="flex items-center gap-3">
                                                    <div>
                                                        <div>{comment.fullName}</div>
                                                    </div>
                                                    <div className="text-gray-800 dark:text-gray-400 text-sm italic">
                                                        {formatDatePattern(comment?.created, "MMMM dd, yyyy HH:mm:ss")}
                                                    </div>
                                                </div>
                                                <HtmlLoading htmlContent={comment?.content} className={""} />
                                                {/*<div dangerouslySetInnerHTML={{__html: comment?.content}} className=""></div>*/}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-gray-500 dark:text-gray-400 italic">
                                        No comments available yet.
                                    </div>
                                )}
                            </div>
                        </Container>
                        <Container>
                            {user ? (
                                <>
                                    <div className="mx-auto max-w-screen-md">
                                        {/*<input
                            type="checkbox"
                            id=""
                            value={values.name}
                            {...register('name', 'input', initDataFrom.rules.name)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors?.name
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}*/}

                                        <div className="mb-3 custom-quill-editor">
                                            <ReactQuill
                                                placeholder="Share your thoughts..."
                                                id="comment"
                                                value={values.comment}
                                                onChange={(value) => {
                                                    // Gọi onChange từ register
                                                    register('comment', 'input-react-quill', {
                                                        required: true,
                                                        minLength: 10,
                                                        maxLength: 2000
                                                    }).onChange({target: {value}});
                                                }}
                                                onFocus={() => register('comment', 'input-react-quill', {
                                                    required: true,
                                                    minLength: 10,
                                                    maxLength: 255
                                                }).onFocus(null)} // Gọi onFocus
                                                onBlur={() => register('comment', 'input-react-quill', {
                                                    required: true,
                                                    minLength: 10, maxLength: 255
                                                }).onBlur(null)}   // Gọi onBlur
                                                className={`border-2  ${
                                                    errors?.comment ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0' :
                                                        'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                                }`}
                                            />
                                            {errors?.comment && (
                                                <div className="mt-1 text-red-600">
                                                    <small>{errors?.comment}</small>
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            onClick={submitComment}
                                            disabled={!isValid() || submittingComment}
                                            className={`cursor-pointer w-28 p-2 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200  dark:bg-white dark:text-black 
                ${!isValid() || submittingComment ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                            Submit
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="mx-auto max-w-screen-md">
                                        <Link href={`/login.tsx`} className="text-blue-600 underline hover:text-blue-800">
                                            Sign in to let us know what you think!
                                        </Link>
                                    </div>
                                </>
                            )}

                            {/* Bổ sung danh sách bài viết gợi ý */}
                            <div className="mt-10">
                                <h2 className="text-xl font-semibold mb-5 dark:text-white">
                                    Recommended Posts
                                </h2>
                                <Swiper
                                    modules={[Pagination]}
                                    spaceBetween={20}
                                    slidesPerView={1}
                                    pagination={{ clickable: true }}
                                    breakpoints={{
                                        640: { slidesPerView: 2 }, // Hiển thị 2 bài viết trên màn hình >= 640px
                                        1024: { slidesPerView: 3 }, // Hiển thị 3 bài viết trên màn hình >= 1024px
                                    }}
                                    className="custom-swiper"
                                    style={{ paddingBottom: '40px' }} // Tăng khoảng cách toàn phần dưới cho dễ kiểm tra
                                >
                                    {suggestPosts.map((post, index) => (
                                        <SwiperSlide key={index}>
                                            <PostListSuggest key={post.id} post={post} aspect="square" isLoading={isLoading}
                                                      minimal={undefined} pathPrefix={undefined} preloadImage={undefined}
                                                      fontSize={undefined} fontWeight={undefined}/>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </Container>
                    </>
                )
            }
        </>
    )
}

PostDetail.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}