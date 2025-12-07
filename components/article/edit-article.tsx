import ControllerValidate from "../../hook/controller-validate";
import Dropdown from "../ui/dropdown";
import DropdownSingle from "../ui/dropdown-single";
import UploadImage from "../ui/upload-image";
import Container from "../container";
import React, {useCallback, useEffect, useState} from "react";
import useFormValidate from "../../hook/use-form-validate";
import {useTranslation} from "next-i18next";
import dynamic from "next/dynamic";
const DatePicker = dynamic(() => import("antd/lib/date-picker"), { ssr: false });
import type {DatePickerProps} from "antd";
import dayjs from "dayjs";
import {toZonedTime} from "date-fns-tz";
import {format} from "date-fns";
import {Post} from "../../model/model";
import {createPost, getCategoryCombobox, updatePost} from "../../services/blogs.api";
import {getAuthorCombobox} from "../../services/user.api";
import Button from "../ui/button";
import {Editor} from "@tinymce/tinymce-react";
import {useRouter} from "next/router";
import {getCurrentDateAsLong} from "../../utils/dateUtils";

export interface EditArticleProps {
    setAlertDataFunction?: (type: any, message: any) => void;
    post?: Post;
    callBackSavePost?: (isChangeTitle: boolean, newPostTitle: string) => void;
    callBackCreatePost?: (titleUrl: string) => void;
    cancelEditPost?: () => void;
}

const EditArticle = ({setAlertDataFunction, post, callBackSavePost, callBackCreatePost, cancelEditPost}: EditArticleProps) => {
    const [isEditArticle, setIsEditArticle] = useState(true); // Create or new
    const [initDataFrom, setInitDataFrom] = useState({
        fields: ["categories", "title", 'content', 'author', "thumbnailImage"],
        value: {
            categories: [],
            author: null,
            title: null,
            datePosted: null,
            thumbnailImage: null,
            content: "<p><br></p>",
        },
        rules: {
            title: { required: true, minLength: 20, maxLength: 100, pattern: {value: /^[a-zA-Z0-9 ]+$/, message: "The title field contains only letters and numbers"} },
            content: { required: true, minLength: 100 },
            categories: { required: true },
            author: { required: true },
            thumbnailImage: { required: true },
            datePosted: { required: true },
        },
        types: {
            title: 'input',
            categories: 'dropdown',
            author: 'dropdown-single',
            content: "editor-tinymce",
            thumbnailImage: "upload-image",
            datePosted: "datePicker",
        },
    })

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

    const { t: tTranslation } = useTranslation();
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [authorOptions, setAuthorOptions] = useState([]);
    const [selectedAuthor, setSelectedAuthor] = useState<string>();
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedDate, setSelectedDate] = useState(dayjs());
    const router = useRouter();

    const handleChangeDatePosted: DatePickerProps['onChange'] = (date, dateString) => {
        if (date) {
            setSelectedDate(date);
            // values.datePosted = date.valueOf()
        } else {
            const currentDate = new Date();
            const timeZone = 'Asia/Ho_Chi_Minh';
            const zonedDate = toZonedTime(currentDate, timeZone);
            const formattedDate = format(zonedDate, 'dd/MM/yyyy');
            // values.datePosted = currentDate.getTime();
            setSelectedDate(null);
        }
    }

    useEffect(() => {
        getAuthorCombobox().then((res) => {
            setAuthorOptions(res);
        }, (err) => {
        })
        getCategoryCombobox().then((categories) => {
            setCategoryOptions(categories)
        }, (err) => {
        })
    }, []);

    useEffect(() => {
        // Cập nhật state
        if (post.id == null) {
            setIsEditArticle(false);
            setSelectedDate(dayjs(getCurrentDateAsLong()));
            setValues((pre) => (
                {...pre, datePosted: getCurrentDateAsLong()}
            ));
        } else {
            setSelectedCategories(post.categories);
            setValues((pre) => ({...pre, categories: post.categories}));
            setSelectedAuthor(JSON.parse(post.author));
            setSelectedDate(dayjs(post.datePosted));
            setValues((pre) => (
                {...pre, content: post.content, title: post.title, thumbnailImage: post.thumbnailImageUrl, author: JSON.parse(post.author), datePosted: post.datePosted}
            ));
        }
    }, [post]);

    const saveArticle = (e) => {
        // console.log(validateForm(e))
        if (validateForm(e)) {
            // Call services save
            const originTitle = post.title;
            let data = {
                ...post,
                ...values,
                authorId: values.author.id,
                categoryIds: values.categories.map(category => category.id).join(',')
            }
            /*console.log(values.datePosted)
            console.log(convertDateStringToLong(values.datePosted))*/
            updatePost(data).then((res) => {
                setAlertDataFunction("success", tTranslation("article.savePostSuccess"));
                const titleUrl = res.title.replaceAll(" ", "-").toLowerCase();
                if (callBackSavePost) {
                    callBackSavePost(data.title !== originTitle, titleUrl)
                }
                setIsEditArticle(false);
                // reloadPostData(data)
            }, (err) => {
                setAlertDataFunction("error", tTranslation("article.savePostFailed"));
            })
        }
    }

    const createArticle = (e) => {
        if (validateForm(e)) {
            // Call services create
            let data = {
                ...post,
                ...values,
                authorId: values.author.id,
                categoryIds: values.categories.map(category => category.id).join(',')
            }
            /*console.log(values.datePosted)
            console.log(convertDateStringToLong(values.datePosted))*/
            createPost(data).then((res) => {
                setAlertDataFunction("success", tTranslation("article.createPostSuccess"));
                const titleUrl = res.title.replaceAll(" ", "-").toLowerCase();
                if (callBackCreatePost) {
                    callBackCreatePost(titleUrl)
                }
                //setIsEditArticle(false);
                // reloadPostData(data)
                // Redirect to new article
                router.push("/article/" + titleUrl)
            }, (err) => {
                setAlertDataFunction("error", tTranslation("article.createPostFailed"));
            })
        }
    }

    const handleEditorChange = (newContent) => {
        setValues((prevValues) => ({ ...prevValues, content: newContent }));
    };

    const handleChangeTitle = (e) => {
        // setValues((prevValues) => ({ ...prevValues, title: e.target.value }));
    }

    return (
        <>
            <div className="text-center space-x-2">
                <Button
                    type="primary"
                    label={isEditArticle ? tTranslation("createArticle.saveArticle") : tTranslation("createArticle.createArticle")}
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                        if (isEditArticle) {
                            saveArticle(e);
                        } else {
                            createArticle(e);
                        }
                    }}
                    icon={isEditArticle ? 'bi bi-check2-square' : 'bi bi-pencil-fill'}
                    hasBackground={true}  // Có nền
                    className=""
                />
                {isEditArticle && (
                    <Button
                        type="secondary"
                        label={'Cancel'}
                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                            if (isEditArticle) {
                                cancelEditPost();
                            } else {

                            }
                        }}
                        icon={'bi bi-x-lg'}
                        hasBackground={true}  // Có nền
                        className=""
                    />
                )}
            </div>
            <Container>
                <div className="space-y-4">
                    <div
                        className={"mx-auto max-w-screen-md grid grid-cols-6 md:grid-cols-6"}>
                        <div className="col-span-2 md:col-span-1 flex items-center">
                            <label
                                className="block font-medium text-gray-700 dark:text-gray-200 w-fit md:text-right mr-4">
                                {tTranslation("createArticle.categories")}
                            </label>
                        </div>
                        <div className="col-span-4 md:col-span-5">
                            <ControllerValidate
                                name="categories"
                                type="dropdown"
                                rules={initDataFrom.rules.categories}
                                register={register}
                                render={(props) => (
                                    <Dropdown
                                        {...props}
                                        valueField={"id"}
                                        displayField={"name"}
                                        selectedOptions={selectedCategories}
                                        setSelectedOptions={setSelectedCategories}
                                        errors={errors}
                                        options={categoryOptions}
                                        placeholder={tTranslation('createArticle.selectCategory')}
                                    />
                                )}
                                dependencies={[selectedCategories, categoryOptions, errors]} // Truyền mảng dependencies
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center"></div>
                        <div className="col-span-4 md:col-span-5">
                            {errors?.categories && (
                                <div className="mt-1 text-red-600">
                                    <small>{errors?.categories}</small>
                                </div>
                            )}
                        </div>
                    </div>
                    <div
                        className={"mx-auto max-w-screen-md grid grid-cols-6 md:grid-cols-6"}>
                        <div className="col-span-2 md:col-span-1 flex items-center">
                            <label
                                className="block font-medium text-gray-700 dark:text-gray-200 w-fit md:text-right mr-4">
                                {tTranslation("createArticle.author")}
                            </label>
                        </div>
                        <div className="col-span-4 md:col-span-5">
                            <ControllerValidate
                                name="author"
                                type="dropdown-single"
                                rules={initDataFrom.rules.author}
                                register={register}
                                render={(props) => (
                                    <DropdownSingle
                                        {...props}
                                        valueField={"id"}
                                        displayField={"fullName"}
                                        options={authorOptions}
                                        placeholder={tTranslation('createArticle.selectAuthor')}
                                        selectedOption={selectedAuthor}
                                        setSelectedOption={setSelectedAuthor}
                                        errors={{}}/>
                                )}
                                onChangeCallBack={null}
                                dependencies={[authorOptions, selectedAuthor]}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center"></div>
                        <div className="col-span-4 md:col-span-5">
                            {errors?.author && (
                                <div className="mt-1 text-red-600">
                                    <small>{errors?.author}</small>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={"mx-auto max-w-screen-md grid grid-cols-6 md:grid-cols-6"}>
                        {/* Categories */}
                        <div className="col-span-2 md:col-span-1 flex items-center">
                            <label
                                className="block font-medium text-gray-700 dark:text-gray-200 w-fit md:text-right mr-4">
                                {tTranslation("createArticle.title")}
                            </label>
                        </div>
                        <div className="col-span-4 md:col-span-5">
                            {/*<input
                                type="Enter post name"
                                placeholder="Enter artilce's title"
                                value={post?.title}
                                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                    errors?.title
                                        ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                        : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                }`}
                            />*/}
                            <input
                                type="input"
                                placeholder={tTranslation('createArticle.enterArticleTitle')}
                                value={values?.title}
                                {...register('title', 'input', initDataFrom.rules.title)}
                                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                    errors?.title
                                        ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                        : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                }`}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center"></div>
                        <div className="col-span-4 md:col-span-5">
                            {errors?.title && (
                                <div className="mt-1 text-red-600">
                                    <small>{errors?.title}</small>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={"mx-auto max-w-screen-md grid grid-cols-6 md:grid-cols-6"}>
                        {/* Categories */}
                        <div className="col-span-2 md:col-span-1 flex items-center">
                            <label
                                className="block font-medium text-gray-700 dark:text-gray-200 w-fit md:text-right mr-4">
                                {tTranslation("createArticle.datePosted")}
                            </label>
                        </div>
                        <div className="col-span-4 md:col-span-5">
                            <ControllerValidate
                                name="datePosted"
                                type="antd-date-picker"
                                rules={initDataFrom.rules.datePosted}
                                register={register}
                                onChangeCallBack={handleChangeDatePosted}
                                render={(props) => (
                                    <DatePicker
                                        {...props}
                                        value={selectedDate}
                                        format="DD/MM/YYYY"
                                        size="large"
                                    />
                                )}
                                dependencies={[selectedDate]}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center"></div>
                        <div className="col-span-4 md:col-span-5">
                            {errors?.datePosted && (
                                <div className="mt-1 text-red-600">
                                    <small>{errors?.datePosted}</small>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={"mx-auto max-w-screen-md grid grid-cols-6 md:grid-cols-6"}>
                        {/* Categories */}
                        <div className="col-span-2 md:col-span-1 flex items-center">
                            <label
                                className="block font-medium text-gray-700 dark:text-gray-200 w-fit md:text-right mr-4">
                                {tTranslation("createArticle.thumbnail")}
                            </label>
                        </div>
                        <div className="col-span-4 md:col-span-5">
                            <ControllerValidate
                                name="thumbnailImage"
                                type="upload-image"
                                rules={initDataFrom.rules.thumbnailImage}
                                register={register}
                                render={(props) => (
                                    <UploadImage
                                        {...props}
                                        setAlertDataFunction={setAlertDataFunction}
                                        value={values?.thumbnailImage}
                                        placeholder={tTranslation("createArticle.chooseAThumbnail")}
                                        error={errors?.thumbnailImage}
                                        field="thumbnailImageUrl"
                                        setValues={setValues}
                                    />
                                )}
                                dependencies={[values?.thumbnailImage]}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center"></div>
                        <div className="col-span-4 md:col-span-5">
                            {errors?.thumbnailImage && (
                                <div className="mt-1 text-red-600">
                                    <small>{errors?.thumbnailImage}</small>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={"mx-auto max-w-screen-md grid grid-cols-6 md:grid-cols-6"}>
                        <div className="col-span-2 md:col-span-1 flex items-center mb-5">
                            <label
                                className="block font-medium text-gray-700 dark:text-gray-200 w-fit md:text-right mr-4">
                                {tTranslation("createArticle.content")}
                            </label>
                        </div>
                        <div className={"col-span-6"}>
                            <ControllerValidate
                                name="content"
                                type="editor-tinymce"
                                rules={initDataFrom.rules.content}
                                register={register}
                                render={(props) => (
                                    <Editor
                                        initialValue={post?.content}
                                        tinymceScriptSrc="/tinymce/js/tinymce/tinymce.min.js"
                                        init={{
                                            menubar: false,
                                            plugins: 'autoresize image lists',
                                            toolbar: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | outdent indent | link image | bullist numlist',
                                            resize: true,
                                            image_title: true,
                                            automatic_uploads: true,
                                            file_picker_types: 'image',
                                            images_upload_url: '/upload',
                                            image_uploadtab: true,
                                            forced_root_block: 'div', // Thay thế <p> bằng <div> để tránh khoảng cách lớn khi Enter
                                            force_br_newlines: true,
                                            force_p_newlines: false,
                                            placeholder: ''
                                        }}
                                        onEditorChange={handleEditorChange}
                                    />
                                )}
                                dependencies={[]}
                            />
                            {/*<CustomEditor
                                {...register("content", 'editor-tinymce', initDataFrom.rules.content)}
                                onChange={(value) => {
                                    setValues((pre) => ({...pre, content: value}));
                                    register("content", 'editor-tinymce', initDataFrom.rules.content).onChange({target: {value}});
                                }}
                                initContent={post?.content}/>*/}
                            {errors?.content && (
                                <div className="mt-1 text-red-600">
                                    <small>{errors?.content}</small>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Container>
        </>
    )
}

export default EditArticle;