import Container from "../../components/container";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import ContainerPage from "../../components/container-page";
import React, {useEffect, useState} from "react";
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import useFormValidate from "../../hook/use-form-validate";
import Dropdown from "../../components/ui/dropdown";
import {createPost, getCategoryCombobox} from "../../services/blogs.api";
import UploadImage from "../../components/ui/upload-image";
import {useRouter} from "next/router";
import {useApiContext} from "../../provider/apiContext";
import {useTranslation} from "next-i18next";
import {useSelector} from "react-redux";
import Head from "next/head";
import {RootState} from "../../model/model";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

const initDataFrom = {
    fields: ["title", "description", "content", "categories", "thumbnailImage"],
    value: {
        title: '',
        description: '',
        content: "<p><br></p>",
        categories: [],
        thumbnailImage: ''
    },
    rules: {
        title: { required: true, minLength: 20, maxLength: 100, pattern: {value: /^[a-zA-Z0-9 ]+$/, message: "The title field contains only letters and numbers"} },
        description: { required: true, minLength: 20, maxLength: 100 },
        content: { required: true, minLength: 100, maxLength: 2000 },
        categories: { required: true },
        thumbnailImage: { required: true },
    },
    types: {
        title: 'input',
        description: 'input', // Thêm description nếu bạn cần loại này
        categories: 'dropdown',
        content: "input-react-quill",
        thumbnailImage: "image",
    },
};

export default function CreatePost({setAlertDataFunction, handleErrorFunction}) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN; // Lấy giá trị từ biến môi trường
    const { t, i18n } = useTranslation('translation');
    const [creatingNewPost, setCreatingNewPost] = useState(false);
    const router = useRouter();
    const [categoryOptions, setCategoryOptions] = useState([])
    const [selectedCategories, setSelectedCategories] = useState([]);
    const { callApi, toggleApiCall } = useApiContext();
    const { t: tTranslation } = useTranslation();
    const user = useSelector((state: RootState) => state.user);
    const {
        values,
        errors,
        register,
        handleSubmit,
        isValid,
        setValues
    } = useFormValidate(initDataFrom);

    useEffect(() => {
        getCategoryCombobox().then((res) => {
            setCategoryOptions(res)
        }, (err) => {
        })
    }, []);

    const createNewPost = () => {
        const category_ids = selectedCategories.map(label => {
            const option = categoryOptions.find(option => option.label === label);
            return option ? option.value : null; // Trả về value nếu tìm thấy, ngược lại trả về null
        }).filter(id => id !== null).join(','); // Lọc bỏ các giá trị null

        const postData = {
            description: values.description,
            title: values.title,
            content: values.content,
            categoryIds: category_ids,
            thumbnailImageUrl: values.thumbnailImageUrl
        }
        toggleApiCall(true);
        setCreatingNewPost(true);
        createPost(postData).then((res) => {
            setAlertDataFunction("createSuccess", "Post created successfully");
            router.push("/post/" + res.title.replace(/\s+/g, '-').toLowerCase())
            toggleApiCall(false);
            setCreatingNewPost(true);
        }, (err) => {
            handleErrorFunction(err);
            toggleApiCall(false);
        })
    }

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

    const handleCustomImageInsert = (quill) => {
        const url = prompt('Enter the image URL:');

        if (url) {
            // Kiểm tra xem URL có phải là một hình ảnh không
            const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(url);

            if (isImage) {
                const range = quill.getSelection(); // Vị trí con trỏ hiện tại
                quill.insertEmbed(range.index, 'image', url); // Chèn hình ảnh
            } else {
                alert('The URL provided is not a valid image link.');
            }
        }
    };

    const modules = {
        toolbar: {
            container: [
                ['bold', 'italic', 'underline'],
                ['link'],
                ['image'],
                ['custom-image'] // Nút chèn hình ảnh
            ],
            handlers: {
                'custom-image': function () {
                    handleCustomImageInsert(this.quill);
                }
            }
        }
    };

    const formats = [
        'bold', 'italic', 'underline', 'link', 'image'
    ];

    // toggleApiCall(true);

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
                    <div className="mb-5">
                        <label htmlFor="email_address" className="sr-only">
                            Title
                        </label>
                        <input
                            id="title"
                            type="text"
                            placeholder="Enter the title of the post"
                            value={values?.title}
                            {...register('title', 'input', initDataFrom.rules.title)}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors?.title
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}
                        />
                        {errors?.title && (
                            <div className="mt-1 text-red-600">
                                <small>{errors?.title}</small>
                            </div>
                        )}
                    </div>
                    <div className="mb-5">
                        <label htmlFor="email_address" className="sr-only">
                            Description
                        </label>
                        <input
                            id="description"
                            type="text"
                            placeholder="Enter a brief description for the post.."
                            value={values?.description}
                            {...register('description', 'input', { required: true, minLength: 20, maxLength: 100 })}
                            className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                errors?.description
                                    ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                    : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}
                        />
                        {errors?.description && (
                            <div className="mt-1 text-red-600">
                                <small>{errors?.description}</small>
                            </div>
                        )}
                    </div>
                    <div className="mb-5">
                        <Dropdown
                            selectedOptions={selectedCategories}
                            setSelectedOptions={setSelectedCategories}
                            errors={errors}
                            options={categoryOptions}
                            placeholder={"Select a article category"}
                            onChange={(selectedOptions) => {
                                const event = {
                                    target: { name: 'categories', value: selectedOptions || [] },
                                };
                                register('categories', 'dropdown', {required: true}).onChange(event);
                            }}
                            onFocus={(selectedOptions) => {
                                const event = {
                                    target: { name: 'categories', value: selectedOptions || [] },
                                };
                                register('categories', 'dropdown', {required: true}).onFocus(event);
                            }}
                            onBlur={(selectedOptions) => {
                                const event = {
                                    target: { name: 'categories', value: selectedOptions || [] },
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
                    <div className="mb-5">
                        {/*<div className="flex items-center space-x-2">
                        <div className="whitespace-nowrap">Thumbnail image</div>
                        <UploadImage
                            error={errors}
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
                    </div>*/}
                        <UploadImage
                            setAlertDataFunction={setAlertDataFunction}
                            value={values?.thumbnailImage}
                            placeholder={tTranslation("createArticle.chooseAThumbnail")}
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
                    <div className="mb-5 custom-quill-editor">
                        <ReactQuill
                            modules={modules}
                            formats={formats}
                            placeholder="Enter the content of the post here..."
                            id="content"
                            value={values.content}
                            onChange={(value) => {
                                // Gọi onChange từ register
                                register('content', 'input-react-quill', {
                                    required: true,
                                    minLength: 100,
                                    maxLength: 2000
                                }).onChange({target: {value}});
                            }}
                            onFocus={() => register('content', 'input-react-quill', {
                                required: true,
                                minLength: 100,
                                maxLength: 2000
                            }).onFocus(null)} // Gọi onFocus
                            onBlur={() => register('content', 'input-react-quill', {
                                required: true,
                                minLength: 100, maxLength: 2000}).onBlur(null)}   // Gọi onBlur
                            className={`border-2  ${
                                errors?.content ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0' :
                                    'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                            }`}
                        />
                        {errors?.content && (
                            <div className="mt-1 text-red-600">
                                <small>{errors?.content}</small>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={createNewPost}
                        disabled={!isValid() || creatingNewPost}
                        className={`py-4 font-semibold text-white transition-colors rounded-md pl-5 pr-5 pt-2 pb-2 
                    ${!isValid() || creatingNewPost ? 'bg-gray-400 ' : 'bg-gray-900 hover:bg-gray-800'} 
                    focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 
                    dark:text-black ${!isValid() ? 'dark:bg-gray-600' : 'dark:bg-white '}`}>
                        Post
                    </button>
                </ContainerPage>
            </Container>
        </>
    );
}

CreatePost.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}