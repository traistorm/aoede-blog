'use client';
import React, { ReactNode, useState } from 'react';
import {
    MdCampaign,
    MdDashboard,
    MdSettings,
} from 'react-icons/md';
import {
    FaChartBar,
    FaDatabase,
    FaUsers,
    FaUserSlash,
    FaUserTag,
} from 'react-icons/fa';
import { RiFileListLine } from 'react-icons/ri';
import { TbLayoutCollage } from 'react-icons/tb';
import { BiCube } from 'react-icons/bi';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';
import { SideBarItem } from '@models/interface/component/component';
import { useRouter } from 'next/router';
import { usePathname } from 'next/navigation';
import Breadcrumb from '@components/breadcrumb/breadcrumb';
import { FiShoppingBag } from 'react-icons/fi';
import { BsBoxSeam } from 'react-icons/bs';
import { HiUsers } from 'react-icons/hi';
import Link from 'next/link';

interface Props {
    children: ReactNode;
}

/* ========== MENU DATA ========== */

const topGroup = [
    { name: 'Dashboard', icon: <MdDashboard size={18} />, link: '/bot/dashboard' },
    { name: 'Analysis', icon: <FaChartBar size={18} />, link: '/bot/analysis' },
];

const campaignGroup: SideBarItem[] = [
    { name: 'Facebook group', icon: <MdCampaign size={18} />, link: '/bot/facebook-group' },
    { name: 'Customers', icon: <HiUsers size={18} />, link: '/bot/customers' },
    { name: 'Orders', icon: <FiShoppingBag size={18} />, link: '/bot/orders' },
    { name: 'Products', icon: <BsBoxSeam size={18} />, link: '/bot/products' },
];

const dataGroup: SideBarItem[] = [
    {
        name: 'Coming soon',
        icon: <FaUsers size={18} />,
        children: [
            { name: 'Coming soon', icon: <FaUsers size={16} /> },
            { name: 'Coming soon', icon: <FaUserTag size={16} /> },
            { name: 'Coming soon', icon: <FaUserSlash size={16} /> },
        ],
    },
    { name: 'Coming soon', icon: <BiCube size={18} /> },
    { name: 'Coming soon', icon: <TbLayoutCollage size={18} /> },
    { name: 'Coming soon', icon: <RiFileListLine size={18} /> },
    { name: 'Coming soon', icon: <FaDatabase size={18} /> },
];

/* ========== LAYOUT ========== */

export default function BotLayout({ children }: Props) {
    return (
        <div
            className="
                flex h-screen
                bg-gradient-to-br
                from-indigo-50 via-fuchsia-50 to-cyan-50
                dark:from-zinc-900 dark:via-zinc-900 dark:to-black
                text-gray-800
            "
        >
            {/* ===== SIDEBAR ===== */}
            <aside
                className="
                    w-[260px]
                    flex flex-col
                    bg-white/60 dark:bg-white/5
                    backdrop-blur-xl
                    border-r border-white/40 dark:border-white/10
                    shadow-xl
                "
            >
                {/* Logo */}
                <div className="px-6 py-5">
                    <Link href="/bot">
                        <h2
                            className="
                                text-lg font-semibold
                                bg-clip-text text-transparent
                                bg-gradient-to-r from-indigo-500 to-cyan-400
                            "
                        >
                            Traistorm Bot
                        </h2>
                    </Link>
                </div>

                {/* Menu */}
                <nav className="flex-1 overflow-y-auto px-2">
                    <MenuGroup items={topGroup} />
                    <Divider />
                    <MenuGroup items={campaignGroup} />
                    <Divider />
                    <MenuGroup items={dataGroup} collapsible />
                </nav>

                {/* Footer */}
                <div
                    className="
                        px-4 py-4
                        border-t border-white/40 dark:border-white/10
                        text-sm cursor-pointer
                        flex items-center gap-3
                        hover:bg-white/40 dark:hover:bg-white/10
                        transition
                    "
                >
                    <MdSettings size={18} />
                    <span>Settings</span>
                </div>
            </aside>

            {/* ===== MAIN ===== */}
            <main className="flex-1 p-4 overflow-hidden">
                <div
                    className="
                        h-full
                        rounded-2xl
                        bg-white/60 dark:bg-white/5
                        backdrop-blur-xl
                        border border-white/40 dark:border-white/10
                        shadow-xl
                        flex flex-col
                    "
                >
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-white/30 dark:border-white/10">
                        <Breadcrumb />
                    </div>

                    {/* Content */}
                    <div className="p-6 overflow-y-auto flex-1">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}

/* ========== MENU COMPONENTS ========== */

function MenuGroup({
                       items,
                       collapsible,
                   }: {
    items: SideBarItem[];
    collapsible?: boolean;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [open, setOpen] = useState<boolean[]>(items.map(() => false));

    const toggle = (index: number) => {
        const next = [...open];
        next[index] = !next[index];
        setOpen(next);
    };

    const isActive = (link?: string) => {
        if (!link) return false;
        return pathname === link || pathname.startsWith(link + '/');
    };

    return (
        <ul className="space-y-1 my-3">
            {items.map((item, idx) => {
                const active = isActive(item.link);

                return (
                    <li key={idx}>
                        {/* Level 1 */}
                        <div
                            onClick={() => item.children && collapsible && toggle(idx)}
                            className={`
                                flex items-center justify-between
                                px-4 py-2 rounded-xl
                                text-sm cursor-pointer
                                transition-all
                                ${active
                                ? 'bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-md'
                                : 'hover:bg-white/40 dark:hover:bg-white/10'
                            }
                            `}
                        >
                            <div
                                className="flex items-center gap-3"
                                onClick={() => item.link && router.push(item.link)}
                            >
                                {item.icon}
                                <span className="font-medium">{item.name}</span>
                            </div>

                            {item.children && collapsible && (
                                open[idx]
                                    ? <IoChevronUp size={16} />
                                    : <IoChevronDown size={16} />
                            )}
                        </div>

                        {/* Level 2 */}
                        {item.children && (
                            <div
                                className={`
                                    ml-6 overflow-hidden transition-all duration-300
                                    ${open[idx] ? 'max-h-40 mt-1' : 'max-h-0'}
                                `}
                            >
                                <ul className="space-y-1">
                                    {item.children.map((sub: any, subIdx: number) => (
                                        <li
                                            key={subIdx}
                                            className="
                                                flex items-center gap-2
                                                px-3 py-1.5 rounded-lg
                                                text-sm cursor-pointer
                                                text-gray-600 dark:text-gray-400
                                                hover:text-indigo-600
                                                hover:bg-white/40 dark:hover:bg-white/10
                                            "
                                        >
                                            {sub.icon}
                                            <span>{sub.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}

/* ========== DIVIDER ========== */

function Divider() {
    return (
        <div className="mx-4 my-2 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    );
}
