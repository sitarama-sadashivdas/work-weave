import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Phone, Download } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-4">
      {/* Animated background grid */}
      <div className="absolute inset-0 tech-grid opacity-30" />
      
      {/* Gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-6">
            <span className="text-primary text-sm font-mono tracking-wider">Hello World! I'm</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
            Vidya Sagar Rathor
          </h1>
          
          <div className="text-2xl md:text-3xl mb-6 text-muted-foreground font-light">
            <span className="text-secondary">Full-Stack Developer</span> & <span className="text-accent">Problem Solver</span>
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            BTech student at MNNIT Allahabad, passionate about building scalable web applications 
            and solving complex algorithmic challenges. 470+ LeetCode problems solved.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-10">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
            >
              <a href="#projects">View My Work</a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/10 font-semibold transition-all duration-300 hover:scale-105"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center items-center">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a href="https://github.com/sitarama-sadashivdas" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a href="https://www.linkedin.com/in/vsr01" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a href="mailto:vidya.s.rathor@gmail.com" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </Button>
            
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a href="tel:+919140884276" aria-label="Phone">
                <Phone className="h-6 w-6" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
