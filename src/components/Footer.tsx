import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';
import { profile, navLinks } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-950">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="container-max relative px-6 sm:px-10 lg:px-16 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 mb-3">
              <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-accent-500 to-cyan-500 text-white">
                <Code2 size={18} />
              </span>
              <span className="font-bold text-white">
                Kgotatso<span className="text-accent-400">.</span>dev
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Junior software developer building full-stack web apps, data dashboards, and reliable
              tools.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-accent-400 mb-4">
              Navigate
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 hover:text-accent-300 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-accent-400 mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="grid place-items-center w-10 h-10 rounded-lg text-slate-300 bg-white/5 hover:bg-accent-500/15 hover:text-accent-300 border border-white/10 transition-all"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="grid place-items-center w-10 h-10 rounded-lg text-slate-300 bg-white/5 hover:bg-accent-500/15 hover:text-accent-300 border border-white/10 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="grid place-items-center w-10 h-10 rounded-lg text-slate-300 bg-white/5 hover:bg-accent-500/15 hover:text-accent-300 border border-white/10 transition-all"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
            <a
              href="#home"
              className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent-300 transition-colors"
            >
              <ArrowUp size={16} />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Kgotatso Abel Mokone. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Built with React, Vite &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
