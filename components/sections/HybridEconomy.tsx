import { ShinyButton } from "@/components/ui/ShinyButton";
import { Icon } from "@iconify/react";

/* eslint-disable @next/next/no-img-element */
export function HybridEconomy() {
    return (
        <section className="overflow-hidden flex flex-col lg:px-12 z-10 bg-[#030303]/80 w-full border-white/5 border-t pt-32 pb-32 relative backdrop-blur-xl items-center">
            {/* Subtle Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_200px] [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_100%)] pointer-events-none"></div>

            <div className="max-w-7xl w-full relative z-10">
                {/* Header Group */}
                <div className="flex flex-col gap-8 mb-24 max-w-5xl" data-aos="fade-up">
                    <span className="text-xs font-mono text-white/40 uppercase tracking-[0.2em] font-medium pl-1 flex items-center gap-3">
                        <span className="w-1 h-1 bg-brand-sky rounded-full shadow-[0_0_10px_rgba(56,189,248,0.8)]"></span>
                        Built for the Hybrid Economy
                    </span>

                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium tracking-tight text-white leading-[1.1]">
                        The modern investor doesn't fit in a single market —
                        <span className="text-white/50">
                            {" "}
                            they stake, they hedge, they compound smart.
                        </span>{" "}
                        This protocol was made for them.
                    </h2>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 gap-x-12 gap-y-12 items-end">
                    {/* Visual / Portrait Block */}
                    <div className="lg:col-span-4 relative group" data-aos="fade-up" data-aos-delay="100">
                        <div className="relative w-full aspect-[3.5/4] rounded-[24px] overflow-hidden border border-white/10 bg-white/[0.02]">
                            {/* Image */}
                            <img
                                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/346c8983-c047-4169-902a-df1305819be6_800w.jpg"
                                alt="Trader Profile"
                                className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-80"></div>

                            {/* Decorative UI Elements on Image */}
                            <div className="absolute top-5 left-5 right-5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="flex gap-1.5">
                                    <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                                    <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                                </div>
                                <div className="px-2 py-0.5 rounded border border-white/10 bg-black/20 backdrop-blur-md">
                                    <span className="text-[9px] font-mono text-brand-sky tracking-wider">
                                        LIVE
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Testimony & Actions Block */}
                    <div
                        className="lg:col-span-8 flex flex-col justify-end h-full relative"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        {/* Quote */}
                        <blockquote className="mb-12 relative">
                            {/* Stylized Quote Icon */}
                            <svg
                                className="absolute -top-6 -left-8 w-6 h-6 text-white/10"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z"></path>
                            </svg>

                            <p className="text-xl md:text-2xl lg:text-3xl text-white/80 font-light leading-relaxed tracking-tight">
                                "I used to track my positions in one terminal, my yield in
                                another, and my risk nowhere. This protocol keeps it simple — I
                                see the full liquidity picture without the cognitive load."
                            </p>
                        </blockquote>

                        {/* Author */}
                        <div className="mb-12 flex items-center gap-4">
                            <div className="h-px w-8 bg-brand-sky/30"></div>
                        </div>

                        {/* Bottom Row: Stat & CTA */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-white/5 pt-8">
                            {/* Metric Pill */}
                            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group cursor-default">
                                <span className="text-[10px] md:text-xs text-white/50 font-mono uppercase tracking-wide group-hover:text-white/70 transition-colors">
                                    Portfolio Volume Up <span className="text-brand-sky">17%</span>{" "}
                                    since inception
                                </span>
                                <Icon icon="lucide:trending-up" width={12} height={12} className="text-brand-sky transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                            </div>

                            {/* CTA Button */}
                            <ShinyButton className="!px-7 !py-3">Start Investing</ShinyButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
