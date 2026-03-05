import React, { useEffect, useState } from "react";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import BotLayout from "../../../layout/bot-layout/bot-layout";
import {
    facebookGroupPostService,
    facebookGroupService,
    facebookPageService,
} from "@services/bot";
import DropdownSingle from "../../../components/ui/dropdown-single";
import Table from "@components/table/table";
import { FacebookGroup, FacebookPage } from "@models/interface/bot/facebook.page";
import { isArray } from "lodash";
import {
    FiCheckSquare,
    FiCopy,
    FiExternalLink,
    FiSquare,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { FetchDataFn } from "@model/component";
import Swal from "sweetalert2";
import GlassCard from '@components/glass-card/glass-card';
import IconButton from '@components/button/icon-button';

/* ===================== SSR ===================== */

export const getServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

/* ===================== PAGE ===================== */

export default function FacebookManagerPage() {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const [reloadKey, setReloadKey] = useState(0);
    const { t } = useTranslation();

    const [pageOptions, setPageOptions] = useState<FacebookPage[]>([]);
    const [pageIdSelected, setPageIdSelected] = useState<number>(null);

    /* ===================== TABLE ===================== */

    const columns = [
        { key: "name",
            label: "Group name",
            body: (row) => (
                <div title={row.name} className="max-w-[30rem] truncate">
                    {row.name}
                </div>
            )
        },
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
                    {/* Copy */}
                    <IconButton
                        title="Copy link"
                        color="hover:text-indigo-500"
                        onClick={() => {
                            navigator.clipboard.writeText(row.link);
                            toast.success("Copied!");
                        }}
                    >
                        <FiCopy size={18} />
                    </IconButton>

                    {/* Open */}
                    <a
                        href={row.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open link"
                    >
                        <IconButton color="hover:text-emerald-500" onClick={null} title={null}>
                            <FiExternalLink size={18} />
                        </IconButton>
                    </a>

                    {/* Posted today */}
                    <IconButton
                        title="Mark as Posted Today"
                        onClick={() => handleClick(row)}
                    >
                        {row.postedToday ? (
                            <FiCheckSquare
                                size={20}
                                className="text-emerald-500"
                            />
                        ) : (
                            <FiSquare
                                size={20}
                                className="text-slate-400"
                            />
                        )}
                    </IconButton>
                </div>
            ),
        },
    ];

    /* ===================== ACTION ===================== */

    const handleClick = async (group: FacebookGroup) => {
        const result = await Swal.fire({
            title: group.postedToday
                ? "Remove today's mark?"
                : "Mark as posted today?",
            text: group.postedToday
                ? "This group will be unmarked for today."
                : "Confirm that you've posted to this group today.",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Confirm",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#6366f1",
            cancelButtonColor: "#64748b",
            heightAuto: false,
        });

        if (!result.isConfirmed) return;

        try {
            if (!group.postedToday) {
                facebookGroupPostService.create({ groupId: group.id }).subscribe({
                    next: () => {
                        toast.success("Marked as posted today!");
                        group.postedToday = true;
                        setReloadKey((p) => p + 1);
                    },
                    error: () => toast.error("Error"),
                });
            } else {
                facebookGroupService.deleteByGroupPostToday(group.id).subscribe({
                    next: () => {
                        toast.success("Removed today's mark!");
                        group.postedToday = false;
                        setReloadKey((p) => p + 1);
                    },
                    error: () => toast.error("Error"),
                });
            }
        } catch {
            toast.error("Something went wrong 😵");
        }
    };

    /* ===================== DATA ===================== */

    useEffect(() => {
        facebookPageService.getAll().subscribe({
            next: (res) => {
                setPageOptions(res);
                if (isArray(res) && res.length > 0) {
                    setPageIdSelected(res[0].id);
                }
            },
        });
    }, []);

    const fetchData: FetchDataFn = (body, page, size) => {
        return facebookGroupService.findAllByPageId(body, page, size);
    };

    /* ===================== RENDER ===================== */

    return (
        <>
            <Head>
                <title>Facebook Manager</title>
            </Head>

            <div className="space-y-6">

                {/* Filter */}
                <GlassCard
                    title="Facebook Page"
                    subtitle="Manage posting status for Facebook groups"
                    gradient="from-indigo-500 to-purple-500"
                    active={dropdownOpen}
                >
                    <div className="w-1/3">
                        <DropdownSingle
                            options={pageOptions}
                            valueField="id"
                            displayField="name"
                            placeholder="Select a page"
                            selectedOption={pageIdSelected}
                            setSelectedOption={setPageIdSelected}
                            onOpenChange={setDropdownOpen}
                        />
                    </div>
                </GlassCard>

                {/* Table */}
                <GlassCard
                    title="Facebook Groups"
                    gradient="from-sky-400 to-cyan-500"
                >
                    <Table
                        reloadKey={reloadKey}
                        columns={columns}
                        sttColumn
                        fetchData={fetchData}
                        defaultBody={{ pageId: pageIdSelected }}
                    />
                </GlassCard>
            </div>
        </>
    );
}

/* ===================== LAYOUT ===================== */

FacebookManagerPage.getLayout = function getLayout(page) {
    return <BotLayout>{page}</BotLayout>;
};
