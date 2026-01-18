import Image from "next/image";
import { ExternalLink, Github, Brain, Globe, Briefcase, Plane } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "AI Tutor",
    description:
      "Built a reinforcement learning-based tutoring system using Gymnasium & DQN. Designed custom environment with discrete actions and continuous student states. The agent adaptively optimizes tutoring strategies.",
    technologies: ["Python", "Stable-Baselines3", "PyTorch", "NumPy", "Gymnasium"],
    github: "https://github.com/Arnim27/AI-Tutor/tree/main",
    category: "Machine Learning",
    icon: Brain,
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Brain Tumor Detection",
    description:
      "Deep learning model that detects different types of brain tumors based on MRI reports. Analyzes data from 3 different datasets for better results using the principle of majority voting for the final result.",
    technologies: ["TensorFlow", "Deep Learning", "Computer Vision", "Python"],
    github: "https://github.com/Arnim27/Brain-Tumor-Detection",
    category: "Machine Learning",
    icon: Brain,
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Jobify",
    description:
      "A full-stack job portal connecting companies to applicants. Companies can upload requirements and find desired candidates, while applicants can apply for positions and get their profiles shortlisted.",
    technologies: ["Java", "Apache Tomcat", "MySQL", "Java Swing"],
    github: "https://github.com/Arnim27/Job_Portal",
    category: "Java Application",
    icon: Briefcase,
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Travel-Trust",
    description:
      "A travel blogging platform that connects travelers to their destinations. Features a clean interface for sharing travel experiences and discovering new places.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Arnim27/travel-trust",
    category: "Web Application",
    icon: Plane,
    gradient: "from-orange-500/20 to-amber-500/20",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Featured Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in AI, machine learning,
            and full-stack development.
          </p>
        </div>

        {/* AI Banner */}
        <div className="mb-12 p-6 rounded-3xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 flex flex-col md:flex-row items-center gap-6">
          <Image
            src="/images/ai.jpg"
            alt="AI"
            width={80}
            height={80}
            className="rounded-2xl"
          />
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Building the Future with AI
            </h3>
            <p className="text-muted-foreground">
              My projects focus on leveraging artificial intelligence and machine
              learning to create impactful solutions. From reinforcement learning to
              computer vision, I explore diverse AI domains.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative p-8 lg:p-10 rounded-3xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <project.icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
                      aria-label={`View ${project.title} live`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs font-normal rounded-lg px-3 py-1"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
