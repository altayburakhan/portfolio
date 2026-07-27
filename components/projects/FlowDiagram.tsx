"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { type FlowStep } from "@/data/projects";

export function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#18181B]/40 p-6 md:p-8 overflow-x-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-center md:flex-wrap gap-1 md:gap-2 min-w-max md:min-w-0">
        {steps.map((step, i) => (
          <div key={`${step.title}-${i}`} className="flex flex-col md:flex-row items-center">
            {i > 0 && (
              <div className="flex flex-col md:flex-row items-center text-white/30 py-2 md:py-0 md:px-2">
                <ArrowDown className="w-4 h-4 md:hidden" />
                <ArrowRight className="hidden md:block w-4 h-4" />
                {step.edgeLabel && (
                  <span className="font-pixel text-[8px] text-blue-400/70 uppercase tracking-wide text-center md:mx-1 mt-1 md:mt-0 whitespace-nowrap">
                    {step.edgeLabel}
                  </span>
                )}
              </div>
            )}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-white/[0.08] bg-[#0f0f12] px-4 py-3 text-center min-w-[9rem]"
            >
              <p className="text-sm font-medium text-white">{step.title}</p>
              <p className="text-xs text-white/40 mt-0.5">{step.subtitle}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
