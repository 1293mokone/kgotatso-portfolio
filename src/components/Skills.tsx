import { skillCategories } from '@/data/portfolio';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="container-max relative">
        <Reveal>
          <p className="section-eyebrow">02 — Skills</p>
          <h2 className="section-title">Technologies I work with</h2>
          <p className="text-slate-400 max-w-2xl mt-2">
            A practical toolkit built across my diploma projects, certifications, and self-study —
            spanning languages, frameworks, data, cloud, and tooling.
          </p>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillCategories.map((cat, ci) => (
            <Reveal key={cat.name} delay={(ci % 3) * 70}>
              <div className="glass-card p-5 h-full hover:border-accent-500/30 transition-colors">
                <h3 className="text-xs font-mono uppercase tracking-widest text-accent-400 mb-3.5">
                  {cat.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="tech-badge hover:bg-accent-500/20 hover:text-accent-200 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
