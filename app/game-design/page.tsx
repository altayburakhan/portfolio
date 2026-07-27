"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FileText, Download } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { gameDesignDocs, type GameDesignDoc } from "@/data/game-design";
import { cn } from "@/lib/utils";

export default function GameDesignPage() {
  const [activeDoc, setActiveDoc] = useState<GameDesignDoc>(gameDesignDocs[0]);

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <SectionHeading
            label="Game Design"
            title="Game Design Documents"
            description="Full design documents from the games I've built."
          />
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-8">
          <FadeIn delay={0.15} className="lg:col-span-1">
            <div className="space-y-2">
              {gameDesignDocs.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setActiveDoc(doc)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all duration-300",
                    activeDoc.id === doc.id
                      ? "border-blue-500/30 bg-blue-500/5"
                      : "border-white/[0.06] bg-[#18181B]/40 hover:border-white/[0.12]"
                  )}
                >
                  <p className="font-pixel text-[9px] text-blue-400/80 uppercase tracking-wider mb-1.5">
                    GDD
                  </p>
                  <p className="text-sm font-medium text-white">{doc.title}</p>
                </button>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="lg:col-span-2">
            <div className="rounded-2xl border border-white/[0.06] bg-[#18181B]/60 backdrop-blur-xl overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/5">
                    <FileText className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {activeDoc.title}
                    </h2>
                    <p className="text-sm text-white/40 mt-0.5">
                      {activeDoc.summary}
                    </p>
                  </div>
                </div>
                {activeDoc.pdfUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Download}
                    href={activeDoc.pdfUrl}
                    external
                  >
                    PDF
                  </Button>
                )}
              </div>

              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDoc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {activeDoc.content.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-white/60 leading-relaxed pl-4 border-l-2 border-blue-500/20"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-6 border-t border-white/[0.06] bg-[#0f0f12]/50">
                {activeDoc.pdfUrl ? (
                  <div className="aspect-[4/3] rounded-xl border border-white/[0.06] bg-[#09090B] overflow-hidden">
                    <object
                      data={`${activeDoc.pdfUrl}#toolbar=0`}
                      type="application/pdf"
                      className="w-full h-full"
                    >
                      <div className="w-full h-full flex items-center justify-center text-center px-6">
                        <p className="text-sm text-white/40">
                          PDF önizlemesi bu tarayıcıda yüklenemedi.{" "}
                          <a
                            href={activeDoc.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                          >
                            Yeni sekmede aç
                          </a>
                        </p>
                      </div>
                    </object>
                  </div>
                ) : (
                  <div className="aspect-[4/3] rounded-xl border border-white/[0.06] bg-[#09090B] flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-white/10 mx-auto mb-3" />
                      <p className="text-sm text-white/30">PDF Viewer</p>
                      <p className="text-xs text-white/20 mt-1">
                        Embed your GDD PDF here
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
