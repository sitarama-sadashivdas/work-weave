import { Card } from "@/components/ui/card";
import { GraduationCap, Award, Code2 } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          About Me
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Education</h3>
                <p className="text-muted-foreground mb-2">
                  <span className="text-foreground font-semibold">Bachelor of Technology in Biotechnology</span>
                </p>
                <p className="text-muted-foreground mb-1">
                  Motilal Nehru National Institute of Technology, Allahabad
                </p>
                <p className="text-primary font-semibold">CPI: 8.1 (Till 6th Sem)</p>
                <p className="text-sm text-muted-foreground mt-2">Expected Graduation: 2026</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-secondary/20 hover:border-secondary/50 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Code2 className="h-8 w-8 text-secondary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Passion</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I'm passionate about creating efficient, scalable web applications and solving complex 
                  algorithmic problems. With a strong foundation in full-stack development and data structures, 
                  I love turning ideas into reality through clean, maintainable code.
                </p>
              </div>
            </div>
          </Card>
        </div>
        
        <Card className="p-8 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-accent/10 rounded-lg flex-shrink-0">
              <Award className="h-8 w-8 text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">Key Highlights</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <p className="text-muted-foreground">Top 10 student in Biotechnology branch</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <p className="text-muted-foreground">500+ LeetCode problems solved</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-secondary rounded-full" />
                  <p className="text-muted-foreground">500+ GeeksForGeeks (1900 rating)</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-secondary rounded-full" />
                  <p className="text-muted-foreground">500+ CodeChef (1600+ rating)</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-accent rounded-full" />
                  <p className="text-muted-foreground">700+ HackerEarth Hackos</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-accent rounded-full" />
                  <p className="text-muted-foreground">Full-Stack MERN Developer</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default About;
