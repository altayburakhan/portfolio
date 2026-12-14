"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { type RoadmapStatus, type RoadmapStep } from "@/data/projects";

const statusLabel: Record<RoadmapStatus, string> = {
  done: "Done",
  active: "In progress",
  next: "Up next",
};

export function Roadmap({ steps }: { steps: RoadmapStep[] }) {
  return (
    <ol className="relative space-y-4">
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={cn(
            "relative flex gap-4 p-5 rounded-xl border bg-[#18181B]/40",
            step.status === "active"
              ? "border-emerald-400/20"
              : "border-white/[0.06]"
          )}
        >
          <StatusDot status={step.status} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="font-medium text-white">{step.title}</h3>
              <span
                className={cn(
                  "text-xs",
                  step.status === "done" && "text-blue-300/70",
                  step.status === "active" && "text-emerald-300/90",
                  step.status === "next" && "text-white/30"
                )}
              >
                {statusLabel[step.status]}
              </span>
            </div>
            <p
              className={cn(
                "mt-1.5 text-sm leading-relaxed",
                step.status === "next" ? "text-white/40" : "text-white/60"
              )}
            >
              {step.detail}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

function StatusDot({ status }: { status: RoadmapStatus }) {
  if (status === "done") {
    return (
      <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
        <Check className="w-4 h-4" aria-hidden="true" />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center" aria-hidden="true">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
      </span>
    );
  }
  return (
    <span className="flex-shrink-0 w-8 h-8 rounded-lg border border-dashed border-white/10" aria-hidden="true" />
  );
}
