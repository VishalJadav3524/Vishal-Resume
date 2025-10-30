import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Database,
  Palette,
  Layers,
  Users,
  Lightbulb,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Java", level: 90 },
      { name: "Dart", level: 80 },
      { name: "HTML/CSS", level: 85 },
    ],
  },
  {
    title: "Mobile Development",
    icon: Layers,
    skills: [
      { name: "Android Studio", level: 90 },
      { name: "Flutter", level: 80 },
      { name: "XML Layouts", level: 85 },
      { name: "Android SDK", level: 85 },
    ],
  },
  {
    title: "Databases & Backend",
    icon: Database,
    skills: [
      { name: "Firebase", level: 85 },
      { name: "MySQL", level: 75 },
      { name: "Real-time Database", level: 80 },
    ],
  },
  {
    title: "Design & Creative Tools",
    icon: Palette,
    skills: [
      { name: "Adobe Photoshop", level: 80 },
      { name: "Adobe Illustrator", level: 75 },
      { name: "UI/UX Design", level: 85 },
    ],
  },
  {
    title: "Development Tools",
    icon: Lightbulb,
    skills: [
      { name: "Git / GitHub", level: 75 },
      { name: "Visual Studio Code", level: 85 },
      { name: "Google Docs & Sheets", level: 90 },
      { name: "MS Office Suite", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: [
      { name: "Communication", level: 85 },
      { name: "Adaptability", level: 90 },
      { name: "Troubleshooting", level: 85 },
      { name: "Documentation", level: 80 },
    ],
  },
];

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setWidth(level), index * 50);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [level, index]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24 lg:py-32 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-[Space_Grotesk] mb-4"
            data-testid="text-skills-heading"
          >
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical and professional capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-skill-category-${categoryIndex}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skillIndex}
                    name={skill.name}
                    level={skill.level}
                    index={skillIndex}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
