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
    </section>
  );
}
