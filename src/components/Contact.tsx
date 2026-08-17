import { Mail, MapPin, Phone, Github, Linkedin, ArrowUpRight, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';
import Reveal from './Reveal';

export default function Contact() {
  const mailtoHref = `mailto:${profile.email}`;

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-max">
        <Reveal>
          <p className="section-eyebrow">06 — Contact</p>
          <h2 className="section-title">Let's get in touch</h2>
          <p className="text-slate-400 max-w-2xl mt-2">
            I'm actively looking for a software development internship. Whether it's an opportunity,
            a question, or just to say hi — reach out through any of the channels below.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {/* Email Me */}
            <a
              href={mailtoHref}
              className="group glass-card p-6 sm:p-7 h-full flex flex-col hover:border-accent-500/40 hover:-translate-y-1.5 transition-all duration-300"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 text-white mb-5 group-hover:scale-110 transition-transform">
                <Mail size={22} />
              </span>
              <h3 className="text-white font-bold text-lg">Email Me</h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed flex-1">
                The quickest way to reach me. Click to open your email client.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 group-hover:text-accent-200">
                {profile.email}
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group glass-card p-6 sm:p-7 h-full flex flex-col hover:border-accent-500/40 hover:-translate-y-1.5 transition-all duration-300"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 text-white mb-5 group-hover:scale-110 transition-transform">
                <Linkedin size={22} />
              </span>
              <h3 className="text-white font-bold text-lg">LinkedIn</h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed flex-1">
                Connect with me professionally and view my work history.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 group-hover:text-accent-200">
                kgotatso-mokone
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>

            {/* GitHub */}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group glass-card p-6 sm:p-7 h-full flex flex-col hover:border-accent-500/40 hover:-translate-y-1.5 transition-all duration-300"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 text-white mb-5 group-hover:scale-110 transition-transform">
                <Github size={22} />
              </span>
              <h3 className="text-white font-bold text-lg">GitHub</h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed flex-1">
                Browse my projects, source code, and contributions.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 group-hover:text-accent-200">
                1293mokone
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </Reveal>

        {/* Location + CTA */}
        <Reveal delay={160}>
          <div className="mt-6 glass-card p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent-500/10 text-accent-300">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Location</p>
                  <p className="text-slate-200 text-sm">{profile.location}</p>
                </div>
              </div>
              <a href={profile.phoneHref} className="flex items-center gap-4 group">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent-500/10 text-accent-300 group-hover:bg-accent-500/20 transition-colors">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Phone</p>
                  <p className="text-slate-200 text-sm group-hover:text-accent-300 transition-colors">
                    {profile.phone}
                  </p>
                </div>
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-500 hover:to-cyan-500 transition-all shadow-lg shadow-accent-600/30 hover:-translate-y-0.5"
              >
                <Send size={16} />
                Email Me
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:-translate-y-0.5"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
