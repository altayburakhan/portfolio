"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { FlowDiagram } from "@/components/projects/FlowDiagram";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { InProgressBadge } from "@/components/ui/InProgressBadge";
import { Roadmap } from "@/components/projects/Roadmap";
import { type Project } from "@/data/projects";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="min-h-screen pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to projects
          </Link>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative rounded-3xl p-8 md:p-12 mb-12 border border-white/[0.06] bg-[#18181B]/60 backdrop-blur-xl overflow-hidden">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50`}
            />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <p className="text-sm font-medium tracking-widest uppercase text-blue-400/80">
                  {project.kind ?? "Project"}
                </p>
                {project.inProgress && <InProgressBadge />}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                {project.title}
              </h1>
              <p className="mt-4 text-lg text-white/50">{project.tagline}</p>
              {(project.github || project.document || project.links?.length) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links?.map((link) => (
                    <Button
                      key={link.href}
                      href={link.href}
                      variant="primary"
                      icon={ArrowUpRight}
                      external
                    >
                      {link.label}
                    </Button>
                  ))}
                  {project.document && (
                    <Button
                      href={project.document.src}
                      variant="primary"
                      icon={Download}
                      external
                    >
                      Download {project.document.label}
                    </Button>
                  )}
                  {project.github && (
                    <Button
                      href={project.github}
                      variant="secondary"
                      icon={GithubIcon}
                      external
                    >
                      View on GitHub
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        <div className="space-y-16">
          <ProjectSection title="Overview">
            <p className="text-white/60 leading-relaxed text-lg">
              {project.description}
            </p>
          </ProjectSection>

          <ProjectSection title="Problem">
            <p className="text-white/60 leading-relaxed text-lg">
              {project.problem}
            </p>
          </ProjectSection>

          <ProjectSection
            title={project.sectionTitles?.architecture ?? "Architecture"}
          >
            <ul className="space-y-4">
              {project.architecture.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-[#18181B]/40"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center text-sm font-medium">
                    {i + 1}
                  </span>
                  <span className="text-white/60 pt-1">{item}</span>
                </motion.li>
              ))}
            </ul>
          </ProjectSection>

          {project.flow && (
            <ProjectSection title="Data Flow">
              <FlowDiagram steps={project.flow} />
            </ProjectSection>
          )}

          {project.roadmap && (
            <ProjectSection title="Roadmap">
              <Roadmap steps={project.roadmap} />
            </ProjectSection>
          )}

          <ProjectSection
            title={project.sectionTitles?.technologies ?? "Technologies"}
          >
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-white/5 text-white/70 border border-white/[0.06] text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </ProjectSection>

          {project.document && (
            <ProjectSection title={project.document.label}>
              <PdfViewer
                src={project.document.src}
                title={`${project.title} ${project.document.label}`}
                aspect="aspect-[3/4] md:aspect-[4/5]"
              />
            </ProjectSection>
          )}

          {!(project.document && !project.gallery?.length) && (
            <ProjectSection title="Gallery">
              {project.gallery && project.gallery.length > 0 ? (
                <div className="space-y-4">
                  {project.gallery.map((image) => (
                    <motion.div
                      key={image.src}
                      whileHover={{ scale: 1.01 }}
                      className="rounded-xl border border-white/[0.06] bg-[#0f0f12] overflow-hidden"
                    >
                      <Image
                        src={image.src}
                        width={image.width}
                        height={image.height}
                        alt={image.alt}
                        className="w-full h-auto"
                        sizes="(min-width: 768px) 768px, 100vw"
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      className="aspect-video rounded-xl border border-white/[0.06] bg-gradient-to-br from-[#18181B] to-[#0f0f12] flex items-center justify-center group cursor-default"
                    >
                      <div className="text-center">
                        <ExternalLink className="w-6 h-6 text-white/20 mx-auto mb-2 group-hover:text-white/40 transition-colors" />
                        <p className="text-xs text-white/30">Screenshot {i}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </ProjectSection>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <FadeIn>
      <section>
        <h2 className="text-2xl font-semibold text-white mb-6">{title}</h2>
        {children}
      </section>
    </FadeIn>
  );
}
