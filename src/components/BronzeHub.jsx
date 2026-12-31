import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  ExternalLink,
  Flame,
  Gauge,
  GraduationCap,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  BONUS_BRIDGE_PROBLEM_IDS,
  BRONZE_MODULES,
  BRONZE_PHASES,
  COMPLEXITY_BOUNDS,
  COMPLEXITY_PRESETS,
  CONTEST_INFO,
  SPRINT_CHECKLIST,
  SPRINT_PLAN,
  getAllQuizQuestions,
} from '../data/bronzeCurriculum.js';

const HUB_STORAGE_KEY = 'usaco-arena:v1:bronzeHub';

const DEFAULT_STATE = {
  reviewedModules: {},
  quizAnswers: {},
  mockHistory: [],
  checklist: {},
  lastModuleId: 'time-comp',
};

function loadHubState() {
  try {
    const raw = localStorage.getItem(HUB_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      reviewedModules: parsed?.reviewedModules || {},
      quizAnswers: parsed?.quizAnswers || {},
      mockHistory: Array.isArray(parsed?.mockHistory) ? parsed.mockHistory.slice(0, 8) : [],
      checklist: parsed?.checklist || {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveHubState(state) {
  try {
    localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function formatOps(val) {
  if (!Number.isFinite(val) || val >= 1e20) return '> 10²⁰ ops';
  if (val < 1000) return `${Math.round(val)} ops`;
  if (val < 1e6) return `${(val / 1e3).toFixed(val < 1e4 ? 1 : 0)}K ops`;
  if (val < 1e9) return `${(val / 1e6).toFixed(val < 1e7 ? 1 : 0)}M ops`;
  if (val < 1e12) return `${(val / 1e9).toFixed(val < 1e10 ? 1 : 0)}B ops`;
  const exp = Math.floor(Math.log10(val));
  const mant = (val / 10 ** exp).toFixed(1);
  return `${mant} × 10^${exp} ops`;
}

function formatMemory(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function formatCompactN(n) {
  if (n >= 1e9) {
    const exp = Math.round(Math.log10(n));
    if (Math.abs(n - 10 ** exp) / 10 ** exp < 0.05) return `10^${exp}`;
    return `${(n / 10 ** exp).toFixed(1)} × 10^${exp}`;
  }
  return Math.round(n).toLocaleString();
}

function evaluateComplexity(ops, lang) {
  // Conservative real-contest thresholds accounting for I/O and constant factors
  const limits = {
    cpp: { safe: 1e8, warn: 3e8, note: 'C++17 (2s limit) safely handles ~10⁸ simple ops; watch heavy containers or endl flushing.' },
    java: { safe: 1.2e8, warn: 4e8, note: 'Java (4s limit) safely handles ~10⁸ simple ops with BufferedReader & primitive arrays.' },
    python: { safe: 2e7, warn: 6e7, note: 'Python 3 (4s limit) has higher loop overhead — stay near ≤ 2×10⁷ ops and use fast I/O!' },
  };
  const cfg = limits[lang] || limits.java;
  if (ops <= cfg.safe) return { verdict: 'AC Safe', tone: 'ac', note: cfg.note };
  if (ops <= cfg.warn) return { verdict: 'Borderline', tone: 'tle', note: `Close to the limit! ${cfg.note}` };
  return { verdict: 'TLE Likely', tone: 'wa', note: `Too many operations for this language. Aim for a tighter algorithm or ${lang === 'python' ? 'try Java/C++' : 'prune the search space'}.` };
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getCountdownInfo() {
  const now = Date.now();
  const target = new Date(CONTEST_INFO.firstContestDateIso).getTime();
  const endWindow = new Date('2027-01-12T00:00:00-08:00').getTime();
  if (now >= target && now <= endWindow) {
    return { badge: 'Window Live!', sub: 'Jan 8–11, 2027 First Contest' };
  }
  if (now > endWindow) {
    return { badge: '2026–27 Season', sub: 'Check Playbook for next window' };
  }
  const diffDays = Math.max(1, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
  return { badge: `${diffDays} day${diffDays === 1 ? '' : 's'} left`, sub: 'First Contest · Jan 8–11, 2027' };
}

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

function renderInlineCode(text) {
  if (!text || typeof text !== 'string' || !text.includes('`')) return text;
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={i} className="bh-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function BronzeHub({
  problems,
  solvedIds,
  language,
  onLanguageChange,
  onOpenProblem,
}) {
  const [hubState, setHubState] = useState(() => loadHubState());
  const [activeTab, setActiveTab] = useState('journey'); // journey | quiz | complexity | playbook
  const [selectedModuleId, setSelectedModuleId] = useState(
    () => (BRONZE_MODULES.some((m) => m.id === hubState.lastModuleId) ? hubState.lastModuleId : 'time-comp')
  );
  const [moduleSection, setModuleSection] = useState('concepts'); // concepts | pitfalls | quiz | practice
  const [roadmapFilter, setRoadmapFilter] = useState('all'); // all | high | todo
  const [copiedKey, setCopiedKey] = useState('');

  // Complexity Lab state
  const [compN, setCompN] = useState(100000);
  const [compKey, setCompKey] = useState('onlogn');
  const [compLang, setCompLang] = useState(language === 'cpp' || language === 'java' ? language : 'python');

  // Mixed Quiz Arena state
  const [mockQuiz, setMockQuiz] = useState(null); // { modeLabel, questions, index, answers, finished }

  useEffect(() => {
    saveHubState(hubState);
  }, [hubState]);

  useEffect(() => {
    setCompLang(language === 'cpp' || language === 'java' ? language : 'python');
  }, [language]);

  const problemById = useMemo(() => {
    const map = new Map();
    for (const p of problems) map.set(p.id, p);
    return map;
  }, [problems]);

  const allQuestions = useMemo(() => getAllQuizQuestions(), []);

  const bronzeProblems = useMemo(
    () => problems.filter((p) => p.division === 'Bronze'),
    [problems]
  );

  const solvedBronzeCount = useMemo(
    () => bronzeProblems.filter((p) => solvedIds[p.id]).length,
    [bronzeProblems, solvedIds]
  );

  const stats = useMemo(() => {
    const reviewedCount = BRONZE_MODULES.filter((m) => hubState.reviewedModules[m.id]).length;
    let answeredQ = 0;
    let correctQ = 0;
    for (const q of allQuestions) {
      const rec = hubState.quizAnswers[q.id];
      if (rec) {
        answeredQ += 1;
        if (rec.correct) correctQ += 1;
      }
    }
    const masteredModules = BRONZE_MODULES.filter((m) => {
      const ok = m.quiz.filter((q) => hubState.quizAnswers[q.id]?.correct).length;
      return ok === m.quiz.length;
    }).length;
    const quizPct = allQuestions.length ? correctQ / allQuestions.length : 0;
    const revPct = BRONZE_MODULES.length ? reviewedCount / BRONZE_MODULES.length : 0;
    const solvePct = bronzeProblems.length ? solvedBronzeCount / bronzeProblems.length : 0;
    const readiness = Math.round(quizPct * 40 + solvePct * 40 + revPct * 20);
    const tier =
      readiness >= 85
        ? 'Contest Ready'
        : readiness >= 65
          ? 'Silver-Promo Pace'
          : readiness >= 35
            ? 'Building Momentum'
            : 'Getting Started';
    const bestMock = hubState.mockHistory.reduce(
      (best, item) => (item.pct > best ? item.pct : best),
      0
    );
    return {
      reviewedCount,
      answeredQ,
      correctQ,
      totalQ: allQuestions.length,
      masteredModules,
      readiness,
      tier,
      bestMock,
      checklistDone: SPRINT_CHECKLIST.filter((c) => hubState.checklist[c.id]).length,
    };
  }, [hubState, allQuestions, bronzeProblems.length, solvedBronzeCount]);

  const countdown = useMemo(() => getCountdownInfo(), []);

  const currentModIdx = BRONZE_MODULES.findIndex((m) => m.id === selectedModuleId);
  const currentModule = BRONZE_MODULES[currentModIdx >= 0 ? currentModIdx : 0];
  const prevModule = currentModIdx > 0 ? BRONZE_MODULES[currentModIdx - 1] : null;
  const nextModule =
    currentModIdx >= 0 && currentModIdx < BRONZE_MODULES.length - 1
      ? BRONZE_MODULES[currentModIdx + 1]
      : null;

  const selectModule = (moduleId, section = 'concepts') => {
    setSelectedModuleId(moduleId);
    setModuleSection(section);
    setActiveTab('journey');
    setHubState((prev) => ({ ...prev, lastModuleId: moduleId }));
  };

  const handleContinueJourney = () => {
    const nextTodo = BRONZE_MODULES.find((m) => {
      const allCorrect = m.quiz.every((q) => hubState.quizAnswers[q.id]?.correct);
      return !hubState.reviewedModules[m.id] || !allCorrect;
    });
    selectModule(nextTodo ? nextTodo.id : 'bronze-conclusion', 'concepts');
  };

  const toggleReviewed = (moduleId) => {
    setHubState((prev) => ({
      ...prev,
      reviewedModules: {
        ...prev.reviewedModules,
        [moduleId]: !prev.reviewedModules[moduleId],
      },
    }));
  };

  const handleModuleQuizAnswer = (q, choiceIndex) => {
    const correct = choiceIndex === q.answerIndex;
    setHubState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [q.id]: {
          selectedIndex: choiceIndex,
          correct,
          updatedAt: Date.now(),
        },
      },
    }));
  };

  const handleRetryModuleQuiz = (mod, onlyMissed = false) => {
    setHubState((prev) => {
      const next = { ...prev.quizAnswers };
      for (const q of mod.quiz) {
        if (!onlyMissed || !next[q.id]?.correct) {
          delete next[q.id];
        }
      }
      return { ...prev, quizAnswers: next };
    });
  };

  const handleCopySnippet = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((k) => (k === key ? '' : k)), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const toggleChecklist = (id) => {
    setHubState((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [id]: !prev.checklist[id] },
    }));
  };

  const startMockQuiz = (mode) => {
    let pool = [];
    let modeLabel = 'Full Bronze Readiness';
    let count = 10;

    if (mode === 'full') {
      modeLabel = 'Full Bronze Readiness';
      // Pick up to 1 per module first, shuffled
      const firstPick = shuffleArray(BRONZE_MODULES).map(
        (m) => m.quiz[Math.floor(Math.random() * m.quiz.length)]
      );
      pool = firstPick.slice(0, 10).map((q) => {
        const mod = BRONZE_MODULES.find((m) => m.quiz.some((mq) => mq.id === q.id));
        return { ...q, moduleId: mod.id, moduleTitle: mod.shortTitle, frequency: mod.frequency };
      });
    } else if (mode === 'high') {
      modeLabel = 'High-Yield Sprint';
      count = 8;
      pool = shuffleArray(
        allQuestions.filter((q) => q.frequency === 'Very Frequent' || q.frequency === 'Somewhat Frequent')
      ).slice(0, count);
    } else if (mode === 'weak') {
      modeLabel = 'Weak Spots & Remaining';
      count = 10;
      const weak = allQuestions.filter((q) => !hubState.quizAnswers[q.id]?.correct);
      const source = weak.length > 0 ? weak : allQuestions;
      pool = shuffleArray(source).slice(0, Math.min(count, source.length));
    } else if (mode === 'trap') {
      modeLabel = 'Traps & Bug Hunt';
      count = 8;
      pool = shuffleArray(allQuestions.filter((q) => q.difficulty === 'Trap')).slice(0, count);
    }

    setMockQuiz({
      mode,
      modeLabel,
      questions: pool,
      index: 0,
      answers: {},
      finished: false,
    });
    setActiveTab('quiz');
  };

  const answerMockQuestion = (q, choiceIndex) => {
    if (!mockQuiz || mockQuiz.answers[q.id] !== undefined) return;
    const nextAnswers = { ...mockQuiz.answers, [q.id]: choiceIndex };
    const correct = choiceIndex === q.answerIndex;
    setMockQuiz((prev) => (prev ? { ...prev, answers: nextAnswers } : prev));
    // Also sync mastery into global quizAnswers
    setHubState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [q.id]: { selectedIndex: choiceIndex, correct, updatedAt: Date.now() },
      },
    }));
  };

  const advanceMockQuiz = () => {
    if (!mockQuiz) return;
    if (mockQuiz.index + 1 < mockQuiz.questions.length) {
      setMockQuiz((prev) => ({ ...prev, index: prev.index + 1 }));
      return;
    }
    const score = mockQuiz.questions.filter(
      (q) => mockQuiz.answers[q.id] === q.answerIndex
    ).length;
    const total = mockQuiz.questions.length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    setMockQuiz((prev) => ({ ...prev, finished: true }));
    setHubState((prev) => ({
      ...prev,
      mockHistory: [
        {
          id: `${Date.now()}`,
          modeLabel: mockQuiz.modeLabel,
          score,
          total,
          pct,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        },
        ...prev.mockHistory,
      ].slice(0, 8),
    }));
  };

  // Complexity Lab computed values
  const selectedBound = COMPLEXITY_BOUNDS.find((b) => b.key === compKey) || COMPLEXITY_BOUNDS[3];
  const estimatedOps = selectedBound.calc(compN);
  const compVerdict = evaluateComplexity(estimatedOps, compLang);
  const int1DBytes = compN <= 1e9 ? compN * 4 : Infinity;
  const long1DBytes = compN <= 1e9 ? compN * 8 : Infinity;
  const int2DBytes = compN <= 50000 ? compN * compN * 4 : Infinity;

  const moduleQuizStats = useMemo(() => {
    const answered = currentModule.quiz.filter((q) => hubState.quizAnswers[q.id] !== undefined).length;
    const correct = currentModule.quiz.filter((q) => hubState.quizAnswers[q.id]?.correct).length;
    return { answered, correct, total: currentModule.quiz.length };
  }, [currentModule, hubState.quizAnswers]);

  const moduleCodeLang = ['java', 'python', 'cpp'].includes(language) ? language : 'java';
  const currentSnippet = currentModule.codePatterns[moduleCodeLang];

  const moduleProblems = useMemo(
    () =>
      currentModule.arenaProblemIds
        .map((id) => problemById.get(id))
        .filter(Boolean),
    [currentModule, problemById]
  );

  const sliderVal = Math.max(0, Math.min(18, Math.log10(Math.max(1, compN))));

  return (
    <div className="bronze-hub-scroll">
      <div className="bronze-hub-container">
        {/* Hero Banner */}
        <section className="bh-hero">
          <div className="bh-hero-main">
            <div className="bh-hero-eyebrow">
              <span className="bh-pill-bronze">
                <GraduationCap size={13} />
                {CONTEST_INFO.targetProfile}
              </span>
              <span className="bh-pill-countdown">
                <Calendar size={12} />
                <strong>{countdown.badge}</strong> · {countdown.sub}
              </span>
            </div>

            <h1 className="bh-hero-title">USACO Bronze Interactive Hub</h1>
            <p className="bh-hero-sub">
              All 13 official USACO Guide Bronze modules, interactive Java / Python / C++ patterns,{' '}
              <strong>{stats.totalQ} concept &amp; trap quizzes</strong>, a live Big-O lab, and direct links to all{' '}
              <strong>{problems.length} Arena practice problems</strong> — built to clear the{' '}
              <strong>700/1000</strong> Silver promotion bar.
            </p>

            <div className="bh-hero-actions">
              <button
                type="button"
                className="bh-btn-primary"
                onClick={handleContinueJourney}
              >
                <Play size={14} />
                Continue Journey
              </button>
              <button
                type="button"
                className="bh-btn-secondary"
                onClick={() => startMockQuiz('full')}
              >
                <Zap size={14} />
                Take 10-Q Readiness Quiz
              </button>
              <button
                type="button"
                className="bh-btn-ghost"
                onClick={() => setActiveTab('complexity')}
              >
                <Gauge size={14} />
                Complexity Lab
              </button>
              <button
                type="button"
                className="bh-btn-ghost"
                onClick={() => setActiveTab('playbook')}
              >
                <Calendar size={14} />
                Contest Playbook
              </button>
            </div>
          </div>

          <aside className="bh-readiness-card" aria-label="Bronze Readiness Score">
            <div className="bh-readiness-top">
              <div>
                <div className="bh-readiness-label">Bronze Readiness</div>
                <div className="bh-readiness-tier">{stats.tier}</div>
              </div>
              <div className="bh-readiness-score">{stats.readiness}%</div>
            </div>
            <div className="bh-progress-track">
              <div
                className="bh-progress-fill"
                style={{ width: `${stats.readiness}%` }}
              />
            </div>
            <div className="bh-stats-grid">
              <div className="bh-stat-tile">
                <span className="bh-stat-val">
                  {stats.masteredModules}/{BRONZE_MODULES.length}
                </span>
                <span className="bh-stat-lbl">Modules Mastered</span>
              </div>
              <div className="bh-stat-tile">
                <span className="bh-stat-val">
                  {stats.correctQ}/{stats.totalQ}
                </span>
                <span className="bh-stat-lbl">Quiz Points</span>
              </div>
              <div className="bh-stat-tile">
                <span className="bh-stat-val">
                  {solvedBronzeCount}/{bronzeProblems.length}
                </span>
                <span className="bh-stat-lbl">Bronze Solved</span>
              </div>
              <div className="bh-stat-tile">
                <span className="bh-stat-val">
                  {hubState.mockHistory.length > 0 ? `${stats.bestMock}%` : '—'}
                </span>
                <span className="bh-stat-lbl">Best Mock</span>
              </div>
            </div>
          </aside>
        </section>

        {/* Sub-navigation Tabs */}
        <nav className="bh-tabs" role="tablist" aria-label="Bronze Hub sections">
          {[
            { id: 'journey', label: 'Learning Journey', icon: BookOpen, badge: `${stats.reviewedCount}/${BRONZE_MODULES.length}` },
            { id: 'quiz', label: 'Quiz Arena', icon: Trophy, badge: `${stats.totalQ} Qs` },
            { id: 'complexity', label: 'Complexity Lab', icon: Gauge, badge: 'Tool' },
            { id: 'playbook', label: 'Contest Playbook', icon: Calendar, badge: `${stats.checklistDone}/${SPRINT_CHECKLIST.length}` },
          ].map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={`bh-tab-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={15} />
              <span>{label}</span>
              <span className="bh-tab-chip">{badge}</span>
            </button>
          ))}
        </nav>

        {/* ========================= TAB 1: LEARNING JOURNEY ========================= */}
        {activeTab === 'journey' && (
          <div className="bh-journey-grid">
            {/* Left Roadmap Sidebar */}
            <aside className="bh-roadmap">
              <div className="bh-roadmap-header">
                <span className="bh-roadmap-title">Bronze Roadmap</span>
                <div className="bh-filter-pills">
                  {[
                    { key: 'all', label: 'All' },
                    { key: 'high', label: 'High-Yield' },
                    { key: 'todo', label: 'To Do' },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      className={`bh-mini-pill ${roadmapFilter === f.key ? 'active' : ''}`}
                      onClick={() => setRoadmapFilter(f.key)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bh-roadmap-body">
                {BRONZE_PHASES.map((phase) => {
                  const mods = BRONZE_MODULES.filter((m) => {
                    if (m.phaseId !== phase.id) return false;
                    if (roadmapFilter === 'high') {
                      return m.frequencyTone === 'high' || m.frequencyTone === 'medium';
                    }
                    if (roadmapFilter === 'todo') {
                      const mastered = m.quiz.every((q) => hubState.quizAnswers[q.id]?.correct);
                      return !hubState.reviewedModules[m.id] || !mastered;
                    }
                    return true;
                  });
                  if (mods.length === 0) return null;
                  return (
                    <div key={phase.id} className="bh-phase-block">
                      <div className="bh-phase-heading">
                        <span className="bh-phase-num">Phase {phase.number}</span>
                        <span>{phase.title}</span>
                      </div>
                      <div className="bh-phase-list">
                        {mods.map((m) => {
                          const ok = m.quiz.filter((q) => hubState.quizAnswers[q.id]?.correct).length;
                          const total = m.quiz.length;
                          const mastered = ok === total;
                          const reviewed = Boolean(hubState.reviewedModules[m.id]);
                          const active = m.id === currentModule.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              className={`bh-roadmap-item ${active ? 'active' : ''}`}
                              onClick={() => selectModule(m.id, moduleSection)}
                            >
                              <span className="bh-rm-status">
                                {mastered ? (
                                  <CheckCircle2 size={15} className="bh-icon-ac" />
                                ) : reviewed ? (
                                  <CheckCircle2 size={15} className="bh-icon-accent" />
                                ) : (
                                  <Circle size={15} className="bh-icon-muted" />
                                )}
                              </span>
                              <span className="bh-rm-main">
                                <span className="bh-rm-name">
                                  {m.order}. {m.shortTitle}
                                </span>
                                <span className="bh-rm-meta">
                                  <span className={`bh-freq-tag freq-${m.frequencyTone}`}>
                                    {m.frequency}
                                  </span>
                                  <span className={`bh-rm-score ${mastered ? 'done' : ''}`}>
                                    {ok}/{total} Q
                                  </span>
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Right Module Reader */}
            <article className="bh-module-card">
              <div className="bh-module-head">
                <div>
                  <div className="bh-mod-meta-row">
                    <span className="bh-phase-crumb">
                      Module {currentModule.order} of {BRONZE_MODULES.length}
                    </span>
                    <span className={`bh-freq-tag freq-${currentModule.frequencyTone}`}>
                      {currentModule.frequency}
                    </span>
                    <span className="bh-mod-time">~{currentModule.estimatedMinutes} min</span>
                  </div>
                  <h2 className="bh-mod-title">{currentModule.title}</h2>
                  <p className="bh-mod-summary">{currentModule.summary}</p>
                </div>

                <div className="bh-mod-head-actions">
                  <button
                    type="button"
                    className={`bh-review-toggle ${hubState.reviewedModules[currentModule.id] ? 'checked' : ''}`}
                    onClick={() => toggleReviewed(currentModule.id)}
                  >
                    {hubState.reviewedModules[currentModule.id] ? (
                      <>
                        <CheckCircle2 size={15} />
                        Reviewed
                      </>
                    ) : (
                      <>
                        <Circle size={15} />
                        Mark Reviewed
                      </>
                    )}
                  </button>
                  <a
                    href={currentModule.guideUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bh-link-chip"
                  >
                    USACO Guide <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="bh-eastlake-tip">
                <Sparkles size={16} className="bh-tip-icon" />
                <div>
                  <strong>Eastlake HS Coaching Tip:</strong> {renderInlineCode(currentModule.eastlakeTip)}
                </div>
              </div>

              {/* Module inner sub-tabs */}
              <div className="bh-mod-subtabs">
                {[
                  { key: 'concepts', label: 'Concepts & Patterns', icon: Layers },
                  { key: 'pitfalls', label: `Pitfalls (${currentModule.pitfalls.length})`, icon: AlertTriangle },
                  {
                    key: 'quiz',
                    label: `Quiz (${moduleQuizStats.correct}/${moduleQuizStats.total})`,
                    icon: Target,
                    highlight: moduleQuizStats.correct === moduleQuizStats.total,
                  },
                  { key: 'practice', label: `Practice (${moduleProblems.length})`, icon: Code2 },
                ].map(({ key, label, icon: Icon, highlight }) => (
                  <button
                    key={key}
                    type="button"
                    className={`bh-subtab-btn ${moduleSection === key ? 'active' : ''} ${highlight ? 'done' : ''}`}
                    onClick={() => setModuleSection(key)}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Sub-tab: Concepts & Patterns */}
              {moduleSection === 'concepts' && (
                <div className="bh-mod-section">
                  <div className="bh-concepts-grid">
                    {currentModule.keyConcepts.map((c, idx) => (
                      <div key={idx} className="bh-concept-card">
                        <div className="bh-concept-index">0{idx + 1}</div>
                        <h3 className="bh-concept-title">{c.title}</h3>
                        <p className="bh-concept-body">{renderInlineCode(c.detail)}</p>
                        {c.formula && <code className="bh-concept-formula">{c.formula}</code>}
                      </div>
                    ))}
                  </div>

                  <div className="bh-code-block-card">
                    <div className="bh-code-bar">
                      <span className="bh-code-label">{currentSnippet.label}</span>
                      <div className="bh-code-controls">
                        <div className="bh-lang-switch" role="group" aria-label="Pattern language">
                          {[
                            { key: 'java', label: 'Java' },
                            { key: 'python', label: 'Python' },
                            { key: 'cpp', label: 'C++' },
                          ].map((l) => (
                            <button
                              key={l.key}
                              type="button"
                              className={`bh-lang-btn ${moduleCodeLang === l.key ? 'active' : ''}`}
                              onClick={() => onLanguageChange && onLanguageChange(l.key)}
                            >
                              {l.label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="bh-copy-btn"
                          onClick={() =>
                            handleCopySnippet(currentSnippet.code, `${currentModule.id}:${moduleCodeLang}`)
                          }
                        >
                          {copiedKey === `${currentModule.id}:${moduleCodeLang}` ? (
                            <>
                              <Check size={13} /> Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} /> Copy
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <pre className="bh-code-pre">
                      <code>{currentSnippet.code}</code>
                    </pre>
                  </div>

                  <div className="bh-inline-cta">
                    <span>Ready to check your understanding?</span>
                    <button
                      type="button"
                      className="bh-btn-primary compact"
                      onClick={() => setModuleSection('quiz')}
                    >
                      Take {currentModule.shortTitle} Quiz ({currentModule.quiz.length} Qs)
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* Sub-tab: Pitfalls */}
              {moduleSection === 'pitfalls' && (
                <div className="bh-mod-section">
                  <div className="bh-pitfalls-list">
                    {currentModule.pitfalls.map((p, idx) => (
                      <div key={idx} className="bh-pitfall-card">
                        <div className="bh-pitfall-icon">
                          <AlertTriangle size={17} />
                        </div>
                        <div>
                          <h3 className="bh-pitfall-title">{p.title}</h3>
                          <p className="bh-pitfall-fix">
                            <strong>Fix:</strong> {renderInlineCode(p.fix)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bh-inline-cta">
                    <span>Now spot these traps in action:</span>
                    <button
                      type="button"
                      className="bh-btn-primary compact"
                      onClick={() => setModuleSection('quiz')}
                    >
                      Jump to Module Quiz <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* Sub-tab: Module Quiz */}
              {moduleSection === 'quiz' && (
                <div className="bh-mod-section">
                  <div className="bh-quiz-status-bar">
                    <div>
                      <strong>
                        Score: {moduleQuizStats.correct} / {moduleQuizStats.total}
                      </strong>
                      <span className="bh-muted">
                        {' '}
                        · {moduleQuizStats.answered} of {moduleQuizStats.total} answered
                      </span>
                    </div>
                    <div className="bh-quiz-bar-actions">
                      {moduleQuizStats.answered > moduleQuizStats.correct && (
                        <button
                          type="button"
                          className="bh-btn-ghost compact"
                          onClick={() => handleRetryModuleQuiz(currentModule, true)}
                        >
                          <RotateCcw size={13} /> Retry Missed
                        </button>
                      )}
                      {moduleQuizStats.answered > 0 && (
                        <button
                          type="button"
                          className="bh-btn-ghost compact"
                          onClick={() => handleRetryModuleQuiz(currentModule, false)}
                        >
                          Reset Quiz
                        </button>
                      )}
                    </div>
                  </div>

                  {moduleQuizStats.correct === moduleQuizStats.total && (
                    <div className="bh-mastery-banner">
                      <Award size={18} />
                      <span>
                        <strong>Module Mastered!</strong> You nailed every concept check in{' '}
                        {currentModule.shortTitle}. Jump to Arena Practice or advance to the next module.
                      </span>
                    </div>
                  )}

                  <div className="bh-quiz-list">
                    {currentModule.quiz.map((q, qIdx) => {
                      const rec = hubState.quizAnswers[q.id];
                      const answered = rec !== undefined;
                      return (
                        <div key={q.id} className="bh-q-card">
                          <div className="bh-q-head">
                            <span className="bh-q-num">Q{qIdx + 1}</span>
                            <span className={`bh-diff-pill diff-${q.difficulty.toLowerCase()}`}>
                              {q.difficulty}
                            </span>
                            {answered && (
                              <span className={`bh-q-verdict ${rec.correct ? 'ok' : 'bad'}`}>
                                {rec.correct ? 'Correct' : 'Try Again'}
                              </span>
                            )}
                          </div>
                          <p className="bh-q-text">{renderInlineCode(q.question)}</p>
                          {q.code && (
                            <pre className="bh-q-code">
                              <code>{q.code}</code>
                            </pre>
                          )}
                          <div className="bh-choices-grid">
                            {q.choices.map((choice, cIdx) => {
                              let cls = 'bh-choice-btn';
                              if (answered) {
                                if (cIdx === q.answerIndex) cls += ' correct';
                                else if (cIdx === rec.selectedIndex && !rec.correct) cls += ' wrong';
                                else cls += ' dimmed';
                              }
                              return (
                                <button
                                  key={cIdx}
                                  type="button"
                                  className={cls}
                                  onClick={() => handleModuleQuizAnswer(q, cIdx)}
                                >
                                  <span className="bh-choice-letter">{CHOICE_LETTERS[cIdx]}</span>
                                  <span className="bh-choice-text">{renderInlineCode(choice)}</span>
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div className={`bh-explain-box ${rec.correct ? 'ok' : 'bad'}`}>
                              <strong>{rec.correct ? 'Why it works:' : 'Explanation:'}</strong>{' '}
                              {renderInlineCode(q.explanation)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sub-tab: Arena Practice */}
              {moduleSection === 'practice' && (
                <div className="bh-mod-section">
                  <div className="bh-practice-grid">
                    {moduleProblems.map((prob) => {
                      const solved = Boolean(solvedIds[prob.id]);
                      return (
                        <div key={prob.id} className={`bh-prob-card ${solved ? 'solved' : ''}`}>
                          <div className="bh-prob-top">
                            <span className="bh-prob-order">#{prob.order}</span>
                            <span
                              className={`division-badge division-${(prob.division || 'Bronze').toLowerCase()}`}
                            >
                              {prob.division}
                            </span>
                            {prob.track === 'modern-bronze' && (
                              <span className="bh-modern-chip">2024–26 Prep</span>
                            )}
                            {solved && (
                              <span className="bh-solved-mini">
                                <CheckCircle2 size={13} /> Solved
                              </span>
                            )}
                          </div>
                          <h3 className="bh-prob-title">{prob.title}</h3>
                          <p className="bh-prob-meta">
                            {prob.contest} · {prob.testCount} official tests
                          </p>
                          <button
                            type="button"
                            className="bh-btn-primary compact"
                            onClick={() => onOpenProblem(prob.id)}
                          >
                            {solved ? 'Review Solution in Arena' : 'Solve in Arena'}
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {currentModule.id === 'bronze-conclusion' && (
                    <div className="bh-bonus-bridge">
                      <h3 className="bh-bonus-title">
                        Optional Prefix Sums &amp; Flood Fill Extras (All 61 Arena Problems)
                      </h3>
                      <div className="bh-practice-grid">
                        {BONUS_BRIDGE_PROBLEM_IDS.map(({ id, label }) => {
                          const prob = problemById.get(id);
                          if (!prob) return null;
                          const solved = Boolean(solvedIds[prob.id]);
                          return (
                            <div key={id} className={`bh-prob-card ${solved ? 'solved' : ''}`}>
                              <div className="bh-prob-top">
                                <span className="bh-prob-order">#{prob.order}</span>
                                <span
                                  className={`division-badge division-${(prob.division || 'Silver').toLowerCase()}`}
                                >
                                  {prob.division}
                                </span>
                                <span className="bh-modern-chip">{label}</span>
                              </div>
                              <h3 className="bh-prob-title">{prob.title}</h3>
                              <p className="bh-prob-meta">
                                {prob.contest} · {prob.testCount} tests
                              </p>
                              <button
                                type="button"
                                className="bh-btn-secondary compact"
                                onClick={() => onOpenProblem(prob.id)}
                              >
                                {solved ? 'Revisit in Arena' : 'Try Bridge Problem'}
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Footer Prev/Next */}
              <footer className="bh-module-footer">
                <button
                  type="button"
                  className="bh-btn-ghost compact"
                  disabled={!prevModule}
                  onClick={() => prevModule && selectModule(prevModule.id, 'concepts')}
                >
                  <ArrowLeft size={14} />
                  {prevModule ? prevModule.shortTitle : 'Start'}
                </button>
                <button
                  type="button"
                  className="bh-btn-primary compact"
                  onClick={() =>
                    nextModule
                      ? selectModule(nextModule.id, 'concepts')
                      : startMockQuiz('full')
                  }
                >
                  {nextModule ? `Next: ${nextModule.shortTitle}` : 'Take Readiness Exam'}
                  <ArrowRight size={14} />
                </button>
              </footer>
            </article>
          </div>
        )}

        {/* ========================= TAB 2: QUIZ ARENA ========================= */}
        {activeTab === 'quiz' && (
          <div className="bh-quiz-arena">
            {!mockQuiz ? (
              <>
                <div className="bh-mode-grid">
                  {[
                    {
                      key: 'full',
                      icon: Trophy,
                      title: 'Full Bronze Readiness Exam',
                      desc: '10 balanced questions sampled across all 4 phases. Target 7/10+ (700/1000 Silver Promo Pace!).',
                      tag: '10 Qs · Balanced',
                    },
                    {
                      key: 'high',
                      icon: Flame,
                      title: 'High-Yield Sprint',
                      desc: 'Drill only the Very Frequent & Somewhat Frequent topics: Complete Search, Greedy, Ad Hoc, Simulation, Sets/Maps.',
                      tag: '8 Qs · Highest ROI',
                    },
                    {
                      key: 'weak',
                      icon: Target,
                      title: 'Weak Spots & Unmastered',
                      desc: 'Automatically prioritizes questions you missed or haven’t answered yet to close gaps fast.',
                      tag: 'Up to 10 Qs · Adaptive',
                    },
                    {
                      key: 'trap',
                      icon: ShieldAlert,
                      title: 'Traps & Bug Hunt',
                      desc: 'Spot classic Bronze bugs: 32-bit overflow, Arrays.sort(int[]), negative modulo, sqrt truncation & strict <.',
                      tag: '8 Qs · Debugging',
                    },
                  ].map(({ key, icon: Icon, title, desc, tag }) => (
                    <div key={key} className="bh-mode-card">
                      <div className="bh-mode-top">
                        <span className="bh-mode-icon">
                          <Icon size={18} />
                        </span>
                        <span className="bh-tab-chip">{tag}</span>
                      </div>
                      <h3 className="bh-mode-title">{title}</h3>
                      <p className="bh-mode-desc">{desc}</p>
                      <button
                        type="button"
                        className="bh-btn-primary compact"
                        onClick={() => startMockQuiz(key)}
                      >
                        <Play size={13} /> Start Drill
                      </button>
                    </div>
                  ))}
                </div>

                {hubState.mockHistory.length > 0 && (
                  <section className="bh-panel-card">
                    <h3 className="bh-section-h3">Recent Readiness Attempts</h3>
                    <div className="bh-history-list">
                      {hubState.mockHistory.map((h) => (
                        <div key={h.id} className="bh-history-row">
                          <span className="bh-h-mode">{h.modeLabel}</span>
                          <span className="bh-h-date">{h.date}</span>
                          <span
                            className={`bh-h-score ${h.pct >= 70 ? 'ok' : 'warn'}`}
                          >
                            {h.score}/{h.total} ({Math.round((h.score / h.total) * 1000)}/1000)
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : !mockQuiz.finished ? (
              (() => {
                const q = mockQuiz.questions[mockQuiz.index];
                const chosen = mockQuiz.answers[q.id];
                const answered = chosen !== undefined;
                const correct = chosen === q.answerIndex;
                const pct = Math.round(((mockQuiz.index + (answered ? 1 : 0)) / mockQuiz.questions.length) * 100);
                return (
                  <div className="bh-mock-runner">
                    <div className="bh-mock-top">
                      <div>
                        <span className="bh-phase-crumb">{mockQuiz.modeLabel}</span>
                        <h2 className="bh-mock-count">
                          Question {mockQuiz.index + 1} of {mockQuiz.questions.length}
                        </h2>
                      </div>
                      <button
                        type="button"
                        className="bh-btn-ghost compact"
                        onClick={() => setMockQuiz(null)}
                      >
                        Exit Quiz
                      </button>
                    </div>
                    <div className="bh-progress-track">
                      <div className="bh-progress-fill" style={{ width: `${pct}%` }} />
                    </div>

                    <div className="bh-q-card elevated">
                      <div className="bh-q-head">
                        <span className="bh-tab-chip">{q.moduleTitle}</span>
                        <span className={`bh-diff-pill diff-${q.difficulty.toLowerCase()}`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <p className="bh-q-text lg">{renderInlineCode(q.question)}</p>
                      {q.code && (
                        <pre className="bh-q-code">
                          <code>{q.code}</code>
                        </pre>
                      )}
                      <div className="bh-choices-grid">
                        {q.choices.map((choice, cIdx) => {
                          let cls = 'bh-choice-btn';
                          if (answered) {
                            if (cIdx === q.answerIndex) cls += ' correct';
                            else if (cIdx === chosen && !correct) cls += ' wrong';
                            else cls += ' dimmed';
                          }
                          return (
                            <button
                              key={cIdx}
                              type="button"
                              className={cls}
                              onClick={() => answerMockQuestion(q, cIdx)}
                            >
                              <span className="bh-choice-letter">{CHOICE_LETTERS[cIdx]}</span>
                              <span className="bh-choice-text">{renderInlineCode(choice)}</span>
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`bh-explain-box ${correct ? 'ok' : 'bad'}`}>
                          <strong>{correct ? 'Correct!' : 'Not quite —'}</strong> {renderInlineCode(q.explanation)}
                        </div>
                      )}
                      <div className="bh-mock-next-row">
                        <button
                          type="button"
                          className="bh-btn-primary"
                          disabled={!answered}
                          onClick={advanceMockQuiz}
                        >
                          {mockQuiz.index + 1 === mockQuiz.questions.length
                            ? 'View Score Report'
                            : 'Next Question'}
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              (() => {
                const score = mockQuiz.questions.filter(
                  (q) => mockQuiz.answers[q.id] === q.answerIndex
                ).length;
                const total = mockQuiz.questions.length;
                const scaled = Math.round((score / total) * 1000);
                const promoBadge =
                  scaled === 1000
                    ? '1000/1000 · Instant In-Contest Promotion!'
                    : scaled >= 700
                      ? `${scaled}/1000 · Silver Promotion Pace!`
                      : `${scaled}/1000 · Review missed modules to cross 700!`;
                return (
                  <div className="bh-mock-summary">
                    <div className={`bh-summary-banner ${scaled >= 700 ? 'ok' : 'warn'}`}>
                      <Trophy size={26} />
                      <div>
                        <div className="bh-summary-eyebrow">{mockQuiz.modeLabel}</div>
                        <h2 className="bh-summary-score">
                          {score} / {total} Correct
                        </h2>
                        <p className="bh-summary-sub">{promoBadge}</p>
                      </div>
                      <div className="bh-summary-actions">
                        <button
                          type="button"
                          className="bh-btn-primary compact"
                          onClick={() => startMockQuiz(mockQuiz.mode)}
                        >
                          <RotateCcw size={13} /> Retake
                        </button>
                        <button
                          type="button"
                          className="bh-btn-secondary compact"
                          onClick={() => setMockQuiz(null)}
                        >
                          All Modes
                        </button>
                      </div>
                    </div>

                    <div className="bh-review-list">
                      {mockQuiz.questions.map((q, idx) => {
                        const ok = mockQuiz.answers[q.id] === q.answerIndex;
                        return (
                          <div key={q.id} className="bh-review-row">
                            <span className={`bh-review-dot ${ok ? 'ok' : 'bad'}`}>
                              {ok ? <Check size={14} /> : '!'}
                            </span>
                            <div className="bh-review-main">
                              <div className="bh-review-q">
                                <strong>Q{idx + 1}.</strong> {renderInlineCode(q.question)}
                              </div>
                              <div className="bh-review-exp">
                                <strong>Answer:</strong> {renderInlineCode(q.choices[q.answerIndex])} — {renderInlineCode(q.explanation)}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="bh-btn-ghost compact"
                              onClick={() => selectModule(q.moduleId, 'concepts')}
                            >
                              Study {q.moduleTitle}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* ========================= TAB 3: COMPLEXITY LAB ========================= */}
        {activeTab === 'complexity' && (
          <div className="bh-lab-grid">
            <section className="bh-panel-card">
              <div className="bh-lab-head">
                <div>
                  <h2 className="bh-section-h2">Big-O Constraint Checker</h2>
                  <p className="bh-muted">
                    Test whether your idea passes USACO’s real time limits (2s C++ · 4s Java &amp; Python) and 256 MB memory cap.
                  </p>
                </div>
              </div>

              <div className="bh-control-block">
                <label className="bh-control-label">
                  Input Size <strong>N = {formatCompactN(compN)}</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={18}
                  step={0.1}
                  value={sliderVal}
                  onChange={(e) => setCompN(Math.max(1, Math.round(10 ** Number(e.target.value))))}
                  className="bh-slider"
                  aria-label="Input size N (log scale)"
                />
                <div className="bh-presets-row">
                  {COMPLEXITY_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className={`bh-mini-pill ${compN === p.n ? 'active' : ''}`}
                      onClick={() => setCompN(p.n)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bh-control-block">
                <label className="bh-control-label">Candidate Complexity</label>
                <div className="bh-comp-buttons">
                  {COMPLEXITY_BOUNDS.map((b) => (
                    <button
                      key={b.key}
                      type="button"
                      className={`bh-comp-chip ${compKey === b.key ? 'active' : ''}`}
                      onClick={() => setCompKey(b.key)}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bh-control-block">
                <label className="bh-control-label">Language (USACO Limits)</label>
                <div className="bh-lang-switch lg">
                  {[
                    { key: 'java', label: 'Java · 4s' },
                    { key: 'python', label: 'Python 3 · 4s' },
                    { key: 'cpp', label: 'C++17 · 2s' },
                  ].map((l) => (
                    <button
                      key={l.key}
                      type="button"
                      className={`bh-lang-btn ${compLang === l.key ? 'active' : ''}`}
                      onClick={() => setCompLang(l.key)}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`bh-verdict-box tone-${compVerdict.tone}`}>
                <div className="bh-verdict-top">
                  <span className="bh-verdict-badge">{compVerdict.verdict}</span>
                  <span className="bh-verdict-ops">{formatOps(estimatedOps)}</span>
                </div>
                <p className="bh-verdict-note">
                  <strong>{selectedBound.label}</strong> ({selectedBound.desc}) at N ={' '}
                  {formatCompactN(compN)}. {compVerdict.note}
                </p>
              </div>

              <div className="bh-mem-grid">
                {[
                  { label: 'int[N] (4 bytes)', bytes: int1DBytes },
                  { label: 'long[N] (8 bytes)', bytes: long1DBytes },
                  { label: 'int[N][N] (2D grid)', bytes: int2DBytes },
                ].map((m) => {
                  const ok = Number.isFinite(m.bytes) && m.bytes <= 200 * 1024 * 1024;
                  const mle = !Number.isFinite(m.bytes) || m.bytes > 256 * 1024 * 1024;
                  return (
                    <div key={m.label} className={`bh-mem-tile ${mle ? 'bad' : ok ? 'ok' : 'warn'}`}>
                      <span className="bh-mem-lbl">{m.label}</span>
                      <span className="bh-mem-val">
                        {Number.isFinite(m.bytes) ? formatMemory(m.bytes) : '>> 256 MB'}
                      </span>
                      <span className="bh-mem-status">
                        {mle ? 'MLE!' : ok ? 'Fits easily' : 'Tight'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bh-panel-card">
              <h2 className="bh-section-h2">USACO Guide Bounds Table</h2>
              <p className="bh-muted">
                Rows highlighted in green are typically safe at N = {formatCompactN(compN)} (~10⁸ ops/s rule of thumb).
              </p>
              <div className="bh-bounds-table">
                <div className="bh-bounds-row head">
                  <span>Max N</span>
                  <span>Complexity</span>
                  <span>Typical Bronze Pattern</span>
                </div>
                {COMPLEXITY_BOUNDS.map((b) => {
                  const fits = evaluateComplexity(b.calc(compN), compLang).tone === 'ac';
                  return (
                    <button
                      key={b.key}
                      type="button"
                      className={`bh-bounds-row ${fits ? 'fits' : ''} ${compKey === b.key ? 'selected' : ''}`}
                      onClick={() => setCompKey(b.key)}
                    >
                      <span className="mono">{b.maxN >= 1e18 ? '≤ 10¹⁸' : `≤ ${formatCompactN(b.maxN)}`}</span>
                      <span className="mono strong">{b.label}</span>
                      <span>{b.desc}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ========================= TAB 4: CONTEST PLAYBOOK ========================= */}
        {activeTab === 'playbook' && (
          <div className="bh-playbook-stack">
            {/* Schedule + Cutoffs */}
            <div className="bh-two-col">
              <section className="bh-panel-card">
                <h2 className="bh-section-h2">Official {CONTEST_INFO.season} Schedule</h2>
                <p className="bh-muted">{CONTEST_INFO.formatSummary} · 256 MB memory limit.</p>
                <div className="bh-schedule-list">
                  {CONTEST_INFO.schedule.map((s) => (
                    <div key={s.name} className={`bh-sched-row ${s.status === 'next' ? 'next' : ''}`}>
                      <div>
                        <div className="bh-sched-name">
                          {s.name}
                          {s.status === 'next' && <span className="bh-next-badge">NEXT UP</span>}
                        </div>
                        <div className="bh-sched-note">{s.note}</div>
                      </div>
                      <div className="bh-sched-right">
                        <strong>{s.dates}</strong>
                        <span>{s.window}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bh-panel-card">
                <h2 className="bh-section-h2">Recent Bronze → Silver Cutoffs</h2>
                <p className="bh-muted">
                  A perfect 1000/1000 gives instant in-contest promotion with a fresh clock for Silver in the same weekend!
                </p>
                <div className="bh-cutoffs">
                  {CONTEST_INFO.recentCutoffs.map((c) => (
                    <div key={c.contest} className="bh-cutoff-row">
                      <span className="bh-cutoff-name">{c.contest}</span>
                      <div className="bh-cutoff-bar">
                        <div
                          className="bh-cutoff-fill"
                          style={{ width: `${(c.cutoff / c.total) * 100}%` }}
                        />
                      </div>
                      <span className="bh-cutoff-val mono">
                        {c.cutoff}/{c.total}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="bh-io-reminder">
                  <strong>I/O Rule Reminder:</strong> Pre-Dec 2020 problems use file I/O (<code>cow.in</code> / <code>cow.out</code>).{' '}
                  <strong>All Dec 2020+ contests use stdin / stdout</strong> — always include a trailing newline!
                </div>
              </section>
            </div>

            {/* 8-Day Sprint Plan */}
            <section className="bh-panel-card">
              <h2 className="bh-section-h2">8-Day Pre-Contest Sprint Plan (Dec 31 → Jan 7)</h2>
              <p className="bh-muted">
                Click any module or problem below to jump straight into it before the Jan 8–11 First Contest.
              </p>
              <div className="bh-sprint-grid">
                {SPRINT_PLAN.map((d) => (
                  <div key={d.day} className="bh-sprint-card">
                    <div className="bh-sprint-day">{d.day}</div>
                    <h3 className="bh-sprint-focus">{d.focus}</h3>
                    <p className="bh-sprint-goal">{d.goal}</p>
                    <div className="bh-sprint-links">
                      {d.moduleIds.map((mid) => {
                        const mod = BRONZE_MODULES.find((m) => m.id === mid);
                        if (!mod) return null;
                        return (
                          <button
                            key={mid}
                            type="button"
                            className="bh-mini-pill active"
                            onClick={() => selectModule(mid, 'concepts')}
                          >
                            {mod.shortTitle}
                          </button>
                        );
                      })}
                      {d.problemIds.map((pid) => {
                        const p = problemById.get(pid);
                        if (!p) return null;
                        const solved = Boolean(solvedIds[pid]);
                        return (
                          <button
                            key={pid}
                            type="button"
                            className={`bh-mini-pill ${solved ? 'solved' : ''}`}
                            onClick={() => onOpenProblem(pid)}
                          >
                            {solved ? '✓ ' : ''}#{p.order} {p.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Checklist + Grading Codes */}
            <div className="bh-two-col">
              <section className="bh-panel-card">
                <div className="bh-check-head">
                  <h2 className="bh-section-h2">
                    Contest Readiness Checklist ({stats.checklistDone}/{SPRINT_CHECKLIST.length})
                  </h2>
                  {stats.checklistDone > 0 && (
                    <button
                      type="button"
                      className="bh-btn-ghost compact"
                      onClick={() => setHubState((prev) => ({ ...prev, checklist: {} }))}
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="bh-checklist">
                  {SPRINT_CHECKLIST.map((item) => {
                    const checked = Boolean(hubState.checklist[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`bh-check-row ${checked ? 'checked' : ''}`}
                        onClick={() => toggleChecklist(item.id)}
                      >
                        <span className="bh-check-box">
                          {checked ? <Check size={13} /> : null}
                        </span>
                        <span className="bh-check-text">
                          <span className="bh-check-group">{item.group}</span>
                          {item.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="bh-panel-card">
                <h2 className="bh-section-h2">USACO Grading Codes</h2>
                <div className="bh-grades-grid">
                  {CONTEST_INFO.gradingCodes.map((g) => (
                    <div key={g.code} className={`bh-grade-card tone-${g.tone}`}>
                      <span className="bh-grade-symbol mono">{g.code}</span>
                      <div>
                        <strong>{g.label}</strong>
                        <p>{g.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Language Showdown */}
            <section className="bh-panel-card">
              <h2 className="bh-section-h2">Choosing Your Language (Eastlake HS Context)</h2>
              <div className="bh-lang-cards">
                {CONTEST_INFO.languageGuide.map((l) => (
                  <div
                    key={l.key}
                    className={`bh-lang-card ${l.key === 'java' ? 'featured' : ''}`}
                  >
                    <div className="bh-lang-card-head">
                      <strong>{l.name}</strong>
                      <span className="bh-tab-chip">{l.limit}</span>
                    </div>
                    <div className="bh-lang-fit">{l.eastlakeFit}</div>
                    <p className="bh-lang-share">{l.share}</p>
                    <p className="bh-lang-text">
                      <strong>Strengths:</strong> {l.pros}
                    </p>
                    <p className="bh-lang-text">
                      <strong>Watch-outs:</strong> {l.watchOuts}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Integrity & Official Links */}
            <div className="bh-two-col">
              <section className="bh-panel-card bh-integrity-card">
                <h2 className="bh-section-h2">
                  <ShieldAlert size={18} /> Academic Integrity Rules
                </h2>
                <ul className="bh-rules-list">
                  {CONTEST_INFO.integrityRules.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </section>

              <section className="bh-panel-card">
                <h2 className="bh-section-h2">Official Prep Resources</h2>
                <div className="bh-links-list">
                  {CONTEST_INFO.verifiedLinks.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="bh-res-link"
                    >
                      <span>{lk.label}</span>
                      <span className="bh-res-right">
                        <span className="bh-tab-chip">{lk.tag}</span>
                        <ExternalLink size={13} />
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
