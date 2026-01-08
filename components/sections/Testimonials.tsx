"use client";

import { Icon } from "@iconify/react";

const testimonials = [
  {
    quote:
      "We came to launchit with a napkin sketch and a deadline. Three weeks later, we had a product that raised us $2.4M. They don't just build—they accelerate.",
    author: "Maya Chen",
    role: "Founder & CEO, Kinetic Health",
    company: "Kinetic",
  },
  {
    quote:
      "Other agencies gave us timelines. launchit gave us momentum. Our rebrand drove 340% more qualified leads in the first quarter alone.",
    author: "David Okonkwo",
    role: "Head of Growth, Parallel Finance",
    company: "Parallel",
  },
  {
    quote:
      "The difference is in the details. Every pixel, every interaction, every micro-animation—obsessively crafted. This team gets it.",
    author: "Rachel Torres",
    role: "CPO, Terraform Studios",
    company: "Terraform",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-20">
          <span className="text-xs font-mono text-launchit-primary uppercase tracking-[0.2em] mb-4">
            Proof, Not Promises
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground text-center">
            Words from the builders we&apos;ve launched
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl backdrop-blur-md bg-white/10 md:bg-white/5 border border-white/20 md:border-white/10 hover:border-launchit-primary/20 transition-colors duration-300 relative group"
            >
              <div className="absolute top-8 right-8 text-foreground/10 group-hover:text-launchit-primary/20 transition-colors">
                <Icon icon="lucide:quote" width={48} height={48} />
              </div>

              <div className="relative z-10 h-full flex flex-col">
                <p className="text-lg text-foreground/80 font-light leading-relaxed mb-8 flex-grow">
                  {testimonial.quote}
                </p>

                <div className="mt-auto">
                  <div className="h-px w-full dark:bg-white/10 bg-black/10 mb-6"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-launchit-primary to-blue-800 flex items-center justify-center text-white font-serif italic font-bold">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-foreground font-medium text-sm">
                        {testimonial.author}
                      </div>
                      <div className="text-foreground/40 text-xs">
                        {testimonial.role}
                      </div>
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
