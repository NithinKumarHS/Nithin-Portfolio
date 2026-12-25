import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const achievementIcon = (icon: 'trophy' | 'users' | 'sparkles') => {
  switch (icon) {
    case 'trophy':
      return <Trophy className="h-4 w-4 text-amber-300" />;
    case 'users':
      return <Users className="h-4 w-4 text-sky-300" />;
    case 'sparkles':
      return <Sparkles className="h-4 w-4 text-indigo-300" />;
  }
};

export const AboutBento: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            01 / About &amp; Highlights
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered for clarity, scale &amp; reliability.
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="md:col-span-7"
          >
            <SpotlightCard className="h-full p-7 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-sky-300">
                <Cpu className="h-4 w-4" />
                <span>Profile Summary</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Backend-first engineer with full-stack fluency.
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {PROFILE.aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {['C# / .NET 8', 'SQL Server', 'Python / FastAPI', 'Docker', 'React.js'].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Editorial Photo + Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="md:col-span-5"
          >
            <SpotlightCard className="h-full overflow-hidden p-3" spotlightColor="rgba(129, 140, 248, 0.16)">
              <div className="relative h-64 overflow-hidden rounded-xl md:h-full md:min-h-[290px]">
                <img
                  src={PROFILE.aboutImage}
                  alt="Nithin Kumar S working"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-sky-300 backdrop-blur-md">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>Class of 2026</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    B.E. Computer Science
                  </p>
                  <p className="text-xs text-zinc-300">
                    S J B Institute of Technology · Bengaluru · CGPA 8.76/10
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* 4 Metric Tiles */}
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="md:col-span-3"
            >
              <SpotlightCard className="h-full p-5 sm:p-6">
                <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-sky-300">{stat.label}</p>
                <p className="mt-1 text-xs text-zinc-500">{stat.detail}</p>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* Recent Internships Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-6"
          >
            <SpotlightCard className="h-full p-6" spotlightColor="rgba(52, 211, 153, 0.14)">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-emerald-300">
                  <Briefcase className="h-4 w-4" />
                  Internship Track Record
                </span>
                <span className="font-mono text-xs text-zinc-500">2024 – 2026</span>
              </div>
              <div className="space-y-3">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{exp.companyShort}</p>
                      <p className="text-xs text-zinc-400">{exp.role}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400">
                      {exp.period}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Certifications & Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="md:col-span-6"
          >
            <SpotlightCard className="h-full p-6" spotlightColor="rgba(251, 191, 36, 0.12)">
              <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-amber-300">
                <Award className="h-4 w-4" />
                Certifications &amp; Activities
              </div>
              <div className="grid gap-2.5 sm:grid-cols-1">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {cert.title}
                        {cert.isNew && (
                          <span className="ml-2 rounded-full bg-sky-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-300">
                            New
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-zinc-400">{cert.issuer}</p>
                    </div>
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.id}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                  >
                    <div className="mb-1.5">{achievementIcon(ach.icon)}</div>
                    <p className="text-xs font-medium leading-snug text-zinc-200">{ach.title}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Compact Technical Stack Overview Row */}
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="md:col-span-3"
            >
              <SpotlightCard className="h-full p-5">
                <p className="font-display text-sm font-semibold text-white">{group.domain}</p>
                <p className="mt-1 text-xs text-zinc-500">{group.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
