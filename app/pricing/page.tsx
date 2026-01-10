"use client";

import { Beam } from "@/components/ui/Beam";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { Background } from "@/components/ui/Background";

const basePrice = 799;

function AnimatedNumber({ value }: { value: number }) {
  const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = "$" + Math.round(latest).toLocaleString();
      }
    });
  }, [spring]);

  return <span ref={ref}>${value.toLocaleString()}</span>;
}

const planOptions = [

  {
    id: "brand",
    name: "Brand Colors & Typography",
    description:
      "Custom color palette and font selection tailored to your brand",
    price: 200,
    icon: "lucide:palette",
    category: "Design",
  },
  {
    id: "copywriting",
    name: "Professional Copywriting",
    description: "Compelling, conversion-focused copy for all your pages",
    price: 400,
    icon: "lucide:pen-tool",
    category: "Content",
  },
  {
    id: "cms",
    name: "CMS Setup",
    description: "Edit your content yourself with an easy-to-use dashboard",
    price: 300,
    icon: "lucide:settings",
    category: "Functionality",
  },
  {
    id: "seo",
    name: "Advanced SEO Package",
    description: "Full SEO optimization for better search rankings",
    price: 350,
    icon: "lucide:search",
    category: "Marketing",
  },
  {
    id: "analytics",
    name: "Analytics Integration",
    description: "Track user behavior and conversions with detailed analytics",
    price: 150,
    icon: "lucide:bar-chart-2",
    category: "Marketing",
  },
  {
    id: "animations",
    name: "Custom Animations",
    description: "Smooth, engaging animations that bring your site to life",
    price: 250,
    icon: "lucide:sparkles",
    category: "Design",
  },
  {
    id: "ecommerce",
    name: "E-commerce Integration",
    description: "Sell products online with secure payment processing",
    price: 500,
    icon: "lucide:shopping-cart",
    category: "Functionality",
  },
  {
    id: "blog",
    name: "Blog Setup",
    description: "Full blog system with categories, tags, and SEO",
    price: 250,
    icon: "lucide:file-text",
    category: "Functionality",
  },
  {
    id: "extra-pages",
    name: "Additional Pages (5)",
    description: "Extend your site with 5 more custom-designed pages",
    price: 300,
    icon: "lucide:layers",
    category: "Content",
  },
  {
    id: "maintenance",
    name: "Monthly Maintenance",
    description: "Ongoing updates, backups, and technical support",
    price: 100,
    icon: "lucide:shield-check",
    category: "Support",
    suffix: "/mo",
  },
];

export default function Pricing() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hoveredOptionId, setHoveredOptionId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [showBackground, setShowBackground] = useState(false);

  useEffect(() => {
    setShowBackground(true);
  }, []);

  const totalPrice = useMemo(() => {
    return selectedOptions.reduce((total, optionId) => {
      const option = planOptions.find((o) => o.id === optionId);
      return total + (option?.price || 0);
    }, basePrice);
  }, [selectedOptions]);

  const toggleOption = (optionId: string) => {
    setSelectedOptions((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId],
    );
  };

  const handleMouseEnter = (id: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredOptionId(id);
    }, 350);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredOptionId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    try {
      const selectedOptionDetails = selectedOptions
        .map((optionId) => {
          const option = planOptions.find((o) => o.id === optionId);
          if (!option) return null;
          return {
            name: option.name,
            price: option.price,
            suffix: option.suffix,
          };
        })
        .filter(Boolean);

      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          selectedOptions: selectedOptionDetails,
          basePrice,
          totalPrice,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send inquiry");
      }

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
        setSelectedOptions([]);
      }, 3000);
    } catch (error) {
      console.error("Error submitting inquiry:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [...new Set(planOptions.map((o) => o.category))];

  return (
    <>
      {showBackground && <Background />}
      <section
        id="pricing"
        className="flex flex-col overflow-hidden lg:px-12 z-10 bg-black/50 w-full border-white/5 border-t pt-32 pr-6 pb-32 pl-6 relative backdrop-blur-3xl items-center"
      >
        <Link
          href="/"
          className="absolute top-8 left-8 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm group"
        >
          <Icon
            icon="lucide:arrow-left"
            className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          <span className="text-sm font-medium">Back</span>
        </Link>
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        <div className="flex flex-col items-center text-center max-w-3xl mb-16 relative z-10">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-48 w-6 overflow-hidden flex justify-center">
            <Beam />
          </div>

          <div className="flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-launchit-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-launchit-primary"></span>
            </span>
            <span className="text-xs font-mono text-launchit-primary uppercase tracking-[0.2em] font-medium">
              Simple Pricing
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-white mb-8">
            Build your
            <span className="text-white/60"> perfect plan.</span>
          </h2>

          <p className="text-xl text-white/60 leading-relaxed max-w-2xl font-light tracking-tight">
            Start with a solid foundation and add only what you need. No bloated
            packages, no hidden fees.
          </p>
        </div>

        <div className="w-full max-w-5xl z-10">
          <div className="relative p-6 sm:p-8 md:p-10 rounded-[24px] md:rounded-[32px] border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-launchit-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8 relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-launchit-primary/10 border border-launchit-primary/20 flex items-center justify-center">
                    <Icon
                      icon="lucide:rocket"
                      className="text-launchit-primary"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      MVP Devlopment
                    </h3>
                    <p className="text-sm text-white/40">
                      Launch ready in 2-3 weeks
                    </p>
                  </div>
                </div>

                <p className="text-white/60 font-light leading-relaxed mb-4 max-w-md">
                  Everything you need to launch
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Custom Design",
                    "5 Pages",
                    "Mobile Ready",
                    "Fast Hosting",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-4 lg:gap-5">
                <div className="text-left">
                  <p className="text-sm text-white/40 mb-1">Starting at</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-serif font-medium text-white">
                      ${basePrice}
                    </span>
                    <span className="text-white/40 text-sm">USD</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <Link href="https://cal.com/launchitoday/15min" className="group px-6 py-3.5 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-launchit-primary hover:text-white flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-white/10 hover:shadow-launchit-primary/30">
                    <span>Book a Call</span>
                    <Icon
                      icon="lucide:arrow-right"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      width={16}
                      height={16}
                    />
                  </Link>

                  <button
                    onClick={() => setShowBuilder(!showBuilder)}
                    className="group px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Icon
                      icon={
                        showBuilder ? "lucide:x" : "lucide:sliders-horizontal"
                      }
                      width={16}
                      height={16}
                      className="text-launchit-primary"
                    />
                    <span>
                      {showBuilder ? "Close Builder" : "Build Your Plan"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showBuilder && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-5 sm:p-6 rounded-[24px] md:rounded-[32px] border border-white/10 bg-white/[0.02] backdrop-blur-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-white/5">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">
                        Customize Your Plan
                      </h4>
                      <p className="text-sm text-white/40">
                        Select the add-ons that fit your needs
                      </p>
                    </div>

                    <div className="flex items-center gap-4 px-5 py-3 rounded-2xl bg-launchit-primary/10 border border-launchit-primary/20">
                      <div className="text-right">
                        <p className="text-xs text-launchit-primary/70 mb-0.5">
                          Your Estimate
                        </p>
                        <p className="text-2xl sm:text-3xl font-serif font-medium text-white">
                          <AnimatedNumber value={totalPrice} />
                        </p>
                      </div>
                      {selectedOptions.length > 0 && (
                        <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-launchit-primary/20 text-launchit-primary text-sm font-medium">
                          +{selectedOptions.length}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    {categories.map((category) => (
                      <div key={category}>
                        <h5 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                          {category}
                        </h5>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                          {planOptions
                            .filter((option) => option.category === category)
                            .map((option) => {
                              const isSelected = selectedOptions.includes(
                                option.id,
                              );
                              return (
                                <button
                                  key={option.id}
                                  onClick={() => toggleOption(option.id)}
                                  onMouseEnter={() => handleMouseEnter(option.id)}
                                  onMouseLeave={handleMouseLeave}
                                  className={`relative px-3 py-2.5 rounded-lg border text-left transition-all duration-300 cursor-pointer group flex items-center gap-2 ${isSelected
                                    ? "bg-launchit-primary/10 border-launchit-primary/30"
                                    : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
                                    }`}
                                >
                                  {hoveredOptionId === option.id && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] p-2 rounded-lg bg-white/70 border border-white/10 text-xs text-black/80 z-20 backdrop-blur-sm pointer-events-none shadow-xl">
                                      {option.description}
                                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/70 border-r border-b border-white/10 rotate-45 transform"></div>
                                    </div>
                                  )}
                                  <div
                                    className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors shrink-0 ${isSelected
                                      ? "bg-launchit-primary/20"
                                      : "bg-white/5"
                                      }`}
                                  >
                                    <Icon
                                      icon={option.icon}
                                      className={`transition-colors ${isSelected
                                        ? "text-launchit-primary"
                                        : "text-white/50 group-hover:text-white/70"
                                        }`}
                                      width={14}
                                      height={14}
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h5 className="text-xs font-medium text-white truncate">
                                      {option.name}
                                    </h5>
                                    <p
                                      className={`text-xs ${isSelected
                                        ? "text-launchit-primary"
                                        : "text-white/50"
                                        }`}
                                    >
                                      +${option.price}
                                      {option.suffix && (
                                        <span className="text-white/30">
                                          {option.suffix}
                                        </span>
                                      )}
                                    </p>
                                  </div>
                                  {isSelected && (
                                    <Icon
                                      icon="lucide:check"
                                      className="text-launchit-primary shrink-0"
                                      width={14}
                                      height={14}
                                    />
                                  )}
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <div className="flex flex-col lg:flex-row lg:items-end gap-6">
                      <div className="flex-1">
                        <h5 className="text-white font-medium mb-2">
                          Interested in this plan?
                        </h5>
                        <p className="text-sm text-white/40 mb-4">
                          Drop your email and we&apos;ll reach out to discuss your
                          project.
                        </p>

                        <form
                          onSubmit={handleSubmit}
                          className="flex flex-col sm:flex-row gap-3"
                        >
                          <div className="relative flex-1">
                            <Icon
                              icon="lucide:mail"
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                              width={18}
                              height={18}
                            />
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your@email.com"
                              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-launchit-primary/50 focus:ring-1 focus:ring-launchit-primary/20 transition-all"
                              required
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={isSubmitting || submitted}
                            className={`px-6 py-3.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer min-w-[140px] ${submitted
                              ? "bg-green-500/20 text-green-400 border border-green-500/30"
                              : "bg-launchit-primary text-white hover:bg-launchit-primary/90"
                              }`}
                          >
                            {isSubmitting ? (
                              <Icon
                                icon="lucide:loader-2"
                                className="animate-spin"
                                width={18}
                                height={18}
                              />
                            ) : submitted ? (
                              <>
                                <Icon
                                  icon="lucide:check"
                                  width={18}
                                  height={18}
                                />
                                <span>Sent!</span>
                              </>
                            ) : (
                              <>
                                <span>Get in Touch</span>
                                <Icon icon="lucide:send" width={16} height={16} />
                              </>
                            )}
                          </button>
                        </form>
                      </div>

                      {selectedOptions.length > 0 && (
                        <div className="lg:w-72 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                          <p className="text-xs text-white/40 mb-2">
                            Your selection
                          </p>
                          <div className="space-y-1 mb-3">
                            <div className="flex justify-between text-sm">
                              <span className="text-white/60">Base price</span>
                              <span className="text-white">${basePrice}</span>
                            </div>
                            {selectedOptions.map((optionId) => {
                              const option = planOptions.find(
                                (o) => o.id === optionId,
                              );
                              if (!option) return null;
                              return (
                                <div
                                  key={optionId}
                                  className="flex justify-between text-sm"
                                >
                                  <span className="text-white/40 truncate mr-2">
                                    {option.name}
                                  </span>
                                  <span className="text-white/60">
                                    +${option.price}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                          <div className="pt-2 border-t border-white/5 flex justify-between">
                            <span className="text-sm text-white/60">Total</span>
                            <span className="text-lg font-semibold text-white">
                              <AnimatedNumber value={totalPrice} />
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-12 text-sm text-white/40">
          <div className="flex items-center gap-2">
            <Icon
              icon="lucide:shield-check"
              className="text-launchit-primary"
              width={16}
              height={16}
            />
            <span>Money-back guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon
              icon="lucide:clock"
              className="text-launchit-primary"
              width={16}
              height={16}
            />
            <span>Fast turnaround</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon
              icon="lucide:message-circle"
              className="text-launchit-primary"
              width={16}
              height={16}
            />
            <span>Free consultation</span>
          </div>
        </div>
      </section>
    </>
  );
}
