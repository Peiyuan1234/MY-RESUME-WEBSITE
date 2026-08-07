import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

import "./Projects.css";
const projects = [
  {
    title: "AI Brand System",
    img: "/project1.jpg",
  },

  {
    title: "Digital Experience",
    img: "/project2.jpg",
  },

  {
    title: "Visual Identity",
    img: "/project3.jpg",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  const isInView = useInView(
    sectionRef,

    {
      once: false,
      amount: 0.35,
    },
  );

  return (
    <div id="Projects_Postion">
      <section className="projects" ref={sectionRef}>
        <div className="page-background">
          <img src="/avatar.png" />
        </div>
        <div className="about-gradient2" />

        <div className="Projects-title-wrap">
          {/*大标题 PROJECT EXPERIENCE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -120,
              y: 80,
            }}
            animate={
              isInView
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -120, y: 80 }
            }
            transition={{
              duration: 1.6,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <h1 className="Projects-main-title">MY PROJECTS</h1>

            <p className="Projects-sub-title">MY PERSONAL PROJECT RECORD</p>
          </motion.div>
        </div>

        <div className="Projects-container">
          <div className="project-grid">
            {projects.map((p, i) => (
              <div className="project-card" key={i}>
                <img src={p.img} />

                <div>
                  <h3>{p.title}</h3>

                  <p>Brand / AI / Visual</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
