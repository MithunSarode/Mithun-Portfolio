import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    name: "Programming in Java",
    platform: "NPTEL",
    date: "January 2025",
    skills: ["Java"],
    verification:
      "https://drive.google.com/file/d/168--t_NSsabhv8LWMLn94v9U94c7CUSm/view?usp=drive_link",
  },
];

const CertificationsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="certifications" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          <span className="gradient-text">Certifications</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="max-w-3xl mx-auto space-y-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl p-6 hover-glow transition-all duration-300 hover:-translate-y-1 flex gap-5"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Award size={24} className="text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{cert.name}</h3>
                <p className="text-sm text-primary font-medium">{cert.platform}</p>
                <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {cert.verification && (
                  <a
                    href={cert.verification}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary mt-3 hover:underline"
                  >
                    <ExternalLink size={14} />
                    Verify Certificate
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

export default CertificationsSection;
