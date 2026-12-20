import { useState } from 'react';
import { Printer, Copy, Check, Mail, Github, Linkedin, Phone } from 'lucide-react';
import { PROFILE, EXPERIENCE, PROJECTS, SKILL_INDEX, CERTIFICATIONS } from '../data/archiveData';

export default function ResumeDocument() {
  const [copied, setCopied] = useState(false);

  const featuredProjects = PROJECTS.slice(0, 5);

  const copySummary = () => {
    const text = [
      PROFILE.name,
      `${PROFILE.phone} | ${PROFILE.email} | ${PROFILE.github} | ${PROFILE.linkedin}`,
      '',
      'EDUCATION',
      ...PROFILE.education.map((e) => `- ${e.institution} (${e.location}) — ${e.degree}, ${e.score} (${e.period})`),
      '',
      'EXPERIENCE',
      ...EXPERIENCE.map((ex) => `- ${ex.role} @ ${ex.org} (${ex.period})`),
      '',
      'SELECTED PROJECTS',
      ...featuredProjects.map((p) => `- ${p.title} [${p.tags.slice(0, 5).join(', ')}]: ${p.impact}`),
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white border-2 border-stone-800 shadow-sm p-6 sm:p-10 print-resume">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4 mb-6">
        <div className="text-xs font-mono-doi text-stone-600">
          DOCUMENT ID: <span className="text-[#991b1b] font-semibold">DOC-RESUME-2026-REV4</span> · ATS-PARSABLE ACADEMIC SHEET
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={copySummary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-doi border border-stone-300 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Resume Text' : 'Copy Plain Text'}
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono-doi bg-[#991b1b] text-white hover:bg-[#7f1d1d] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Printable Resume Body */}
      <header className="text-center border-b-2 border-stone-900 pb-4">
        <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-wide uppercase text-stone-950">
          {PROFILE.name}
        </h3>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono-doi text-stone-700">
          <span className="inline-flex items-center gap-1">
            <Phone className="w-3 h-3 text-[#991b1b]" /> {PROFILE.phone}
          </span>
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:text-[#991b1b]">
            <Mail className="w-3 h-3 text-[#991b1b]" /> {PROFILE.email}
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#991b1b]">
            <Github className="w-3 h-3 text-[#991b1b]" /> github.com/BhagiGan
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#991b1b]">
            <Linkedin className="w-3 h-3 text-[#991b1b]" /> linkedin.com/in/bhagiradh-ganesh
          </a>
        </div>
      </header>

      <div className="mt-5 space-y-5 text-sm text-stone-800">
        <section>
          <h4 className="font-mono-doi text-xs font-bold uppercase tracking-widest text-[#991b1b] border-b border-stone-300 pb-1 mb-2">
            Education
          </h4>
          <div className="space-y-1.5">
            {PROFILE.education.map((edu) => (
              <div key={edu.institution} className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm">
                <div>
                  <span className="font-semibold text-stone-950">{edu.institution}</span>{' '}
                  <span className="text-stone-600">· {edu.degree} ({edu.score})</span>
                </div>
                <span className="font-mono-doi text-xs text-stone-600">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h4 className="font-mono-doi text-xs font-bold uppercase tracking-widest text-[#991b1b] border-b border-stone-300 pb-1 mb-2">
            Experience &amp; Internships
          </h4>
          <div className="space-y-3">
            {EXPERIENCE.slice(0, 3).map((exp) => (
              <div key={exp.role + exp.org}>
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="font-semibold text-stone-950">
                    {exp.role} — <span className="font-normal text-stone-700">{exp.org}</span>
                  </span>
                  <span className="font-mono-doi text-xs text-stone-600">{exp.period}</span>
                </div>
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-xs text-stone-700 leading-relaxed">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h4 className="font-mono-doi text-xs font-bold uppercase tracking-widest text-[#991b1b] border-b border-stone-300 pb-1 mb-2">
            Selected Engineering Projects
          </h4>
          <div className="space-y-2.5">
            {featuredProjects.map((p) => (
              <div key={p.id}>
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="font-semibold text-stone-950">
                    {p.title}{' '}
                    <span className="font-mono-doi font-normal text-xs text-stone-600">
                      [{p.tags.slice(0, 5).join(', ')}]
                    </span>
                  </span>
                  <span className="font-mono-doi text-xs text-[#991b1b]">{p.doi}</span>
                </div>
                <p className="text-xs text-stone-700 mt-0.5 leading-relaxed">{p.abstract}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid sm:grid-cols-2 gap-4 pt-1">
          <div>
            <h4 className="font-mono-doi text-xs font-bold uppercase tracking-widest text-[#991b1b] border-b border-stone-300 pb-1 mb-2">
              Technical Index
            </h4>
            <div className="space-y-1 text-xs text-stone-700">
              {SKILL_INDEX.slice(0, 4).map((g) => (
                <div key={g.category}>
                  <span className="font-semibold text-stone-900">{g.category.replace(/^\d+\s·\s/, '')}:</span>{' '}
                  {g.items.join(', ')}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-mono-doi text-xs font-bold uppercase tracking-widest text-[#991b1b] border-b border-stone-300 pb-1 mb-2">
              Verified Certifications
            </h4>
            <ul className="list-disc pl-4 space-y-0.5 text-xs text-stone-700">
              {CERTIFICATIONS.map((c) => (
                <li key={c.name}>
                  <span className="font-medium text-stone-900">{c.name}</span> — {c.issuer}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
