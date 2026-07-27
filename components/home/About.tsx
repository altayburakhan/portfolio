"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Gamepad2, Brain, Database, Lightbulb } from "lucide-react";

const interests = [
  {
    icon: Gamepad2,
    title: "Game Development",
    description: "Shipped mobile titles across multiple studios.",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "LLM pipelines, agents, and structured data workflows.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description: "Analytics pipelines that drive product decisions.",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    description: "Building from both technical and analytical lenses.",
  },
];

const companies = [
  "Easy Clap Games",
  "Pixelized Studio",
  "UDO Games",
  "Ruby Games",
  "Bruin",
];

export function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <SectionHeading
            label="About"
            title="Building at the intersection of games, data & AI"
            description="I started my career in game development and evolved into data engineering — combining creative product building with analytical rigor."
          />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <FadeIn delay={0.1}>
            <div className="space-y-6 text-white/60 leading-relaxed text-lg">
              <p>
                I started my career in <span className="text-white">game development</span>,
                shipping features and systems across mobile titles at{" "}
                {companies.slice(0, 4).join(", ")}.
              </p>
              <p>
                Later, I joined the UK-based company{" "}
                <span className="text-white">Bruin</span> as a Data/Growth Engineer —
                building analytics infrastructure that connects player behavior with
                measurable business outcomes.
              </p>
              <p>
                My interests combine game development, AI, data engineering, machine
                learning, and product thinking. I enjoy building products from both
                technical and analytical perspectives.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 gap-4">
            {interests.map((item) => (
              <StaggerItem key={item.title}>
                <Card hover className="p-6 h-full">
                  <item.icon className="w-6 h-6 text-blue-400 mb-4" />
                  <h3 className="text-white font-medium mb-2">{item.title}</h3>
                  <p className="text-sm text-white/50">{item.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
