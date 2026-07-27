"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { skills, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

type Category = keyof typeof skillCategories | "all";

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const categories: Category[] = [
    "all",
    ...(Object.keys(skillCategories) as (keyof typeof skillCategories)[]),
  ];

  return (
    <section id="skills" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <SectionHeading
            label="Skills"
            title="Technical toolkit"
            description="Interactive stack spanning game development, data engineering, and AI."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 text-sm rounded-full border transition-all duration-300",
                  activeCategory === cat
                    ? "bg-white text-[#09090B] border-white"
                    : "bg-transparent text-white/50 border-white/10 hover:border-white/20 hover:text-white/80"
                )}
              >
                {cat === "all" ? "All" : skillCategories[cat]}
              </button>
            ))}
          </div>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.05}>
          {filtered.map((skill) => (
            <StaggerItem key={skill.id}>
              <Card hover className="p-6 group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-white/5 group-hover:bg-blue-500/10 transition-colors">
                    <skill.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-medium text-white">{skill.name}</h3>
                </div>
                <p className="text-sm text-white/50 mb-4">{skill.description}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-white/5 overflow-hidden flex gap-[2px] p-[2px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                      className="h-full bg-[repeating-linear-gradient(90deg,#60a5fa_0_6px,#a78bfa_6px_12px)]"
                    />
                  </div>
                  <span className="font-pixel text-[9px] text-white/30 tabular-nums">
                    {skill.level}
                  </span>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
