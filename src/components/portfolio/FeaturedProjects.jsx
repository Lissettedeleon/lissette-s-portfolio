import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import AuditScan from "./audit/AuditScan";

const PROJECTS = [
  {
    to: "/projects/the-strawberry-shop",
    title: "The Strawberry Shop",
    summary: "An online ordering site for a dessert business, built and run end to end.",
    video: "https://media.base44.com/videos/public/6a3e1d18dd902b1f0281e6f2/9d8e3cbc0_strawberry-intro.mp4",
    external: { label: "Visit live site ↗", href: "https://thestrawberryshop.store" },
  },
  {
    to: "/projects/tidyme",
    title: "TidyMe",
    summary: "A cloud storage app for sorting life's clutter — 3.15 TB of it, so far.",
    img: "https://img.youtube.com/vi/6j9aHk2kmaw/hqdefault.jpg",
    imgHref: "https://www.youtube.com/watch?v=6j9aHk2kmaw",
    isVideo: true,
    report: "/projects/tidyme-report.pdf",
    external: { label: "GitHub ↗", href: "https://github.com/joyee-c/LSDM" },
  },
  {
    to: "/projects/cybersecurity-audit",
    title: "Cybersecurity Audit",
    summary: "A quiet, careful security review for a nonprofit, done under NDA.",
    visual: "audit",
    external: null,
  },
];

function Shot({ src, title }) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-lg border border-cream/15 bg-white/50">
        <span className="font-mono text-sm text-cream/35">{title}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={`Screenshot of ${title}`}
      loading="lazy"
      onError={() => setOk(false)}
      className="aspect-[16/10] w-full rounded-lg border border-cream/15 object-cover object-top shadow-[0_18px_44px_rgba(24,36,32,0.14)] transition-transform duration-300 hover:scale-[1.01]"
    />
  );
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <SectionTitle kicker="Featured Work">Projects</SectionTitle>
      <div className="space-y-20">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.5 }}
            className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            {p.visual === "audit" ? (
              <Link to={p.to} aria-label={`${p.title} case study`} className="block">
                <AuditScan />
              </Link>
            ) : p.video ? (
              <Link to={p.to} aria-label={`${p.title} case study`}
                className="group relative block overflow-hidden rounded-lg border border-cream/15 shadow-[0_18px_44px_rgba(24,36,32,0.14)]">
                <video
                  src={p.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </Link>
            ) : p.imgHref ? (
              <a href={p.imgHref} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${p.title} report (PDF)`}
                className="group relative block overflow-hidden rounded-lg border border-cream/15 shadow-[0_18px_44px_rgba(24,36,32,0.14)]">
                <img src={p.img} alt={p.isVideo ? `${p.title} demo video` : `Screenshot of ${p.title}`} loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]" />
                {p.isVideo && (
                  <span className="absolute inset-0 flex items-center justify-center bg-cream/10">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-cream shadow-lg transition-transform group-hover:scale-110">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 4l10 6-10 6V4z" /></svg>
                    </span>
                  </span>
                )}
              </a>
            ) : (
              <Link to={p.to} aria-label={`${p.title} case study`}>
                <Shot src={p.img} title={p.title} />
              </Link>
            )}
            <div>
              <h3 className="text-3xl font-bold text-cream">{p.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-cream/75">{p.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link
                  to={p.to}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-cream/30 decoration-2 underline-offset-[6px] hover:decoration-cream"
                >
                  Read the case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                {p.report && (
                  <a href={p.report} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-cream/60 underline decoration-cream/20 underline-offset-[6px] hover:text-cream">
                    Full report (PDF) ↗
                  </a>
                )}
                {p.external && (
                  <a href={p.external.href} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-cream/60 underline decoration-cream/20 underline-offset-[6px] hover:text-cream">
                    {p.external.label}
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}