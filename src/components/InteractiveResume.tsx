import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  FileDown,
  GraduationCap,
  Printer,
  Sparkles,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface InteractiveResumeProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

export const InteractiveResume: React.FC<InteractiveResumeProps> = ({
  selectedSkill,
  onSelectSkill,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);
  const [copied, setCopied] = useState(false);
  const [printMode, setPrintMode] = useState(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const countMatchingProjects = (skill: string) => {
    const norm = skill.toLowerCase();
    return PROJECTS.filter((p) =>
      p.technologies.some(
        (t) => t.toLowerCase().includes(norm) || norm.includes(t.toLowerCase())
      )
    ).length;
  };

  return (
    <section id="resume" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            03 / Interactive Resume
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience, Education &amp; Skill Matrix
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Scroll through the live timeline, expand any role for deliverables and metrics, or
            click a skill chip below to cross-reference matching projects.
          </p>
        </motion.div>

        {/* Main Interactive Resume Container */}
        <div
          className={`print-surface rounded-3xl border border-white/[0.1] bg-[#0e0e16]/90 p-5 shadow-2xl backdrop-blur-xl transition-colors duration-300 sm:p-8 lg:p-10 ${
            printMode ? 'resume-print-mode' : ''
          }`}
        >
          {/* Floating Action Bar inside Resume */}
          <div className="no-print sticky top-20 z-20 mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.1] bg-[#14141f]/90 p-3 shadow-lg backdrop-blur-xl">
            <div className="flex items-center gap-3 pl-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/15 font-display text-sm font-bold text-sky-300">
                {PROFILE.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{PROFILE.displayName}</p>
                <p className="text-[11px] text-zinc-400">
                  {PROFILE.role} · Bengaluru
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-semibold text-[#0A0A0F] transition-colors hover:bg-sky-300"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.1]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-sky-300" />
                    Copy Email
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setPrintMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                  printMode
                    ? 'border-sky-400 bg-sky-400/20 text-sky-200'
                    : 'border-white/10 bg-white/[0.05] text-zinc-200 hover:bg-white/[0.1]'
                }`}
              >
                <Printer className="h-3.5 w-3.5" />
                {printMode ? 'Dark Mode' : 'Print-Friendly'}
              </button>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Scroll-linked Experience & Education Timeline */}
            <div ref={timelineRef} className="relative lg:col-span-7">
              <div className="relative pl-8 sm:pl-10">
                {/* Base vertical track */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-white/[0.08]"
                />
                {/* Scroll-linked glowing progress line */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: lineScale, transformOrigin: 'top' }}
                  className="no-print absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-sky-400 via-indigo-400 to-emerald-400 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                />

                {/* Experience Section */}
                <div className="mb-5 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-sky-400" />
                  <h3 className="rp-text font-display text-lg font-semibold text-white">
                    Engineering Experience
                  </h3>
                </div>

                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => {
                    const isOpen = expandedId === exp.id;
                    return (
                      <div key={exp.id} className="relative">
                        {/* Node Dot */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[27px] top-5 h-3.5 w-3.5 rounded-full border-2 transition-colors sm:-left-[35px] ${
                            isOpen
                              ? 'border-sky-300 bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                              : 'border-white/25 bg-[#0e0e16]'
                          }`}
                        />

                        <div className="rp-surface overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] transition-colors hover:border-white/[0.15]">
                          <button
                            type="button"
                            onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                            className="flex w-full items-start justify-between gap-4 p-5 text-left"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rp-text font-display text-base font-semibold text-white">
                                  {exp.role}
                                </span>
                                <span className="rounded-full bg-sky-400/15 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                                  {exp.duration}
                                </span>
                              </div>
                              <p className="rp-muted mt-0.5 text-sm text-zinc-400">
                                {exp.company} · {exp.location}
                              </p>
                              <p className="mt-1 font-mono text-xs text-zinc-500">{exp.period}</p>
                            </div>
                            <ChevronDown
                              className={`mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ${
                                isOpen ? 'rotate-180 text-sky-400' : ''
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="border-t border-white/[0.06] px-5 pb-5 pt-4">
                                  {/* Impact metrics */}
                                  <div className="mb-4 grid grid-cols-2 gap-2.5">
                                    {exp.metrics.map((m) => (
                                      <div
                                        key={m.label}
                                        className="rp-chip rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2"
                                      >
                                        <p className="font-mono text-[10px] uppercase tracking-wide text-zinc-500">
                                          {m.label}
                                        </p>
                                        <p className="rp-text text-sm font-semibold text-white">
                                          {m.value}
                                        </p>
                                      </div>
                                    ))}
                                  </div>

                                  <ul className="space-y-2 text-sm leading-relaxed text-zinc-300 rp-muted">
                                    {exp.highlights.map((bullet, idx) => (
                                      <li key={idx} className="flex gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                                        <span>{bullet}</span>
                                      </li>
                                    ))}
                                  </ul>

                                  <div className="mt-4 flex flex-wrap gap-1.5">
                                    {exp.technologies.map((tech) => (
                                      <span
                                        key={tech}
                                        className="rp-chip rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Education Section */}
                <div className="mb-5 mt-10 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-emerald-400" />
                  <h3 className="rp-text font-display text-lg font-semibold text-white">
                    Education
                  </h3>
                </div>

                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[27px] top-5 h-3.5 w-3.5 rounded-full border-2 border-emerald-400/50 bg-[#0e0e16] sm:-left-[35px]"
                      />
                      <div className="rp-surface rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="rp-text font-display text-base font-semibold text-white">
                              {edu.degree}
                            </h4>
                            <p className="rp-muted text-sm text-zinc-400">
                              {edu.institution} · {edu.location}
                            </p>
                          </div>
                          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                            {edu.score}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-zinc-500">{edu.period}</p>
                        <p className="rp-muted mt-2.5 text-sm text-zinc-400">{edu.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Skill Matrix */}
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                  <h3 className="rp-text font-display text-lg font-semibold text-white">
                    Interactive Skill Matrix
                  </h3>
                </div>
              </div>
              <p className="rp-muted mb-5 text-xs leading-relaxed text-zinc-400">
                Click any skill with a project badge to highlight and jump to the projects that
                use it.
              </p>

              <div className="space-y-4">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="rp-surface rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
                  >
                    <h4 className="rp-text font-display text-sm font-semibold text-white">
                      {group.domain}
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.skills.map((skill) => {
                        const matchCount = countMatchingProjects(skill);
                        const isSelected = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => onSelectSkill(skill)}
                            className={`rp-chip group inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-all hover:-translate-y-0.5 ${
                              isSelected
                                ? 'border-sky-400 bg-sky-400/20 text-white shadow-[0_0_16px_rgba(56,189,248,0.28)]'
                                : matchCount > 0
                                  ? 'border-white/[0.1] bg-white/[0.04] text-zinc-200 hover:border-sky-400/50 hover:text-sky-200'
                                  : 'border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:border-white/15'
                            }`}
                          >
                            <span>{skill}</span>
                            {matchCount > 0 && (
                              <span
                                className={`rounded px-1 text-[10px] ${
                                  isSelected
                                    ? 'bg-sky-400 text-[#0A0A0F]'
                                    : 'bg-white/[0.08] text-zinc-400 group-hover:text-sky-300'
                                }`}
                              >
                                {matchCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
