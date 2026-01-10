"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import { Icon } from "@iconify/react";

const projects = [
  {
    title: "The Modern Nomads",
    category: "Travelling Agency",
    image: "/project/modernNomads/mn.png",
    video: "https://res.cloudinary.com/dwftb7joy/video/upload/v1768044535/nm_lbr6st.mp4",
    desc: "For people who like to meet like-minded travelers and build lasting connections.",
    lock: true,
  },
  {
    title: "Revvy",
    category: "Mobile App Design",
    image: "/project/revvy/revvy.png",
    video: "https://res.cloudinary.com/dwftb7joy/video/upload/v1768044533/revvy_gqvf8b.mp4",
    desc: "Brimming startup with a unique vision to change mobility with automation.",
    lock: true,
  },
  {
    title: "Puje Group",
    category: "Web Animations and Production",
    image: "/project/puje/puje.png",
    video: "https://res.cloudinary.com/dwftb7joy/video/upload/v1768044532/puje_aft1yp.mp4",
    desc: "Implemented web animations and delivered the website in a week.",
    lock: true,
  },
  {
    title: "Sufra",
    category: "Food Delivery Platform",
    image: "/project/sufra/sufra.png",
    video: "https://res.cloudinary.com/dwftb7joy/video/upload/v1768044535/sufra_naki5l.mp4",
    desc: "AI-powered food delivery platform with budget-friendly suggestions.",
    lock: true,
  },
  {
    title: "Yards To Acres",
    category: "Real Estate",
    image: "/project/yards/yards.png",
    video: "https://res.cloudinary.com/dwftb7joy/video/upload/v1768044534/yards_uvsbnu.mp4",
    desc: "Real estate platform for our first international client.",
    lock: true,
  },
  {
    title: "Nubra.io",
    category: "Brand Design",
    image: "/project/nubra/nubra.png",
    video: "https://res.cloudinary.com/dwftb7joy/video/upload/v1768044533/nubra_vncj73.mp4",
    desc: "Fintech company automating internal processes.",
    lock: true,
  },
];



/* -------------------------------------------------------------------------- */
/*                              MAIN COMPONENT                                 */
/* -------------------------------------------------------------------------- */

export function HorizontalScroll() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [xTransform, setXTransform] = useState("-75%");

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 1024);
    handler();
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useEffect(() => {
    if (!contentRef.current || isMobile) {
      setXTransform("0%");
      return;
    }

    const update = () => {
      if (!contentRef.current) return;
      const scrollWidth = contentRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const percentage = -((scrollWidth - viewportWidth) / scrollWidth) * 100;
      setXTransform(`${percentage}%`);
    };

    update();
    const timer = setTimeout(update, 100);
    return () => clearTimeout(timer);
  }, [showAll, isMobile]);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", xTransform]);

  const visibleProjects = useMemo(
    () => (showAll ? projects : projects.slice(0, 4)),
    [showAll]
  );

  return (
    <section
      ref={targetRef}
      id="work"
      className={`relative bg-black/70 border-t border-white/5 ${isMobile ? "h-auto" : showAll ? "h-[500vh]" : "h-[300vh]"
        }`}
    >
      <div
        className={`flex items-center h-full ${isMobile
          ? "static flex-col py-20 overflow-visible"
          : "sticky top-0 h-screen overflow-hidden"
          }`}
      >
        <div className={`${isMobile ? "w-full px-6 mb-12" : "absolute top-12 left-12"}`}>
          <span className="text-xs font-mono text-white/60 uppercase tracking-[0.2em] block mb-2">
            Case Studies
          </span>
          <h2 className="text-3xl font-serif text-white">Work That Speaks</h2>
        </div>

        <motion.div
          ref={contentRef}
          style={{ x: isMobile ? 0 : x }}
          className={`flex ${isMobile ? "flex-col w-full px-6 gap-8" : "gap-12 px-24"}`}
        >
          {visibleProjects.map((project, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] transition-colors duration-500 hover:border-launchit-primary/50 flex-shrink-0 ${isMobile ? "w-full h-[50vh]" : "h-[60vh] w-[40vw]"
                }`}
              onMouseEnter={(e) => {
                const video = e.currentTarget.querySelector('video');
                if (video) {
                  video.play().catch(() => { });
                }
              }}
              onMouseLeave={(e) => {
                const video = e.currentTarget.querySelector('video');
                if (video) {
                  video.pause();
                  video.currentTime = 0;
                }
              }}
            >
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />

                {project.video && (
                  <video
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    src={project.video}
                    poster={project.image}
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                )}

                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent z-10 h-1/2 flex flex-col justify-end">
                <span className="text-xs font-mono text-white/60 mb-2">
                  {project.category}
                </span>
                <h3 className="text-3xl font-serif text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pr-16">
                  {project.desc}
                </p>

                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                    <Icon icon={project.lock ? "lucide:lock" : "lucide:arrow-up-right"} />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div
            className={`flex-shrink-0 flex items-center justify-center ${isMobile ? "w-full py-12" : "h-[60vh] w-[20vw]"
              }`}
          >
            <div className="text-center">
              <h3 className="text-2xl font-serif text-white mb-4">
                {showAll ? "Show Less" : "View All Projects"}
              </h3>
              <button
                onClick={() => setShowAll((p) => !p)}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
              >
                <Icon icon={showAll ? "lucide:arrow-left" : "lucide:arrow-right"} />
              </button>
            </div>
          </div>
        </motion.div >
      </div >
    </section >
  );
}
