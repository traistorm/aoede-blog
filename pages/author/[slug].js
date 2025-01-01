import Image from "next/image";
import Link from "next/link";
import {useEffect, useState} from "react";
import {getProfile, getProfileByUsername} from "../../api/user.api";
import Container from "../../components/container";
import DefaultLayout from "../../layout/defaultlayout/default.layout";
import {useRouter} from "next/router";
import ContainerPage from "../../components/container-page";
import Head from "next/head";

export default function Author({ settings }) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const [profile, setProfile] = useState({})
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        if (router.query.slug) {
            getProfileByUsername(router.query.slug).then((res) => {
                setProfile(res);
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        }
    }, [router.query.slug]);
    return (
        <Container>
            <Head>
                <title>{profile.fullName} - Articles and Strategies on Age of Empires Blog</title>
                <meta name="description"
                      content={`Explore the articles and strategies shared by ${profile.fullName} on Age of Empires (AoE).`}/>
                <meta property="og:title" content={`${profile.fullName} - Articles on AoE`}/>
                <meta property="og:description"
                      content={`Explore the articles and strategies shared by ${profile.fullName} on Age of Empires (AoE).`}/>
                <meta property="og:image" content={profile.avatarUrl}/>
                <meta property="og:url" content={`${domain}/author/${profile.username}`}/>
                <meta property="og:type" content="website"/>
                <link rel="canonical" href={`${domain}/contact`}/>
                <link rel="icon" href="/aoe-icon.ico"/>
            </Head>
            <ContainerPage>
                <div className="flex flex-col items-center justify-center">
                    {/* Avatar */}
                    {isLoading ? (
                        <div className="h-20 w-20 animate-pulse rounded-full bg-gray-300 dark:bg-gray-700"/>
                    ) : (
                        <div className="relative h-40 w-40 overflow-hidden rounded-full group">
                            <Image
                                src={profile?.avatarUrl}
                                alt={profile?.fullName}
                                className="rounded-full object-cover"
                                fill
                                sizes="100%"
                            />
                            {/* Overlay and Change Button */}
                            <div
                                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition duration-300 rounded-full">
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
                                    onChange={(e) => handleAvatarChange(e)}
                                />
                            </div>
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex gap-4 mt-2 items-center">
                        <button
                            className="text-blue-500 hover:text-blue-700 transition duration-300"
                            onClick={null}
                            aria-label="Edit Profile"
                        >
                            <i className="bi bi-pencil text-2xl"></i>
                        </button>
                        <button
                            className="text-green-500 hover:text-green-700 transition duration-300"
                            onClick={null}
                            aria-label="Confirm Avatar"
                        >
                            <i className="bi bi-check-lg text-2xl"></i>
                        </button>
                    </div>

                    {/* Name */}
                    {isLoading ? (
                        <div className="mt-2 h-6 w-48 animate-pulse bg-gray-300 dark:bg-gray-700 rounded"/>
                    ) : (
                        <h1 className="text-brand-primary mt-2 text-3xl font-semibold tracking-tight dark:text-white lg:text-3xl lg:leading-tight">
                            {profile?.fullName}
                        </h1>
                    )}
                </div>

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
            </ContainerPage>
        </Container>
    );
}
Author.getLayout = function getLayout(page) {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}