import { User, GraduationCap, Briefcase, Heart } from 'lucide-react';
import { profile } from '@/data/portfolio';
import Reveal from './Reveal';

const traits = [
  { icon: Briefcase, title: 'Hands-on builder', text: 'Shipped 4+ end-to-end projects across web, data, and desktop.' },
  { icon: GraduationCap, title: 'Fresh graduate', text: 'Diploma in ICT completed in 2025 — ready to learn on the job.' },
  { icon: Heart, title: 'Eager collaborator', text: 'Comfortable in a team, keen to grow under experienced engineers.' },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-max">
        <Reveal>
          <p className="section-eyebrow">01 — About</p>
          <h2 className="section-title">A bit about me</h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 mt-10">
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="space-y-5 text-slate-300 leading-relaxed text-[15px] sm:text-base">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {traits.map((t) => (
                <div
                  key={t.title}
                  className="glass-card p-5 hover:border-accent-500/30 hover:-translate-y-1 transition-all"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-lg bg-accent-500/10 text-accent-300 mb-3">
                    <t.icon size={18} />
                  </span>
                  <h3 className="text-white font-semibold text-sm mb-1">{t.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={160}>
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 text-white">
                  <User size={22} />
                </span>
                <div>
                  <h3 className="text-white font-bold">Quick profile</h3>
                  <p className="text-xs text-slate-400">At a glance</p>
                </div>
              </div>

              <dl className="space-y-4 text-sm">
                {[
                  ['Name', profile.name],
                  ['Role', profile.role],
                  ['Location', profile.location],
                  ['Email', profile.email],
                  ['Education', 'Diploma in ICT'],
                  ['Focus', 'Full-stack & data'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                    <dt className="text-slate-400 font-mono text-xs uppercase tracking-wide">{k}</dt>
                    <dd className="text-slate-200 font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
