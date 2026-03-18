import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code2, Server, Database } from "lucide-react";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 md:p-10 glow-border">
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm Mithun Raj S N, a Full Stack Java Developer at the beginning of my professional journey, with a strong inclination toward backend development. My journey started as a self-taught developer during my college years, where I consistently focused on converting theoretical concepts into real-world applications using technologies like Java, Spring Boot, and MySQL.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Through academic projects and continuous hands-on practice, I have developed end-to-end web applications with a focus on clean architecture, efficient database design, and well-structured REST APIs. My experience includes optimizing queries, improving application performance, and ensuring maintainable and scalable code.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Currently, as a Software Developer Intern at TapAcademy, I am enhancing my ability to write production-ready code, debug real-world issues, and collaborate effectively within a professional development environment. I am now looking to join a product-based company where I can contribute to developing scalable backend solutions while continuously growing toward a senior engineering role.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Code2, label: "Frontend", desc: "HTML, CSS, JS" },
                { icon: Server, label: "Backend", desc: "Java, Spring Boot" },
                { icon: Database, label: "Database", desc: "MySQL, SQL" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 hover-glow cursor-default">
                  <Icon size={24} className="text-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
