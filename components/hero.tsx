"use client";

import Image from "next/image";
import { Github, Linkedin, Mail, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/arnimsaxena",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/arnimsaxena",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:arnimsaxena4@gmail.com",
    label: "Email",
  },
];

export function Hero() {
  const scrollToAbout = () => {
    const element = document.querySelector("#about");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
    >
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl w-full relative z-10 px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 lg:pr-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm text-primary font-medium">AI & ML Developer</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 tracking-tight text-balance">
              Hi, I'm{" "}
              <span className="text-primary block lg:inline">Arnim Saxena</span>
            </h1>

            <p className="text-lg md:text-xl lg:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
              Data-driven Computer Science undergraduate with strong foundations in
              Python, SQL, machine learning, and deep learning. Building real-world
              AI and analytics-driven applications.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Button onClick={scrollToContact} size="lg" className="gap-2">
                <Mail size={18} />
                Get In Touch
              </Button>
              <Button onClick={scrollToAbout} variant="outline" size="lg">
                Learn More
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Find me on</span>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border border-border bg-card hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300 group"
                    aria-label={link.label}
                  >
                    <link.icon
                      size={20}
                      className="text-muted-foreground group-hover:text-primary-foreground transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-center xl:justify-end">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 blur-3xl scale-125" />
              
              {/* Photo container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] xl:w-[450px] xl:h-[450px] rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
                <Image
                  src="/images/photo11.jpeg"
                  alt="Arnim Saxena"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* AI Badge */}
              <div className="absolute -bottom-2 -right-2 lg:bottom-4 lg:right-4 p-3 lg:p-4 rounded-2xl bg-card border border-border shadow-lg">
                <Image
                  src="/images/ai.jpg"
                  alt="AI"
                  width={56}
                  height={56}
                  className="rounded-lg lg:w-16 lg:h-16"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce p-2 rounded-full border border-border bg-card/50 backdrop-blur-sm hover:bg-card transition-colors"
        aria-label="Scroll to about section"
      >
        <ChevronDown size={24} className="text-muted-foreground" />
      </button>
    </section>
  );
}
