import { useEffect, useState } from "react";

import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;

      const y = e.clientY / window.innerHeight - 0.5;

      setMouse({
        x,
        y,
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <section className="hero">
      {/* 天空 */}

      <div
        className="layer sky"
        style={{
          transform: `
          translate3d(
          ${mouse.x * 15}px,
          ${mouse.y * 8}px,
          0
          )

          `,
        }}
      />

{/* 云层 */}

      <div
        className="layer cloud"
        style={{
          transform: `
          translate3d(
          ${mouse.x * 25}px,
          ${mouse.y * 15}px,
          0
          )

          `,
        }}
      />

{/* 远山 */}

      <div
        className="layer mountain-back"
        style={{
          transform: `
          translate3d(
          ${mouse.x * 45}px,
          ${mouse.y * 20}px,
          0
          )

          `,
        }}
      />

{/* 近山 */}

      <div
        className="layer mountain-front"
        style={{
          transform: `
          translate3d(
          ${mouse.x * 90}px,
          ${mouse.y * 30}px,
          0
          )

          `,
        }}
      />

{/* 前景雾 */}

      <div
        className="layer fog"
        style={{
          transform: `
          translate3d(
          ${mouse.x * 160}px,
          ${mouse.y * 40}px,
          0
          )

          `,
        }}
      />

      <div className="hero-overlay" />

      <nav>
        <div className="logo">PEIYUAN</div>

        <div className="menu">
          <a>WORK</a>

          <a>ABOUT</a>

          <a>CONTACT</a>
        </div>

        <button>Let's Talk</button>
      </nav>

      <div className="hero-content">
        <motion.h1
          initial={{
            opacity: 0,
            y: 80,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
          }}
        >
          Visual Designer
          <br />
          AI Creative
          <br />
          Brand Designer
        </motion.h1>

        <p>Creating visual experiences with design + artificial intelligence</p>
      </div>
    </section>
  );
}
