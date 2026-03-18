import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  const typedText = useTypingAnimation(["Developer"], 120, 80, 2000);

  return (
    <section id="hero" className="min-h-screen flex items-center section-padding pt-28">
      <div className="container mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary font-mono-code text-sm mb-3 tracking-widest uppercase">
              Hello, I'm
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-foreground">Mithun Raj S N</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
              <span className="gradient-text">Full Stack Java Developer</span>
            </h2>
            <div className="h-8 mb-6">
              <span className="font-mono-code text-lg text-muted-foreground">
                {typedText}
                <span className="border-r-2 border-primary animate-typing-cursor ml-0.5">&nbsp;</span>
              </span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground mb-8">
              <MapPin size={16} className="text-primary" />
              <span className="text-sm">Bengaluru</span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href="https://www.linkedin.com/in/mithun-raj-s-n/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover-glow hover:glow-primary transition-all"
              >
                <Linkedin size={20} className="text-foreground" />
              </a>
              <a
                href="https://github.com/MithunSarode"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover-glow hover:glow-primary transition-all"
              >
                <Github size={20} className="text-foreground" />
              </a>
              <a
                href="mailto:mithunrajsn1@gmail.com"
                className="p-3 rounded-xl glass hover-glow hover:glow-primary transition-all"
              >
                <Mail size={20} className="text-foreground" />
              </a>
            </div>
          </div>

          {/* Profile Picture */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary to-accent opacity-50 blur-lg animate-pulse-glow" />
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-primary/30 glow-primary">
                <img
                  src={profileImg}
                  alt="Mithun Raj S N"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
