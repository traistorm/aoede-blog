import React from 'react';
import {TableProps} from "../../model/component";
import {useTranslation} from "next-i18next";

const Table: React.FC<TableProps> = ({data, columns, withPagination = false, itemsPerPage = 10, page = 1, onPageChange, sttColumn = false, totalPages}) => {
    const { t: tTranslation } = useTranslation();
    const handlePageChange = (newPage: number) => {
        if (newPage >= 0 && newPage <= totalPages - 1) {
            onPageChange?.(newPage);
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-600">
                <thead>
                <tr>
                    {sttColumn && (
                        <th
                            key={"no"}
                            className="px-4 py-2 border border-gray-300 bg-gray-300 text-left font-medium text-gray-700 dark:bg-gray-600 dark:text-white"
                        >
                            {tTranslation("table.no")}
                        </th>
                    )}
                    {columns.map((column) => (
                        <th
                            key={column.key}
                            className="px-4 py-2 border border-gray-300 bg-gray-300 text-left font-medium text-gray-700 dark:bg-gray-600 dark:text-white"
                        >
                            {column.label}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {data.map((row, rowIndex) => (
                    <tr key={rowIndex} className="even:bg-gray-200 dark:even:bg-gray-700">
                        <td
                            key={page * itemsPerPage + rowIndex + 1}
                            className="px-4 py-2 border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            {page * itemsPerPage + rowIndex + 1}
                        </td>
                        {columns.map((column) => (
                            <td
                                key={column.key}
                                className="px-4 py-2 border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-white"
                                style={column.style || {}}
                            >
                                {column.body ? column.body(row) : row[column.key] || '-'}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Pagination */}
            {withPagination && totalPages > 0 && (
                <div className="flex items-center justify-center mt-4 space-x-2">
                    <button
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page === 0}
                        className={`px-3 py-1 border rounded ${page === 0 ? 'text-gray-300' : 'bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white'}`}
                    >
                        {tTranslation("table.pagination.previous")}
                    </button>
                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handlePageChange(index)}
                            className={`px-3 py-1 border rounded ${
                                page === index
                                    ? 'bg-blue-500 text-white dark:bg-blue-700 dark:text-white'
                                    : 'bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white'
                            }`}
                        >
                            {index + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => handlePageChange(page + 1)}
                        disabled={page === totalPages - 1}
                        className={`px-3 py-1 border rounded ${page === totalPages - 1 ? 'text-gray-300' : 'bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white'}`}
                    >
                        {tTranslation("table.pagination.next")}
                    </button>
                </div>
            )}
        </div>
    );
};

export default Table;