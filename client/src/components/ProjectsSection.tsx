import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import dashboardImage from "@assets/generated_images/Web_dashboard_project_screenshot_2cdecdec.png";
import ecommerceImage from "@assets/generated_images/E-commerce_app_mockup_6836cf36.png";
import taskImage from "@assets/generated_images/Task_management_app_interface_144b5718.png";

const projects = [
  {
    title: "GiftHunt - Online Shopping App",
    description:
      "A comprehensive Android shopping application featuring product listings, search functionality, delivery tracking, and category-based browsing. Built with clean architecture using Activities, Fragments, Adapters, and Models for a seamless user experience.",
    image: ecommerceImage,
    tags: ["Java", "Firebase", "MySQL", "Android Studio", "XML"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Simple Quiz Application",
    description:
      "An interactive quiz application with 10 fixed questions demonstrating fundamental UI/UX design principles in Android development. Features clean interface design and basic user interaction patterns.",
    image: taskImage,
    tags: ["Java", "Android Studio", "XML", "UI/UX"],
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <Card
      className={`overflow-hidden hover-elevate transition-all duration-300 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
      data-testid={`card-project-${index}`}
    >
      <div className={`grid ${project.featured ? "md:grid-cols-2" : ""} gap-0`}>
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-6 flex flex-col">
          <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
          <p className="text-muted-foreground mb-4 flex-grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, tagIndex) => (
              <Badge key={tagIndex} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="default"
              size="sm"
              asChild
              data-testid={`button-demo-${index}`}
            >
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Demo
              </a>
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              data-testid={`button-github-${index}`}
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4 mr-2" />
                View Code
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 lg:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-[Space_Grotesk] mb-4"
            data-testid="text-projects-heading"
          >
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and practical applications
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
