"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { projects } from "@/data/projects";
import { InProgressBadge } from "@/components/ui/InProgressBadge";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <SectionHeading
            label="Projects"
            title="Selected work"
            description="Data pipelines, AI tooling, financial systems, and shipped game projects."
          />
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <Card hover gradient={project.gradient} className="p-8 h-full group">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {project.inProgress && <InProgressBadge className="mb-3" />}
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/50">{project.tagline}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </div>

                  <p className="mt-6 text-sm text-white/40 leading-relaxed line-clamp-2">
                    {project.description.split("\n\n")[0]}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-white/50 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-xs px-2.5 py-1 text-white/30">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
