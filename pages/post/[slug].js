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
import useFormValidate from "../../hook/useFormValidate";
import {createComment, getCommentsForPost} from "../../api/comment.api";
import 'react-quill/dist/quill.snow.css';
import dynamic from "next/dynamic";
import {useSelector} from "react-redux";

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const initDataFrom = {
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
    const {
        values,
        errors,
        register,
        handleSubmit,
        isValid,
        setValues
    } = useFormValidate(initDataFrom);

    const { t: tTranslation } = useTranslation();
    const [post, setPost] = useState({})
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [comments, setComments] = useState([])
    const user = useSelector(state => state.user);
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
            content: values.comment,
            postId: post.id,
            userId: user.id,
        }
        createComment(comment).then((res) => {

        })
    }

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
                            <div className="prose mx-auto my-3 dark:prose-invert prose-a:text-blue-600"
                                 dangerouslySetInnerHTML={{__html: post.content}}></div>
                        )
                    }
                    <div className="mb-7 mt-7 flex justify-center">
                        <Link
                            href="/post"
                            className="bg-brand-secondary/20 rounded-full px-5 py-2 text-sm text-blue-600 dark:text-blue-500 ">
                            ← {tTranslation('blog.footer.viewOtherPosts')}
                        </Link>
                    </div>
                    {post.author && <AuthorCard author={post.author}/>}
                </article>
            </Container>
            <div className="mx-auto max-w-screen-md border-t"></div>
            <Container>
                <div className="mx-auto max-w-screen-md space-y-5">
                    {comments?.map((comment) => (
                        <div className="flex gap-3">
                            <Link href={`/author/${comment.fullName}`}>
                                <img
                                    src={comment.avatarUrl}
                                    alt={comment.fullName}
                                    className="rounded-full object-cover h-10 w-10"
                                />
                            </Link>
                            <div>
                                <div dangerouslySetInnerHTML={{__html: comment?.content}} className=""></div>
                                <div className="text-gray-800 dark:text-gray-400 text-sm italic">
                                    {formatDatePattern(comment?.created, "MMMM dd, yyyy HH:mm:ss")}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
            <Container>
                {user? (
                    <>
                        <div className="mx-auto max-w-screen-md">
                            {/*<input
                            type="checkbox"
                            id=""
                            value={values.name}
                            {...register('name', 'input', initDataFrom.rules.name)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors.name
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
                                    }).onFocus()} // Gọi onFocus
                                    onBlur={() => register('comment', 'input-react-quill', {
                                        required: true,
                                        minLength: 10, maxLength: 255
                                    }).onBlur()}   // Gọi onBlur
                                    className={`border-2  ${
                                        errors.comment ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0' :
                                            'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                    }`}
                                />
                                {errors.comment && (
                                    <div className="mt-1 text-red-600">
                                        <small>{errors.comment}</small>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={submitComment}
                                disabled={!isValid()}
                                className={`cursor-pointer w-28 p-2 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200  dark:bg-white dark:text-black 
                ${!isValid() ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                Submit
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="mx-auto max-w-screen-md">
                            <Link href={`/login`} className="text-blue-600 underline hover:text-blue-800">
                                Sign in to let us know what you think!
                            </Link>
                        </div>
                    </>
                )}
            </Container>
        </>
    )
}

PostDetail.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}