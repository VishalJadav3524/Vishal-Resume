import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold font-[Space_Grotesk] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "100ms" }}
          data-testid="text-hero-name"
        >
          Vishal Jadav
        </h1>

        <p
          className="text-xl md:text-2xl text-muted-foreground mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "200ms" }}
          data-testid="text-hero-tagline"
        >
          Android & Mobile App Developer
        </p>

        <p
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "300ms" }}
          data-testid="text-hero-intro"
        >
          Motivated Computer Engineering graduate with hands-on experience in Android and web development. 
          Skilled in Java, Firebase, Flutter, and UI/UX design with a passion for creating innovative mobile solutions.
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "400ms" }}
        >
          <Button
            size="lg"
            onClick={() => scrollToSection("#projects")}
            data-testid="button-view-projects"
          >
            View Projects
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#contact")}
            data-testid="button-contact-me"
          >
            Contact Me
          </Button>
        </div>

        <div
          className="flex items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "500ms" }}
        >
          <Button
            variant="ghost"
            size="icon"
            asChild
            data-testid="button-social-linkedin"
          >
            <a
              href="https://www.linkedin.com/in/vishal-jadav-a0413522a"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            asChild
            data-testid="button-social-email"
          >
            <a href="mailto:vishaljadav.3524@gmail.com" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>

        <button
          onClick={() => scrollToSection("#about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          data-testid="button-scroll-down"
          aria-label="Scroll down"
        >
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </button>
      </div>
    </section>
  );
}
