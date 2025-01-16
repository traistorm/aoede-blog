import Image from "next/image";
import Link from "next/link";
import {cx} from "../utils/all";
import {PhotoIcon} from "@heroicons/react/24/outline";
import CategoryLabel from "./category";
import {formatDatePattern} from "../utils/dateUtils";
import {useEffect, useState} from "react";
import images from "../public/images";
import {User} from "../model/model";

export default function PostList({post, aspect, minimal, pathPrefix, preloadImage, fontSize, fontWeight, isLoading}) {
    const [authorShow, setAuthorShow] = useState<User>({});
    useEffect(() => {
        if (post) {
            setAuthorShow(JSON.parse(post.author));
        }
    }, [post]);
    return (
        <>
            <div className={cx("group cursor-pointer", minimal && "grid gap-10 md:grid-cols-2")}>
                <div
                    className={cx("overflow-hidden rounded-md bg-gray-100 transition-all hover:scale-105 dark:bg-gray-800"
                    )}>
                    <Link
                        className={cx(
                            "relative block",
                            aspect === "landscape"
                                ? "aspect-video"
                                : aspect === "custom"
                                    ? "aspect-[5/4]"
                                    : "aspect-square"
                        )}
                        href={`/article/${post.titleUrl}`}
                    >
                        {post.thumbnailImageUrlMobile && post.thumbnailImageUrl ? (
                            <>
                                {/* Ảnh dành cho mobile */}
                                <Image
                                    src={post.thumbnailImageUrlMobile}
                                    alt={"Thumbnail"}
                                    priority={preloadImage ? true : false}
                                    className="object-cover transition-all md:hidden" // Ảnh chỉ hiển thị trên màn hình nhỏ
                                    fill
                                    sizes="(min-width: 768px) 100vw"
                                />

                                {/*Ảnh dành cho desktop*/}
                                <Image
                                    src={post.thumbnailImageUrl}
                                    alt={"Thumbnail"}
                                    priority={preloadImage ? true : false}
                                    className="object-cover transition-all hidden md:block" // Ảnh chỉ hiển thị trên màn hình lớn
                                    fill
                                    sizes="(min-width: 768px) 100vw"
                                />
                            </>
                        ) : (
                            <span
                                className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-gray-200">
                                <PhotoIcon />
                            </span>
                        )}
                    </Link>
                </div>
                <div className={cx(minimal && "flex items-center")}>
                    <div>
                        <CategoryLabel
                            categories={post.categories}
                            nomargin={minimal}
                        />
                        <h2
                            className={cx(
                                fontSize === "large"
                                    ? "text-2xl"
                                    : minimal
                                        ? "text-3xl"
                                        : "text-lg",
                                fontWeight === "normal"
                                    ? "line-clamp-2 font-medium  tracking-normal text-black"
                                    : "font-semibold leading-snug tracking-tight",
                                "mt-2    dark:text-white"
                            )}>
                            <Link href={`/article/${post.titleUrl}`}>
                                <span className="bg-gradient-to-r from-green-200 to-green-100 bg-[length:0px_10px] bg-left-bottom bg-no-repeat
                                transition-[background-size] duration-500 hover:bg-[length:100%_3px] group-hover:bg-[length:100%_10px]
                                dark:from-purple-800 dark:to-purple-900">
                                    {post.title}
                                </span>
                            </Link>
                        </h2>

                        <div className="hidden">
                            {post.excerpt && (
                                <p className="mt-2 line-clamp-3 text-sm text-gray-500 dark:text-gray-400">
                                    <Link
                                        href={`/article/${
                                            pathPrefix ? `${pathPrefix}/` : ""
                                        }${post.slug.current}`}>
                                        {post.excerpt}
                                    </Link>
                                </p>
                            )}
                        </div>

                        <div className="mt-3 flex items-center space-x-3 text-gray-500 dark:text-gray-400">
                            <Link href={`/author/${authorShow?.username}`}>
                                <div className="flex items-center gap-3">
                                    <div className="relative h-5 w-5 flex-shrink-0">
                                        <Image
                                            src={authorShow?.avatarUrl || images.notFound}
                                            alt={post?.createdBy}
                                            className="rounded-full object-cover"
                                            fill
                                            sizes="20px"
                                        />
                                    </div>
                                    <span className="truncate text-sm">
                                        {authorShow?.fullName}
                                    </span>
                                </div>
                            </Link>
                            <span className="text-xs text-gray-300 dark:text-gray-600">
                                &bull;
                            </span>
                            <time
                                className="truncate text-sm"
                                dateTime={post?.created || post.created}>
                                {formatDatePattern(post?.created, "MMMM dd, yyyy")}
                            </time>
                            <span className="text-xs text-gray-300 dark:text-gray-600">
                                &bull;
                            </span>
                            <span className="truncate text-sm whitespace-nowrap">{post?.viewCount} views</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
