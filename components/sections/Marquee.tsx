import { Icon } from "@iconify/react";

export function Marquee() {
    return (
        <section className="w-[95%] z-20 pb-8 absolute bottom-0">
            <div className="flex flex-col lg:flex-row overflow-hidden opacity-50 w-full pt-6 gap-x-6 gap-y-6 items-center justify-between">
                <style dangerouslySetInnerHTML={{
                    __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .mask-gradient-fade {
            mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          }
        `}} />

                {/* Infinite Marquee Section */}
                <div className="flex-1 overflow-hidden mask-gradient-fade w-full relative">
                    <div className="flex animate-marquee hover:[animation-play-state:paused] w-max gap-x-32 gap-y-16 items-center">
                        {/* Original Set */}
                        <div className="flex items-center gap-32">
                            <Icon icon="logos:vercel" className="w-[124px] h-[28px] text-white grayscale brightness-0 invert" />
                            <Icon icon="logos:amplitude" className="w-[124px] h-[28px] text-white grayscale brightness-0 invert" />
                            <Icon icon="logos:airbnb" className="w-[96px] h-[30px] text-white grayscale brightness-0 invert" />
                        </div>
                        {/* Duplicated Set for Loop */}
                        <div className="flex items-center gap-32">
                            <Icon icon="logos:vercel" className="w-[124px] h-[28px] text-white grayscale brightness-0 invert" />
                            <Icon icon="logos:amplitude" className="w-[124px] h-[28px] text-white grayscale brightness-0 invert" />
                            <Icon icon="logos:airbnb" className="w-[96px] h-[30px] text-white grayscale brightness-0 invert" />
                        </div>
                        {/* Triplicated Set for smooth coverage if needed */}
                        <div className="flex items-center gap-32">
                            <Icon icon="logos:vercel" className="w-[124px] h-[28px] text-white grayscale brightness-0 invert" />
                            <Icon icon="logos:amplitude" className="w-[124px] h-[28px] text-white grayscale brightness-0 invert" />
                            <Icon icon="logos:airbnb" className="w-[96px] h-[30px] text-white grayscale brightness-0 invert" />
                        </div>
                    </div>
                </div>

                {/* Trusted By Label */}
                <div className="flex items-center gap-3 text-white/30 text-xs font-mono shrink-0 relative z-10 bg-[#030303] pl-4 lg:bg-transparent lg:pl-0">
                    <span className="text-white tracking-wide">
                        [ <span className="text-brand-sky">✓</span> ] TRUSTED BY INDUSTRY LEADERS
                    </span>
                </div>
            </div>
        </section>
    );
}
