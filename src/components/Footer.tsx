import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 border-t border-border bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 glow-text">Vidya Sagar Rathor</h3>
            <p className="text-muted-foreground text-sm">
              Full-Stack Developer & Problem Solver
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a
                href="https://github.com/sitarama-sadashivdas"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a
                href="https://www.linkedin.com/in/vsr01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hover:bg-card hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <a href="mailto:vidya.s.rathor@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>

        {/* <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
            © {currentYear} Vidya Sagar Rathor. Made with{" "}
            <Heart className="h-4 w-4 text-primary fill-primary" /> and lots of{" "}
            <span className="text-primary">code</span>
          </p>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
