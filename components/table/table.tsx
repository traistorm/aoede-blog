import React, { useEffect, useState } from "react";
import { TableProps } from "@model/component";
import { useTranslation } from "next-i18next";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import useDeepCompareEffect from 'use-deep-compare-effect';

const Table: React.FC<TableProps> = ({
                                         fetchData,
                                         columns,
                                         sttColumn,
                                         defaultBody,
                                         reloadKey,
                                     }) => {
    const { t: tTranslation } = useTranslation();

    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const loadData = (dynamicBody: any, p: number, s: number) => {
        setLoading(true);

        const finalBody = { ...dynamicBody, ...defaultBody };

        const sub = fetchData(finalBody, p, s).subscribe((raw: any) => {
            const normalized = {
                data: raw.items || raw.content || raw.data || raw || [],
                totalPages: raw.totalPages ?? raw.total_pages ?? 1,
            };

            setData(normalized.data);
            setTotalPages(normalized.totalPages);
            setLoading(false);
        });

        return () => sub.unsubscribe();
    };

    useDeepCompareEffect(() => {
        const cleanup = loadData({}, page, size);
        return cleanup;
    }, [defaultBody, reloadKey, page]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 0 && newPage < totalPages) {
            setPage(newPage);
            // loadData({}, newPage, size);
        }
    };

    return (
        <>
            {/* TABLE WRAPPER */}
            <div
                className="
                    relative rounded-xl
                    bg-white/70 backdrop-blur-xl
                    border border-white/40
                    shadow-[0_20px_40px_rgba(0,0,0,0.08)]
                    overflow-hidden
                "
            >
                {/* Loading overlay */}
                {loading && (
                    <div className="absolute inset-0 z-10 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="min-w-full border-separate border-spacing-0">
                        {/* HEADER */}
                        <thead className="sticky top-0 z-10">
                        <tr
                            className="
                                    bg-gradient-to-r
                                    from-indigo-50 via-sky-50 to-purple-50
                                    text-slate-700
                                "
                        >
                            {sttColumn && (
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide border-b border-white/60">
                                    #
                                </th>
                            )}

                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide border-b border-white/60"
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                        </thead>

                        {/* BODY */}
                        <tbody>
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={
                                        (sttColumn ? 1 : 0) +
                                        columns.length
                                    }
                                    className="py-8 text-center text-slate-400"
                                >
                                    Không có dữ liệu
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className="
                                            group
                                            transition-colors
                                            hover:bg-indigo-50/60
                                        "
                                >
                                    {sttColumn && (
                                        <td className="px-4 py-3 text-sm text-slate-600 border-b border-white/40">
                                            {page * size + rowIndex + 1}
                                        </td>
                                    )}

                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className="
                                                    px-4 py-3 text-sm text-slate-700
                                                    border-b border-white/40
                                                "
                                            style={column.style || {}}
                                        >
                                            {column.body
                                                ? column.body(row)
                                                : row[column.key] || "-"}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                    <button
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page === 0}
                        className="
                            p-2 rounded-lg
                            border border-white/40
                            bg-white/70 backdrop-blur
                            shadow-sm
                            disabled:opacity-40
                            hover:bg-indigo-50
                            transition
                        "
                    >
                        <IoChevronBack />
                    </button>

                    <span className="text-sm text-slate-600">
                        Page <b>{page + 1}</b> / {totalPages}
                    </span>

                    <button
                        onClick={() => handlePageChange(page + 1)}
                        disabled={page === totalPages - 1}
                        className="
                            p-2 rounded-lg
                            border border-white/40
                            bg-white/70 backdrop-blur
                            shadow-sm
                            disabled:opacity-40
                            hover:bg-indigo-50
                            transition
                        "
                    >
                        <IoChevronForward />
                    </button>
                </div>
            )}
        </>
    );
};

export default Table;
