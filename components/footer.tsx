import { Github, Linkedin, Mail, Heart } from "lucide-react";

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

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-xl font-bold text-foreground">Arnim Saxena</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Made with <Heart size={14} className="text-primary fill-primary" /> using Next.js
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-border bg-card hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all"
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Arnim Saxena. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
