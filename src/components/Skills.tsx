import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Wrench, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    color: "primary",
    skills: ["C", "C++", "Python", "Java", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Wrench,
    color: "secondary",
    skills: ["React", "Node.js", "Express.js", "Mongoose", "Nodemon"],
  },
  {
    title: "Databases",
    icon: Database,
    color: "accent",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    color: "primary",
    skills: ["GitHub", "VS Code", "Postman", "AutoCAD"],
  },
  {
    title: "Core Concepts",
    icon: Brain,
    color: "secondary",
    skills: ["DSA", "OOPs", "DBMS", "Operating Systems", "Computer Networking"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          Technical Arsenal
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 bg-${category.color}/10 rounded-lg`}>
                    <Icon className={`h-6 w-6 text-${category.color}`} />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="bg-muted text-foreground hover:bg-primary/20 hover:text-primary transition-all duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
        
        {/* Soft Skills */}
        <Card className="mt-6 p-6 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Brain className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold">Soft Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-muted text-foreground">
              Critical Thinking
            </Badge>
            <Badge variant="secondary" className="bg-muted text-foreground">
              Multi-tasking
            </Badge>
            <Badge variant="secondary" className="bg-muted text-foreground">
              Adaptability
            </Badge>
            <Badge variant="secondary" className="bg-muted text-foreground">
              Problem Solving
            </Badge>
            <Badge variant="secondary" className="bg-muted text-foreground">
              Team Collaboration
            </Badge>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Skills;
