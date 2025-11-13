import { Card } from "@/components/ui/card";
import { Briefcase, Users } from "lucide-react";

const experiences = [
  {
    role: "Mess Manager",
    organization: "NBH Hostel, MNNIT Allahabad",
    period: "2024 - Present",
    description: "Guide mess workers and oversee food hygiene and quality standards.",
    icon: Briefcase,
  },
  {
    role: "Mess Secretary",
    organization: "Patel Hostel, MNNIT Allahabad",
    period: "2023 - 2024",
    description: "Coordinated billing operations and managed mess administration for the hostel.",
    icon: Briefcase,
  },
  {
    role: "Mentor",
    organization: "Anokhi Pahel - MNNIT Initiative",
    period: "2022 - 2023",
    description: "College initiative to educate economically disadvantaged students, contributing to social impact through education.",
    icon: Users,
  },
  {
    role: "Script Writer",
    organization: "Darpan - Dramatics Club, MNNIT",
    period: "2022 - 2023",
    description: "Wrote creative plays and scripts for Nukkad performances and cultural events.",
    icon: Users,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          Leadership & Experience
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                    <p className="text-secondary font-semibold mb-1">{exp.organization}</p>
                    <p className="text-sm text-muted-foreground mb-3">{exp.period}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
