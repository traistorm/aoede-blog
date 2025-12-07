import Image from "next/image";
import Link from "next/link";
import React, {useCallback, useEffect, useState} from "react";
import {getProfile, getProfileByUsername, updateAvatarUser, updateProfileUser} from "../../services/user.api";
import Container from "../../components/container";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import {useRouter} from "next/router";
import ContainerPage from "../../components/container-page";
import Head from "next/head";
import {useDispatch, useSelector} from "react-redux";
import useFormValidate from "../../hook/use-form-validate";
import {useTranslation} from "next-i18next";
import {uploadFile} from "../../services/file.api";
import {setUser} from "../../redux/action";
import {Tooltip} from "react-tooltip";
import GradientCircularProgress from "../../components/loading/gradient-circular-progress";
import {RootState, User} from "../../model/model";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";

export const getServerSideProps  = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

const initDataFrom = {
    fields: ["fullName", "bio"],
    value: {
        fullName: '',
        bio: '',
    },
    rules: {
        fullName: { required: true, minLength: 5, maxLength: 15 },
        bio: { required: false, minLength: 5, maxLength: 100 },
    },
    types: {
        fullName: 'input',
        bio: 'input', // Thêm description nếu bạn cần loại này
    },
};

export default function Author({ settings, setAlertDataFunction, handleErrorFunction }) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();
    const user = useSelector((state: RootState) => state.user);
    const dispatch = useDispatch();
    const [profile, setProfile] = useState<User>({})
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [savingProfile, setSavingProfile] = useState(false);
    const [savingAvatar, setSavingAvatar] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [avatarUrlUpload, setAvatarUrlUpload] = useState(null);
    const [isSaveProfileError, setIsSaveProfileError] = useState(false);
    const [isAuthorNotFound, setIsAuthorNotFound] = useState(false);

    useEffect(() => {
        if (router.query.slug) {
            getProfileByUsername(router.query.slug).then((res) => {
                if (res) {
                    setProfile(res);
                } else {
                    setIsAuthorNotFound(true);
                }
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        }
    }, [router.query.slug]);
    const editProfile = () => {
        setIsEditingProfile(true);
        values.fullName = profile.fullName;
        values.bio = profile.bio;
        isValid();
    }
    const saveAvatar = () => {
        let newProfile = { ...profile, avatarUrl: avatarUrlUpload };
        setProfile(newProfile);
        setSavingAvatar(true);
        updateAvatarUser(newProfile).then((res) => {
            setAlertDataFunction("success", tTranslation("author.updateAvatarSuccess"));
            dispatch(setUser({...user, avatarUrl: avatarUrlUpload}));
            setAvatarUrlUpload(null);
            setSavingAvatar(false);
        }, (err) => {
            setAlertDataFunction("error", tTranslation("author.updateAvatarFail"));
            setSavingAvatar(false);
        })
    }

    const saveProfile = () => {
        let newProfile = {
            fullName: values.fullName,
            bio: values.bio,
        }
        const isDifferent =
            newProfile.fullName !== profile.fullName ||
            newProfile.bio !== profile.bio;
        if (isDifferent || isSaveProfileError) {
            // Update profile
            newProfile = { ...profile, ...newProfile };
            setProfile(newProfile);
            setSavingProfile(true);
            updateProfileUser(newProfile).then((res) => {
                setSavingProfile(false);
                setIsEditingProfile(false);
                setAlertDataFunction("success", tTranslation("author.updateProfileSuccess"));
                setIsSaveProfileError(false);
                dispatch(setUser({...user, fullName: newProfile.fullName, bio: newProfile.bio}));
            }, (err) => {
                handleErrorFunction(err.response.data)
                setSavingProfile(false);
                setIsSaveProfileError(true);
            })
        } else {
            setSavingProfile(false);
            setIsEditingProfile(false);
        }
    }

    const {
        values,
        errors,
        register,
        handleSubmit,
        isValid,
        setValues,
        reloadForm
    } = useFormValidate(initDataFrom);

    const handleUploadAvatar = (e) => {
        const file = e.target.files ? e.target.files[0] : null;
        if (file) {
            const fileSizeInMB = file.size / (1024 * 1024); // Kích thước tệp tính bằng MB

            if (fileSizeInMB > 1) {
                setAlertDataFunction("uploadingFail", "Maximum image size 1MB");
                return;
            }
            // Call APiI upload image
            setUploadingImage(true);
            uploadFile(file, "thumbnailImage").then((res) => {
                setAvatarUrlUpload(res);
                setUploadingImage(false);
            }, (err) => {
                setAlertDataFunction("uploadingFail", "Image upload failed");
                setUploadingImage(false);
            })
        }
    };

    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }

    return (
        <Container>
            <Head>
                <title>{profile?.fullName ? `${profile?.fullName} - Articles and Strategies on Age of Empires Blog` : "Articles and Strategies on Age of Empires Blog"}</title>
                <meta name="description"
                      content={`Explore the articles and strategies shared by ${profile?.fullName} on Age of Empires (AoE).`}/>
                <meta property="og:title"
                      content={profile?.fullName ? `${profile?.fullName} - Articles on AoE` : "Articles on AoE"}/>
                <meta property="og:description"
                      content={`Explore the articles and strategies shared by ${profile?.fullName} on Age of Empires (AoE).`}/>
                <meta property="og:image" content={profile?.avatarUrl}/>
                <meta property="og:url" content={`${domain}/author/${profile?.username}`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Age of Empires Blog - All About AoE Strategies"/>
                <meta name="twitter:description"
                      content="Get expert tips and strategies to master Age of Empires (AoE) and dominate your opponents with ease."/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/contact`}/>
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
            {isAuthorNotFound ? (
                <>
                    <Container className="!pt-0 min-h-[70vh]">
                        <div className="mx-auto max-w-screen-md">
                            <div className="p-5 flex items-center justify-center h-[60vh] rounded-lg">
                                <div className="text-center">
                                    <img
                                        src="/images/not-found-article-no-bg.gif"
                                        alt="Article Not Found"
                                        className="mx-auto mb-5"
                                        style={{maxWidth: '100%', maxHeight: '300px' }}
                                />
                                <h2 className="text-4xl font-bold text-red-500 mb-4">
                                    {tTranslation('blog.description.author.notFoundAuthor')}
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
                    <ContainerPage>
                        <div className="flex flex-col items-center justify-center">
                            {/* Avatar */}
                            {isLoading ? (
                                <div className="h-20 w-20 animate-pulse rounded-full bg-gray-300 dark:bg-gray-700"/>
                            ) : (
                                <div className="relative h-40 w-40 overflow-hidden rounded-full group">
                                    <Image
                                        src={avatarUrlUpload? avatarUrlUpload : profile?.avatarUrl}
                                        alt={profile?.fullName}
                                        className="rounded-full object-cover"
                                        fill
                                        sizes="100%"
                                    />
                                    {/* Overlay and Change Button */}
                                    {
                                        user?.id === profile?.id && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition duration-300 rounded-full">
                                                {uploadingImage ? (
                                                    <GradientCircularProgress size={30} /> // Thay thế button bằng loader khi đang loading
                                                ) : (
                                                    <>
                                                        <label
                                                            htmlFor="upload-avatar"
                                                            className="text-white text-xl cursor-pointer hover:scale-110 transition duration-300"
                                                        >
                                                            <i className="bi bi-camera"></i>
                                                        </label>
                                                        <input
                                                            id="upload-avatar"
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={(e) => handleUploadAvatar(e)}
                                                        />
                                                    </>
                                                )}
                                            </div>
                                        )
                                    }
                                </div>
                            )}

                            {/* Buttons */}
                            {
                                user?.id === profile?.id && (
                                    <div className="flex gap-4 mt-2 items-center">
                                        <button
                                            id={"edit-profile-btn"}
                                            className="text-blue-500 hover:text-blue-700 transition duration-300"
                                            onClick={editProfile}
                                            aria-label="Edit Profile"
                                        >
                                            <i className="bi bi-pencil text-2xl"></i>
                                        </button>
                                        <Tooltip anchorSelect="#edit-profile-btn" place="top">
                                            {tTranslation("author.editProfileButton")}
                                        </Tooltip>
                                        {avatarUrlUpload && (
                                            <>
                                                <button
                                                    disabled={savingAvatar}
                                                    id={"save-avatar-btn"}
                                                    className="text-green-500 hover:text-green-700 transition duration-300"
                                                    onClick={saveAvatar}
                                                    aria-label="Confirm Avatar"
                                                >
                                                    <i className="bi bi-check-lg text-2xl"></i>
                                                </button>
                                                <Tooltip anchorSelect="#save-avatar-btn" place="top">
                                                    {tTranslation("author.saveAvatarButton")}
                                                </Tooltip>
                                            </>
                                        )}
                                    </div>
                                )
                            }

                        </div>

                        {
                            !isEditingProfile ? (
                                <div>
                                    <div className="flex justify-center">
                                        {/* Name */}
                                        {isLoading ? (
                                            <div className="mt-2 h-6 w-48 animate-pulse bg-gray-300 dark:bg-gray-700 rounded"/>
                                        ) : (
                                            <h1 className="text-brand-primary mt-2 text-3xl font-semibold tracking-tight dark:text-white lg:text-3xl lg:leading-tight">
                                                {profile?.fullName}
                                            </h1>
                                        )}
                                    </div>
                                    <div>
                                        {/* Bio */}
                                        {isLoading ? (
                                            <div
                                                className="mx-auto mt-2 flex max-w-xl flex-col items-center justify-center px-5 text-center text-gray-500">
                                                <div className="h-4 w-3/4 animate-pulse bg-gray-300 dark:bg-gray-700 rounded"></div>
                                            </div>
                                        ) : (
                                            <div className="mx-auto mt-2 flex max-w-xl flex-col px-5 text-center text-gray-500">
                                                <p>{profile?.bio}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="my-10">
                                        <div className="mb-5">
                                            <input
                                                type="text"
                                                placeholder={tTranslation("author.placeholderFullName")}
                                                value={values.fullName}
                                                {...register('fullName', 'input', initDataFrom.rules.fullName)}
                                                className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                                    errors?.fullName
                                                        ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                                        : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                                }`}
                                            />
                                            {errors?.fullName && (
                                                <div className="mt-1 text-red-600">
                                                    <small>{errors?.fullName}</small>
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                    <textarea
                                        name="bio"
                                        placeholder={tTranslation("author.placeholderBio")}
                                        value={values.bio}
                                        {...register('bio', 'input', initDataFrom.rules.bio)}
                                        className={`w-full px-4 py-3 border-2 placeholder:text-gray-800 dark:text-white rounded-md outline-none dark:placeholder:text-gray-200 dark:bg-gray-900 focus:ring-4 ${
                                            errors?.bio
                                                ? 'border-red-600 focus:border-red-600 ring-red-100 dark:ring-0'
                                                : 'border-gray-300 focus:border-gray-600 ring-gray-100 dark:border-gray-600 dark:focus:border-white dark:ring-0'
                                        }`}
                                    />
                                            {errors?.bio && (
                                                <div className="mt-1 text-red-600">
                                                    {" "}
                                                    <small>{errors?.bio}</small>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={saveProfile}
                                                disabled={!isValid() || savingProfile}
                                                type="submit"
                                                className={`cursor-pointer py-3 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black 
                                    ${!isValid() || savingProfile ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                                {tTranslation("author.saveProfileButton")}
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setIsEditingProfile(false);
                                                    reloadForm();
                                                }}
                                                type="submit"
                                                className={`cursor-pointer py-3 font-semibold text-white transition-colors bg-gray-900 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-offset-2 focus:ring focus:ring-gray-200 px-7 dark:bg-white dark:text-black`}>
                                                {tTranslation("author.cancelEditProfileButton")}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )
                        }
                    </ContainerPage>
            )}
        </Container>
    );
}
Author.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}