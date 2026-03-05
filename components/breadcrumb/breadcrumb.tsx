"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronRight } from "react-icons/fi";

export default function Breadcrumb() {
    const pathname = usePathname();
    const segments = pathname
        .split("/")
        .filter(Boolean)
        .filter((seg, index) => !(index === 0 && seg === "bot"));

    return (
        <div className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm border text-sm text-gray-500">
            <Link
                href="/"
                className="font-medium text-gray-600 hover:text-gray-900 transition"
            >
                Bot
            </Link>

            {segments.map((segment, index) => {
                const href = "/" + segments.slice(0, index + 1).join("/");
                const isLast = index === segments.length - 1;

                const label = segment
                    .replace(/-/g, " ")
                    .replace(/^\d+$/, (v) => `#${v}`);

                return (
                    <div key={href} className="flex items-center gap-2">
                        <FiChevronRight size={14} className="text-gray-400" />

                        {isLast ? (
                            <span className="font-semibold text-gray-900">
                                {label}
                            </span>
                        ) : (
                            <Link
                                href={href}
                                className="hover:text-gray-900 transition capitalize"
                            >
                                {label}
                            </Link>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
