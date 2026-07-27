"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section id="experience" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <SectionHeading
            label="Experience"
            title="Career journey"
            description="From game studios to data engineering — a path shaped by curiosity and craft."
          />
        </FadeIn>

        <div ref={containerRef} className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.06] md:-translate-x-px">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500"
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <FadeIn key={exp.id} delay={index * 0.1} direction={index % 2 === 0 ? "left" : "right"}>
                <div
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />

                  <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#09090B] -translate-x-[5px] md:-translate-x-1/2 mt-2 z-10">
                    <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20" />
                  </div>

                  <div className="md:w-1/2 pl-8 md:pl-0">
                    <motion.div
                      whileHover={{ x: index % 2 === 0 ? -4 : 4 }}
                      className="p-6 rounded-2xl border border-white/[0.06] bg-[#18181B]/60 backdrop-blur-xl hover:border-white/[0.12] transition-colors"
                    >
                      <p className="text-xs font-medium tracking-widest uppercase text-blue-400/80 mb-2">
                        {exp.period}
                      </p>
                      <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
                      <p className="text-sm text-purple-400/80 mt-1">{exp.role}</p>
                      <p className="mt-4 text-white/50 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60 border border-white/[0.06]"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
