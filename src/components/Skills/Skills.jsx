const skills = [
  "Brand Strategy",
  "Visual Identity",
  "AI Image Generation",
  "Motion Design",
  "Creative Direction",
];

export default function Skills() {
  return (
    <section className="skills">
      <h2>My Advantages</h2>

      <div className="skill-grid">
        {skills.map((item) => (
          <div className="skill-card">{item}</div>
        ))}
      </div>
      <div className="skills-footer">
        <p>
          1. 编程语言：熟练Python，VBA、C/C++、SQL、Powershell、Batch
          2. 算法框架：熟练Ollama、PyTorch、TensorFlow/Keras
          3. 文档生产及管理：负责多个项目技术文档设计与生命周期管理，具有大量设计文档制作经验，明确项目文档管理规范
          4、专业证书：CET-6、JLPT-N3、软件设计师职业证书、计算机wps二级
        </p>
      </div>
    </section>
  );
}