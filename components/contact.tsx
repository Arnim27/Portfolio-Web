"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "arnimsaxena4@gmail.com",
    href: "mailto:arnimsaxena4@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 6398640349",
    href: "tel:+916398640349",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Greater Noida, UP, India",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/Arnim27",
    label: "GitHub",
    color: "hover:bg-[#333] hover:border-[#333]",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/arnim-saxena/",
    label: "LinkedIn",
    color: "hover:bg-[#0077B5] hover:border-[#0077B5]",
  },
  {
    icon: Mail,
    href: "mailto:arnimsaxena4@gmail.com",
    label: "Gmail",
    color: "hover:bg-[#EA4335] hover:border-[#EA4335]",
  },
];

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Initialize EmailJS
  emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const form = e.currentTarget;

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form
      );

      setSuccess(true);
      form.reset();

      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("EmailJS error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 xl:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8 lg:space-y-10">
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-foreground hover:text-primary transition-colors font-medium"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-muted-foreground mb-4">Connect with me</p>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl border border-border bg-card transition-all duration-300 group ${link.color}`}
                    aria-label={link.label}
                  >
                    <link.icon
                      size={24}
                      className="text-muted-foreground group-hover:text-foreground transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="p-8 lg:p-10 rounded-3xl border border-border bg-card/80 backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      name="from_name"
                      type="text"
                      placeholder="Your name"
                      required
                      className="bg-secondary border-border focus:border-primary h-12 rounded-xl"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      name="from_email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="bg-secondary border-border focus:border-primary h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message..."
                    rows={6}
                    required
                    className="bg-secondary border-border focus:border-primary resize-none rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="w-full h-12 rounded-xl text-base"
                >
                  {loading ? (
                    "Sending..."
                  ) : success ? (
                    "Message Sent!"
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
