import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Brain, Code2, Database, Layers } from "lucide-react";

const skills = {
  Languages: ["Python", "Java", "C++", "JavaScript"],
  "ML & AI": ["TensorFlow", "PyTorch", "Keras", "Scikit-learn"],
  Specializations: ["Deep Learning", "NLP", "Computer Vision"],
  Tools: ["MySQL", "Git", "GitHub", "Jira", "Jupyter"],
};

const achievements = [
  {
    icon: Award,
    text: "Dean's List Award for outstanding academic performance",
  },
  {
    icon: Brain,
    text: "CAT 2025 - 97.83 Percentile (LRDI: 99.66)",
  },
  {
    icon: Code2,
    text: "Top 10 among 100 teams in Ideathon at Galgotias University",
  },
  {
    icon: GraduationCap,
    text: "2nd rank at school level in Class XII Board Exams",
  },
];

const skillIcons: Record<string, typeof Code2> = {
  Languages: Code2,
  "ML & AI": Brain,
  Specializations: Layers,
  Tools: Database,
};

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-8 bg-card/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Passionate About AI & Innovation
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">
          {/* Left Column */}
          <div className="space-y-8 lg:space-y-10">
            <div className="p-8 lg:p-10 rounded-3xl bg-card border border-border">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a Computer Science student at{" "}
                <span className="text-foreground font-medium">Bennett University</span>{" "}
                with a CGPA of{" "}
                <span className="text-primary font-semibold">9.33</span>, passionate
                about building intelligent systems that solve real-world problems.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My work lies at the intersection of{" "}
                <span className="text-foreground font-medium">machine learning</span>,{" "}
                <span className="text-foreground font-medium">deep learning</span>, and{" "}
                <span className="text-foreground font-medium">
                  software engineering
                </span>
                . I enjoy creating AI applications that are both technically robust and
                practically useful.
              </p>
            </div>

            {/* AI Focus Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src="/images/ai.jpg"
                  alt="AI"
                  width={56}
                  height={56}
                  className="rounded-xl"
                />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    AI/ML Specialist
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Deep Learning & Neural Networks
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                Specializing in building intelligent systems using TensorFlow, PyTorch,
                and cutting-edge ML frameworks.
              </p>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-6">
                Key Achievements
              </h3>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.text}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-primary/10">
                      <achievement.icon size={18} className="text-primary" />
                    </div>
                    <span className="text-muted-foreground">{achievement.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8 lg:space-y-10">
            {/* Skills */}
            <div className="p-8 lg:p-10 rounded-3xl bg-card border border-border">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-8">
                Skills & Technologies
              </h3>
              <div className="space-y-8">
                {Object.entries(skills).map(([category, items]) => {
                  const Icon = skillIcons[category];
                  return (
                    <div key={category}>
                      <div className="flex items-center gap-2 mb-4">
                        <Icon size={18} className="text-primary" />
                        <p className="text-sm text-foreground font-medium">
                          {category}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="px-4 py-2 text-sm font-normal rounded-xl"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div className="p-8 lg:p-10 rounded-3xl bg-card border border-border">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-6 lg:mb-8">
                Education
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 h-fit">
                    <GraduationCap size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">
                      B.Tech Computer Science
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Bennett University - 2022 - 2026
                    </p>
                    <p className="text-sm text-primary font-semibold mt-1">
                      CGPA: 9.33
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 h-fit">
                    <GraduationCap size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">
                      Senior Secondary (ISC)
                    </p>
                    <p className="text-sm text-muted-foreground">
                      St. Mary's School, Bijnor - 2022
                    </p>
                    <p className="text-sm text-primary font-semibold mt-1">94.2%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
