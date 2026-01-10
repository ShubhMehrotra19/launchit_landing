"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Icon } from "@iconify/react";

const projects = [
  {
    title: "The Modern Nomads",
    category: "Travelling Agency",
    image: "/project/modernNomads/mn.png",
    video: "/project/modernNomads/mn.mp4",
    desc: "For people who like to meet like-minded travelers and build lasting connections.",
    lock: true,
  },
  {
    title: "Revvy",
    category: "Mobile App Design",
    image: "/project/revvy/revvy.png",
    video: "/project/revvy/revvy.mp4",
    desc: "Brimming Startup with a unique vision who wish to change mobility with automation",
    lock: true,
  },
  {
    title: "Puje Group",
    category: "Web Animations and Production",
    image: "/project/puje/puje.png",
    video: "/project/puje/puje.mp4",
    desc: "Implemented Web animations for the brannd and delivered Website in a Week",
    lock: true,
  },
  {
    title: "Sufra",
    category: "Food Delivery Platform",
    image: "/project/sufra/sufra.png",
    video: "/project/sufra/sufra.mp4",
    desc: "Built a Food Delivery Platform for Sufra that used AI to suggest budget friendly options and improve customer experience.",
    lock: true,
  },
  {
    title: "Yards To Acres",
    category: "Real Estate",
    image: "/project/yards/yards.png",
    video: "/project/yards/yards.mp4",
    desc: "Real Estate Platform for yards to acres (Our first International Client)",
    lock: true,
  },
  {
    title: "Nubra.io",
    category: "Brand Design",
    image: "/project/nubra/nubra.png",
    video: "/project/nubra/nubra.mp4",
    desc: "Fintech Company Trying to Automate Processes",
    lock: true,
  },
];

// Helper to construct Cloudinary URLs
const getCloudinaryUrl = (path: string, type: "image" | "video") => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return path; // Fallback to local
  if (path.includes("gradient")) return path; // Don't touch gradients

  // Remove leading slash if present for public ID
  const publicId = path.startsWith("/") ? path.slice(1) : path;
  return `https://res.cloudinary.com/${cloudName}/${type}/upload/${publicId}`;
};

export function HorizontalScroll() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [xTransform, setXTransform] = useState("-75%");

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (contentRef.current && !isMobile) {
      const updateWidth = () => {
        if (!contentRef.current) return;
        const scrollWidth = contentRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        // Calculate the percentage to translate
        // We want the end of the content to align with the end of the viewport
        const percentage = -((scrollWidth - viewportWidth) / scrollWidth) * 100;
        setXTransform(`${percentage}%`);
      };

      // Run immediately and after a short delay to ensure layout
      updateWidth();
      const timer = setTimeout(updateWidth, 100);
      return () => clearTimeout(timer);
    } else {
      setXTransform("0%");
    }
  }, [showAll, isMobile]);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", xTransform]);

  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section
      ref={targetRef}
      id="work"
      className={`relative bg-black/70 border-t border-white/5 ${isMobile ? "h-auto" : showAll ? "h-[500vh]" : "h-[300vh]"
        }`}
    >
      <div
        className={`flex items-center overflow-hidden h-full ${isMobile
          ? "static flex-col py-20 overflow-visible h-auto"
          : "sticky top-0 h-screen perspective-1000"
          }`}
      >
        <div
          className={`z-20 ${isMobile ? "w-full px-6 mb-12" : "absolute top-12 left-12"
            }`}
        >
          <span className="text-xs font-mono text-white/60 uppercase tracking-[0.2em] mb-2 block">
            Case Studies
          </span>
          <h2 className="text-3xl font-serif text-white">Work That Speaks</h2>
        </div>

        <motion.div
          ref={contentRef}
          style={{ x: isMobile ? 0 : x }}
          className={`flex ${isMobile ? "flex-col w-full px-6 gap-8" : "gap-12 px-24"
            }`}
        >
          {visibleProjects.map((project, index) => {
            const imageUrl = getCloudinaryUrl(project.image, "image");
            const videoUrl = project.video ? getCloudinaryUrl(project.video, "video") : null;

            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] hover:border-launchit-primary/50 transition-colors duration-500 cursor-pointer flex-shrink-0 ${isMobile ? "w-full h-[50vh]" : "h-[60vh] w-[40vw]"
                  }`}
              >
                <div className="absolute inset-0 z-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
                    style={{
                      backgroundImage: imageUrl.includes("gradient")
                        ? imageUrl
                        : `url(${imageUrl})`,
                    }}
                  />
                  {videoUrl && (
                    <video
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      src={videoUrl}
                      muted
                      autoPlay
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent z-10 flex flex-col justify-end h-1/2">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-xs font-mono text-white/60 mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-serif text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 pr-16">
                      {project.desc}
                    </p>
                  </div>

                  <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                      {project.lock ? (
                        <Icon icon="lucide:lock" className="w-5 h-5" />
                      ) : (
                        <Icon icon="lucide:arrow-up-right" className="w-5 h-5" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div
            className={`relative flex-shrink-0 flex items-center justify-center ${isMobile ? "w-full h-auto py-12" : "h-[60vh] w-[20vw]"
              }`}
          >
            <div className="text-center">
              <h3 className="text-2xl font-serif text-white mb-4">
                {showAll ? (
                  <>
                    Show
                    <br />
                    Less
                  </>
                ) : (
                  <>
                    View All
                    <br />
                    Projects
                  </>
                )}
              </h3>
              <button
                onClick={() => setShowAll(!showAll)}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors mx-auto"
              >
                <Icon
                  icon={showAll ? "lucide:arrow-left" : "lucide:arrow-right"}
                />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
