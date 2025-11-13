import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          Get In Touch
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300">
          <p className="text-center text-muted-foreground mb-8 text-lg">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Email</h4>
                <a
                  href="mailto:vidya.s.rathor@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  vidya.s.rathor@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Phone className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Phone</h4>
                <a
                  href="tel:+919140884276"
                  className="text-muted-foreground hover:text-secondary transition-colors text-sm"
                >
                  +91 9140884276
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all md:col-span-2">
              <div className="p-3 bg-accent/10 rounded-lg">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Location</h4>
                <p className="text-muted-foreground text-sm">
                  MNNIT Allahabad, Prayagraj, Uttar Pradesh, India
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center pt-6 border-t border-border">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <a href="mailto:vidya.s.rathor@gmail.com">
                <Send className="h-5 w-5 mr-2" />
                Send Email
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/10 font-semibold"
            >
              <a href="https://github.com/sitarama-sadashivdas" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5 mr-2" />
                GitHub
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-secondary text-secondary hover:bg-secondary/10 font-semibold"
            >
              <a href="https://www.linkedin.com/in/vsr01" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
