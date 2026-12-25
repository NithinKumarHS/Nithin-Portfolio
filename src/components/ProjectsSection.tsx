import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
}

const CATEGORIES = ['All', 'Full-Stack / Backend', 'AI & Security'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

const accentBadge: Record<ProjectItem['accent'], string> = {
  sky: 'text-sky-300 border-sky-400/25 bg-sky-400/10',
  indigo: 'text-indigo-300 border-indigo-400/25 bg-indigo-400/10',
  emerald: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
  amber: 'text-amber-300 border-amber-400/25 bg-amber-400/10',
};

const TiltProjectCard: React.FC<{
  project: ProjectItem;
  isHighlighted: boolean;
  isDimmed: boolean;
  onOpen: () => void;
}> = ({ project, isHighlighted, isDimmed, onOpen }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 6, rotateY: px * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: isDimmed ? 0.38 : 1, y: 0, scale: isHighlighted ? 1.01 : 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="h-full"
    >
      <motion.div
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="h-full"
      >
        <SpotlightCard
          onClick={onOpen}
          className={`flex h-full cursor-pointer flex-col transition-all duration-300 ${
            isHighlighted
              ? 'ring-2 ring-sky-400/70 ring-offset-2 ring-offset-[#0A0A0F]'
              : ''
          }`}
        >
          {/* Visual Header */}
          <div className="relative h-48 overflow-hidden border-b border-white/[0.06] bg-[#0d0e16]">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              /* Custom architectural preview for Movie Management REST API */
              <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0f172a] via-[#0c1222] to-[#111827] p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                    <Layers className="h-3 w-3" />
                    .NET 8 Web API
                  </span>
                  <span className="font-mono text-[10px] text-emerald-300">200 OK</span>
                </div>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-black/30 px-2.5 py-1">
                    <span className="text-emerald-400">GET</span>
                    <span className="text-zinc-300">/api/movies</span>
                    <span className="ml-auto text-zinc-500">JWT</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-black/30 px-2.5 py-1">
                    <span className="text-sky-400">POST</span>
                    <span className="text-zinc-300">/api/auth/login</span>
                    <span className="ml-auto text-zinc-500">Bearer</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-black/30 px-2.5 py-1">
                    <span className="text-indigo-400">PUT</span>
                    <span className="text-zinc-300">/api/reviews/&#123;id&#125;</span>
                    <span className="ml-auto text-zinc-500">Dapper</span>
                  </div>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${accentBadge[project.accent]}`}
              >
                {project.category}
              </span>
            </div>
            <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
              {project.date}
            </span>
          </div>

          {/* Card Content */}
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-sky-300">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-zinc-400">{project.subtitle}</p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">
              {project.summary}
            </p>

            {/* Tech Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 5 && (
                <span className="rounded-md border border-white/[0.05] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                  +{project.technologies.length - 5}
                </span>
              )}
            </div>

            {/* Footer Action Row */}
            <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
              <span className="inline-flex items-center gap-1 font-medium text-sky-300 transition-transform group-hover:translate-x-0.5">
                View case study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
              <div
                className="flex items-center gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </motion.div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedSkill,
  onClearSkill,
}) => {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const filteredProjects = PROJECTS.filter((p) =>
    filter === 'All' ? true : p.category === filter
  );

  const matchesSkill = (project: ProjectItem) => {
    if (!selectedSkill) return false;
    const norm = selectedSkill.toLowerCase();
    return project.technologies.some(
      (t) => t.toLowerCase().includes(norm) || norm.includes(t.toLowerCase())
    );
  };

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              02 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Projects &amp; Case Studies
            </h2>
          </motion.div>

          {/* Filter Tabs with shared layoutId */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-white/[0.08] bg-[#111118]/90 p-1 backdrop-blur-md">
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'text-[#0A0A0F]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Cross-Reference Banner */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-400/30 bg-sky-400/[0.08] px-4 py-3 text-sm text-sky-100"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-sky-300" />
                <span>
                  Highlighting projects using{' '}
                  <strong className="font-mono text-white">{selectedSkill}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white hover:bg-white/20"
              >
                <X className="h-3.5 w-3.5" />
                Clear filter
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const highlighted = matchesSkill(project);
              const dimmed = Boolean(selectedSkill) && !highlighted;
              return (
                <TiltProjectCard
                  key={project.id}
                  project={project}
                  isHighlighted={highlighted}
                  isDimmed={dimmed}
                  onOpen={() => setActiveProject(project)}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-Study Modal Drawer */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0F0F16] shadow-2xl"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="sticky right-4 top-4 z-20 float-right m-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 backdrop-blur-md transition-colors hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>

              {activeProject.image && (
                <div className="relative h-56 overflow-hidden border-b border-white/[0.08] sm:h-64">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F16] via-[#0F0F16]/30 to-transparent" />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-medium ${accentBadge[activeProject.accent]}`}
                  >
                    {activeProject.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{activeProject.date}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-1.5 text-sm text-sky-300">{activeProject.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  {activeProject.description}
                </p>

                {/* Architecture Box */}
                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                    <Shield className="h-4 w-4" />
                    Architecture Overview
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {activeProject.architecture}
                  </p>
                </div>

                {/* Key Challenges & Outcomes */}
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-white">
                      Key Engineering Challenges
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-400">
                      {activeProject.challenges.map((c, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-white">
                      Outcomes &amp; Verification
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
                      {activeProject.outcomes.map((o, i) => (
                        <li key={i} className="flex gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack */}
                <div className="mt-6">
                  <h4 className="font-display text-sm font-semibold text-white">Tech Stack</h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Action Links */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0A0F] transition-colors hover:bg-sky-300"
                  >
                    <Github className="h-4 w-4" />
                    View Source on GitHub
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Live Preview
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
