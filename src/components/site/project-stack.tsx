const projects = [
  {
    number: "01",
    title: "Spaces that breathe",
    type: "Residential interiors",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
  },
  {
    number: "02",
    title: "Walls with a story",
    type: "Art & wall expressions",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1800&q=85",
  },
  {
    number: "03",
    title: "Texture in focus",
    type: "Materials & surfaces",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
  },
];

export function ProjectStack() {
  return (
    <div className="project-stack">
      {projects.map((project) => (
        <article key={project.number} className="project-card flex items-end p-7 text-white md:p-12">
          <div className="project-card-bg" style={{ backgroundImage: `url('${project.image}')` }} />
          <div className="flex w-full items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-white/70">{project.number} / {project.type}</p>
              <h3 className="font-display mt-3 text-4xl md:text-6xl">{project.title}</h3>
            </div>
            <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-white/60 text-xl sm:grid">↗</span>
          </div>
        </article>
      ))}
    </div>
  );
}
