import React from "react";
import { Mail, Github } from "lucide-react";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <SectionTitle kicker="Say Hello">Contact</SectionTitle>
      <p className="max-w-lg text-lg leading-relaxed text-cream/70">
        Have a project in mind, or just want to say hi? I'd love to hear
        from you.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <a href="mailto:lissette.deleon@my.utsa.edu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-cream/30 decoration-2 underline-offset-[6px] hover:decoration-cream">
          <Mail className="h-4 w-4" /> lissette.deleon@my.utsa.edu
        </a>
        <a href="https://github.com/lissettedeleon" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-cream/30 decoration-2 underline-offset-[6px] hover:decoration-cream">
          <Github className="h-4 w-4" /> GitHub
        </a>
      </div>
    </section>
  );
}
