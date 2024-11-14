import Image from "next/image";
import Link from "next/link";
import {useEffect, useState} from "react";
import {getProfile} from "../../api/user.api";
import Container from "../../components/container";
import DefaultLayout from "../../layout/defaultlayout/default.layout";
import {useRouter} from "next/router";
import ContainerPage from "../../components/container-page";

export default function Author({ settings }) {
    const [profile, setProfile] = useState({})
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        if (router.query.slug) {
            getProfile(router.query.slug).then((res) => {
                setProfile(res);
                setIsLoading(false);
            }, (err) => {
                setIsLoading(false);
            })
        }
    }, [router.query.slug]);
    return (
        <Container>
            <ContainerPage>
                <div className="flex flex-col items-center justify-center">
                    {/* Avatar */}
                    {isLoading ? (
                        <div className="h-20 w-20 animate-pulse rounded-full bg-gray-300 dark:bg-gray-700" />
                    ) : (
                        <div className="relative h-20 w-20 overflow-hidden rounded-full">
                            <Image
                                src={profile?.avatarUrl}
                                alt={profile?.fullName}
                                className="rounded-full object-cover"
                                fill
                                sizes="40px"
                            />
                        </div>
                    )}

                    {/* Name */}
                    {isLoading ? (
                        <div className="mt-2 h-6 w-48 animate-pulse bg-gray-300 dark:bg-gray-700 rounded" />
                    ) : (
                        <h1 className="text-brand-primary mt-2 text-3xl font-semibold tracking-tight dark:text-white lg:text-3xl lg:leading-tight">
                            {profile?.fullName}
                        </h1>
                    )}
                </div>

                {/* Bio */}
                {isLoading ? (
                    <div className="mx-auto mt-2 flex max-w-xl flex-col items-center justify-center px-5 text-center text-gray-500">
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