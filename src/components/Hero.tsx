import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { AmbientCanvas } from './AmbientCanvas';
import { MagneticButton } from './MagneticButton';

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* Interactive dot-field canvas */}
      <AmbientCanvas />

      {/* Subtle ambient gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-sky-500/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-1/3 h-[420px] w-[420px] rounded-full bg-indigo-500/[0.08] blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Building reliable{' '}
              <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                backend systems
              </span>{' '}
              &amp; security tooling.
            </motion.h1>

            {/* Kinetic Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-5 flex h-8 items-center gap-3 font-mono text-sm text-zinc-300 sm:text-base"
            >
              <span className="text-sky-400">&gt;</span>
              <span className="font-semibold text-white">{PROFILE.name}</span>
              <span className="text-zinc-600">/</span>
              <div className="relative h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.headlineRoles[roleIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block text-sky-300"
                  >
                    {PROFILE.headlineRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              B.E. Computer Science (June 2026, CGPA 8.76/10) with three internships across{' '}
              <span className="text-zinc-200">C# / ASP.NET Core</span>,{' '}
              <span className="text-zinc-200">SQL Server</span>,{' '}
              <span className="text-zinc-200">Python / FastAPI</span>, and{' '}
              <span className="text-zinc-200">Docker</span>. Delivered a 20+ endpoint REST API and
              an 8+ language CVE security analyser.
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0A0F] shadow-lg shadow-white/10 transition-colors hover:bg-sky-300"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-sky-400/50 hover:bg-sky-400/10"
              >
                <FileDown className="h-4 w-4 text-sky-400" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Verified Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-9 flex flex-wrap items-center gap-3 text-sm text-zinc-400"
            >
              <a
                href="https://github.com/NithinKumarHS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/nithinkumarhs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/NithinKumarHS/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 transition-colors hover:border-amber-400/40 hover:text-amber-200"
              >
                <Code2 className="h-4 w-4" />
                <span>LeetCode</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Asymmetric Editorial Right Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Glow ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-sky-400/30 via-indigo-500/20 to-transparent blur-xl"
              />
              <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#111118]/90 p-3 backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-[20px]">
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.name}
                    className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-lg font-semibold text-white">
                          {PROFILE.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-300">
                          <MapPin className="h-3.5 w-3.5 text-sky-400" />
                          Bengaluru, India
                        </p>
                      </div>
                      <span className="rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-md">
                        8.76 CGPA
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick metrics strip */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 text-center">
                    <p className="font-display text-base font-bold text-white">3</p>
                    <p className="text-[11px] text-zinc-400">Internships</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 text-center">
                    <p className="font-display text-base font-bold text-sky-400">20+</p>
                    <p className="text-[11px] text-zinc-400">Endpoints</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 text-center">
                    <p className="font-display text-base font-bold text-indigo-300">8+</p>
                    <p className="text-[11px] text-zinc-400">Langs Scanned</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
