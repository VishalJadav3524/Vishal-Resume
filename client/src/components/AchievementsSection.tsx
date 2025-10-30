import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Trophy, Star } from "lucide-react";

const achievements = [
  {
    icon: Award,
    title: "Android Developer Intern",
    organization: "Unnati Informatics LLP",
    date: "Jan 2022 - Apr 2022",
    description: "Developed front-end screens using XML, implemented backend logic in Java, and integrated Firebase for real-time database operations in an online gift shopping application",
    type: "Internship",
  },
  {
    icon: BookOpen,
    title: "Java & Data Structures and Algorithms",
    organization: "LetsUpgrade",
    date: "2022",
    description: "Completed comprehensive training in Java fundamentals and DSA concepts including arrays, linked lists, recursion, sorting, and searching algorithms",
    type: "Certification",
  },
  {
    icon: Award,
    title: "Suvidha Foundation Internship",
    organization: "Suvidha Foundation",
    date: "2024",
    description: "International Skill Development Internship in Web Development",
    type: "Internship",
  },
];

const typeColors: Record<string, string> = {
  Internship: "default",
  Competition: "default",
  Certification: "secondary",
  Award: "default",
  Recognition: "secondary",
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 md:py-24 lg:py-32 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-[Space_Grotesk] mb-4"
            data-testid="text-achievements-heading"
          >
            Achievements & Certifications
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recognition and continuous learning throughout my journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`card-achievement-${index}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <achievement.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-grow">
                  <Badge variant={typeColors[achievement.type] as any} className="mb-2">
                    {achievement.type}
                  </Badge>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">
                {achievement.organization}
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                {achievement.date}
              </p>
              <p className="text-sm leading-relaxed">{achievement.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
