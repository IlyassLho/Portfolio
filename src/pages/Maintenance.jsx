import {
  Wrench,
  Github,
  Linkedin,
  Mail,
  FileText
} from "lucide-react";

export default function Maintenance() {
  return (
    <main className="min-h-screen bg-[#1a0f2e] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute w-96 h-96 bg-primary/15 rounded-full blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-96 h-96 bg-purple-600/15 rounded-full blur-3xl -bottom-20 -right-20 pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-10 text-center shadow-2xl">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border bg-primary/30 text-primary text-xs font-semibold tracking-wider uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Under Refactoring
        </div>

        {/* Icon */}
        <div className="w-15 h-15 mx-auto mb-5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
          <Wrench className="w-8 h-8" />
        </div>

        {/* Heading & Copy */}
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
          Upgrading the Portfolio
        </h1>
        <p className="text-white/65 text-sm md:text-base leading-relaxed mb-8">
          I'm currently refactoring the codebase and preparing new updates for a
          faster, cleaner experience. In the meantime, you can still check out
          my resume or reach out directly.
        </p>

        {/* Primary CTA: Resume */}
        <a
          href="/Ilyas_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-[#1a0f2e] font-semibold text-sm hover:opacity-90 transition mb-6"
        >
          <FileText className="w-5 h-5" />
          View My Resume
        </a>

        {/* Social Links */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-center gap-5 text-white/60">
          <a
            href="https://github.com/vixpir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-primary transition"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/ilyas-lhouari/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary transition"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:ilyasslhouari@gmail.com"
            aria-label="Email"
            className="hover:text-primary transition"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </main>
  );
}
