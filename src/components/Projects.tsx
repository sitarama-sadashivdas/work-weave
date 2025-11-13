import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "AuraSphere",
    year: "2024",
    description: "A comprehensive full-stack application featuring attendance tracking, aura points reward system, and gamification elements. Includes course schedule management, weekly/monthly attendance analytics, achievement sections, and daily challenges.",
    features: [
      "Attendance tracker with course schedules",
      "Aura Points reward store & achievements",
      "Daily & weekly challenges",
      "Email-based timer notifications",
      "OAuth integration (Google, Facebook, GitHub)",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Mongoose", "Nodemon", "Postman"],
    liveLink: "https://aura-sphere-teal.vercel.app/", // Add your deployed link here
    githubLink: "https://github.com/SauravChaudhary26/AuraSphere", // Add specific repo link
    featured: true,
  },
  {
    title: "Interactive Quiz Tracker",
    year: "2023",
    description: "An online quiz platform designed as a prototype for educators to conduct timed quizzes efficiently. Features automatic marking system and time-bound assessments.",
    features: [
      "Real-time quiz taking interface",
      "Automatic marks calculation",
      "Time-limited assessments",
      "Designed for educational institutions",
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST API"],
    liveLink: "#", // Add your deployed link here
    githubLink: "https://github.com/sitarama-sadashivdas/Quiz", // Add specific repo link
    featured: false,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          Featured Projects
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 ${
                project.featured ? "md:col-span-2 border-secondary/30" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                    {project.featured && (
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-background">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{project.year}</p>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    asChild
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                  
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary/10"
                  >
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2 text-primary">Key Features:</h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold mb-2 text-secondary">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="bg-secondary/10 text-secondary border-secondary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
