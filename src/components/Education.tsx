import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { education } from '@/data/portfolio';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="container-max">
        <Reveal>
          <p className="section-eyebrow">04 — Education</p>
          <h2 className="section-title">Education</h2>
        </Reveal>

        <div className="mt-10 relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-accent-500 via-cyan-500/40 to-transparent" />

          {education.map((e, i) => (
            <Reveal key={e.qualification} delay={i * 120}>
              <div className="relative pl-14 sm:pl-16 pb-8">
                <span className="absolute left-0 top-1 grid place-items-center w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 text-white shadow-lg shadow-accent-500/30">
                  <GraduationCap size={20} />
                </span>

                <div className="glass-card p-6 hover:border-accent-500/30 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{e.qualification}</h3>
                      <p className="text-accent-300 font-medium text-sm mt-0.5">{e.institution}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md">
                      <Calendar size={13} />
                      {e.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-400 leading-relaxed">{e.detail}</p>

                  <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-accent-400" />
                      Kimberley, Northern Cape
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Award size={13} className="text-accent-400" />
                      NQF Level 6
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
