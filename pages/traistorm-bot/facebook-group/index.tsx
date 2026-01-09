import React, {useEffect, useState} from "react"
import styles from "./facebook-manager-page.module.scss"
import classNames from "classnames/bind";
import Head from "next/head";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
import {useTranslation} from "next-i18next";
import TraistormBotLayout from "../../../layout/traistorm-bot-layout/traistorm-bot-layout";
import {facebookGroupPostService, facebookGroupService, facebookPageService} from "@services/traistorm-bot";
import DropdownSingle from "../../../components/ui/dropdown-single";
import Table from "@components//table/table";
import {FacebookGroup, FacebookPage} from "@models/interface/traistorm-bot/facebook.page";
import { isArray } from "lodash";
import {FiCheckSquare, FiCopy, FiExternalLink, FiSquare} from "react-icons/fi";
import toast from "react-hot-toast";
import {FetchDataFn} from "../../../model/component";
import 'react-confirm-alert/src/react-confirm-alert.css';
import Swal from "sweetalert2";

const cx = classNames.bind(styles)

export const getServerSideProps = async ({locale}) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function FacebookManagerPage() {
    const [reloadKey, setReloadKey] = useState(0);

    const {t: tTranslation} = useTranslation();
    const columns = [
        {key: "name", label: "Name"},
        {
            key: "link",
            label: "Link",
            body: (row) => (
                <div
                    className="max-w-[30em] truncate text-blue-600 dark:text-blue-400 underline cursor-pointer"
                    title={row.link}   // hover để xem full link
                >
                    {row.link}
                </div>
            )
        },
        {
            key: "actions",
            label: "Actions",
            body: (row) => (
                <div className="flex items-center gap-3">

                    {/* Copy link */}
                    <button
                        onClick={() => {
                            navigator.clipboard.writeText(row.link);
                            toast.success("Copied!");
                        }}
                        className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors"
                        title="Copy link"
                    >
                        <FiCopy size={18}/>
                    </button>

                    {/* Open link in new tab */}
                    <a
                        href={row.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
                        title="Open link"
                    >
                        <FiExternalLink size={18}/>
                    </a>

                    {/* Checkbox confirm */}
                    <button
                        onClick={() => handleClick(row)}
                        className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        title="Mark as Posted for Today"
                    >
                        {row.postedToday ? (
                            <FiCheckSquare size={20} className="text-green-600" />
                        ) : (
                            <FiSquare size={20} className="text-gray-500" />
                        )}
                    </button>
                </div>
            )
        }
    ];

    const handleClick = async (group: FacebookGroup) => {
        const result = await Swal.fire({
            title: group.postedToday ? "Remove today's mark?" : "Mark as posted today?",
            text: group.postedToday
                ? "Are you sure you want to remove today's posting status?"
                : "Please confirm that you have posted to this group today.",
            icon: "question",

            showCancelButton: true,

            // 🔥 XÁC NHẬN BÊN TRÁI
            confirmButtonText: "Confirm",
            cancelButtonText: "Cancel",

            // giữ nguyên thứ tự nút → confirm (trái), cancel (phải)
            reverseButtons: false,

            confirmButtonColor: "#7c3aed",
            cancelButtonColor: "#6b7280",

            heightAuto: false,
        });

        if (!result.isConfirmed) return;

        try {
            if (!group.postedToday) {
                facebookGroupPostService.create({ groupId: group.id, }).subscribe({
                    next: () => {
                        toast.success("Marked as posted today!");
                        group.postedToday = true;
                        setReloadKey(prev => prev + 1);
                    },
                    error: () => {
                        toast.error("Error!");
                    }
                });
            } else {
                facebookGroupService.deleteByGroupPostToday(group.id).subscribe({
                    next: () => {
                        toast.success("Today's mark removed!");
                        group.postedToday = false;
                        setReloadKey(prev => prev + 1);
                    },
                    error: () => {
                        toast.error("Error!");
                    }
                });
            }

            // setPostGroupCheck(!postGroupCheck);
        } catch (e) {
            toast.error("Lỗi rồi bro!");
        }
    };

    const [pageOptions, setPageOptions] = useState([])
    const [facebookPages, setFacebookPages] = useState<FacebookPage[]>([]);

    const [facebookGroups, setFacebookGroups] = useState<FacebookGroup[]>([])

    const [pageIdSelected, setPageIdSelected] = useState<number>(null);

    /*useEffect(() => {
        if (pageIdSelected != null) {
            facebookGroupService.findAllByPageId(pageIdSelected, currentPage, sizePerPage).subscribe({
                next: (res) => {
                    setFacebookGroups(res);
                },
                error: (err) => {
                    console.log(err);
                }
            })
        }
    }, [pageIdSelected]);*/

    useEffect(() => {
        facebookPageService.getAll().subscribe({
            next: (res) => {
                setPageOptions(res);
                setFacebookPages(res);
                if (isArray(res) && res.length > 0) {
                    setPageIdSelected(res[0].id);
                }
            },
            error: (err) => {
                console.log(err);
            }
        });
    }, []);

    const fetchData: FetchDataFn = (body, page, size) => {
        return facebookGroupService.findAllByPageId(body, page, size);
    };

    // Detail article
    return (
        <>
            <Head>
                <title>Profile</title>
                <link rel="icon" href="/static/traistorm.ico"/>
            </Head>
            <div>
                <div className={cx("w-1/4")}>
                    <DropdownSingle
                        valueField={"id"}
                        displayField={"name"}
                        options={pageOptions}
                        placeholder={"Select a page"}
                        selectedOption={pageIdSelected}
                        setSelectedOption={setPageIdSelected}
                        errors={{}}/>
                </div>
                {/*<div>
                    <h1 className="text-xl font-bold mb-4">{tTranslation("userManager.usersList")}</h1>
                    <Table
                        data={data}
                        columns={columns}
                        withPagination={true}
                        itemsPerPage={10}
                        page={currentPage}
                        onPageChange={(page) => setCurrentPage(page)}
                        sttColumn={true}
                        totalPages={totalPages}
                    />
                </div>*/}

                <div className={cx("mt-5")}>
                    <Table
                        reloadKey={reloadKey}
                        columns={columns}
                        sttColumn={true}
                        fetchData={fetchData}
                        defaultBody={{
                            pageId: pageIdSelected
                        }}
                    />
                </div>
            </div>
        </>
    )

}

FacebookManagerPage.getLayout = function getLayout(page) {
    return (
        <TraistormBotLayout>{page}</TraistormBotLayout>
    )
}