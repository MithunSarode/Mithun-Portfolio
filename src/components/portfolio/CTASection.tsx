import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Sparkles } from "lucide-react";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-3xl mx-auto text-center glass rounded-2xl p-10 md:p-14 glow-primary relative overflow-hidden">
          <div className="absolute inset-0 gradient-bg opacity-50" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles size={14} />
              Open for opportunities
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Let's work together!
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              I'm actively looking for opportunities in product-based companies.
              Let's connect and build something great.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
