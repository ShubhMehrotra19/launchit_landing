"use client";

import { Icon } from "@iconify/react";

const testimonials = [
    {
        quote: "Obsidria transformed our disjointed digital presence into a cohesive, high-converting brand ecosystem. The attention to detail is unmatched.",
        author: "Elena V.",
        role: "CMO, Apex Ventures",
        company: "Apex"
    },
    {
        quote: "We needed a platform that felt futuristic yet accessible. The team delivered a masterpiece that has set a new standard in our industry.",
        author: "Marcus J.",
        role: "Founder, Zenith Protocol",
        company: "Zenith"
    },
    {
        quote: "From the initial concept to the final deployment, the process was seamless. They don't just design websites; they engineer experiences.",
        author: "Sarah L.",
        role: "Director of Product, Nova Labs",
        company: "Nova"
    }
];

export function Testimonials() {
    return (
        <section className="py-32 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col items-center mb-20">
                    <span className="text-xs font-mono text-obsidria-primary uppercase tracking-[0.2em] mb-4">Client Success</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-foreground text-center">Trusted by Visionaries</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="p-8 rounded-2xl backdrop-blur-md bg-white/10 md:bg-white/5 border border-white/20 md:border-white/10 hover:border-obsidria-primary/20 transition-colors duration-300 relative group">
                            <div className="absolute top-8 right-8 text-foreground/10 group-hover:text-obsidria-primary/20 transition-colors">
                                <Icon icon="lucide:quote" width={48} height={48} />
                            </div>

                            <div className="relative z-10 h-full flex flex-col">
                                <p className="text-lg text-foreground/80 font-light leading-relaxed mb-8 flex-grow">
                                    "{testimonial.quote}"
                                </p>

                                <div className="mt-auto">
                                    <div className="h-px w-full dark:bg-white/10 bg-black/10 mb-6"></div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-obsidria-primary to-blue-800 flex items-center justify-center text-white font-serif italic font-bold">
                                            {testimonial.author.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-foreground font-medium text-sm">{testimonial.author}</div>
                                            <div className="text-foreground/40 text-xs">{testimonial.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
