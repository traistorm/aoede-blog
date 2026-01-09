'use client';
import React, { ReactNode, useState } from 'react';
import { MdCampaign, MdDashboard, MdSettings } from 'react-icons/md';
import { FaChartBar, FaDatabase, FaUsers, FaUserSlash, FaUserTag } from 'react-icons/fa';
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

interface Props {
    children: ReactNode;
}

// ========== MENU DATA ==========
const topGroup = [
    { name: 'Dashboard', icon: <MdDashboard size={18} /> },
    { name: 'Analysis', icon: <FaChartBar size={18} /> },
];

// @ts-ignore
const campaignGroup: SideBarItem[] = [
    {
        name: 'Facebook Manager',
        icon: <MdCampaign size={18} />,
        link: '/traistorm-bot/facebook-group',
    },
    {
        name: 'Customers',
        icon: <HiUsers size={18} />,
        link: '/traistorm-bot/customers',
    },
    {
        name: 'Orders',
        icon: <FiShoppingBag size={18} />,
        link: '/traistorm-bot/orders',
    },
    {
        name: 'Products',
        icon: <BsBoxSeam size={18} />,
        link: '/traistorm-bot/products',
    },
];

const dataGroup = [
    {
        name: 'People', icon: <FaUsers size={18} />, children: [
            { name: 'Profiles', icon: <FaUsers size={16} /> },
            { name: 'Tags', icon: <FaUserTag size={16} /> },
            { name: 'Blacklist', icon: <FaUserSlash size={16} /> },
        ],
    },
    { name: 'Custom Objects', icon: <BiCube size={18} /> },
    { name: 'Segments', icon: <TbLayoutCollage size={18} /> },
    { name: 'Activity Logs', icon: <RiFileListLine size={18} /> },
    { name: 'Data & Integrations', icon: <FaDatabase size={18} /> },
];

export default function TraistormBotLayout({ children }: Props) {
    return (
        <div className="flex h-screen bg-gray-50 text-gray-800">
            {/* ===== SIDEBAR ===== */}
            <div className="w-[250px] bg-[#F8FAFB] shadow-sm flex flex-col select-none py-2">

                {/* Logo */}
                <div className="px-5 py-4">
                    <h2 className="font-semibold text-lg text-green-600">Bot</h2>
                </div>

                {/* Groups */}
                <nav className="flex-1 overflow-y-auto">
                    <MenuGroup items={topGroup} />
                    <Divider />
                    <MenuGroup items={campaignGroup} />
                    <Divider />
                    <MenuGroup items={dataGroup} collapsible />
                    <Divider />
                    <MenuGroup items={[{ name: 'Content', icon: <RiFileListLine size={18} /> }]} />
                </nav>

                {/* Footer Setting */}
                <div
                    className="px-4 py-4 border-t text-sm text-gray-600 cursor-pointer hover:bg-gray-100 flex items-center gap-3">
                    <MdSettings size={18} />
                    <span>Settings</span>
                </div>
            </div>

            {/* ===== MAIN ===== */}
            <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFB] p-2">
                <div className="bg-white h-full rounded-lg">
                    {/*<header className="px-6 py-4 border-b bg-white flex items-center justify-between shadow-sm">
                        <h3 className="font-semibold text-gray-700">Campaign Management</h3>
                        <button className="rounded-lg bg-purple-600 text-white px-4 py-2 text-sm hover:bg-purple-700 transition">
                            + Create Campaign
                        </button>
                    </header>

                    <main className="p-6 overflow-y-auto flex-1">
                        {children}
                    </main>*/}

                    <div className="px-5 py-4 space-y-3">
                        <Breadcrumb />
                        <h2 className="font-semibold text-lg text-green-600">{children}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ===== COMPONENT MENU ===== */
function MenuGroup({ items, collapsible }: { items: SideBarItem[]; collapsible?: boolean }) {
    const router = useRouter();
    const pathname = usePathname();

    const [open, setOpen] = useState<boolean[]>(items.map(() => false));
    const toggle = (index: number) => {
        const newState = [...open];
        newState[index] = !newState[index];
        setOpen(newState);
    };

    const handleSelect = (item: SideBarItem) => {
        if (!item?.link) return;
        router.push(item.link);
    };

    const isActive = (link?: string) => {
        if (!link) return false;
        return pathname === link || pathname.startsWith(link + '/');
    };

    return (
        <div className="mt-4 mb-2">
            <ul className="space-y-1">
                {items.map((item, idx) => {
                    const active = isActive(item.link);
                    return (
                        <>
                            <li key={idx}>
                                {/* Cấp 1 */}
                                <div
                                    className={`px-4 py-2 flex items-center justify-between gap-3 text-sm cursor-pointer rounded-r-full transition
                            ${active ? 'bg-indigo-50 text-indigo-600 font-medium' : 'hover:bg-gray-100'}
                        `}
                                    onClick={() => item.children && collapsible && toggle(idx)}
                                >
                                    <div className="flex items-center gap-3">
                                        {item.icon}
                                        <span onClick={() => {
                                            handleSelect(item);
                                        }}>{item.name}</span>
                                    </div>

                                    {/* Mũi tên dropdown */}
                                    {item.children && collapsible && (
                                        open[idx]
                                            ? <IoChevronUp size={16} className="text-gray-500" />
                                            : <IoChevronDown size={16} className="text-gray-500" />
                                    )}
                                </div>

                                {/* Cấp 2 có hiệu ứng trượt */}
                                <div
                                    className={`ml-10 overflow-hidden transition-all duration-300 ease-in-out
                                            ${open[idx] ? 'max-h-40 mt-1' : 'max-h-0'}
                                        `}
                                >
                                    <ul className="space-y-1">
                                        {item.children?.map((sub: any, subIdx: number) => (
                                            <li
                                                key={subIdx}
                                                className="text-gray-600 text-sm cursor-pointer hover:text-indigo-600 flex items-center gap-2 py-1"
                                            >
                                                {sub.icon && sub.icon}
                                                <span>{sub.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </li>
                        </>
                    );
                })}
            </ul>
        </div>
    );
}


/* ===== COMPONENT DIVIDER ===== */
function Divider() {
    return <div className="mx-4 my-2 border-b border-gray-200"></div>;
}
