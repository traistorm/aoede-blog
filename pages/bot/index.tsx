import Head from 'next/head';
import BotLayout from '@layout/bot-layout/bot-layout';
import {
    FiLayers,
    FiUsers,
    FiShoppingCart,
    FiDollarSign,
} from 'react-icons/fi';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from 'recharts';

/* ---------------- Data ---------------- */

const pageBarData = [
    { name: 'Page A', orders: 180 },
    { name: 'Page B', orders: 95 },
    { name: 'Page C', orders: 37 },
];

const topGroupData = [
    { name: 'Group Cá Chép Đồng', orders: 120 },
    { name: 'Group Phụ Kiện Hồ', orders: 98 },
    { name: 'Group Cá Rồng', orders: 65 },
    { name: 'Group Betta', orders: 42 },
];

/* ---------------- Page ---------------- */

export default function BotOverview() {
    return (
        <>
            <Head>
                <title>Bot Overview</title>
            </Head>

            {/* Background */}
            <div
                className="
                    min-h-screen p-6
                    bg-gradient-to-br
                    from-indigo-50 via-fuchsia-50 to-cyan-50
                    dark:from-zinc-900 dark:via-zinc-900 dark:to-black
                "
            >
                <div className="space-y-6">

                    {/* KPI */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        <Kpi
                            title="Pages"
                            value="3"
                            icon={<FiLayers />}
                            gradient="from-indigo-500 to-cyan-400"
                        />
                        <Kpi
                            title="Groups"
                            value="24"
                            icon={<FiUsers />}
                            gradient="from-fuchsia-500 to-pink-400"
                        />
                        <Kpi
                            title="Orders today"
                            value="312"
                            icon={<FiShoppingCart />}
                            gradient="from-amber-400 to-orange-500"
                        />
                        <Kpi
                            title="Revenue"
                            value="$9,840"
                            icon={<FiDollarSign />}
                            gradient="from-emerald-400 to-teal-500"
                        />
                    </div>

                    {/* Orders by Page */}
                    <GlassCard
                        title="Orders by Page"
                        gradient="from-indigo-500 to-cyan-400"
                        icon={<FiLayers />}
                    >
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={pageBarData}>
                                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(255,255,255,0.9)',
                                        backdropFilter: 'blur(12px)',
                                        borderRadius: 14,
                                        border: 'none',
                                    }}
                                />
                                <Bar
                                    dataKey="orders"
                                    radius={[12, 12, 0, 0]}
                                    fill="url(#ordersGradient)"
                                />
                                <defs>
                                    <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" />
                                        {/*<stop offset="50%" stopColor="#22d3ee" />
                                        <stop offset="100%" stopColor="#34d399" />*/}
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </GlassCard>

                    {/* Top Groups */}
                    <GlassCard
                        title="Top Facebook Groups"
                        gradient="from-fuchsia-500 to-pink-400"
                        icon={<FiUsers />}
                    >
                        <ul className="space-y-3">
                            {topGroupData.map((g, index) => (
                                <li
                                    key={g.name}
                                    className="
                                        flex justify-between items-center
                                        p-3 rounded-xl
                                        bg-white/50 dark:bg-white/5
                                        backdrop-blur
                                        border border-white/30 dark:border-white/10
                                        transition hover:scale-[1.02]
                                    "
                                >
                                    <span className="font-medium">
                                        #{index + 1} {g.name}
                                    </span>

                                    <span
                                        className={`
                                            text-white text-sm font-semibold
                                            px-3 py-1 rounded-full
                                            bg-gradient-to-r ${badgeGradient(index)}
                                        `}
                                    >
                                        {g.orders} orders
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </GlassCard>

                </div>
            </div>
        </>
    );
}

/* ---------------- Components ---------------- */

function SectionTitle({ title, gradient, icon }) {
    return (
        <div className="flex items-center gap-3 mb-4">
            {icon && (
                <span
                    className={`
                        text-white p-2 rounded-xl
                        bg-gradient-to-br ${gradient}
                        shadow-lg
                    `}
                >
                    {icon}
                </span>
            )}
            <h3
                className={`
                    text-lg font-semibold
                    bg-clip-text text-transparent
                    bg-gradient-to-r ${gradient}
                `}
            >
                {title}
            </h3>
        </div>
    );
}

function GlassCard({ title, gradient, icon, children }) {
    return (
        <div
            className="
                relative overflow-hidden
                rounded-2xl p-5
                bg-white/60 dark:bg-white/5
                backdrop-blur-xl
                border border-white/40 dark:border-white/10
                shadow-xl shadow-black/5
            "
        >
            <SectionTitle
                title={title}
                gradient={gradient}
                icon={icon}
            />

            {children}

            {/* aurora glow */}
            <div
                className={`
                    pointer-events-none
                    absolute -top-24 -right-24
                    w-64 h-64
                    bg-gradient-to-br ${gradient}
                    opacity-25 blur-3xl
                `}
            />
        </div>
    );
}

function Kpi({ title, value, icon, gradient }) {
    return (
        <div
            className="
                relative overflow-hidden
                rounded-2xl p-4
                bg-white/60 dark:bg-white/5
                backdrop-blur-xl
                border border-white/40 dark:border-white/10
                shadow-xl shadow-black/5
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-2xl
            "
        >
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {title}
                    </p>
                    <p className="text-2xl font-bold tracking-tight">
                        {value}
                    </p>
                </div>

                <div
                    className={`
                        text-white text-2xl
                        rounded-xl p-2
                        bg-gradient-to-br ${gradient}
                    `}
                >
                    {icon}
                </div>
            </div>

            {/* glow */}
            <div
                className={`
                    pointer-events-none
                    absolute -top-12 -right-12
                    w-32 h-32
                    bg-gradient-to-br ${gradient}
                    opacity-30 blur-3xl
                `}
            />
        </div>
    );
}

function badgeGradient(index: number) {
    return [
        'from-indigo-500 to-cyan-400',
        'from-fuchsia-500 to-pink-400',
        'from-amber-400 to-orange-500',
        'from-emerald-400 to-teal-500',
    ][index % 4];
}

/* ---------------- Layout ---------------- */

BotOverview.getLayout = function getLayout(page) {
    return <BotLayout>{page}</BotLayout>;
};
