import { Beam } from "@/components/ui/Beam";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Icon } from "@iconify/react";

export function Features() {
    return (
        <section className="flex flex-col overflow-hidden lg:px-12 z-10 bg-black/50 w-full border-white/5 border-t pt-32 pr-6 pb-32 pl-6 relative backdrop-blur-3xl items-center">
            {/* Clean Background Line */}
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            {/* Section Header */}
            <div className="flex flex-col items-center text-center max-w-3xl mb-24 relative z-10">
                {/* Hero-Inspired Vertical Beam Animation */}
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-48 w-6 overflow-hidden flex justify-center">
                    <Beam />
                </div>

                <div className="flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-obsidria-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-obsidria-primary"></span>
                    </span>
                    <span className="text-xs font-mono text-obsidria-primary uppercase tracking-[0.2em] font-medium">
                        System Capabilities
                    </span>
                </div>

                <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-white mb-8">
                    Banking intelligence
                    <span className="text-white/60"> made effortless.</span>
                </h2>

                <p className="text-xl text-white/60 leading-relaxed max-w-2xl font-light tracking-tight">
                    Streamline your capital deployment with AI-driven protocols designed to
                    simplify, automate, and enhance your wealth architecture.
                </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 z-10 w-full max-w-7xl relative gap-x-6 gap-y-6">

                {/* Card 1: Automated Execution */}
                <SpotlightCard>
                    <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
                        Automated Execution
                    </h3>
                    <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
                        Generate high-yield strategies and execute trades in milliseconds with
                        our custodial AI algorithms.
                    </p>

                    <div className="relative z-10 mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col shadow-2xl">
                        {/* Header */}
                        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-white/5">
                            <div className="flex items-center gap-2 opacity-50">
                                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                            </div>
                            <span className="text-xs text-white/30 font-mono">
                                OBSIDRIA_OS v2.1
                            </span>
                        </div>
                        {/* Body */}
                        <div className="p-6 flex flex-col gap-5 relative h-full">
                            <div className="self-end max-w-[90%] bg-white/10 backdrop-blur-sm rounded-2xl rounded-tr-sm p-4 border border-white/5 animate-[fadeIn_1s_ease-out]">
                                <p className="text-xs text-white/90 font-light leading-relaxed">
                                    Initialize rebalancing for{" "}
                                    <span className="text-white font-medium">
                                        Portfolio Alpha
                                    </span>
                                    . Target <span className="text-obsidria-primary">12.5% APY</span>.
                                </p>
                            </div>

                            <div className="self-start max-w-[90%] bg-white/[0.03] backdrop-blur-md rounded-2xl rounded-tl-sm p-5 border border-white/10 relative overflow-hidden group-hover:border-obsidria-primary/20 transition-colors duration-500">
                                <div className="flex items-center gap-2 mb-3 text-obsidria-primary font-mono text-[10px] uppercase tracking-wider">
                                    <Icon icon="lucide:sparkles" width={14} height={14} /> Obsidria Protocol
                                </div>
                                <p className="mb-4 text-xs text-white/80 font-light">
                                    Analyzing liquidity depth across 4 exchanges. Optimal route
                                    secured.
                                </p>
                                {/* Progress Bar */}
                                <div className="w-full bg-black/40 rounded-full h-1.5 mb-2 overflow-hidden">
                                    <div className="bg-obsidria-primary h-full w-[85%] animate-[pulse_2s_infinite]"></div>
                                </div>
                                <div className="flex justify-between text-[10px] text-obsidria-primary/60 font-mono">
                                    <span>EXECUTING</span>
                                    <span>$52,400.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Card 2: Smart Liquidity */}
                <SpotlightCard className="lg:-mt-8 lg:mb-8 z-20">
                    <div className="absolute inset-0 bg-[#050505] rounded-[31px] m-[1px] overflow-hidden -z-10" />
                    <div className="flex items-center gap-3 mb-4">
                        <div className="relative">
                            <div className="absolute inset-0 bg-obsidria-primary/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <Icon icon="lucide:zap" className="text-obsidria-primary relative z-10" width={24} height={24} />
                        </div>
                        <h3 className="text-2xl font-semibold tracking-tight text-white group-hover:text-white transition-colors">
                            Smart Liquidity
                        </h3>
                    </div>
                    <p className="text-base text-white/50 leading-relaxed mb-12 font-light group-hover:text-white/70 transition-colors">
                        Connect to deep liquidity pools across chains to ensure zero-slippage
                        execution on institutional orders.
                    </p>

                    {/* Visual: Hero-Inspired Orbit & Sonar */}
                    <div className="mt-auto relative w-full h-80 flex items-center justify-center perspective-1000">
                        {/* Background Noodles */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
                            <defs>
                                <linearGradient id="smart-beam-grad" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0" stopColor="rgba(56, 189, 248, 0)" />
                                    <stop offset="0.5" stopColor="#38BDF8" />
                                    <stop offset="1" stopColor="rgba(56, 189, 248, 0)" />
                                </linearGradient>
                            </defs>
                            <path d="M420,40 C320,40 280,160 200,160" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                            <path d="M420,40 C320,40 280,160 200,160" fill="none" stroke="url(#smart-beam-grad)" strokeWidth="1.5" strokeDasharray="100 1000" strokeLinecap="round" className="animate-[beam_3s_linear_infinite]" />
                            <path d="M-20,280 C80,280 120,160 200,160" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                            <path d="M-20,280 C80,280 120,160 200,160" fill="none" stroke="url(#smart-beam-grad)" strokeWidth="1.5" strokeDasharray="80 1000" strokeLinecap="round" className="animate-[beam_4s_linear_infinite]" />
                            <path d="M200,0 L200,160" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="2 4" />
                        </svg>

                        {/* Rings */}
                        <div className="absolute w-96 h-96 border border-obsidria-primary/5 rounded-full animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] opacity-10"></div>
                        <div className="absolute w-80 h-80 border border-white/5 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-20 delay-700"></div>
                        <div className="absolute w-64 h-64 border border-white/5 rounded-full animate-[spin_40s_linear_infinite]">
                            <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white/10 rounded-full"></div>
                            <div className="absolute top-1/2 -left-1 w-2 h-2 bg-white/10 rounded-full"></div>
                        </div>
                        <div className="absolute w-60 h-60 border border-white/10 rounded-full animate-[spin_30s_linear_infinite]"></div>
                        <div className="absolute w-44 h-44 border border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse] border-dashed"></div>
                        <div className="absolute w-36 h-36 border border-obsidria-primary/20 rounded-full animate-[spin_15s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-obsidria-primary mt-[-3px] rounded-full shadow-[0_0_10px_rgba(180,119,255,1)]"></div>
                        </div>

                        {/* Orbiting Elements */}
                        <div className="absolute w-60 h-60 animate-[spin_30s_linear_infinite]">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050505] p-2.5 rounded-full border border-white/10 group-hover:border-obsidria-primary/30 group-hover:shadow-[0_0_20px_rgba(180,119,255,0.1)] transition-all duration-500">
                                <Icon icon="lucide:gem" className="text-white/40 group-hover:text-obsidria-primary transition-colors" width={16} height={16} />
                            </div>
                            <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 bg-[#050505] p-2.5 rounded-full border border-white/10 group-hover:border-obsidria-primary/30 group-hover:shadow-[0_0_20px_rgba(180,119,255,0.1)] transition-all duration-500">
                                <Icon icon="lucide:credit-card" className="text-white/40 group-hover:text-obsidria-primary transition-colors" width={16} height={16} />
                            </div>
                        </div>

                        {/* Central Hub */}
                        <div className="z-10 flex group-hover:border-obsidria-primary/40 transition-colors duration-500 bg-[#0F110E] w-24 h-24 border-white/10 border rounded-3xl relative items-center justify-center overflow-hidden shadow-2xl">
                            <Icon icon="lucide:layers" className="text-white relative z-20 group-hover:text-obsidria-primary transition-colors duration-500" width={32} height={32} />
                            <div className="animate-[pulse_2s_infinite] bg-gradient-to-tr from-transparent via-obsidria-primary/10 to-transparent absolute top-0 right-0 bottom-0 left-0 z-10"></div>
                            <div className="absolute inset-0 opacity-20 z-0" style={{ backgroundImage: "radial-gradient(#fff 0.5px, transparent 0.5px)", backgroundSize: "18px 18px" }} />
                        </div>
                    </div>
                </SpotlightCard>

                {/* Card 3: Multi-Sig Governance */}
                <SpotlightCard>
                    <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
                        Multi-Sig Governance
                    </h3>
                    <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
                        Manage treasury operations with institutional-grade security. Set permissions, approve transactions, and audit logs.
                    </p>

                    <div className="relative mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] p-7 flex flex-col justify-center gap-6 shadow-2xl">
                        {/* Header */}
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-none"></span>
                                <span className="text-xs text-white/50 font-mono uppercase tracking-wider">Treasury_V4</span>
                            </div>
                            <div className="flex -space-x-2">
                                {['JD', 'AS', '+3'].map((initial, i) => (
                                    <div key={i} className={
                                        `w-7 h-7 rounded-full border border-[#0A0A0A] flex items-center justify-center text-[10px] font-medium
                             ${i === 1 ? 'bg-obsidria-primary/20 text-obsidria-primary' : 'bg-white/10 text-white/80'}
                             ${i === 2 && 'bg-white/5 text-white/40 text-[9px]'}`
                                    }>
                                        {initial}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Approval Slider */}
                        <div className="relative py-1">
                            <div className="flex justify-between text-[10px] text-white/40 mb-2 font-mono uppercase">
                                <span>Allocation Limit</span>
                                <span className="text-obsidria-primary">75% Approved</span>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full relative flex items-center">
                                <div className="absolute left-0 h-full w-[75%] bg-white/80 rounded-full"></div>
                                <div className="absolute left-[75%] w-4 h-4 bg-white rounded-full z-10 transform -translate-x-1/2 border-2 border-[#0A0A0A] cursor-grab"></div>
                                <div className="absolute left-[75%] -top-9 -translate-x-1/2 bg-[#151515] border border-white/10 text-white text-[10px] px-2.5 py-1.5 rounded shadow-lg whitespace-nowrap animate-bounce">
                                    Signed by Alex
                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#151515] border-r border-b border-white/10 transform rotate-45"></div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-4 mt-2">
                            <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                                <Icon icon="lucide:history" className="text-white/40" width={14} height={14} />
                                <span className="text-xs text-white/60 font-medium">Audit Log</span>
                            </div>
                            <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-obsidria-primary/10 border border-obsidria-primary/20 cursor-pointer hover:bg-obsidria-primary/20 transition-colors">
                                <Icon icon="lucide:check-circle" className="text-obsidria-primary" width={14} height={14} />
                                <span className="text-xs text-obsidria-primary font-medium">Approve Tx</span>
                            </div>
                        </div>
                    </div>
                </SpotlightCard>
            </div>

            {/* CTA Button */}
            <div className="mt-24 relative z-10">
                <button className="group relative px-9 py-4 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-[#e5e5e5] flex items-center gap-3 overflow-hidden tracking-tight">
                    <span className="relative z-10">Explore Capabilities</span>
                    <Icon icon="lucide:arrow-right" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" width={16} height={16} />
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0"></div>
                </button>
            </div>

        </section>
    );
}
