import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 scanlines">
      <div className="text-center">
        <p className="font-pixel text-lg sm:text-2xl text-red-400 mb-6">
          GAME OVER
        </p>
        <p className="font-pixel-display text-7xl sm:text-8xl font-bold text-white/10">
          404
        </p>
        <h1 className="mt-4 font-pixel text-xs sm:text-sm text-white">
          PAGE NOT FOUND
        </h1>
        <p className="mt-3 text-white/40 text-sm">
          Looks like this level doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block mt-10 px-6 py-3 font-pixel text-[10px] bg-white text-[#09090B] shadow-[4px_4px_0_0_rgba(59,130,246,0.45)] hover:shadow-[2px_2px_0_0_rgba(59,130,246,0.45)] transition-all duration-150"
        >
          {"> "}CONTINUE
          <span className="animate-blink" aria-hidden>
            _
          </span>
        </Link>
      </div>
    </div>
  );
}
