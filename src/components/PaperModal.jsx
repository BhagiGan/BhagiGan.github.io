import { useState } from 'react';
import { X, Copy, Check, BookOpen, ExternalLink, FileCode2 } from 'lucide-react';

export default function PaperModal({ paper, onClose, onSelectTag }) {
  const [copied, setCopied] = useState(null);

  if (!paper) return null;

  const isPublication = Boolean(paper.summary && !paper.abstract);

  const handleCopy = (label, text) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1600);
  };

  const bibtex = `@misc{yarlagadda2026_${paper.id.replace(/[^a-z0-9]/gi, '_')},
  author = {Yarlagadda, Bhagiradh Ganesh},
  title = {${paper.title}},
  year = {${paper.year || '2026'}},
  note = {DOI: ${paper.doi} — ${paper.origin || paper.source}}
}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={paper.title}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#fffdf9] border-2 border-[#991b1b] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-300 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-doi">
              <span className="bg-[#991b1b] text-white px-2 py-0.5 tracking-wide">
                DOI: {paper.doi}
              </span>
              <span className="border border-stone-300 px-2 py-0.5 text-stone-700 bg-stone-50">
                {paper.track || 'Technical Note'}
              </span>
              {paper.status && (
                <span className="text-[#991b1b] font-semibold">· {paper.status}</span>
              )}
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-stone-900 pt-1 leading-tight">
              {paper.title}
            </h2>
            <p className="text-xs font-mono-doi text-stone-600">
              Author: Bhagiradh Ganesh Yarlagadda · Provenance: {paper.origin || paper.source}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border border-stone-300 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors cursor-pointer"
            aria-label="Close document"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-stone-800">
          <div>
            <h3 className="text-xs font-mono-doi uppercase tracking-widest text-[#991b1b] font-semibold mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Abstract
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              {paper.abstract || paper.summary}
            </p>
          </div>

          {paper.highlights && paper.highlights.length > 0 && (
            <div>
              <h3 className="text-xs font-mono-doi uppercase tracking-widest text-[#991b1b] font-semibold mb-2 flex items-center gap-1.5">
                <FileCode2 className="w-3.5 h-3.5" />
                Implementation &amp; Engineering Notes
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-stone-700 list-disc pl-5">
                {paper.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {paper.impact && (
            <div className="bg-red-50/70 border-l-4 border-[#991b1b] px-4 py-2.5 text-sm">
              <span className="font-mono-doi text-xs uppercase tracking-wider text-[#991b1b] font-semibold block">
                Key Outcome / Scope
              </span>
              <span className="font-medium text-stone-900">{paper.impact}</span>
            </div>
          )}

          <div>
            <h3 className="text-xs font-mono-doi uppercase tracking-widest text-stone-500 font-semibold mb-2">
              Indexed Keywords (Click to filter archive)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {paper.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    onSelectTag(tag);
                    onClose();
                  }}
                  className="text-xs font-mono-doi px-2.5 py-1 border border-stone-300 bg-white hover:border-[#991b1b] hover:text-[#991b1b] transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 text-xs font-mono-doi">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCopy('doi', paper.doi)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors cursor-pointer"
              >
                {copied === 'doi' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                {copied === 'doi' ? 'DOI Copied' : 'Copy DOI'}
              </button>
              {!isPublication && (
                <button
                  onClick={() => handleCopy('bib', bibtex)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors cursor-pointer"
                >
                  {copied === 'bib' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied === 'bib' ? 'BibTeX Copied' : 'Cite (BibTeX)'}
                </button>
              )}
            </div>
            <a
              href="https://github.com/BhagiGan"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#991b1b] hover:underline font-semibold"
            >
              github.com/BhagiGan <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
