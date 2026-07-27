import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <p
          className={cn(
            "font-pixel text-[10px] sm:text-xs tracking-widest uppercase text-blue-400/80 mb-4 flex items-center gap-2",
            align === "center" && "justify-center"
          )}
        >
          <span aria-hidden>{">"}</span>
          {label}
          <span className="animate-blink" aria-hidden>
            _
          </span>
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg text-white/50 max-w-2xl leading-relaxed",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
