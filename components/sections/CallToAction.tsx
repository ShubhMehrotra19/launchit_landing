import { Icon } from "@iconify/react";
import Link from "next/link";

export function CallToAction() {
    return (
        <section className="flex lg:px-12 bg-[#030303]/80 w-full z-10 border-white/5 border-t px-6 py-32 relative backdrop-blur-xl justify-center">
            <div className="w-full max-w-7xl bg-brand-sky rounded-[32px] relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-end justify-between p-10 lg:p-24 group">
                {/* Animated Noise & Glow Effects */}
                <div className="absolute inset-0 opacity-20 mix-blend-soft-light bg-cover bg-center" style={{ backgroundImage: "url(https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c55b9091-b0ca-4842-92d7-7be239f76440_1600w.webp)" }}></div>
                <div className="absolute -right-40 -top-40 w-[600px] h-[600px] bg-white/20 blur-[120px] rounded-full pointer-events-none opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-1000"></div>
                <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none"></div>

                {/* Left Content */}
                <div className="relative z-10 flex flex-col max-w-2xl mb-12 lg:mb-0">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-[#030303] mb-8 leading-[1.05]">
                        Ready to elevate your <span className="opacity-60 italic">digital presence?</span>
                    </h2>

                    {/* Interaction Card */}
                    <Link
                        href="#"
                        className="group/card relative mt-4 w-full sm:w-80 h-36 bg-[#030303]/5 border border-[#030303]/10 rounded-2xl p-6 flex flex-col justify-between hover:bg-[#030303]/10 hover:border-[#030303]/20 hover:scale-[1.02] transition-all duration-300"
                    >
                        <div className="flex justify-between items-start">
                            <Icon icon="solar:chat-round-line-bold-duotone" width={32} height={32} className="text-[#030303] opacity-80" />
                            <Icon icon="solar:arrow-right-up-bold-duotone" width={24} height={24} className="text-[#030303] opacity-40 group-hover/card:opacity-100 group-hover/card:translate-x-1 group-hover/card:-translate-y-1 transition-all" />
                        </div>
                        <div>
                            <span className="block text-[#030303] font-semibold text-lg tracking-tight">
                                Schedule a Call
                            </span>
                            <span className="text-[#030303]/60 text-xs font-medium uppercase tracking-wider">
                                Free Consultation
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Right Content */}
                <div className="relative z-10 max-w-md pb-2 lg:text-right flex flex-col items-start lg:items-end gap-6">
                    <p className="text-[#030303]/70 text-lg lg:text-xl font-medium leading-relaxed">
                        Our design strategists are ready to model your vision
                        and architect a custom digital experience.
                    </p>

                    {/* Abstract Decor Lines */}
                    <div className="hidden lg:flex gap-1.5 opacity-30">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#030303]"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#030303]"></div>
                        <div className="w-12 h-1.5 rounded-full bg-[#030303]"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
