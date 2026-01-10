"use client";

import { Beam } from "@/components/ui/Beam";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export function Services() {
  return (
    <section
      id="services"
      className="flex flex-col overflow-hidden lg:px-12 z-10 bg-black/50 w-full border-white/5 border-t pt-32 pr-6 pb-32 pl-6 relative backdrop-blur-3xl items-center"
    >
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="flex flex-col items-center text-center max-w-3xl mb-24 relative z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-48 w-6 overflow-hidden flex justify-center">
          <Beam />
        </div>

        <div className="flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-launchit-primary/90 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-launchit-primary/90"></span>
          </span>
          <span className="text-xs font-mono text-launchit-primary/90 uppercase tracking-[0.2em] font-medium">
            What We Do
          </span>
        </div>

        <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-white mb-8">
          We turn ideas into products
          <span className="text-white/60"> people remember.</span>
        </h2>

        <p className="text-xl text-white/60 leading-relaxed max-w-2xl font-light tracking-tight">
          From pixel-perfect interfaces to scalable applications, we&apos;re the
          team founders call when &quot;good enough&quot; isn&apos;t in the
          vocabulary.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 z-10 w-full max-w-7xl relative gap-x-6 gap-y-6">
        <SpotlightCard>
          <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
            Product Design
          </h3>
          <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
            Interfaces that feel inevitable. We obsess over every interaction,
            every micro-animation, every pixel that users notice even if they
            can&apos;t explain why.
          </p>

          <div className="relative z-10 mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col shadow-2xl items-center justify-center p-8 group/browser">
            <motion.div
              whileHover={{ scale: 1.05, rotateX: 5 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[240px] bg-[#0F0F0F] rounded-xl border border-white/5 overflow-hidden shadow-2xl origin-bottom"
            >
              {/* Browser Header */}
              <div className="h-6 bg-white/5 border-b border-white/5 flex items-center px-3 gap-1.5">
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.2 }}
                  className="w-2 h-2 rounded-full bg-white/10"
                ></motion.div>
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.2 }}
                  className="w-2 h-2 rounded-full bg-white/10"
                ></motion.div>
                <div className="ml-auto w-20 h-1.5 rounded-full bg-white/10"></div>
              </div>
              {/* Content */}
              <div className="p-4 space-y-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-launchit-primary/90/20"></div>
                  <div className="space-y-1.5">
                    <motion.div
                      initial={{ width: "6rem" }}
                      whileInView={{ width: "6rem" }}
                      whileHover={{ width: "5rem" }}
                      className="w-24 h-2 bg-white/20 rounded-full"
                    ></motion.div>
                    <div className="w-16 h-1.5 bg-white/10 rounded-full"></div>
                  </div>
                </div>
                <motion.div
                  whileHover={{ height: "4.5rem" }}
                  className="h-16 w-full bg-gradient-to-br from-launchit-primary/90/5 to-blue-900/10 rounded-lg border border-launchit-primary/90/10"
                ></motion.div>
                <div className="flex gap-2">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="flex-1 h-6 bg-launchit-primary/90 rounded-md"
                  ></motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="flex-1 h-6 bg-white/5 rounded-md"
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="lg:-mt-8 lg:mb-8 z-20">
          <div className="absolute inset-0 rounded-[31px] m-[1px] overflow-hidden -z-10" />
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-launchit-primary/90/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Icon
                icon="lucide:code-2"
                className="text-launchit-primary/90 relative z-10"
                width={24}
                height={24}
              />
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-white group-hover:text-white transition-colors">
              Web & Mobile Development
            </h3>
          </div>
          <p className="text-base text-white/50 leading-relaxed mb-12 font-light group-hover:text-white/70 transition-colors">
            Lightning-fast websites. Native-feeling apps. We write code that
            scales with your ambition, built on Next.js, React Native, and
            whatever it takes to ship.
          </p>

          <div className="mt-auto relative w-full h-80 flex items-center justify-center perspective-1000 group/code">
            <motion.div
              whileHover={{
                scale: 1.02,
                rotateY: -5,
                rotateX: 5,
                z: 50,
              }}
              className="w-full h-full p-6 font-mono text-[10px] md:text-xs text-launchit-primary/90/60 bg-[#080808] rounded-xl border border-white/5 relative overflow-hidden transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-[#1e1e1e] border border-white/5"></div>
                <div className="w-3 h-3 rounded-full bg-[#1e1e1e] border border-white/5"></div>
                <div className="w-3 h-3 rounded-full bg-[#1e1e1e] border border-white/5"></div>
              </div>
              <div className="mt-6 space-y-1.5 relative z-10">
                <motion.p whileHover={{ x: 5 }} className="cursor-default">
                  <span className="text-purple-400">export function</span>{" "}
                  <span className="text-yellow-200">useAssetYield</span>
                  <span className="text-white">(</span>
                  <span className="text-orange-300">assetId</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-emerald-300">string</span>
                  <span className="text-white">)</span>{" "}
                  <span className="text-white">{`{`}</span>
                </motion.p>
                <motion.p
                  whileHover={{ x: 5 }}
                  transition={{ delay: 0.05 }}
                  className="pl-4 cursor-default"
                >
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-white">[</span>
                  <span className="text-blue-300">apy</span>
                  <span className="text-white">,</span>{" "}
                  <span className="text-blue-300">setApy</span>
                  <span className="text-white">]</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-200">useState</span>
                  <span className="text-white">(</span>
                  <span className="text-orange-300">0</span>
                  <span className="text-white">);</span>
                </motion.p>
                <p className="pl-4">&nbsp;</p>
                <motion.p
                  whileHover={{ x: 5 }}
                  transition={{ delay: 0.1 }}
                  className="pl-4 cursor-default"
                >
                  <span className="text-purple-400">useEffect</span>
                  <span className="text-white">(()</span>{" "}
                  <span className="text-purple-400">={">"}</span>{" "}
                  <span className="text-white">{`{`}</span>
                </motion.p>
                <p className="pl-8">
                  <span className="text-slate-500">
                    // Real-time protocol connection
                  </span>
                </p>
                <p className="pl-8">
                  <span className="text-white">Protocol</span>
                  <span className="text-white">.</span>
                  <span className="text-yellow-200">streamYield</span>
                  <span className="text-white">(</span>
                  <span className="text-orange-300">assetId</span>
                  <span className="text-white">,</span>{" "}
                  <span className="text-white">(</span>
                  <span className="text-blue-300">yield</span>
                  <span className="text-white">)</span>{" "}
                  <span className="text-purple-400">={">"}</span>{" "}
                  <span className="text-white">{`{`}</span>
                </p>
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="pl-12 bg-white/5 w-fit rounded px-1"
                >
                  <span className="text-yellow-200">setApy</span>
                  <span className="text-white">(</span>
                  <span className="text-blue-300">yield</span>
                  <span className="text-white">.</span>
                  <span className="text-blue-300">value</span>
                  <span className="text-white">);</span>
                </motion.p>
                <p className="pl-8">
                  <span className="text-white">{`});`}</span>
                </p>
                <p className="pl-4">
                  <span className="text-white">{`}`}</span>
                  <span className="text-white">,</span>{" "}
                  <span className="text-white">[</span>
                  <span className="text-orange-300">assetId</span>
                  <span className="text-white">]);</span>
                </p>
                <p className="pl-4">&nbsp;</p>
                <p className="pl-4">
                  <span className="text-purple-400">return</span>{" "}
                  <span className="text-white">{`{`}</span>{" "}
                  <span className="text-blue-300">apy</span>{" "}
                  <span className="text-white">{`}`}</span>
                  <span className="text-white">;</span>
                </p>
                <p>
                  <span className="text-white">{`}`}</span>
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/10 to-transparent pointer-events-none"></div>
            </motion.div>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
            Branding & Identity
          </h3>
          <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
            Your brand is a promise. We craft visual identities that make that
            promise unforgettable, from logo to launch every touchpoint tells
            your story.
          </p>

          <motion.div
            whileHover={{ y: -5 }}
            className="relative mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] p-7 flex flex-col justify-end shadow-2xl overflow-hidden group/palette"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-launchit-primary/90/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40 uppercase tracking-widest font-mono">
                  Primary Palette
                </span>
                <div className="flex gap-2">
                  <motion.div
                    whileHover={{ scale: 1.2, y: -4 }}
                    className="w-6 h-6 rounded-full bg-launchit-deep border border-white/10"
                  ></motion.div>
                  <motion.div
                    whileHover={{ scale: 1.2, y: -4 }}
                    className="w-6 h-6 rounded-full bg-launchit-primary/90 border border-white/10"
                  ></motion.div>
                  <motion.div
                    whileHover={{ scale: 1.2, y: -4 }}
                    className="w-6 h-6 rounded-full bg-white border border-white/10"
                  ></motion.div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-white/40 uppercase tracking-widest font-mono">
                  Typography
                </span>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="text-xl font-serif text-white mb-1">
                    Display Serif
                  </div>
                  <div className="text-xs font-sans text-white/60">
                    Aa Bb Cc Dd Ee Ff Gg Hh
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </SpotlightCard>
      </div>

      <div className="mt-24 relative z-10">
        <button className="group relative px-9 py-4 rounded-full bg-[#080808]/50 border border-[#080808]/50 text-white font-semibold text-sm transition-all duration-500 hover:bg-launchit-primary hover:text-white flex items-center gap-3 overflow-hidden tracking-tight cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-white/5 hover:shadow-launchit-primary/90/40">
          <span className="relative z-10">Let&apos;s Build Something</span>
          <Icon
            icon="lucide:arrow-right"
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            width={16}
            height={16}
          />
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_3s_ease-in-out] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0"></div>
        </button>
      </div>
    </section>
  );
}
