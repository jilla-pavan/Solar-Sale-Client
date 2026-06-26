import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, MapPin } from "lucide-react";

import { PROJECTS_DATA } from "../../constants";

const categories = ["All", "Residential", "Commercial", "Institutional"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const [selectedProject, setSelectedProject] = useState(PROJECTS_DATA[0]);

  const [sliderPosition, setSliderPosition] = useState(50);

  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const activeProject =
      activeCategory === "All"
        ? PROJECTS_DATA[0]
        : PROJECTS_DATA.find((project) => project.category === activeCategory);

    if (activeProject) {
      setSelectedProject(activeProject);
      setSliderPosition(50);
    }
  }, [activeCategory]);

  useEffect(() => {
    const stopDragging = () => setIsDragging(false);

    window.addEventListener("mouseup", stopDragging);

    window.addEventListener("touchend", stopDragging);

    return () => {
      window.removeEventListener("mouseup", stopDragging);

      window.removeEventListener("touchend", stopDragging);
    };
  }, []);

  const handleSliderMove = (clientX) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const percentage = ((clientX - rect.left) / rect.width) * 100;

    setSliderPosition(Math.min(100, Math.max(0, percentage)));
  };

  const handleMouseMove = (event) => {
    if (!isDragging) return;

    handleSliderMove(event.clientX);
  };

  const handleTouchMove = (event) => {
    if (!isDragging) return;

    handleSliderMove(event.touches[0].clientX);
  };

  return (
    <section
      id="projects"
      className="
        relative
        overflow-hidden
        border-t
        border-zinc-100
        bg-white
        py-8
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="
            absolute
            left-1/2
            top-20
            h-[380px]
            w-[760px]
            -translate-x-1/2
            rounded-full
            bg-orange-50
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 max-w-[1180px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-zinc-200
              bg-white
              px-5
              py-2
              text-[10px]
              font-medium
              uppercase
              tracking-[0.28em]
              text-zinc-500
            "
          >
            Selected Projects
          </span>

          <h2
            className="
              mt-6
              text-4xl
              md:text-5xl
              font-medium
              tracking-tight
              text-zinc-950
            "
          >
            Solar installations that simply work.
          </h2>

          <p
            className="
              mt-4
              mx-auto
              max-w-2xl
              text-sm
              leading-8
              text-zinc-600
            "
          >
            Residential, commercial, and institutional projects built for
            long-term energy savings.
          </p>
        </div>

        {/* Categories */}
        <div
          className="
            mt-4
            flex
            flex-wrap
            justify-center
            gap-3
          "
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`
                rounded-full
                px-6
                py-3
                text-[10px]
                font-medium
                uppercase
                tracking-[0.25em]
                transition-all
                duration-300
                ${
                  activeCategory === category
                    ? `
                      bg-zinc-950
                      text-white
                    `
                    : `
                      border
                      border-zinc-200
                      bg-white
                      text-zinc-500
                      hover:border-orange-300
                      hover:text-zinc-950
                    `
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>
        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="
            mt-8
            overflow-hidden
            rounded-[36px]
            border
            border-zinc-100
            bg-white
            p-5
            md:p-8
          "
        >
          {/* Project Info */}
          <div
            className="
              flex
              flex-col
              gap-5
              md:flex-row
              md:items-end
              md:justify-between
            "
          >
            <div>
              <span
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.28em]
                  text-orange-500
                "
              >
                {selectedProject.category}
              </span>

              <h3
                className="
                  mt-3
                  text-3xl
                  md:text-4xl
                  font-medium
                  tracking-tight
                  text-zinc-950
                "
              >
                {selectedProject.title}
              </h3>

              <div
                className="
                  mt-4
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-zinc-500
                "
              >
                <MapPin className="h-4 w-4" />
                {selectedProject.location}
              </div>
            </div>

            <div
              className="
                inline-flex
                items-center
                gap-3
                self-start
                rounded-full
                border
                border-zinc-200
                bg-zinc-50
                px-5
                py-3
              "
            >
              <ArrowLeftRight className="h-4 w-4 text-orange-500" />

              <span
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-zinc-600
                "
              >
                Drag to Compare
              </span>
            </div>
          </div>

          {/* Image Comparison */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            className="
              relative
              mt-8
              aspect-[16/9]
              overflow-hidden
              rounded-[28px]
              bg-zinc-100
              cursor-ew-resize
              select-none
            "
          >
            {/* Before */}
            <img
              src={selectedProject.imgBefore}
              alt="Before Solar"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                pointer-events-none
              "
            />

            <div
              className="
                absolute
                left-5
                top-5
                z-20
                rounded-full
                bg-black/50
                px-4
                py-2
                backdrop-blur-md
              "
            >
              <span
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-white
                "
              >
                Before
              </span>
            </div>

            {/* After */}
            <div
              className="
                absolute
                inset-y-0
                left-0
                overflow-hidden
              "
              style={{
                width: `${sliderPosition}%`,
              }}
            >
              <img
                src={selectedProject.imgAfter}
                alt="After Solar"
                className="
                  absolute
                  inset-0
                  h-full
                  object-cover
                  pointer-events-none
                "
                style={{
                  width: containerRef.current?.offsetWidth || "100%",
                  maxWidth: "none",
                }}
              />

              <div
                className="
                  absolute
                  right-5
                  top-5
                  z-20
                  rounded-full
                  bg-orange-500
                  px-4
                  py-2
                "
              >
                <span
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    text-white
                  "
                >
                  After
                </span>
              </div>
            </div>

            {/* Slider Line */}
            <div
              className="
                absolute
                inset-y-0
                z-30
                w-[2px]
                bg-white
              "
              style={{
                left: `${sliderPosition}%`,
              }}
            >
              <div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  flex
                  h-14
                  w-14
                  -translate-x-1/2
                  -translate-y-1/2
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  shadow-lg
                "
              >
                <ArrowLeftRight className="h-5 w-5 text-zinc-900" />
              </div>
            </div>
          </div>

          {/* Minimal Metrics */}
          <div
            className="
              mt-8
              grid
              gap-8
              border-t
              border-zinc-100
              pt-8
              md:grid-cols-3
            "
          >
            <div>
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.28em]
                  text-zinc-400
                "
              >
                Before
              </p>

              <h4
                className="
                  mt-3
                  text-2xl
                  font-medium
                  text-zinc-950
                "
              >
                {selectedProject.billBefore}
              </h4>
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.28em]
                  text-zinc-400
                "
              >
                After
              </p>

              <h4
                className="
                  mt-3
                  text-2xl
                  font-medium
                  text-orange-500
                "
              >
                {selectedProject.billAfter}
              </h4>
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.28em]
                  text-zinc-400
                "
              >
                Capacity
              </p>

              <h4
                className="
                  mt-3
                  text-2xl
                  font-medium
                  text-zinc-950
                "
              >
                {selectedProject.capacity}
              </h4>
            </div>
          </div>
        </motion.div>
        {/* Other Projects */}
        <div className="mt-8" >
          <div className="text-center">
            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.28em]
                text-zinc-500
              "
            >
              More Installations
            </span>

            <h3
              className="
                mt-4
                text-3xl
                font-medium
                tracking-tight
                text-zinc-950
              "
            >
              Projects across multiple sectors.
            </h3>
          </div>

          <div
            className="
              mt-12
              grid
              gap-6
              md:grid-cols-2
              lg:grid-cols-3
            "
          >
            {filteredProjects.map((project, index) => {
              const active = selectedProject.id === project.id;

              return (
                <motion.button
                  key={project.id}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                  onClick={() => {
                    setSelectedProject(project);
                    setSliderPosition(50);

                    document.getElementById("projects")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className={`
                    group
                    overflow-hidden
                    rounded-[28px]
                    border
                    bg-white
                    text-left
                    transition-all
                    duration-300
                    ${
                      active
                        ? `
                          border-orange-200
                          shadow-lg
                          shadow-orange-100/40
                        `
                        : `
                          border-zinc-100
                          hover:-translate-y-1
                          hover:border-orange-500 border-2
                        `
                    }
                  `}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.imgAfter}
                      alt={project.title}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                    />
                  </div>

                  <div className="p-6">
                    <span
                      className="
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        text-orange-500
                      "
                    >
                      {project.category}
                    </span>

                    <h4
                      className="
                        mt-3
                        text-xl
                        font-medium
                        tracking-tight
                        text-zinc-950
                      "
                    >
                      {project.title}
                    </h4>

                    <div
                      className="
                        mt-4
                        flex
                        items-center
                        gap-2
                        text-sm
                        text-zinc-500
                      "
                    >
                      <MapPin className="h-4 w-4" />
                      {project.location}
                    </div>

                    <div
                      className="
                        mt-6
                        border-t
                        border-zinc-100
                        pt-5
                      "
                    >
                      <p
                        className="
                          text-[10px]
                          uppercase
                          tracking-[0.25em]
                          text-zinc-400
                        "
                      >
                        Capacity
                      </p>

                      <h5
                        className="
                          mt-2
                          text-lg
                          font-medium
                          text-zinc-950
                        "
                      >
                        {project.capacity}
                      </h5>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
