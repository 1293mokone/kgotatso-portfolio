import * as Icons from 'lucide-react';
import { Github, ExternalLink, ImageIcon, Images } from 'lucide-react';
import { useState } from 'react';
import { projects, type Project } from '@/data/portfolio';
import Reveal from './Reveal';
import ScreenshotGallery from './ScreenshotGallery';

function ProjectCard({
  project,
  index,
  onOpenGallery,
}: {
  project: Project;
  index: number;
  onOpenGallery: (p: Project) => void;
}) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[project.icon] ?? Icons.Folder;
  const hasDemo = project.demoUrl && project.demoUrl !== '#' && project.demoUrl !== '';

  return (
    <Reveal delay={(index % 2) * 100}>
      <article className="group glass-card overflow-hidden h-full flex flex-col hover:border-accent-500/40 hover:-translate-y-1.5 transition-all duration-300">
        {/* Screenshot (16:9) */}
        <div className="relative w-full aspect-video overflow-hidden bg-ink-800">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              const img = e.currentTarget;
              img.style.display = 'none';
              const fallback = img.nextElementSibling;
              if (fallback) fallback.classList.remove('hidden');
            }}
          />
          {/* Fallback */}
          <div className="hidden absolute inset-0 flex-col items-center justify-center gap-2">
            <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-90`} />
            <div className="absolute inset-0 grid-bg opacity-30" />
            <span className="relative grid place-items-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm text-white shadow-xl">
              <Icon size={30} />
            </span>
            <span className="relative inline-flex items-center gap-1.5 text-xs font-mono text-white/70">
              <ImageIcon size={12} />
              screenshot coming soon
            </span>
          </div>
          {/* Overlay */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-ink-850 to-transparent" />
          <span className="absolute top-3 right-3 text-xs font-mono text-white/80 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-lg font-bold text-white group-hover:text-accent-300 transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-slate-400 leading-relaxed flex-1">
            {project.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-white/5">
            {project.tech.map((t) => (
              <span key={t} className="tech-badge">
                {t}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-5 flex gap-3">
            {hasDemo ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-500 hover:to-cyan-500 transition-all shadow-lg shadow-accent-600/20 hover:shadow-accent-500/40"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenGallery(project)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-500 hover:to-cyan-500 transition-all shadow-lg shadow-accent-600/20 hover:shadow-accent-500/40"
              >
                <Images size={15} />
                View Screenshots
              </button>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-500/30 transition-all"
            >
              <Github size={15} />
              View on GitHub
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const [gallery, setGallery] = useState<{ open: boolean; project: Project | null }>({
    open: false,
    project: null,
  });

  const openGallery = (project: Project) =>
    setGallery({ open: true, project });
  const closeGallery = () => setGallery({ open: false, project: null });

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-max">
        <Reveal>
          <p className="section-eyebrow">03 — Projects</p>
          <h2 className="section-title">Things I've built</h2>
          <p className="text-slate-400 max-w-2xl mt-2">
            A selection of projects from my studies and personal work — each one chosen to show a
            different part of the stack.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} onOpenGallery={openGallery} />
          ))}
        </div>
      </div>

      {gallery.project && (
        <ScreenshotGallery
          title={gallery.project.title}
          screenshots={gallery.project.screenshots}
          open={gallery.open}
          onClose={closeGallery}
        />
      )}
    </section>
  );
}
