import {
  PROJECTS,
  PUBLICATIONS,
  EXPERIENCE,
  CERTIFICATIONS,
  SKILL_INDEX,
  PROFILE,
} from '../data/archiveData.js';

const ALIASES = {
  cpp: ['c++', 'c++20', 'qt', 'opencascade', 'vtk', 'netgen', 'cgns'],
  'c++': ['c++20', 'qt', 'opencascade', 'vtk', 'netgen', 'cgns', 'eigen3'],
  ml: ['machine learning', 'scikit-learn', 'random forest', 'ann', 'gradient boosting', 'iot'],
  ai: ['llm', 'rag', 'langchain', 'langgraph', 'chromadb', 'chatbot', 'react', 'agent'],
  backend: ['fastapi', 'node.js', 'express', 'redis', 'jwt', 'postgresql', 'mongodb', 'rest'],
  frontend: ['react', 'redux', 'next.js', 'tailwind', 'javascript', 'angular'],
  resume: ['cv', 'pdf', 'document', 'download'],
  cv: ['resume', 'pdf', 'document'],
  harkirat: ['leetcode', 'redis', 'webrtc', 'socketio', 'swiggy', 'slide-extractor', 'cohort'],
};

function expandTokens(rawQuery) {
  const base = rawQuery.trim().toLowerCase();
  if (!base) return [];
  const words = base.split(/\s+/).filter(Boolean);
  const tokens = new Set([base, ...words]);
  for (const w of words) {
    if (ALIASES[w]) {
      for (const a of ALIASES[w]) tokens.add(a);
    }
  }
  if (ALIASES[base]) {
    for (const a of ALIASES[base]) tokens.add(a);
  }
  return Array.from(tokens);
}

function scoreFields(tokens, fields) {
  let score = 0;
  for (const { text, weight } of fields) {
    const lower = (text || '').toLowerCase();
    for (const tok of tokens) {
      if (lower.includes(tok)) {
        score += weight;
      }
    }
  }
  return score;
}

export function searchArchive(rawQuery) {
  const tokens = expandTokens(rawQuery);
  if (tokens.length === 0) return null;

  const papers = PROJECTS.map((p) => ({
    item: p,
    score: scoreFields(tokens, [
      { text: p.title, weight: 6 },
      { text: p.doi, weight: 8 },
      { text: p.tags.join(' '), weight: 5 },
      { text: p.track, weight: 4 },
      { text: p.origin, weight: 3 },
      { text: p.abstract, weight: 2 },
      { text: p.highlights.join(' '), weight: 1 },
    ]),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const publications = PUBLICATIONS.map((pub) => ({
    item: pub,
    score: scoreFields(tokens, [
      { text: pub.title, weight: 6 },
      { text: pub.doi, weight: 7 },
      { text: pub.tags.join(' '), weight: 5 },
      { text: pub.summary, weight: 2 },
      { text: pub.source, weight: 2 },
    ]),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const experience = EXPERIENCE.filter((exp) =>
    tokens.some((tok) =>
      `${exp.role} ${exp.org} ${exp.period} ${exp.points.join(' ')}`.toLowerCase().includes(tok)
    )
  );

  const certifications = CERTIFICATIONS.filter((c) =>
    tokens.some((tok) => `${c.name} ${c.issuer}`.toLowerCase().includes(tok))
  );

  const skills = SKILL_INDEX.flatMap((group) =>
    group.items.filter((skill) =>
      tokens.some((tok) => skill.toLowerCase().includes(tok))
    )
  );

  const wantsDocument = tokens.some((tok) =>
    ['resume', 'cv', 'pdf', 'document', 'education', 'contact', 'profile', 'vvitu', 'email'].includes(tok)
  );

  const profileMatch = tokens.some((tok) =>
    `${PROFILE.name} ${PROFILE.objective} ${PROFILE.email} ${PROFILE.education.map((e) => e.institution).join(' ')}`
      .toLowerCase()
      .includes(tok)
  );

  const totalCount =
    papers.length +
    publications.length +
    experience.length +
    certifications.length +
    (wantsDocument ? 1 : 0);

  return {
    query: rawQuery.trim(),
    papers,
    publications,
    experience,
    certifications,
    skills: Array.from(new Set(skills)),
    wantsDocument,
    profileMatch,
    totalCount,
  };
}
