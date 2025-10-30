import { Card } from "@/components/ui/card";
import { GraduationCap, Target, Heart } from "lucide-react";

const education = [
  {
    year: "2018 - 2022",
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "L.J. Institute of Engineering & Technology, Ahmedabad",
    description: "CGPA: 7.04 / 10",
  },
];

const interests = [
  {
    icon: Heart,
    title: "Mobile Development",
    description: "Building innovative Android applications with Java and Flutter",
  },
  {
    icon: Target,
    title: "UI/UX Design",
    description: "Creating intuitive and visually appealing user interfaces",
  },
  {
    icon: GraduationCap,
    title: "Technology Exploration",
    description: "Reading tech content and exploring new development tools",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-[Space_Grotesk] mb-4"
            data-testid="text-about-heading"
          >
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn more about my background, education, and what drives me
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="p-6" data-testid={`card-education-${index}`}>
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-1 bg-primary rounded-full flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {edu.year}
                      </p>
                      <h4 className="font-semibold text-lg mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-muted-foreground mb-2">
                        {edu.institution}
                      </p>
                      <p className="text-sm">{edu.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-semibold mb-4">Professional Goals</h3>
              <p className="text-muted-foreground leading-relaxed">
                Seeking opportunities in a dynamic organization where I can apply my technical 
                knowledge in Android and mobile development, continue learning cutting-edge technologies, 
                and contribute to team success through innovative solutions and collaborative problem-solving.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6">Interests & Passions</h3>
            <div className="space-y-4">
              {interests.map((interest, index) => (
                <Card
                  key={index}
                  className="p-6 hover-elevate active-elevate-2 transition-all duration-300"
                  data-testid={`card-interest-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <interest.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">
                        {interest.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 mt-6 bg-primary/5 border-primary/20">
              <h4 className="font-semibold text-lg mb-3">Hobbies & Interests</h4>
              <p className="text-muted-foreground leading-relaxed">
                Beyond coding, I enjoy reading web and light novels, drawing, and listening to music. 
                I'm passionate about exploring new tech tools and continuously expanding my skillset 
                through self-learning and experimentation.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
