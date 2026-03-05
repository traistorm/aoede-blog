import React from "react";

type GlassCardProps = {
    title?: string;
    subtitle?: string;
    gradient?: string;
    children: React.ReactNode;
    active?: boolean;
};

export default function GlassCard({
                                      title,
                                      subtitle,
                                      gradient = "from-indigo-500 to-purple-500",
                                      children,
                                      active = false,
                                  }: GlassCardProps) {
    return (
        <div
            className={`
                relative
                rounded-2xl p-5
                bg-white/60 backdrop-blur-xl
                border border-white/40
                shadow-xl shadow-black/5
                transition-all
                ${active ? "z-50" : "z-10"}
            `}
        >
            {title && (
                <div className="mb-4">
                    <h3
                        className={`
                            text-lg font-semibold
                            bg-clip-text text-transparent
                            bg-gradient-to-r ${gradient}
                        `}
                    >
                        {title}
                    </h3>
                    {subtitle && (
                        <p className="text-sm text-slate-500 mt-1">
                            {subtitle}
                        </p>
                    )}
                </div>
            )}

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>

            {/* Glow (bị cắt riêng, không ảnh hưởng dropdown) */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden">
                <div
                    className={`
                        absolute -top-24 -right-24
                        w-64 h-64
                        bg-gradient-to-br ${gradient}
                        opacity-25 blur-3xl
                    `}
                />
            </div>
        </div>
    );
}
