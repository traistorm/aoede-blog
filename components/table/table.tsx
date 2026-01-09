import React, {useEffect, useState } from 'react';
import {TableProps} from '@model/component';
import {useTranslation} from "next-i18next";

const Table: React.FC<TableProps> = ({ fetchData, columns, sttColumn, defaultBody, reloadKey }) => {
    const { t: tTranslation } = useTranslation();

    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [data, setData] = useState<any[]>([]);

    const loadData = (dynamicBody: any, p: number, s: number) => {
        // merge: defaultBody WIN
        const finalBody = { ...dynamicBody, ...defaultBody };

        const sub = fetchData(finalBody, p, s).subscribe((raw: any) => {
            const normalized = {
                data: raw.items || raw.content || raw.data || raw,
                totalPages: raw.totalPages ?? raw.total_pages ?? 1
            };

            setData(normalized.data);
            setTotalPages(normalized.totalPages);
        });

        return () => sub.unsubscribe();
    };

    useEffect(() => {
        loadData({}, page, size);
    }, [defaultBody]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 0 && newPage < totalPages) {
            setPage(newPage);
            loadData({}, newPage, size);
        }
    };

    useEffect(() => {
        loadData({}, page, size);
    }, [reloadKey]);

    return (
        <>
            <div className="overflow-x-auto rounded-lg shadow-lg dark:shadow-gray-800">
                <div className="rounded-lg overflow-hidden">
                    <table className="min-w-full border-separate border-spacing-0">
                        <thead className="bg-gray-100 dark:bg-gray-700 sticky top-0 z-10">
                        <tr>
                            {sttColumn && (
                                <th
                                    key="no"
                                    className="px-4 py-3 border-b border-gray-300 dark:border-gray-600
                            text-left font-semibold text-gray-700 dark:text-gray-200"
                                >
                                    {tTranslation("table.no")}
                                </th>
                            )}

                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className="px-4 py-3 border-b border-gray-300 dark:border-gray-600
                            text-left font-semibold text-gray-700 dark:text-gray-200"
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                        </thead>

                        <tbody>
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={(sttColumn ? 1 : 0) + columns.length}
                                    className="text-center py-3 text-gray-500 dark:text-gray-400"
                                >
                                    Không có dữ liệu
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rowIndex) => {
                                const isLast = rowIndex === data.length - 1;

                                return (
                                    <tr
                                        key={rowIndex}
                                        className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        {sttColumn && (
                                            <td
                                                className={`px-4 py-3 text-gray-700 dark:text-gray-200 ${
                                                    isLast
                                                        ? ""
                                                        : "border-b border-gray-300 dark:border-gray-700"
                                                }`}
                                            >
                                                {page * size + rowIndex + 1}
                                            </td>
                                        )}

                                        {columns.map((column) => (
                                            <td
                                                key={column.key}
                                                className={`px-4 py-3 text-gray-700 dark:text-gray-200 ${
                                                    isLast
                                                        ? ""
                                                        : "border-b border-gray-300 dark:border-gray-700"
                                                }`}
                                                style={column.style || {}}
                                            >
                                                {column.body
                                                    ? column.body(row)
                                                    : row[column.key] || "-"}
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 0 && (
                <div className="flex items-center justify-center mt-4 space-x-2">
                    <button
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page === 0}
                        className={`px-3 py-1 rounded-lg text-sm border 
                ${
                            page === 0
                                ? "text-gray-400 border-gray-300 dark:border-gray-700 cursor-not-allowed"
                                : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                        }
            `}
                    >
                        {tTranslation("table.pagination.previous")}
                    </button>

                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handlePageChange(index)}
                            className={`px-3 py-1 rounded-lg text-sm border transition-all
                    ${
                                page === index
                                    ? "bg-blue-500 text-white border-blue-500 dark:bg-blue-600"
                                    : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                            }
                `}
                        >
                            {index + 1}
                        </button>
                    ))}

                    <button
                        onClick={() => handlePageChange(page + 1)}
                        disabled={page === totalPages - 1}
                        className={`px-3 py-1 rounded-lg text-sm border 
                ${
                            page === totalPages - 1
                                ? "text-gray-400 border-gray-300 dark:border-gray-700 cursor-not-allowed"
                                : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                        }
            `}
                    >
                        {tTranslation("table.pagination.next")}
                    </button>
                </div>
            )}
        </>
    );
};

export default Table;