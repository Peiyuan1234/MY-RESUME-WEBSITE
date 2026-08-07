import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { useState } from "react";
import "./Skills.css";
const skills = [
  {
    name: "教育经历",
    desc: `1. 编程语言：熟练Python，VBA、C/C++、SQL、Powershell、Batch,
    2. 算法框架：熟练Ollama、PyTorch、TensorFlow/Keras,
    3. 文档生产及管理：负责多个项目技术文档设计与生命周期管理，具有大量设计文档制作经验，明确项目文档管理规范,
    4、专业证书：CET-6、JLPT-N3、软件设计师职业证书、计算机wps二级,
    `,
  },
  {
    name: "个人优势",
    desc: `1. 编程语言：熟练Python，VBA、C/C++、SQL、Powershell、Batch,
    2. 算法框架：熟练Ollama、PyTorch、TensorFlow/Keras,
    3. 文档生产及管理：负责多个项目技术文档设计与生命周期管理，具有大量设计文档制作经验，明确项目文档管理规范,
    4、专业证书：CET-6、JLPT-N3、软件设计师职业证书、计算机wps二级,
    `,
  },
  {
    name: "工作经历",
    desc: `1. 编程语言：熟练Python，VBA、C/C++、SQL、Powershell、Batch,
    2. 算法框架：熟练Ollama、PyTorch、TensorFlow/Keras,
    3. 文档生产及管理：负责多个项目技术文档设计与生命周期管理，具有大量设计文档制作经验，明确项目文档管理规范,
    4、专业证书：CET-6、JLPT-N3、软件设计师职业证书、计算机wps二级,
    `,
  },
  {
    name: "自我评价",
    desc: `1. 编程语言：熟练Python，VBA、C/C++、SQL、Powershell、Batch,
    2. 算法框架：熟练Ollama、PyTorch、TensorFlow/Keras,
    3. 文档生产及管理：负责多个项目技术文档设计与生命周期管理，具有大量设计文档制作经验，明确项目文档管理规范,
    4、专业证书：CET-6、JLPT-N3、软件设计师职业证书、计算机wps二级,
    `,
  },
  {
    name: "美术设计",
    desc: "具备视觉设计能力，能够完成界面布局、交互设计和视觉优化。",
  },
];

// 示例数据，每个item增加desc描述字段
const skills1 = [
  { label: "React", desc: "React组件化开发，熟练Hooks、状态管理" },
  { label: "TypeScript", desc: "TS类型系统，类型推导与泛型编写" },
  { label: "CSS", desc: "Flex Grid、动画、响应式布局开发" },
  { label: "Node.js", desc: "Node后端基础，接口简单开发" },
  { label: "Git", desc: "版本控制，分支管理与冲突处理" },
  { label: "Azure", desc: "云虚拟机、基础资源运维" },
];

const introdution = [
  "1. 编程语言：熟练Python，VBA、C/C++、SQL、Powershell、Batch",
  "2. 算法框架：熟练Ollama、PyTorch、TensorFlow/Keras",
  "3. 文档生产及管理：负责多个项目技术文档设计与生命周期管理，具有大量设计文档制作经验，明确项目文档管理规范",
  "4、专业证书：CET-6、JLPT-N3、软件设计师职业证书、计算机wps二级",
];

export default function Skills() {
  const sectionRef = useRef(null);

  const isInView = useInView(
    sectionRef,

    {
      once: false,
      amount: 0.35,
    },
  );

  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <div id="Skills_Postion">
      <section className="skills" ref={sectionRef}>
        <div className="page-background">
          <img src="/avatar.png" />
        </div>

        <div className="about-gradient2" />

        <div className="Skills-title-wrap">
          {/*大标题 PROJECT EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, x: -120, y: 80, }}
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
            <h1 className="Skills-main-title">My Advantages</h1>
            <div className="title-line"></div>
            <p className="Skills-sub-title">MY PERSONAL PROJECT RECORD</p>
          </motion.div>
        </div>

        <div className="Skills-container">
          <div className="skill-grid">
            {skills.map((item, index) => (
              <div
                key={index}
                className={`skill-card ${
                  activeSkill === index ? "active" : ""
                }`}
                onClick={() => setActiveSkill(index)}
              >
                {item.name}
              </div>
            ))}
          </div>

          {activeSkill !== null && (
            <div className="skill-description">
              <h2>{skills[activeSkill].name}</h2>

              <p>{skills[activeSkill].desc}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
