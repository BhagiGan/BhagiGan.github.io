import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowRight,
  X,
  FileText,
  BookOpen,
  Code2,
  Briefcase,
  Award,
  Mail,
  Github,
  Linkedin,
  Phone,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import ArchivalCrest from './components/ArchivalCrest';
import PaperModal from './components/PaperModal';
import ResumeDocument from './components/ResumeDocument';
import {
  PROFILE,
  SUGGESTED_QUERIES,
  RESEARCH_TRACKS,
  PROJECTS,
  EXPERIENCE,
  SKILL_INDEX,
  PUBLICATIONS,
  CERTIFICATIONS,
} from './data/archiveData';
import { searchArchive } from './utils/searchArchive';

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState('All Papers');
  const [activePaper, setActivePaper] = useState(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => searchArchive(activeQuery), [activeQuery]);

  const filteredProjects = useMemo(() => {
    if (selectedTrack === 'All Papers') return PROJECTS;
    return PROJECTS.filter((p) => p.track === selectedTrack);
  }, [selectedTrack]);

  const runSearch = (queryText) => {
    setInputValue(queryText);
    setActiveQuery(queryText);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setActiveQuery(inputValue);
  };

  const clearSearch = () => {
    setInputValue('');
    setActiveQuery('');
  };

  return (
    <div className="min-h-screen archive-masonry-bg flex flex-col">
      {/* Top Academic Utility Bar */}
      <header className="no-print sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur-sm border-b border-stone-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4 text-xs font-mono-doi">
          <div className="flex items-center gap-2 text-stone-700 truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-[#991b1b]" />
            <span className="font-semibold tracking-wider text-stone-900">
              PERSONAL KNOWLEDGE ARCHIVE · EST. 2026
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-5 text-stone-600">
            <a href="#profile" className="hover:text-[#991b1b] transition-colors">01 PROFILE</a>
            <a href="#research" className="hover:text-[#991b1b] transition-colors">02 RESEARCH</a>
            <a href="#index" className="hover:text-[#991b1b] transition-colors">03 INDEX</a>
            <a href="#documents" className="hover:text-[#991b1b] transition-colors">04 DOCUMENTS</a>
            <a href="#publications" className="hover:text-[#991b1b] transition-colors">05 NOTES</a>
            <a href="#contact" className="hover:text-[#991b1b] transition-colors">06 CONTACT</a>
          </nav>

          <div className="flex items-center gap-2">
            <span className="border border-stone-300 bg-white px-2 py-0.5 text-stone-700 font-semibold">
              EN / IN
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Classic Sci-Hub Search-First Hero */}
        <section className="no-print pt-12 pb-10 sm:pt-16 sm:pb-14 px-4 border-b border-stone-300 bg-white/80">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              <ArchivalCrest className="w-16 h-16" />
            </div>

            <p className="font-mono-doi text-xs uppercase tracking-[0.22em] text-[#991b1b] font-semibold">
              Digital Research Portal · Open Access Portfolio
            </p>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-stone-950">
              {PROFILE.shortName}{' '}
              <span className="text-[#991b1b]">{PROFILE.archiveTitle}</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-stone-700 font-serif-editorial italic">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
            <p className="mt-1 text-xs font-mono-doi text-stone-500">
              {PROFILE.subhead}
            </p>

            {/* Primary Search Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex flex-col sm:flex-row items-stretch border-2 border-[#991b1b] bg-white shadow-sm"
            >
              <div className="flex-1 flex items-center px-3.5 py-2.5 sm:py-3">
                <Search className="w-5 h-5 text-[#991b1b] shrink-0 mr-3" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    setActiveQuery(e.target.value);
                  }}
                  placeholder="Search archive by project, DOI, skill, Python, C++, React, or Resume... (press /)"
                  className="w-full bg-transparent text-sm sm:text-base text-stone-900 placeholder:text-stone-400 focus:outline-none"
                  aria-label="Search portfolio archive"
                />
                {inputValue && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="p-1 text-stone-400 hover:text-[#991b1b] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-mono-doi text-sm font-semibold tracking-wider px-6 py-3 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                EXPLORE <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Try Suggestion Chips */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-xs">
              <span className="font-mono-doi text-stone-500 mr-1">Try:</span>
              {SUGGESTED_QUERIES.map((q) => {
                const isSelected = activeQuery.toLowerCase() === q.toLowerCase();
                return (
                  <button
                    key={q}
                    onClick={() => runSearch(q)}
                    className={`font-mono-doi px-2.5 py-1 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#991b1b] text-white border-[#991b1b]'
                        : 'bg-[#faf9f6] text-stone-700 border-stone-300 hover:border-[#991b1b] hover:text-[#991b1b]'
                    }`}
                  >
                    {q}
                  </button>
                );
              })}
            </div>

            {/* 01-04 Archival Pillar Strip */}
            <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-3 text-left">
              {[
                { num: '01 / PROFILE', title: 'About Me', desc: 'Background, VVITU & experience', href: '#profile' },
                { num: '02 / RESEARCH', title: `Projects (${PROJECTS.length})`, desc: 'Cohort, AI, ML & C++ systems', href: '#research' },
                { num: '03 / INDEX', title: 'Technical Skills', desc: 'Searchable stack & tooling index', href: '#index' },
                { num: '04 / DOCUMENTS', title: 'Resume PDF', desc: 'View, copy, or print/save PDF', href: '#documents' },
              ].map((card) => (
                <a
                  key={card.num}
                  href={card.href}
                  className="group border border-stone-300 bg-[#faf9f6] hover:bg-white hover:border-[#991b1b] p-3.5 transition-colors"
                >
                  <div className="font-mono-doi text-[11px] font-semibold text-[#991b1b]">
                    {card.num}
                  </div>
                  <div className="mt-1 font-serif-editorial text-lg font-bold text-stone-900 group-hover:text-[#991b1b] flex items-center justify-between">
                    {card.title}
                    <ArrowRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="mt-0.5 text-xs text-stone-600">{card.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Live Search Results Panel */}
        {searchResults && (
          <section className="no-print bg-[#fff7f7] border-b-2 border-[#991b1b] py-8 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <span className="font-mono-doi text-xs uppercase tracking-widest text-[#991b1b] font-semibold">
                    Live Query Results
                  </span>
                  <h2 className="font-serif-editorial text-2xl font-bold text-stone-950">
                    Query: &ldquo;{searchResults.query}&rdquo; —{' '}
                    <span className="text-[#991b1b]">{searchResults.totalCount} records found</span>
                  </h2>
                </div>
                <button
                  onClick={clearSearch}
                  className="font-mono-doi text-xs px-3 py-1.5 border border-[#991b1b] text-[#991b1b] bg-white hover:bg-[#991b1b] hover:text-white transition-colors cursor-pointer"
                >
                  Clear Filter ×
                </button>
              </div>

              {searchResults.totalCount === 0 && !searchResults.profileMatch && searchResults.skills.length === 0 ? (
                <div className="border border-stone-300 bg-white p-6 text-sm text-stone-600 font-mono-doi">
                  No direct archive entries matched &ldquo;{searchResults.query}&rdquo;. Try searching{' '}
                  <button onClick={() => runSearch('Python')} className="text-[#991b1b] underline cursor-pointer">
                    Python
                  </button>
                  ,{' '}
                  <button onClick={() => runSearch('React')} className="text-[#991b1b] underline cursor-pointer">
                    React
                  </button>
                  ,{' '}
                  <button onClick={() => runSearch('C++')} className="text-[#991b1b] underline cursor-pointer">
                    C++
                  </button>
                  , or{' '}
                  <button onClick={() => runSearch('Resume')} className="text-[#991b1b] underline cursor-pointer">
                    Resume
                  </button>
                  .
                </div>
              ) : (
                <div className="space-y-5">
                  {searchResults.wantsDocument && (
                    <div className="border-2 border-[#991b1b] bg-white p-4 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="font-mono-doi text-[11px] uppercase tracking-wider bg-[#991b1b] text-white px-2 py-0.5">
                          04 / DOCUMENT MATCH
                        </span>
                        <h3 className="font-serif-editorial text-xl font-bold mt-1">
                          Bhagiradh Ganesh Yarlagadda — Digital Resume (PDF / Print Sheet)
                        </h3>
                        <p className="text-xs text-stone-600">
                          Complete single-page ATS resume covering VVITU, Alorica, Global Education Technology, AICTE-EduSkills, and projects.
                        </p>
                      </div>
                      <a
                        href="#documents"
                        className="font-mono-doi text-xs bg-[#991b1b] text-white px-4 py-2 hover:bg-[#7f1d1d] transition-colors inline-flex items-center gap-1.5"
                      >
                        OPEN RESUME <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {searchResults.skills.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-doi">
                      <span className="text-stone-600 font-semibold">Indexed Skills Matched:</span>
                      {searchResults.skills.map((sk) => (
                        <span key={sk} className="bg-white border border-[#991b1b]/40 text-[#991b1b] px-2 py-0.5">
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}

                  {searchResults.papers.length > 0 && (
                    <div>
                      <h3 className="font-mono-doi text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Research Papers / Projects ({searchResults.papers.length})
                      </h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {searchResults.papers.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setActivePaper(p)}
                            className="text-left border border-stone-300 bg-white hover:border-[#991b1b] p-4 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] font-mono-doi">
                              <span className="text-[#991b1b] font-semibold">{p.doi}</span>
                              <span className="text-stone-500">{p.track}</span>
                            </div>
                            <div className="mt-1 font-serif-editorial text-lg font-bold text-stone-900">
                              {p.title}
                            </div>
                            <p className="mt-1 text-xs text-stone-600 line-clamp-2">{p.abstract}</p>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {p.tags.slice(0, 5).map((t) => (
                                <span key={t} className="text-[10px] font-mono-doi bg-stone-100 px-1.5 py-0.5 text-stone-700">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.experience.length > 0 && (
                    <div>
                      <h3 className="font-mono-doi text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Experience Matches ({searchResults.experience.length})
                      </h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {searchResults.experience.map((ex) => (
                          <div key={ex.role + ex.org} className="border border-stone-300 bg-white p-3.5 text-xs">
                            <div className="font-semibold text-stone-950">{ex.role} · {ex.org}</div>
                            <div className="font-mono-doi text-[11px] text-[#991b1b]">{ex.period}</div>
                            <p className="mt-1 text-stone-600">{ex.points[0]}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.publications.length > 0 && (
                    <div>
                      <h3 className="font-mono-doi text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Technical Notes Matches ({searchResults.publications.length})
                      </h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {searchResults.publications.map((pub) => (
                          <button
                            key={pub.id}
                            onClick={() => setActivePaper(pub)}
                            className="text-left border border-stone-300 bg-white hover:border-[#991b1b] p-3.5 text-xs cursor-pointer"
                          >
                            <div className="font-mono-doi text-[11px] text-[#991b1b] font-semibold">{pub.doi}</div>
                            <div className="font-serif-editorial text-base font-bold text-stone-900">{pub.title}</div>
                            <p className="text-stone-600 mt-1 line-clamp-2">{pub.summary}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.certifications.length > 0 && (
                    <div>
                      <h3 className="font-mono-doi text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Certifications ({searchResults.certifications.length})
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {searchResults.certifications.map((c) => (
                          <span key={c.name} className="border border-stone-300 bg-white px-3 py-1 text-xs">
                            <strong>{c.name}</strong> ({c.issuer})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 01 / PROFILE & EDUCATION */}
        <section id="profile" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-12 border-b border-stone-300">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest">
                01 / PROFILE &amp; LINEAGE
              </span>
              <h2 className="font-serif-editorial text-3xl font-bold text-stone-950">
                Researcher Dossier
              </h2>
            </div>
            <span className="font-mono-doi text-xs text-stone-500 hidden sm:inline">
              {PROFILE.location}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-stone-300 p-6">
              <h3 className="font-mono-doi text-xs uppercase tracking-wider text-[#991b1b] font-semibold mb-2">
                Abstract &amp; Engineering Focus
              </h3>
              <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
                {PROFILE.objective}
              </p>
              <div className="mt-5 grid sm:grid-cols-3 gap-3 pt-4 border-t border-stone-200 text-xs">
                <div>
                  <span className="font-mono-doi text-stone-500 block">CORE STACK</span>
                  <span className="font-semibold text-stone-900">React · Node · FastAPI · Python</span>
                </div>
                <div>
                  <span className="font-mono-doi text-stone-500 block">AI &amp; SYSTEMS</span>
                  <span className="font-semibold text-stone-900">RAG · LangGraph · Redis · C++/Qt</span>
                </div>
                <div>
                  <span className="font-mono-doi text-stone-500 block">ARCHIVE COUNT</span>
                  <span className="font-semibold text-[#991b1b]">{PROJECTS.length} Papers · {PUBLICATIONS.length} Notes</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-stone-300 p-6">
              <h3 className="font-mono-doi text-xs uppercase tracking-wider text-[#991b1b] font-semibold mb-3">
                Academic Background
              </h3>
              <div className="space-y-3">
                {PROFILE.education.map((edu) => (
                  <div key={edu.institution} className="border-l-2 border-[#991b1b] pl-3">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-semibold text-sm text-stone-950">{edu.institution}</span>
                      <span className="font-mono-doi text-[11px] text-stone-500 shrink-0">{edu.period}</span>
                    </div>
                    <div className="text-xs text-stone-700">{edu.degree}</div>
                    <div className="font-mono-doi text-[11px] text-[#991b1b] font-semibold">{edu.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02 / RESEARCH PAPERS (PROJECTS) */}
        <section id="research" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-12 border-b border-stone-300">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest">
                02 / RESEARCH PAPERS &amp; BUILDS
              </span>
              <h2 className="font-serif-editorial text-3xl font-bold text-stone-950">
                Project Corpus ({filteredProjects.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {RESEARCH_TRACKS.map((track) => {
                const active = selectedTrack === track;
                return (
                  <button
                    key={track}
                    onClick={() => setSelectedTrack(track)}
                    className={`font-mono-doi text-xs px-3 py-1.5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#991b1b] text-white border-[#991b1b]'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-[#991b1b] hover:text-[#991b1b]'
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredProjects.map((paper) => (
              <article
                key={paper.id}
                className="bg-white border border-stone-300 hover:border-[#991b1b] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-doi">
                    <span className="bg-red-50 text-[#991b1b] border border-[#991b1b]/30 px-2 py-0.5 font-semibold">
                      {paper.doi}
                    </span>
                    <span className="text-stone-500">
                      {paper.track} · {paper.year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif-editorial text-xl font-bold text-stone-950 leading-snug">
                    {paper.title}
                  </h3>
                  <p className="mt-1 font-mono-doi text-[11px] text-stone-500">
                    Source: {paper.origin}
                  </p>
                  <p className="mt-2.5 text-sm text-stone-700 leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-200 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {paper.tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => runSearch(tag)}
                        className="text-[11px] font-mono-doi px-2 py-0.5 bg-[#faf9f6] border border-stone-300 text-stone-700 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-stone-800 truncate">
                      {paper.impact}
                    </span>
                    <button
                      onClick={() => setActivePaper(paper)}
                      className="shrink-0 font-mono-doi text-xs font-semibold text-[#991b1b] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      OPEN PAPER <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 / INDEX (CLICKABLE TECHNICAL KNOWLEDGE BASE) */}
        <section id="index" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-12 border-b border-stone-300">
          <div className="mb-6">
            <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" /> 03 / TECHNICAL INDEX
            </span>
            <h2 className="font-serif-editorial text-3xl font-bold text-stone-950">
              Indexed Technologies (Click any entry to query archive)
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_INDEX.map((group) => (
              <div key={group.category} className="bg-white border border-stone-300 p-5">
                <h3 className="font-mono-doi text-xs font-bold uppercase tracking-wider text-[#991b1b] mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        runSearch(item);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="font-mono-doi text-xs px-2.5 py-1 border border-stone-300 bg-[#faf9f6] hover:bg-[#991b1b] hover:text-white hover:border-[#991b1b] transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & CERTIFICATIONS LEDGER */}
        <section className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-12 border-b border-stone-300">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" /> FIELD EXPERIENCE &amp; INTERNSHIPS
              </span>
              <h2 className="font-serif-editorial text-3xl font-bold text-stone-950 mb-5">
                Work &amp; Internship Record
              </h2>
              <div className="space-y-4">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role + exp.org} className="bg-white border border-stone-300 p-5">
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <h3 className="font-serif-editorial text-xl font-bold text-stone-950">
                        {exp.role}
                      </h3>
                      <span className="font-mono-doi text-xs text-[#991b1b] font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <p className="font-mono-doi text-xs text-stone-500 mt-0.5">
                      {exp.org} · {exp.location}
                    </p>
                    <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-stone-700">
                      {exp.points.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> VERIFIED CREDENTIALS
              </span>
              <h2 className="font-serif-editorial text-3xl font-bold text-stone-950 mb-5">
                Certifications &amp; Badges
              </h2>
              <div className="bg-white border border-stone-300 divide-y divide-stone-200">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.name} className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-stone-950">{cert.name}</div>
                      <div className="font-mono-doi text-xs text-stone-500">{cert.issuer}</div>
                    </div>
                    <span className="font-mono-doi text-[11px] bg-stone-100 border border-stone-300 px-2 py-0.5 text-stone-700 shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05 / PUBLICATIONS (TECHNICAL NOTES FROM SECONDBRAIN) */}
        <section id="publications" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-12 border-b border-stone-300">
          <div className="mb-6">
            <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> 05 / PUBLICATIONS &amp; ARCHIVE NOTES
            </span>
            <h2 className="font-serif-editorial text-3xl font-bold text-stone-950">
              Engineering Write-Ups (Secondbrain Vault)
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {PUBLICATIONS.map((pub) => (
              <div key={pub.id} className="bg-white border border-stone-300 hover:border-[#991b1b] p-5 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex justify-between gap-2 text-[11px] font-mono-doi text-stone-500">
                    <span className="text-[#991b1b] font-semibold">{pub.doi}</span>
                    <span>{pub.source}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif-editorial text-lg font-bold text-stone-950">
                    {pub.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                    {pub.summary}
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {pub.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono-doi bg-stone-100 px-1.5 py-0.5 text-stone-700">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setActivePaper(pub)}
                    className="font-mono-doi text-xs font-semibold text-[#991b1b] hover:underline shrink-0 cursor-pointer"
                  >
                    READ NOTE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / DOCUMENTS (INTERACTIVE DIGITAL RESUME) */}
        <section id="documents" className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <div className="no-print mb-6">
            <span className="font-mono-doi text-xs text-[#991b1b] font-semibold tracking-widest flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> 04 / DOCUMENTS
            </span>
            <h2 className="font-serif-editorial text-3xl font-bold text-stone-950">
              Official Digital Resume
            </h2>
          </div>

          <ResumeDocument />
        </section>
      </main>

      {/* Contact & Manifesto Footer */}
      <footer id="contact" className="no-print border-t-2 border-[#991b1b] bg-white py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="font-mono-doi text-xs tracking-[0.2em] text-[#991b1b] font-semibold flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> OPEN SOURCE MINDSET · CONTINUOUS LEARNING · BUILDING IN PUBLIC
            </div>
            <p className="mt-1 font-serif-editorial text-lg text-stone-900 font-bold">
              {PROFILE.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono-doi">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 border border-stone-300 px-3 py-2 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-stone-300 px-3 py-2 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors"
            >
              <Github className="w-3.5 h-3.5" /> GitHub <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-stone-300 px-3 py-2 hover:border-[#991b1b] hover:text-[#991b1b] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn <ExternalLink className="w-3 h-3" />
            </a>
            <span className="inline-flex items-center gap-1.5 border border-stone-300 px-3 py-2 text-stone-700">
              <Phone className="w-3.5 h-3.5 text-[#991b1b]" /> {PROFILE.phone}
            </span>
          </div>
        </div>
      </footer>

      <PaperModal
        paper={activePaper}
        onClose={() => setActivePaper(null)}
        onSelectTag={(tag) => {
          runSearch(tag);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
