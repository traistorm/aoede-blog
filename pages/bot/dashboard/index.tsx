import Head from 'next/head';
import BotLayout from '@layout/bot-layout/bot-layout';
import {
    FiShoppingCart,
    FiUsers,
    FiDollarSign,
    FiAlertCircle,
} from 'react-icons/fi';
import { OrdersLineChart } from '@components/bot/orders-line-chart/orders-line-chart';
import { GroupBarChart } from '@components/bot/group-bar-chart/group-bar-chart';

/* ---------------- Data ---------------- */

const kpiData = {
    orders: 128,
    revenue: 3420,
    customers: 24,
    pending: 6,
};

const orderLineData = [
    { date: 'Mon', orders: 12, revenue: 320 },
    { date: 'Tue', orders: 18, revenue: 460 },
    { date: 'Wed', orders: 25, revenue: 780 },
    { date: 'Thu', orders: 20, revenue: 610 },
    { date: 'Fri', orders: 30, revenue: 920 },
    { date: 'Sat', orders: 15, revenue: 330 },
    { date: 'Sun', orders: 8, revenue: 200 },
];

const groupBarData = [
    { name: 'Group A', orders: 120 },
    { name: 'Group B', orders: 95 },
    { name: 'Group C', orders: 70 },
    { name: 'Group D', orders: 40 },
];

/* ---------------- Page ---------------- */

export default function Dashboard() {
    return (
        <>
            <Head>
                <title>Dashboard</title>
            </Head>

            <div className="space-y-6">

                {/* KPI */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    <Kpi
                        title="Orders today"
                        value={kpiData.orders}
                        icon={<FiShoppingCart />}
                        gradient="from-indigo-500 to-cyan-400"
                    />
                    <Kpi
                        title="Revenue"
                        value={`$${kpiData.revenue.toLocaleString()}`}
                        icon={<FiDollarSign />}
                        gradient="from-emerald-400 to-teal-500"
                    />
                    <Kpi
                        title="New customers"
                        value={kpiData.customers}
                        icon={<FiUsers />}
                        gradient="from-fuchsia-500 to-pink-400"
                    />
                    <Kpi
                        title="Pending orders"
                        value={kpiData.pending}
                        icon={<FiAlertCircle />}
                        gradient="from-amber-400 to-orange-500"
                    />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    <GlassCard
                        title="Orders & Revenue (7 days)"
                        gradient="from-indigo-500 to-cyan-400"
                    >
                        <OrdersLineChart data={orderLineData} />
                    </GlassCard>

                    <GlassCard
                        title="Orders by Facebook Group"
                        gradient="from-fuchsia-500 to-pink-400"
                    >
                        <GroupBarChart data={groupBarData} />
                    </GlassCard>
                </div>

                {/* Recent orders */}
                <GlassCard
                    title="Recent Orders"
                    gradient="from-emerald-400 to-teal-500"
                >
                    <div className="text-gray-500 text-sm">
                        Demo table – sau này nhét Table component của mày vô đây
                    </div>
                </GlassCard>
            </div>
        </>
    );
}

/* ---------------- Components ---------------- */

function SectionTitle({ title, gradient }) {
    return (
        <h3
            className={`
                text-lg font-semibold mb-4
                bg-clip-text text-transparent
                bg-gradient-to-r ${gradient}
            `}
        >
            {title}
        </h3>
    );
}

function GlassCard({ title, gradient, children }) {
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
            <SectionTitle title={title} gradient={gradient} />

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

/* ---------------- Layout ---------------- */

Dashboard.getLayout = function getLayout(page) {
    return <BotLayout>{page}</BotLayout>;
};
