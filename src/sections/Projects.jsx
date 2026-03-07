// src/sections/Projects.jsx
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "FlyO - Flight Booking & Reservation System",
    description:
      "A full-stack airline booking platform with interactive seat selection, dynamic pricing, secure payment integration, booking lifecycle management, and PDF itinerary generation.",
    images: [
      "/projects/FlyO/FlyO-img1.png",
      "/projects/FlyO/FlyO-img2.png",
      "/projects/FlyO/FlyO-img3.png",
      "/projects/FlyO/FlyO-img4.png",
      "/projects/FlyO/FlyO-img5.png",
      "/projects/FlyO/FlyO-img6.png",
      "/projects/FlyO/FlyO-img7.png",
      "/projects/FlyO/FlyO-img8.png",
      "/projects/FlyO/FlyO-img9.png",
      "/projects/FlyO/FlyO-img10.png",
      "/projects/FlyO/FlyO-img11.png",
      "/projects/FlyO/FlyO-img12.png",
      "/projects/FlyO/FlyO-img13.png",
      "/projects/FlyO/FlyO-img14.png",
      "/projects/FlyO/FlyO-img15.png",
      "/projects/FlyO/FlyO-img16.png",
      "/projects/FlyO/FlyO-img17.png",
      "/projects/FlyO/FlyO-img18.png",
      "/projects/FlyO/FlyO-img19.png",
      "/projects/FlyO/FlyO-img20.png",
      "/projects/FlyO/FlyO-img21.png",
    ],
    features: [
      "Interactive seat selection with real-time availability",
      "Dynamic pricing engine for seat classes",
      "Stripe payment integration with backend verification",
      "Booking lifecycle and status management",
      "Automated PDF itinerary generation",
    ],
    tags: ["React JS", "JavaScript", "NodeJs", "SQL", "Stripe"],
    featured: true,

    // ✅ Added links
    githubFrontend: "https://github.com/Varun30501/FLYO_Booking_App_Frontend",
    githubBackend: "https://github.com/Varun30501/FLYO_Booking_App_Backend",
    liveUrl: "https://flyoapp.netlify.app/",
  },
  {
    title: "FitTrack - Your Daily Fitness Tracker",
    description: "FitTrack is a full-stack AI-powered fitness tracking application built using React, Strapi, and Tailwind CSS.",
    images: [
      "/projects/FitTrack/FitTrack-img1.png",
      "/projects/FitTrack/FitTrack-img2.png",
      "/projects/FitTrack/FitTrack-img3.png",
      "/projects/FitTrack/FitTrack-img4.png",
      "/projects/FitTrack/FitTrack-img5.png",
      "/projects/FitTrack/FitTrack-img6.png",
    ],
    features: [
      "AI powered food calorie estimation using Google Gemini",
      "Workout tracking and calorie burn monitoring",
      "Goal setting and daily progress tracking",
      "Image upload for food recognition",
      "Full stack architecture using React and Strapi",
    ],
    tags: ["React JS", "Strapi", "Tailwind CSS", "Google Gemini AI"],
    githubFrontend: "https://github.com/Varun30501/Fitness-Tracker/tree/main/Client",
    githubBackend: "https://github.com/Varun30501/Fitness-Tracker/tree/main/Server",
    liveUrl: "https://fitness-tracker-three-rosy.vercel.app/",
  },
  {
    title: "QuickChat",
    description: "Full stack Chat App using MongoDB, Express, React, Node.js and Socket.io. This will be a real-time chat application.",
    images: [
      "/projects/QuickChat/QuickChat-img1.png",
      "/projects/QuickChat/QuickChat-img2.png",
      "/projects/QuickChat/QuickChat-img3.png",
      "/projects/QuickChat/QuickChat-img4.png",
      "/projects/QuickChat/QuickChat-img5.png",
    ],
    features: [
      "Real-time messaging using Socket.io",
      "Instant message delivery without refresh",
      "User authentication and chat sessions",
      "MongoDB message storage",
      "Responsive chat UI with live updates",
    ],
    tags: ["MongoDB", "Express", "React JS", "NodeJs", "Socket.io"],
    githubFrontend: "https://github.com/Varun30501/Chat-App/tree/main/Client",
    githubBackend: "https://github.com/Varun30501/Chat-App/tree/main/Server",
    liveUrl: "https://chat-app-beta-ruby.vercel.app/",
  },
];

export const Projects = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [expandedProject, setExpandedProject] = useState(null);
  const [activeImages, setActiveImages] = useState({});

  const touchStartX = useRef(null);

  const isHoveringRef = useRef(false);

  const featuredProject = projects.find((p) => p.featured);

  const nextImage = (len) =>
    setActiveImage((prev) => (prev + 1) % len);

  const prevImage = (len) =>
    setActiveImage((prev) => (prev === 0 ? len - 1 : prev - 1));

  /* SMALL PROJECT IMAGE CONTROL */

  const setImage = (projectIndex, imageIndex) => {
    setActiveImages((prev) => ({
      ...prev,
      [projectIndex]: imageIndex,
    }));
  };

  const nextProjectImage = (projectIndex, len) => {
    setActiveImages((prev) => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] ?? 0) + 1) % len,
    }));
  };

  const prevProjectImage = (projectIndex, len) => {
    setActiveImages((prev) => ({
      ...prev,
      [projectIndex]:
        (prev[projectIndex] ?? 0) === 0
          ? len - 1
          : (prev[projectIndex] ?? 0) - 1,
    }));
  };

  /* Keyboard controls */
  useEffect(() => {
    const onKey = (e) => {
      if (!isModalOpen) return;
      if (e.key === "ArrowRight")
        nextImage(featuredProject.images.length);
      if (e.key === "ArrowLeft")
        prevImage(featuredProject.images.length);
      if (e.key === "Escape")
        setIsModalOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHoveringRef.current && !isModalOpen) {
        nextImage(featuredProject.images.length);
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isModalOpen]);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}make an impact.
            </span>
          </h2>
        </div>

        {/* Featured Card */}
        <div className="glass rounded-2xl overflow-hidden md:col-span-2
  hover:shadow-[0_0_30px_rgba(0,255,200,0.08)] transition">

          {/* IMAGE SECTION */}
          <div
            className="relative aspect-video overflow-hidden"
            onMouseEnter={() => (isHoveringRef.current = true)}
            onMouseLeave={() => (isHoveringRef.current = false)}
            onTouchStart={(e) =>
              (touchStartX.current = e.touches[0].clientX)
            }
            onTouchEnd={(e) => {
              if (!touchStartX.current) return;
              const diff =
                touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 50)
                nextImage(featuredProject.images.length);
              if (diff < -50)
                prevImage(featuredProject.images.length);
              touchStartX.current = null;
            }}
          >
            <img
              src={featuredProject.images[activeImage]}
              loading="lazy"
              className="w-full h-full object-cover cursor-zoom-in"
              onClick={() => setIsModalOpen(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t 
  from-background via-transparent to-transparent opacity-60 pointer-events-none"/>

            {/* Bottom Slider Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2
              flex items-center gap-4 glass px-4 py-2 rounded-full">

              <button
                onClick={() =>
                  prevImage(featuredProject.images.length)
                }
              >
                ‹
              </button>

              <div className="flex gap-2">
                {featuredProject.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-2.5 h-2.5 rounded-full ${i === activeImage
                      ? "bg-primary scale-110"
                      : "bg-white/40"
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={() =>
                  nextImage(featuredProject.images.length)
                }
              >
                ›
              </button>
            </div>
            <div className="absolute top-4 right-4 
  bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs text-white">
              {activeImage + 1}/{featuredProject.images.length}
            </div>
          </div>

          {/* CONTENT */}
          <div
            className="p-6 space-y-4 cursor-pointer"
            onClick={() => setExpanded((p) => !p)}
          >
            <h3 className="text-2xl font-semibold tracking-tight">
              {featuredProject.title}
            </h3>

            <p className="text-muted-foreground text-sm">
              {featuredProject.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {featuredProject.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full 
bg-surface border border-white/10 
text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Live Links */}
            <div className="flex gap-4 pt-2">
              <a
                href={featuredProject.githubFrontend}
                target="_blank"
                className="flex items-center gap-2 text-sm 
text-muted-foreground hover:text-primary 
transition-colors"
              >
                <Github className="w-4 h-4" />
                Frontend
              </a>

              <a
                href={featuredProject.githubBackend}
                target="_blank"
                className="flex items-center gap-2 text-sm 
text-muted-foreground hover:text-primary 
transition-colors"
              >
                <Github className="w-4 h-4" />
                Backend
              </a>

              <a
                href={featuredProject.liveUrl}
                target="_blank"
                className="flex items-center gap-2 text-sm 
text-muted-foreground hover:text-primary 
transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            </div>
          </div>

          {/* EXPANDABLE DETAILS */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden px-6 pb-6 text-sm text-muted-foreground"
              >
                <ul className="list-disc list-inside space-y-2">
                  {featuredProject.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* SMALL PROJECTS */}
      <div className="grid md:grid-cols-2 gap-8 mt-12 ml-6 mr-6">

        {projects
          .filter((p) => !p.featured)
          .map((project, idx) => {

            const currentImage = activeImages[idx] ?? 0;

            return (
              <div
                key={idx}
                className="glass rounded-2xl overflow-hidden
hover:scale-[1.02] hover:shadow-lg
transition duration-300"
              >

                {/* IMAGE CAROUSEL */}
                <div className="relative aspect-video overflow-hidden"
                  onMouseEnter={() => (isHoveringRef.current = true)}
                  onMouseLeave={() => (isHoveringRef.current = false)}>

                  <img
                    src={project.images[currentImage]}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {/* Image Counter */}
                  <div className="absolute top-4 right-4 -translate-x-1/2
  bg-black/50 backdrop-blur-md px-3 py-1
  rounded-full text-white text-xs tracking-wide z-10">
                    {(activeImages[idx] ?? 0) + 1} / {project.images.length}
                  </div>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2
            flex items-center gap-4 glass px-4 py-2 rounded-full">

                    <button
                      onClick={() =>
                        prevProjectImage(idx, project.images.length)
                      }
                    >
                      ‹
                    </button>

                    <div className="flex gap-2">
                      {project.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImage(idx, i)}
                          className={`w-2.5 h-2.5 rounded-full ${i === currentImage
                            ? "bg-primary scale-110"
                            : "bg-white/40"
                            }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        nextProjectImage(idx, project.images.length)
                      }
                    >
                      ›
                    </button>
                  </div>

                </div>

                {/* CONTENT */}
                <div
                  className="p-6 space-y-4 cursor-pointer"
                  onClick={() =>
                    setExpandedProject(
                      expandedProject === idx ? null : idx
                    )
                  }
                >
                  <h3 className="text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-surface border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* LINKS */}
                  <div className="flex gap-4 pt-2">
                    <a
                      href={project.githubFrontend}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-sm 
text-muted-foreground hover:text-primary 
transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Frontend
                    </a>

                    <a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-sm 
text-muted-foreground hover:text-primary 
transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Backend
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-sm 
text-muted-foreground hover:text-primary 
transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </a>
                  </div>
                </div>

                {/* EXPANDABLE FEATURES */}
                <AnimatePresence>
                  {expandedProject === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden px-6 pb-6 text-sm text-muted-foreground"
                    >
                      <ul className="list-disc list-inside space-y-2">
                        {project.features?.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
      </div>

      {/* FULLSCREEN MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center
              backdrop-blur-md bg-black/50"
            onTouchStart={(e) =>
              (touchStartX.current = e.touches[0].clientX)
            }
            onTouchEnd={(e) => {
              if (!touchStartX.current) return;
              const diff =
                touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 50)
                nextImage(featuredProject.images.length);
              if (diff < -50)
                prevImage(featuredProject.images.length);
              touchStartX.current = null;
            }}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-8 text-white text-3xl"
            >
              ✕
            </button>

            <button
              onClick={() =>
                prevImage(featuredProject.images.length)
              }
              className="absolute left-8 text-white text-5xl"
            >
              ‹
            </button>

            <div className="relative">
              <img
                src={featuredProject.images[activeImage]}
                loading="lazy"
                className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              />

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2
                bg-black/60 px-4 py-1 rounded-full text-white text-sm">
                {activeImage + 1} / {featuredProject.images.length}
              </div>
            </div>

            <button
              onClick={() =>
                nextImage(featuredProject.images.length)
              }
              className="absolute right-8 text-white text-5xl"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};