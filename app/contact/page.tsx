"use client";

import { motion } from "framer-motion";
import { Mail, Download, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { siteConfig } from "@/data/site";

const contactLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/burakhanaltay",
    href: siteConfig.github,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/burakhanaltay",
    href: siteConfig.linkedin,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen pt-24 pb-32 overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <FadeIn>
          <SectionHeading
            label="Contact"
            title="Let's connect"
            description="Open to opportunities in game development, data engineering, AI, and product roles."
            align="center"
          />
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-3 gap-4 mb-12">
          {contactLinks.map((link) => (
            <StaggerItem key={link.label}>
              <motion.a
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                whileHover={{ y: -4 }}
                className="block p-6 rounded-2xl border border-white/[0.06] bg-[#18181B]/60 backdrop-blur-xl hover:border-white/[0.12] transition-colors text-center group"
              >
                <link.icon className="w-6 h-6 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-medium text-white">{link.label}</p>
                <p className="text-xs text-white/40 mt-1 truncate">{link.value}</p>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href={siteConfig.cvUrl}
              variant="primary"
              size="lg"
              icon={Download}
              external
            >
              Download CV
            </Button>
            <Button
              onClick={copyEmail}
              variant="secondary"
              size="lg"
              icon={copied ? Check : Copy}
            >
              {copied ? "Copied!" : "Copy Email"}
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-center text-sm text-white/30 mt-16">
            Based in Turkey · Open to remote & relocation
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
