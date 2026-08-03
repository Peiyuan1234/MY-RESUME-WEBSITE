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
  return (
    <section className="projects">
      <h2>Selected Works</h2>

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
    </section>
  );
}
