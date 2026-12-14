import { cn } from "@/lib/utils";

interface PdfViewerProps {
  src: string;
  title: string;
  /** Tailwind aspect class; portrait docs read better taller. */
  aspect?: string;
  className?: string;
}

export function PdfViewer({
  src,
  title,
  aspect = "aspect-[4/3]",
  className,
}: PdfViewerProps) {
  return (
    <div
      className={cn(
        aspect,
        "rounded-xl border border-white/[0.06] bg-[#09090B] overflow-hidden",
        className
      )}
    >
      <object
        data={`${src}#toolbar=0&view=FitH`}
        type="application/pdf"
        aria-label={title}
        className="w-full h-full"
      >
        <div className="w-full h-full flex items-center justify-center text-center px-6">
          <p className="text-sm text-white/40">
            PDF preview isn&apos;t supported in this browser.{" "}
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              Open in a new tab
            </a>
          </p>
        </div>
      </object>
    </div>
  );
}
