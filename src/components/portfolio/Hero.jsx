import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Play } from "lucide-react";

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  function handlePlay() {
    const v = videoRef.current;
    if (!v) return;
    setPlaying(true);
    v.play();
  }

  return (
    <section id="hero" className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pt-24 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-rose-dusty">Portfolio</p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-tight text-cream sm:text-5xl lg:text-6xl">
            Lissette De Leon
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/65">
            I build things I'd actually want to use — a dessert shop's ordering
            site, a cloud app for a few terabytes of someone else's clutter,
            and whatever's next. This is where that work lives.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="/#projects" className="rounded-md bg-cream px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-85">
              View Projects
            </a>
            <a href="https://github.com/lissettedeleon" target="_blank" rel="noopener noreferrer"
            className="text-sm font-semibold text-cream underline decoration-cream/30 decoration-2 underline-offset-[6px] hover:decoration-cream">
              GitHub
            </a>
          </div>

          <p className="mt-9 flex items-center gap-2 font-mono text-xs text-cream/45">
            <MapPin className="h-3.5 w-3.5" /> San Antonio, TX
          </p>
        </motion.div>

        {/* intro video — click to play, with sound */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.55 }}
          className="relative mx-auto w-full max-w-[280px] sm:max-w-xs"
        >
          <div className="relative overflow-hidden rounded-xl border border-cream/15 shadow-[0_24px_60px_rgba(24,36,32,0.18)]">
            <video
              ref={videoRef}
              src="/intro.mp4"
              className="aspect-[4/5] w-full object-cover"
              preload="metadata"
              controls={playing}
              playsInline
              onEnded={() => setPlaying(false)}
            />
            {!playing && (
              <button
                onClick={handlePlay}
                aria-label="Play intro video"
                className="absolute inset-0 flex items-center justify-center bg-cream/10 transition-colors hover:bg-cream/5"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-cream shadow-lg transition-transform hover:scale-110">
                  <Play className="ml-1 h-6 w-6" fill="currentColor" />
                </span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}