import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink } from "lucide-react";

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          Certifications
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        <Card className="p-8 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-accent/10 rounded-full">
              <Award className="h-12 w-12 text-accent" />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold mb-4">Professional Certifications</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I've completed various professional certifications in software development, 
            data structures, and web technologies. View my complete certification portfolio 
            on LinkedIn.
          </p>
          
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background font-semibold"
          >
            <a
              href="https://www.linkedin.com/in/vsr01"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              View Certifications on LinkedIn
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background font-semibold"
          >
            <a
              href="https://www.hackerrank.com/certificates/iframe/a5eb3aed9628"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              HackerRank Role Certification
            </a>
          </Button>
          
        </Card>
      </div>
    </section>
  );
};

export default Certifications;
