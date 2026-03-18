import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.E Information Science",
    institute: "AMC Engineering College",
    location: "Bengaluru, India",
    status: "Expected 2026",
    description: "7.5 CGPA",
  },
  {
    degree: "Pre-University",
    institute: "Alva's PU College",
    location: "Mangalore, India",
    status: "Graduated 2022",
    description: "80%",
  },
];

const EducationSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="education" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          <span className="gradient-text">Education</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl p-6 hover-glow transition-all duration-300 hover:-translate-y-1 flex gap-5"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                <p className="text-sm text-primary font-medium">{edu.institute}</p>
                <p className="text-xs text-muted-foreground mt-1">{edu.location} • {edu.status}</p>
                <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
