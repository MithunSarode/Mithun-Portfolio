import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Github, ExternalLink, CheckCircle } from "lucide-react";

const projects = [
  {
    title: "Namora Sobagu",
    status: "Completed",
    category: "Web Application",
    description:
      "Built a responsive restaurant menu website using HTML and CSS with a clean, structured layout for better user experience. Designed dedicated sections for appetizers, main courses, beverages, and desserts.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveDemo: null,
    github: "https://github.com/MithunSarode/Restuarent-Menu-Food.git",
  },
  {
    title: "Multi-LLM Expressive Assistant",
    status: "Completed",
    category: "Web Application",
    description:
      "Developed a multi-LLM expressive assistant with intelligent task execution. Implemented modern UI design, custom styling, and mobile-friendly responsiveness, ensuring accessibility across devices.",
    techStack: ["HTML", "CSS", "JavaScript", "Python"],
    liveDemo: null,
    github: null,
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          My <span className="gradient-text">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-10" />

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === cat
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="glass rounded-2xl p-6 hover-glow transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <CheckCircle size={14} />
                  {project.status}
                </span>
              </div>
              <span className="text-xs text-accent font-medium mb-3">{project.category}</span>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
