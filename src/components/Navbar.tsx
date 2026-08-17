import { useEffect, useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = navLinks.map((l) => l.href.slice(1));
      let current = '#home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = `#${id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/85 backdrop-blur-lg border-b border-white/5 shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between h-16 px-6 sm:px-10 lg:px-16">
        <a href="#home" onClick={close} className="flex items-center gap-2 group">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-accent-500 to-cyan-500 text-white shadow-lg shadow-accent-500/30 group-hover:scale-105 transition-transform">
            <Code2 size={18} />
          </span>
          <span className="font-bold text-white tracking-tight">
            Kgotatso<span className="text-accent-400">.</span>dev
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active === link.href
                    ? 'text-white bg-white/5'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-500 hover:to-cyan-500 transition-all shadow-lg shadow-accent-600/20 hover:shadow-accent-500/40"
          >
            Download CV
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden grid place-items-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="px-6 pb-4 pt-2 space-y-1 bg-ink-900/95 backdrop-blur-lg border-b border-white/5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active === link.href ? 'text-white bg-white/5' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvUrl}
              download
              onClick={close}
              className="block mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-center text-white bg-gradient-to-r from-accent-600 to-accent-500"
            >
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
