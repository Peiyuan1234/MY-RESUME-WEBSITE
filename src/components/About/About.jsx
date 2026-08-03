export default function About() {
  return (
    <section className="about">
      <div className="about-inner">
        <img src="/avatar.png" className="avatar" />

        <div>
          <h2>About Me</h2>

          <p>
            我是视觉设计师 / AI设计师 / 品牌设计师。 专注于品牌视觉系统、
            AI辅助创意、 数字体验设计。
          </p>

          <div className="stats">
            <div>
              <h3>50+</h3>
              <p>Projects</p>
            </div>

            <div>
              <h3>8</h3>
              <p>Years</p>
            </div>

            <div>
              <h3>20+</h3>
              <p>Brands</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
