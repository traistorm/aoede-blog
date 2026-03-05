import Head from 'next/head';
import BotLayout from '@layout/bot-layout/bot-layout';
import DropdownSingle from '@components/ui/dropdown-single';
import { CompareLineChart } from '@components/bot/compare-line-chart/compare-line-chart';
import { OrderStatusPie } from '@components/bot/order-status-pie/order-status-pie';
import { GroupBar } from '@components/bot/group-bar/group-bar';
import GlassCard from '@components/glass-card/glass-card';
import { useState } from 'react';

/* ---------------- Data ---------------- */

const compareLineData = [
    { date: 'Mon', orders: 40, revenue: 1200 },
    { date: 'Tue', orders: 55, revenue: 1500 },
    { date: 'Wed', orders: 60, revenue: 1800 },
    { date: 'Thu', orders: 48, revenue: 1400 },
    { date: 'Fri', orders: 70, revenue: 2100 },
];

const orderStatusData = [
    { name: 'Completed', value: 65 },
    { name: 'Pending', value: 20 },
    { name: 'Canceled', value: 15 },
];

const topGroupData = [
    { name: 'Group A', orders: 120 },
    { name: 'Group B', orders: 95 },
    { name: 'Group C', orders: 70 },
];

const worstGroupData = [
    { name: 'Group X', orders: 8 },
    { name: 'Group Y', orders: 12 },
    { name: 'Group Z', orders: 18 },
];

/* ---------------- Page ---------------- */

export default function Analysis() {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <>
            <Head>
                <title>Analysis</title>
            </Head>

            <div className="space-y-6">

                {/* ===== Filters ===== */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <GlassCard active={dropdownOpen}>
                        <SectionTitle title="Page filter" gradient="from-indigo-500 to-cyan-400" />
                        <DropdownSingle
                            valueField="id"
                            displayField="name"
                            options={[
                                { id: 1, name: 'Page A' },
                                { id: 2, name: 'Page B' },
                            ]}
                            placeholder="Select page"
                            selectedOption={1}
                            setSelectedOption={() => {}}
                            onOpenChange={setDropdownOpen}
                        />
                    </GlassCard>

                    <GlassCard>
                        <SectionTitle title="Date range" gradient="from-fuchsia-500 to-pink-400" />
                        <div className="text-sm text-slate-600 flex items-center gap-2">
                            📅 Date range picker (demo)
                        </div>
                    </GlassCard>
                </div>

                {/* ===== Charts ===== */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <GlassCard >
                        <SectionTitle
                            title="Orders & Revenue"
                            gradient="from-indigo-500 to-purple-500"
                        />
                        <CompareLineChart data={compareLineData} />
                    </GlassCard>

                    <GlassCard>
                        <SectionTitle
                            title="Order status"
                            gradient="from-amber-400 to-orange-500"
                        />
                        <OrderStatusPie data={orderStatusData} />
                    </GlassCard>
                </div>

                {/* ===== Group analysis ===== */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <GlassCard>
                        <SectionTitle title="Top groups 🚀" gradient="from-emerald-400 to-teal-500" />
                        <GroupBar data={topGroupData} color="#10b981" />
                    </GlassCard>

                    <GlassCard>
                        <SectionTitle title="Worst groups 💀" gradient="from-rose-400 to-red-500" />
                        <GroupBar data={worstGroupData} color="#ef4444" />
                    </GlassCard>

                    <GlassCard>
                        <SectionTitle title="Insights 🧠" gradient="from-sky-400 to-blue-500" />
                        <Insight />
                    </GlassCard>
                </div>
            </div>
        </>
    );
}

/* ---------------- UI Components ---------------- */

function SectionTitle({ title, gradient }) {
    return (
        <h3
            className={`
                mb-3 font-semibold text-sm
                bg-clip-text text-transparent
                bg-gradient-to-r ${gradient}
            `}
        >
            {title}
        </h3>
    );
}

/*function GlassCard({
                       accent = 'from-indigo-500 to-purple-500',
                       children,
                       className = '',
                   }) {
    return (
        <div
            className={`
                relative overflow-hidden rounded-2xl
                bg-white/70 backdrop-blur-xl
                border border-white/40
                shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                p-4
                ${className}
            `}
        >
            {/!* Accent bar *!/}
            <div
                className={`
                    absolute top-0 left-0 h-1 w-full
                    
                `}
            />

            {children}

            {/!* Aurora glow *!/}
            <div
                className={`
                    pointer-events-none
                    absolute -top-24 -right-24
                    w-64 h-64
                    bg-gradient-to-br ${accent}
                    opacity-25 blur-3xl
                `}
            />
        </div>
    );
}*/

function Insight() {
    return (
        <div className="text-sm text-slate-700 space-y-2 leading-relaxed">
            <p>
                • <b className="text-emerald-600">Group A</b> đang gánh ~
                <b>35%</b> tổng đơn
            </p>
            <p>
                • <b className="text-rose-600">Group X</b> hiệu suất cực thấp
            </p>
            <p>
                • Pending chiếm <b className="text-amber-500">20%</b> →
                nên tối ưu <b>auto-reply</b>
            </p>
        </div>
    );
}

/* ---------------- Layout ---------------- */

Analysis.getLayout = function getLayout(page) {
    return <BotLayout>{page}</BotLayout>;
};
