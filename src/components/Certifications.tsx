import * as Icons from 'lucide-react';
import { certifications, type Certification } from '@/data/portfolio';
import Reveal from './Reveal';

function CertCard({ cert, index }: { cert: Certification; index: number }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cert.icon] ?? Icons.Award;

  return (
    <Reveal delay={index * 100}>
      <article className="group glass-card p-6 h-full hover:border-accent-500/40 hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent-500/10 blur-2xl group-hover:bg-accent-500/20 transition-colors" />
        <div className="relative">
          <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-cyan-500 text-white mb-4 group-hover:scale-110 transition-transform">
            <Icon size={22} />
          </span>
          <h3 className="text-base font-bold text-white">{cert.name}</h3>
          <p className="text-accent-300 text-sm font-medium mt-0.5">{cert.issuer}</p>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">{cert.detail}</p>
        </div>
      </article>
    </Reveal>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="container-max relative">
        <Reveal>
          <p className="section-eyebrow">05 — Certifications</p>
          <h2 className="section-title">Certifications & training</h2>
          <p className="text-slate-400 max-w-2xl mt-2">
            Programmes and bootcamps that complement my diploma with industry-relevant skills.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((c, i) => (
            <CertCard key={c.name} cert={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
