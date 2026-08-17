import { Github, Linkedin, Mail, MapPin, ArrowDown, Download, Sparkles } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-accent-600/20 blur-[120px] animate-pulse-slow" />
      <div className="absolute -bottom-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-cyan-500/15 blur-[120px] animate-pulse-slow" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950" />

      <div className="container-max px-6 sm:px-10 lg:px-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text */}
          <div className="lg:col-span-7 animate-fade-up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-accent-300 bg-accent-500/10 border border-accent-500/20 mb-6">
              <Sparkles size={14} />
              Available for software development internships
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Hi, I'm <span className="gradient-text">Kgotatso</span>
              <br />
              Abel Mokone.
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed">
              {profile.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-accent-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail size={16} className="text-accent-400" />
                {profile.email}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-500 hover:to-cyan-500 transition-all shadow-lg shadow-accent-600/30 hover:shadow-accent-500/50 hover:-translate-y-0.5"
              >
                <Download size={18} />
                Download CV
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:-translate-y-0.5"
              >
                View Projects
                <ArrowDown size={16} />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="grid place-items-center w-11 h-11 rounded-xl text-slate-300 bg-white/5 hover:bg-accent-500/15 hover:text-accent-300 border border-white/10 transition-all hover:-translate-y-0.5"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="grid place-items-center w-11 h-11 rounded-xl text-slate-300 bg-white/5 hover:bg-accent-500/15 hover:text-accent-300 border border-white/10 transition-all hover:-translate-y-0.5"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#contact"
                className="grid place-items-center w-11 h-11 rounded-xl text-slate-300 bg-white/5 hover:bg-accent-500/15 hover:text-accent-300 border border-white/10 transition-all hover:-translate-y-0.5"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5 animate-fade-in">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-600/30 to-cyan-500/30 rounded-3xl blur-2xl animate-pulse-slow" />
              <div className="relative glass-card p-6 glow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 rounded-full bg-red-400/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <span className="w-3 h-3 rounded-full bg-green-400/80" />
                  <span className="ml-2 text-xs font-mono text-slate-500">developer.ts</span>
                </div>
                <pre className="text-sm font-mono leading-relaxed text-slate-300 overflow-x-auto">
<span className="text-accent-400">const</span> <span className="text-cyan-400">developer</span> = {'{'}
{'\n'}  name: <span className="text-emerald-400">'Kgotatso Mokone'</span>,
{'\n'}  role: <span className="text-emerald-400">'Junior Software Dev'</span>,
{'\n'}  stack: [<span className="text-emerald-400">'React'</span>, <span className="text-emerald-400">'Node'</span>, <span className="text-emerald-400">'Java'</span>],
{'\n'}  focus: <span className="text-emerald-400">'full-stack web'</span>,
{'\n'}  learning: <span className="text-amber-400">true</span>,
{'\n'}  openToWork: <span className="text-amber-400">true</span>,
{'\n'}{'}'};

{'\n\n'}<span className="text-slate-500">// Let's build something great.</span>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {profile.highlights.map((h) => (
            <div
              key={h.label}
              className="glass-card px-5 py-4 text-center hover:border-accent-500/30 transition-colors"
            >
              <div className="text-2xl font-bold gradient-text">{h.value}</div>
              <div className="text-xs text-slate-400 mt-1">{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
