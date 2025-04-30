import React, {useEffect, useState} from "react";
import Container from "../../components/container";
import Link from "next/link";
import {formatDatePattern} from "../../utils/dateUtils";
import HtmlLoading from "../../components/html-load/html-loading";
import dynamic from "next/dynamic";
import useFormValidate from "../../hook/use-form-validate";
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const initDataFrom = {
    fields: ["title", "content", "categories", "thumbnailImage"],
    value: {
        author: null,
        title: null,
        content: "<p><br></p>",
        categories: [],
        thumbnailImage: null,
        datePosted: null
    },
    rules: {
        title: { required: true, minLength: 20, maxLength: 100, pattern: {value: /^[a-zA-Z0-9 ]+$/, message: "The title field contains only letters and numbers"} },
        content: { required: true, minLength: 100, maxLength: 2000 },
        categories: { required: true },
        author: { required: true },
        thumbnailImage: { required: true },
        datePosted: { required: true },
    },
    types: {
        title: 'input',
        categories: 'dropdown',
        author: 'dropdown',
        content: "input-react-quill",
        thumbnailImage: "image",
        datePosted: "datePicker",
    },
};

export default function ArticleComment({comments, user, submittingComment, submitComment}) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const {
        values,
        errors,
        setErrors,
        register,
        handleSubmit,
        isValid,
        setValues,
        reloadForm,
        validateForm
    } = useFormValidate(initDataFrom);

    return (
        <>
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
                                        <div
                                            className="text-gray-800 dark:text-gray-400 text-sm italic">
                                            {formatDatePattern(comment?.created, "MMMM dd, yyyy HH:mm:ss")}
                                        </div>
                                    </div>
                                    <HtmlLoading htmlContent={comment?.content} className={""}/>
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
                                onClick={() => submitComment(values.comment, {
                                    onSuccess: () => reloadForm()
                                })}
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
                            <Link href={`/login`}
                                  className="text-blue-600 underline hover:text-blue-800">
                                Sign in to let us know what you think!
                            </Link>
                        </div>
                    </>
                )}
            </Container>
        </>
    )
}