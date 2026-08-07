import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

import "./About.css";

export default function About() {
  const sectionRef = useRef(null);

  const isInView = useInView(
    sectionRef,

    {
      once: false,
      amount: 0.35,
    },
  );

  const items = [
    {
      title: "AI提示词工程与结构化设计方法",
      desc: "研究生成式AI工作流，通过Prompt Engineering建立稳定、高质量的视觉生成体系。",
    },

    {
      title: "大模型应用前端交互范式研究",
      desc: "探索AI产品的人机协作模式，将复杂模型能力转化为直观体验。",
    },

    {
      title: "智能产品极简界面设计原则",
      desc: "结合品牌设计方法，构建具有识别度和商业价值的数字产品。",
    },

    {
      title: "自动化工作流与脚本工程实践",
      desc: "通过自动化工具提升设计效率，实现创意生产流程升级。",
    },

    {
      title: "多模态内容生成落地案例总结",
      desc: "探索文本、图像、视频等多模态AI技术在品牌设计中的应用。",
    },
  ];

  return (
    <div id="About_Postion">
      <section className="about" ref={sectionRef}>
        {/* 背景 */}

        <div className="page-background">
          <img src="/avatar.png" />
        </div>

        <div className="about-gradient" />

        <div className="about-container">
          {/* 左侧 */}

          <motion.div
            className="about-left"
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
            <h1>
              <br />
              PROJECT EXPERIENCE
            </h1>
            <div className="about-tag">AI DESIGNER / CREATIVE ENGINEER</div>

            <p className="gradient-text">
              专注AI应用开发、交互设计与工程落地， 持续探索人机协作的创作边界。
            </p>
          </motion.div>

          {/* 右侧 */}

          <div className="about-right">
            <div className="right-title">
              <br />
              DESIGN | RESEARCH
            </div>

            <div className="about-list">
              {items.map((item, index) => (
                <div className="expand-card" key={index}>
                  <div className="card-head">
                    <span>0{index + 1}</span>

                    <h3>{item.title}</h3>
                  </div>

                  <div className="card-content">
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
