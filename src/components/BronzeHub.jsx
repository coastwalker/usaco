import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bug,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Flame,
  Gauge,
  GraduationCap,
  Layers,
  Lightbulb,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BONUS_BRIDGE_PROBLEM_IDS,
  BRONZE_MODULES,
  BRONZE_PHASES,
  COMPLEXITY_BOUNDS,
  COMPLEXITY_PRESETS,
  CONTEST_INFO,
  PYTHON_PLAYBOOK,
  SPRINT_CHECKLIST,
  SPRINT_PLAN,
  STARTER_LADDER_IDS,
  getAllQuizQuestions,
} from '../data/bronzeCurriculum.js';

const HUB_STORAGE_KEY = 'usaco-arena:v2:bronzeHub';

const DEFAULT_STATE = {
  reviewedModules: {},
  quizAnswers: {},
  mockHistory: [],
  checklist: {},
  sprintDone: {},
  flashcardsGotIt: {},
  lastModuleId: 'start-here',
};

function loadHubState() {
  try {
    const raw = localStorage.getItem(HUB_STORAGE_KEY);
    if (!raw) {
      // Carry over v1 progress gently if present
      const v1 = localStorage.getItem('usaco-arena:v1:bronzeHub');
      if (v1) {
        const parsedV1 = JSON.parse(v1);
        return {
          ...DEFAULT_STATE,
          reviewedModules: parsedV1?.reviewedModules || {},
          quizAnswers: parsedV1?.quizAnswers || {},
          mockHistory: Array.isArray(parsedV1?.mockHistory) ? parsedV1.mockHistory.slice(0, 8) : [],
          checklist: parsedV1?.checklist || {},
          lastModuleId: 'start-here',
        };
      }
      return DEFAULT_STATE;
    }
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      reviewedModules: parsed?.reviewedModules || {},
      quizAnswers: parsed?.quizAnswers || {},
      mockHistory: Array.isArray(parsed?.mockHistory) ? parsed.mockHistory.slice(0, 8) : [],
      checklist: parsed?.checklist || {},
      sprintDone: parsed?.sprintDone || {},
      flashcardsGotIt: parsed?.flashcardsGotIt || {},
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

// Safely renders inline `code`, **bold**, and *italic* without raw markdown characters
function renderRichText(text) {
  if (!text || typeof text !== 'string') return text;
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <code key={i} className="bh-inline-code">
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return <strong key={i}>{tok.slice(2, -2)}</strong>;
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return <em key={i}>{tok.slice(1, -1)}</em>;
    }
    return tok;
  });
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

// Calibrated strictly for Python 3.6.9 (4s per test case on USACO)
function evaluatePythonComplexity(ops) {
  if (ops <= 2e7) {
    return {
      verdict: 'AC Safe (Python 3)',
      tone: 'ac',
      note: 'Comfortably inside Python’s 4-second limit! Still use `sys.stdin.read().split()` for big inputs and avoid `x in list` inside loops.',
    };
  }
  if (ops <= 6e7) {
    return {
      verdict: 'Borderline (Watch Constants)',
      tone: 'tle',
      note: 'Can pass if inner loop is super simple, OR hit `T` (TLE) if using heavy dicts/strings/slicing. Look for a cleaner O(N) / O(N log N) idea!',
    };
  }
  return {
    verdict: 'TLE Likely in Python',
    tone: 'wa',
    note: 'Too slow for Python 3.6.9’s 4s limit. Try sorting, `set`/`dict` lookup, prefix sums, or spotting a greedy/math shortcut!',
  };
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
    return { badge: '2026–27 Season', sub: 'See Jan 2027 Plan for next window' };
  }
  const diffDays = Math.max(1, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
  return { badge: `${diffDays} day${diffDays === 1 ? '' : 's'} left`, sub: 'First Contest · Jan 8–11, 2027' };
}

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

export default function BronzeHub({
  problems,
  solvedIds,
  onOpenProblem,
}) {
  const [hubState, setHubState] = useState(() => loadHubState());
  const [activeTab, setActiveTab] = useState('journey'); // journey | python | quiz | complexity | plan
  const [selectedModuleId, setSelectedModuleId] = useState(
    () => (BRONZE_MODULES.some((m) => m.id === hubState.lastModuleId) ? hubState.lastModuleId : 'start-here')
  );
  const [moduleSection, setModuleSection] = useState('concepts'); // concepts | pitfalls | quiz | practice
  const [roadmapFilter, setRoadmapFilter] = useState('all'); // all | high | todo
  const [copiedKey, setCopiedKey] = useState('');

  // Python Playbook flashcard flips
  const [flippedCards, setFlippedCards] = useState({});

  // Complexity Lab state (Python 3 only)
  const [compN, setCompN] = useState(100000);
  const [compKey, setCompKey] = useState('onlogn');

  // Score-to-700 interactive simulator (hidden tests out of 10 per problem)
  const [simP1, setSimP1] = useState(10);
  const [simP2, setSimP2] = useState(10);
  const [simP3, setSimP3] = useState(2);

  // Mixed Quiz Arena state
  const [mockQuiz, setMockQuiz] = useState(null);

  useEffect(() => {
    saveHubState(hubState);
  }, [hubState]);

  const problemById = useMemo(() => {
    const map = new Map();
    for (const p of problems) map.set(p.id, p);
    return map;
  }, [problems]);

  const allQuestions = useMemo(() => getAllQuizQuestions(), []);
  const bronzeProblems = useMemo(() => problems.filter((p) => p.division === 'Bronze'), [problems]);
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
    const masteredModules = BRONZE_MODULES.filter((m) =>
      m.quiz.every((q) => hubState.quizAnswers[q.id]?.correct)
    ).length;
    const quizPct = allQuestions.length ? correctQ / allQuestions.length : 0;
    const revPct = BRONZE_MODULES.length ? reviewedCount / BRONZE_MODULES.length : 0;
    const solvePct = bronzeProblems.length ? solvedBronzeCount / bronzeProblems.length : 0;
    const readiness = Math.round(quizPct * 40 + solvePct * 40 + revPct * 20);
    const tier =
      readiness >= 85
        ? 'Contest Ready'
        : readiness >= 65
          ? '700+ Silver-Promo Pace'
          : readiness >= 35
            ? 'Building Momentum'
            : 'Day 1 — Great Start!';
    const bestMock = hubState.mockHistory.reduce((b, it) => (it.pct > b ? it.pct : b), 0);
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
      sprintDaysDone: SPRINT_PLAN.filter((d) => hubState.sprintDone[d.day]).length,
      flashcardsMastered: PYTHON_PLAYBOOK.bugFlashcards.filter((f) => hubState.flashcardsGotIt[f.id]).length,
    };
  }, [hubState, allQuestions, bronzeProblems.length, solvedBronzeCount]);

  // Program Director's dynamic "Next Recommended Step"
  const tutorNextStep = useMemo(() => {
    const nextUnfinishedMod = BRONZE_MODULES.find((m) => {
      const okAll = m.quiz.every((q) => hubState.quizAnswers[q.id]?.correct);
      return !hubState.reviewedModules[m.id] || !okAll;
    });
    const nextStarter = STARTER_LADDER_IDS.find((s) => !solvedIds[s.id]);
    if (stats.reviewedCount === 0 && stats.answeredQ === 0) {
      return {
        label: 'Start Lesson 1: USACO 101 & Python I/O (~15 min)',
        detail: 'Zero prior contest experience needed — learn 700/1000 scoring & stdin in 5 minutes.',
        cta: 'Start Lesson 1',
        action: () => selectModule('start-here', 'concepts'),
      };
    }
    if (nextStarter && stats.reviewedCount >= 1) {
      const p = problemById.get(nextStarter.id);
      if (p) {
        return {
          label: `Starter #${nextStarter.step}: ${p.title} (${nextStarter.tag})`,
          detail: nextStarter.why,
          cta: 'Solve in Python',
          action: () => onOpenProblem(p.id),
        };
      }
    }
    if (nextUnfinishedMod) {
      return {
        label: `Continue Lesson ${nextUnfinishedMod.order}: ${nextUnfinishedMod.title}`,
        detail: `~${nextUnfinishedMod.estimatedMinutes} min · ${nextUnfinishedMod.frequency}`,
        cta: 'Open Lesson',
        action: () => selectModule(nextUnfinishedMod.id, 'concepts'),
      };
    }
    return {
      label: 'Dress Rehearsal: Full Bronze Readiness Exam (12 Qs)',
      detail: 'Test yourself across every topic and aim for 700+/1000.',
      cta: 'Start Exam',
      action: () => startMockQuiz('full'),
    };
  }, [hubState, stats, solvedIds, problemById]);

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

  const toggleReviewed = (moduleId) => {
    setHubState((prev) => ({
      ...prev,
      reviewedModules: { ...prev.reviewedModules, [moduleId]: !prev.reviewedModules[moduleId] },
    }));
  };

  const toggleSprintDay = (day) => {
    setHubState((prev) => ({
      ...prev,
      sprintDone: { ...prev.sprintDone, [day]: !prev.sprintDone[day] },
    }));
  };

  const toggleChecklist = (id) => {
    setHubState((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [id]: !prev.checklist[id] },
    }));
  };

  const toggleFlashcardGotIt = (id, e) => {
    e.stopPropagation();
    setHubState((prev) => ({
      ...prev,
      flashcardsGotIt: { ...prev.flashcardsGotIt, [id]: !prev.flashcardsGotIt[id] },
    }));
  };

  const handleModuleQuizAnswer = (q, choiceIndex) => {
    const correct = choiceIndex === q.answerIndex;
    setHubState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [q.id]: { selectedIndex: choiceIndex, correct, updatedAt: Date.now() },
      },
    }));
  };

  const handleRetryModuleQuiz = (mod, onlyMissed = false) => {
    setHubState((prev) => {
      const next = { ...prev.quizAnswers };
      for (const q of mod.quiz) {
        if (!onlyMissed || !next[q.id]?.correct) delete next[q.id];
      }
      return { ...prev, quizAnswers: next };
    });
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((k) => (k === key ? '' : k)), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const startMockQuiz = (mode) => {
    let pool = [];
    let modeLabel = 'Full Bronze Readiness';

    if (mode === 'diagnostic') {
      modeLabel = 'Beginner Diagnostic';
      const diagModIds = ['start-here', 'time-comp', 'intro-ds', 'simulation', 'intro-complete', 'intro-greedy', 'ad-hoc', 'bronze-conclusion'];
      pool = diagModIds
        .map((mid) => {
          const mod = BRONZE_MODULES.find((m) => m.id === mid);
          if (!mod) return null;
          const q = mod.quiz[0];
          return { ...q, moduleId: mod.id, moduleTitle: mod.shortTitle, frequency: mod.frequency };
        })
        .filter(Boolean);
    } else if (mode === 'full') {
      modeLabel = 'Full Bronze Readiness Exam';
      pool = shuffleArray(BRONZE_MODULES)
        .slice(0, 12)
        .map((m) => {
          const q = m.quiz[Math.floor(Math.random() * m.quiz.length)];
          return { ...q, moduleId: m.id, moduleTitle: m.shortTitle, frequency: m.frequency };
        });
    } else if (mode === 'high') {
      modeLabel = 'High-Yield Sprint';
      pool = shuffleArray(
        allQuestions.filter((q) =>
          q.frequency === 'Start First' ||
          q.frequency === 'Very Frequent' ||
          q.frequency === 'Somewhat Frequent'
        )
      ).slice(0, 10);
    } else if (mode === 'trap') {
      modeLabel = 'Python Traps & Debugging';
      pool = shuffleArray(allQuestions.filter((q) => q.difficulty === 'Trap')).slice(0, 10);
    } else if (mode === 'weak') {
      modeLabel = 'Weak Spots & Remaining';
      const weak = allQuestions.filter((q) => !hubState.quizAnswers[q.id]?.correct);
      const source = weak.length > 0 ? weak : allQuestions;
      pool = shuffleArray(source).slice(0, Math.min(10, source.length));
    }

    setMockQuiz({ mode, modeLabel, questions: pool, index: 0, answers: {}, finished: false });
    setActiveTab('quiz');
  };

  const answerMockQuestion = (q, choiceIndex) => {
    if (!mockQuiz || mockQuiz.answers[q.id] !== undefined) return;
    const correct = choiceIndex === q.answerIndex;
    setMockQuiz((prev) => (prev ? { ...prev, answers: { ...prev.answers, [q.id]: choiceIndex } } : prev));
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
    const score = mockQuiz.questions.filter((q) => mockQuiz.answers[q.id] === q.answerIndex).length;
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

  // Complexity Lab values (Python 3 realistic memory: ~36 bytes per int in a Python list)
  const selectedBound = COMPLEXITY_BOUNDS.find((b) => b.key === compKey) || COMPLEXITY_BOUNDS[3];
  const estimatedOps = selectedBound.calc(compN);
  const compVerdict = evaluatePythonComplexity(estimatedOps);
  const pyListBytes = compN <= 1e9 ? compN * 36 : Infinity;
  const pyBoolListBytes = compN <= 1e9 ? compN * 8 : Infinity;
  const pyGridBytes = compN <= 50000 ? compN * compN * 36 : Infinity;
  const sliderVal = Math.max(0, Math.min(18, Math.log10(Math.max(1, compN))));

  // Score-to-700 simulator
  const simTotal = Math.round(((simP1 + simP2 + simP3) / 30) * 1000);
  const simPass = simTotal >= 700;

  const moduleQuizStats = useMemo(() => {
    const answered = currentModule.quiz.filter((q) => hubState.quizAnswers[q.id] !== undefined).length;
    const correct = currentModule.quiz.filter((q) => hubState.quizAnswers[q.id]?.correct).length;
    return { answered, correct, total: currentModule.quiz.length };
  }, [currentModule, hubState.quizAnswers]);

  const moduleProblems = useMemo(
    () => currentModule.arenaProblemIds.map((id) => problemById.get(id)).filter(Boolean),
    [currentModule, problemById]
  );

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

            <h1 className="bh-hero-title">Your Path to USACO Bronze in Jan 2027</h1>
            <p className="bh-hero-sub">
              Starting from zero? You’re in the right place! Everything here uses{' '}
              <strong>Python 3.6.9 only</strong> (matching USACO’s exact judge):{' '}
              <strong>14 beginner-friendly lessons</strong>, a <strong>6-step Starter Ladder</strong>,{' '}
              <strong>{stats.totalQ} Python quizzes</strong>, interactive bug flashcards, and an{' '}
              <strong>8-day sprint</strong> aimed straight at <strong>700/1000 → Silver</strong>.
            </p>

            {/* Tutor's Recommended Next Step */}
            <div className="bh-next-step-box">
              <div className="bh-ns-main">
                <div className="bh-ns-eyebrow">
                  <Compass size={13} /> Tutor’s Recommended Next Step
                </div>
                <div className="bh-ns-title">{tutorNextStep.label}</div>
                <div className="bh-ns-detail">{renderRichText(tutorNextStep.detail)}</div>
              </div>
              <button
                type="button"
                className="bh-btn-primary"
                onClick={tutorNextStep.action}
              >
                <Play size={14} />
                {tutorNextStep.cta}
              </button>
            </div>

            <div className="bh-hero-actions">
              <button
                type="button"
                className="bh-btn-secondary compact"
                onClick={() => startMockQuiz('diagnostic')}
              >
                <Zap size={14} />
                3-Min Diagnostic Quiz (8 Qs)
              </button>
              <button
                type="button"
                className="bh-btn-ghost compact"
                onClick={() => setActiveTab('python')}
              >
                <Code2 size={14} />
                Python Cheat Sheet
              </button>
              <button
                type="button"
                className="bh-btn-ghost compact"
                onClick={() => setActiveTab('plan')}
              >
                <Calendar size={14} />
                8-Day Jan 2027 Plan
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
              <div className="bh-progress-fill" style={{ width: `${stats.readiness}%` }} />
            </div>
            <div className="bh-stats-grid">
              <div className="bh-stat-tile">
                <span className="bh-stat-val">
                  {stats.masteredModules}/{BRONZE_MODULES.length}
                </span>
                <span className="bh-stat-lbl">Lessons Mastered</span>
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
                  {stats.sprintDaysDone}/{SPRINT_PLAN.length}
                </span>
                <span className="bh-stat-lbl">Sprint Days Done</span>
              </div>
            </div>
          </aside>
        </section>

        {/* Sub-navigation Tabs */}
        <nav className="bh-tabs" role="tablist" aria-label="Bronze Hub sections">
          {[
            { id: 'journey', label: 'Start & Learn', icon: BookOpen, badge: `${stats.reviewedCount}/${BRONZE_MODULES.length}` },
            { id: 'python', label: 'Python Playbook', icon: Code2, badge: `${stats.flashcardsMastered}/${PYTHON_PLAYBOOK.bugFlashcards.length}` },
            { id: 'quiz', label: 'Quiz Arena', icon: Trophy, badge: `${stats.totalQ} Qs` },
            { id: 'complexity', label: 'Big-O Lab', icon: Gauge, badge: 'Python 3' },
            { id: 'plan', label: 'Jan 2027 Plan', icon: Calendar, badge: `${stats.checklistDone}/${SPRINT_CHECKLIST.length}` },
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

        {/* ========================= TAB 1: START & LEARN ========================= */}
        {activeTab === 'journey' && (
          <div className="bh-journey-grid">
            <aside className="bh-roadmap">
              <div className="bh-roadmap-header">
                <span className="bh-roadmap-title">Bronze Roadmap (Python 3)</span>
                <div className="bh-filter-pills">
                  {[
                    { key: 'all', label: 'All 14' },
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
                      return (
                        m.frequencyTone === 'high' ||
                        m.frequencyTone === 'medium' ||
                        m.frequencyTone === 'capstone'
                      );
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

            <article className="bh-module-card">
              <div className="bh-module-head">
                <div>
                  <div className="bh-mod-meta-row">
                    <span className="bh-phase-crumb">
                      Lesson {currentModule.order} of {BRONZE_MODULES.length}
                    </span>
                    <span className={`bh-freq-tag freq-${currentModule.frequencyTone}`}>
                      {currentModule.frequency}
                    </span>
                    <span className="bh-mod-time">~{currentModule.estimatedMinutes} min</span>
                  </div>
                  <h2 className="bh-mod-title">{currentModule.title}</h2>
                  <p className="bh-mod-summary">{renderRichText(currentModule.summary)}</p>
                </div>

                <div className="bh-mod-head-actions">
                  <button
                    type="button"
                    className={`bh-review-toggle ${hubState.reviewedModules[currentModule.id] ? 'checked' : ''}`}
                    onClick={() => toggleReviewed(currentModule.id)}
                  >
                    {hubState.reviewedModules[currentModule.id] ? (
                      <>
                        <CheckCircle2 size={15} /> Reviewed
                      </>
                    ) : (
                      <>
                        <Circle size={15} /> Mark Reviewed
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

              {/* Beginner Analogy + How to Spot It */}
              <div className="bh-tutor-duo">
                <div className="bh-analogy-box">
                  <Lightbulb size={16} className="bh-tip-icon" />
                  <div>
                    <strong>Plain-English Analogy:</strong> {renderRichText(currentModule.analogy)}
                  </div>
                </div>
                <div className="bh-spot-box">
                  <Target size={16} className="bh-spot-icon" />
                  <div>
                    <strong>How to Spot It:</strong> {renderRichText(currentModule.spotCue)}
                  </div>
                </div>
              </div>

              <div className="bh-eastlake-tip">
                <Sparkles size={16} className="bh-tip-icon" />
                <div>
                  <strong>Tutor Note:</strong> {renderRichText(currentModule.tutorTip)}
                </div>
              </div>

              {/* Module sub-tabs */}
              <div className="bh-mod-subtabs">
                {[
                  { key: 'concepts', label: 'Concepts & Python', icon: Layers },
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

              {/* Sub-tab: Concepts & Python */}
              {moduleSection === 'concepts' && (
                <div className="bh-mod-section">
                  <div className="bh-concepts-grid">
                    {currentModule.keyConcepts.map((c, idx) => (
                      <div key={idx} className="bh-concept-card">
                        <div className="bh-concept-index">0{idx + 1}</div>
                        <h3 className="bh-concept-title">{renderRichText(c.title)}</h3>
                        <p className="bh-concept-body">{renderRichText(c.detail)}</p>
                        {c.formula && <code className="bh-concept-formula">{c.formula}</code>}
                      </div>
                    ))}
                  </div>

                  {/* Single Clean Python 3.6.9 Pattern */}
                  <div className="bh-code-block-card">
                    <div className="bh-code-bar">
                      <div>
                        <span className="bh-code-label">
                          {currentModule.pythonPattern.label}
                        </span>
                        <span className="bh-py-pill">Python 3.6.9</span>
                      </div>
                      <button
                        type="button"
                        className="bh-copy-btn"
                        onClick={() =>
                          handleCopy(currentModule.pythonPattern.code, `mod:${currentModule.id}`)
                        }
                      >
                        {copiedKey === `mod:${currentModule.id}` ? (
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
                    <div className="bh-code-when">
                      <strong>When to use:</strong> {renderRichText(currentModule.pythonPattern.when)}
                    </div>
                    <pre className="bh-code-pre">
                      <code>{currentModule.pythonPattern.code}</code>
                    </pre>
                  </div>

                  {/* On Lesson 1 (Start Here), surface the 6-Step Starter Ladder immediately! */}
                  {currentModule.id === 'start-here' && (
                    <div className="bh-starter-wrap">
                      <h3 className="bh-section-h3">
                        Your First 6 Starter Problems (Ordered Easiest → Bronze Ready)
                      </h3>
                      <div className="bh-practice-grid">
                        {STARTER_LADDER_IDS.map((s) => {
                          const prob = problemById.get(s.id);
                          if (!prob) return null;
                          const solved = Boolean(solvedIds[prob.id]);
                          return (
                            <div key={s.id} className={`bh-prob-card ${solved ? 'solved' : ''}`}>
                              <div className="bh-prob-top">
                                <span className="bh-prob-order">Step {s.step}</span>
                                <span className="bh-modern-chip">{s.tag}</span>
                                {solved && (
                                  <span className="bh-solved-mini">
                                    <CheckCircle2 size={13} /> Solved
                                  </span>
                                )}
                              </div>
                              <h4 className="bh-prob-title">{prob.title}</h4>
                              <p className="bh-prob-meta">{renderRichText(s.why)}</p>
                              <button
                                type="button"
                                className="bh-btn-primary compact"
                                onClick={() => onOpenProblem(prob.id)}
                              >
                                {solved ? 'Review in Python' : 'Solve in Python'}
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="bh-inline-cta">
                    <span>Check that you’ve got this lesson locked down:</span>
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
                          <h3 className="bh-pitfall-title">{renderRichText(p.title)}</h3>
                          <p className="bh-pitfall-fix">
                            <strong>Fix:</strong> {renderRichText(p.fix)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bh-inline-cta">
                    <span>Now spot these Python traps in the quiz:</span>
                    <button
                      type="button"
                      className="bh-btn-primary compact"
                      onClick={() => setModuleSection('quiz')}
                    >
                      Jump to Quiz <ArrowRight size={14} />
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
                        <strong>Lesson Mastered!</strong> You got every check right in{' '}
                        {currentModule.shortTitle}. Try the Python practice problems next!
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
                          <p className="bh-q-text">{renderRichText(q.question)}</p>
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
                                  <span className="bh-choice-text">{renderRichText(choice)}</span>
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div className={`bh-explain-box ${rec.correct ? 'ok' : 'bad'}`}>
                              <strong>{rec.correct ? 'Why it works:' : 'Explanation:'}</strong>{' '}
                              {renderRichText(q.explanation)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sub-tab: Practice */}
              {moduleSection === 'practice' && (
                <div className="bh-mod-section">
                  <div className="bh-practice-grid">
                    {moduleProblems.map((prob, idx) => {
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
                            {prob.track === 'modern-bronze' ? (
                              <span className="bh-modern-chip">2024–26 Style</span>
                            ) : idx === 0 && prob.division === 'Bronze' ? (
                              <span className="bh-modern-chip">Start Here</span>
                            ) : null}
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
                            {solved ? 'Review Solution (Python)' : 'Solve in Python'}
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {currentModule.id === 'bronze-conclusion' && (
                    <div className="bh-bonus-bridge">
                      <h3 className="bh-bonus-title">
                        Optional Stretch: Prefix Sums &amp; Flood Fill (Covers All 61 Arena Problems)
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
                                {solved ? 'Revisit in Python' : 'Try Stretch Problem'}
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

        {/* ========================= TAB 2: PYTHON PLAYBOOK ========================= */}
        {activeTab === 'python' && (
          <div className="bh-playbook-stack">
            <section className="bh-panel-card">
              <div className="bh-lab-head">
                <h2 className="bh-section-h2">
                  <Code2 size={19} /> Python 3.6.9 Input / Output Recipes
                </h2>
                <p className="bh-muted">
                  The #1 stumbling block for beginners is reading input! Memorize recipes 1–4 and you’re set for every Jan 2027 Bronze problem.
                </p>
              </div>
              <div className="bh-recipe-grid">
                {PYTHON_PLAYBOOK.ioRecipes.map((r, idx) => (
                  <div key={idx} className="bh-recipe-card">
                    <div className="bh-recipe-head">
                      <div>
                        <h3 className="bh-recipe-title">{r.title}</h3>
                        <p className="bh-recipe-when">{renderRichText(r.when)}</p>
                      </div>
                      <button
                        type="button"
                        className="bh-copy-btn"
                        onClick={() => handleCopy(r.code, `io:${idx}`)}
                      >
                        {copiedKey === `io:${idx}` ? <Check size={12} /> : <Copy size={12} />}
                      </button>
                    </div>
                    <pre className="bh-code-pre compact">
                      <code>{r.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </section>

            <div className="bh-two-col">
              <section className="bh-panel-card">
                <h2 className="bh-section-h2">8 Essential Bronze One-Liners</h2>
                <div className="bh-essentials-list">
                  {PYTHON_PLAYBOOK.essentials.map((e, idx) => (
                    <div key={idx} className="bh-essential-row">
                      <span className="bh-ess-name">{e.name}</span>
                      <code className="bh-ess-code">{e.code}</code>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bh-panel-card">
                <h2 className="bh-section-h2">Python 3.6.9 Judge Compatibility</h2>
                <p className="bh-muted">
                  USACO runs <strong>Python 3.6.9</strong> (not 3.11/3.12!). Watch out for the red rows below so you never hit a surprise <code>SyntaxError</code>.
                </p>
                <div className="bh-compat-list">
                  {PYTHON_PLAYBOOK.compat369.map((item, idx) => (
                    <div key={idx} className={`bh-compat-row ${item.ok ? 'ok' : 'bad'}`}>
                      <span className="bh-compat-icon">
                        {item.ok ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                      </span>
                      <div>
                        <div className="bh-compat-feat">{renderRichText(item.feature)}</div>
                        <div className="bh-compat-note">{renderRichText(item.note)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <section className="bh-panel-card">
              <div className="bh-check-head">
                <div>
                  <h2 className="bh-section-h2">
                    <Bug size={19} /> Interactive Bug-Spotter Flashcards ({stats.flashcardsMastered}/{PYTHON_PLAYBOOK.bugFlashcards.length})
                  </h2>
                  <p className="bh-muted" style={{ marginBottom: 0 }}>
                    Click any card to flip it and check your answer before the contest catches you!
                  </p>
                </div>
              </div>
              <div className="bh-flashcards-grid">
                {PYTHON_PLAYBOOK.bugFlashcards.map((fc) => {
                  const flipped = Boolean(flippedCards[fc.id]);
                  const gotIt = Boolean(hubState.flashcardsGotIt[fc.id]);
                  return (
                    <div
                      key={fc.id}
                      role="button"
                      tabIndex={0}
                      className={`bh-flashcard ${flipped ? 'flipped' : ''} ${gotIt ? 'mastered' : ''}`}
                      onClick={() => setFlippedCards((prev) => ({ ...prev, [fc.id]: !prev[fc.id] }))}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFlippedCards((prev) => ({ ...prev, [fc.id]: !prev[fc.id] }));
                        }
                      }}
                    >
                      <div className="bh-fc-top">
                        <span className="bh-fc-tag">{flipped ? 'Answer & Fix' : 'Spot the Bug'}</span>
                        <button
                          type="button"
                          className={`bh-fc-gotit ${gotIt ? 'active' : ''}`}
                          onClick={(e) => toggleFlashcardGotIt(fc.id, e)}
                        >
                          {gotIt ? '✓ Got It' : 'Mark Got It'}
                        </button>
                      </div>
                      {!flipped ? (
                        fc.isProse ? (
                          <p className="bh-fc-prompt">{renderRichText(fc.front)}</p>
                        ) : (
                          <pre className="bh-fc-code">
                            <code>{fc.front}</code>
                          </pre>
                        )
                      ) : (
                        <p className="bh-fc-answer">{renderRichText(fc.back)}</p>
                      )}
                      <div className="bh-fc-hint">{flipped ? 'Click to see bug again' : 'Click to reveal answer →'}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ========================= TAB 3: QUIZ ARENA ========================= */}
        {activeTab === 'quiz' && (
          <div className="bh-quiz-arena">
            {!mockQuiz ? (
              <>
                <div className="bh-mode-grid">
                  {[
                    {
                      key: 'diagnostic',
                      icon: Compass,
                      title: 'Beginner Diagnostic (Start Here)',
                      desc: '8 quick questions across the core topics to pinpoint exactly which lessons to focus on first.',
                      tag: '8 Qs · 3 min',
                    },
                    {
                      key: 'full',
                      icon: Trophy,
                      title: 'Full Bronze Readiness Exam',
                      desc: '12 balanced questions sampled across the full curriculum. Target 700/1000+ (Silver Promo Pace!).',
                      tag: '12 Qs · Balanced',
                    },
                    {
                      key: 'high',
                      icon: Flame,
                      title: 'High-Yield Sprint',
                      desc: 'Focus only on the most frequent topics: Start Here, Complete Search, Greedy, Ad Hoc, Simulation & Dicts.',
                      tag: '10 Qs · Highest ROI',
                    },
                    {
                      key: 'trap',
                      icon: ShieldAlert,
                      title: 'Python Traps & Bug Hunt',
                      desc: 'Master the exact mistakes that cost points: `3.6.9`, `[[0]*m]*n`, `//` vs `/`, `list.sort()`, and `RecursionError`.',
                      tag: '10 Qs · Python 3',
                    },
                    {
                      key: 'weak',
                      icon: Target,
                      title: 'Weak Spots & Remaining',
                      desc: 'Adaptive drill that targets unanswered or previously missed questions so nothing slips through.',
                      tag: 'Up to 10 Qs · Adaptive',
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
                      <p className="bh-mode-desc">{renderRichText(desc)}</p>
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
                    <h3 className="bh-section-h3">Recent Quiz Attempts</h3>
                    <div className="bh-history-list">
                      {hubState.mockHistory.map((h) => (
                        <div key={h.id} className="bh-history-row">
                          <span className="bh-h-mode">{h.modeLabel}</span>
                          <span className="bh-h-date">{h.date}</span>
                          <span className={`bh-h-score ${h.pct >= 70 ? 'ok' : 'warn'}`}>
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
                      <p className="bh-q-text lg">{renderRichText(q.question)}</p>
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
                              <span className="bh-choice-text">{renderRichText(choice)}</span>
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`bh-explain-box ${correct ? 'ok' : 'bad'}`}>
                          <strong>{correct ? 'Correct!' : 'Not quite —'}</strong> {renderRichText(q.explanation)}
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
                      : `${scaled}/1000 · Review the missed lessons below to cross 700!`;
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
                                <strong>Q{idx + 1}.</strong> {renderRichText(q.question)}
                              </div>
                              <div className="bh-review-exp">
                                <strong>Answer:</strong> {renderRichText(q.choices[q.answerIndex])} —{' '}
                                {renderRichText(q.explanation)}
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

        {/* ========================= TAB 4: BIG-O LAB (PYTHON ONLY) ========================= */}
        {activeTab === 'complexity' && (
          <div className="bh-lab-grid">
            <section className="bh-panel-card">
              <div className="bh-lab-head">
                <h2 className="bh-section-h2">Python 3.6.9 Big-O Checker</h2>
                <p className="bh-muted">
                  Calibrated specifically for USACO’s <strong>Python 3.6.9 (4-second limit, 256 MB memory)</strong>.
                </p>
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
                <label className="bh-control-label">Your Algorithm’s Time Complexity</label>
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

              <div className={`bh-verdict-box tone-${compVerdict.tone}`}>
                <div className="bh-verdict-top">
                  <span className="bh-verdict-badge">{compVerdict.verdict}</span>
                  <span className="bh-verdict-ops">{formatOps(estimatedOps)}</span>
                </div>
                <p className="bh-verdict-note">
                  <strong>{selectedBound.label}</strong> ({renderRichText(selectedBound.desc)}) at N ={' '}
                  {formatCompactN(compN)}. {renderRichText(compVerdict.note)}
                </p>
              </div>

              <div className="bh-mem-grid">
                {[
                  { label: 'list of N ints (~36B/ea)', bytes: pyListBytes },
                  { label: '[False] * N (~8B/ea)', bytes: pyBoolListBytes },
                  { label: 'N × N int grid', bytes: pyGridBytes },
                ].map((m) => {
                  const ok = Number.isFinite(m.bytes) && m.bytes <= 180 * 1024 * 1024;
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
              <h2 className="bh-section-h2">Python Bronze Bounds Table</h2>
              <p className="bh-muted">
                Green rows are safe in Python 3.6.9 at N = {formatCompactN(compN)} (~2×10⁷ simple ops budget).
              </p>
              <div className="bh-bounds-table">
                <div className="bh-bounds-row head">
                  <span>Max N</span>
                  <span>Complexity</span>
                  <span>Typical Bronze Pattern</span>
                </div>
                {COMPLEXITY_BOUNDS.map((b) => {
                  const fits = evaluatePythonComplexity(b.calc(compN)).tone === 'ac';
                  return (
                    <button
                      key={b.key}
                      type="button"
                      className={`bh-bounds-row ${fits ? 'fits' : ''} ${compKey === b.key ? 'selected' : ''}`}
                      onClick={() => setCompKey(b.key)}
                    >
                      <span className="mono">{b.maxN >= 1e18 ? '≤ 10¹⁸' : `≤ ${formatCompactN(b.maxN)}`}</span>
                      <span className="mono strong">{b.label}</span>
                      <span>{renderRichText(b.desc)}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ========================= TAB 5: JAN 2027 PLAN ========================= */}
        {activeTab === 'plan' && (
          <div className="bh-playbook-stack">
            {/* Score-to-700 Strategy Simulator */}
            <section className="bh-panel-card">
              <div className="bh-sim-head">
                <div>
                  <h2 className="bh-section-h2">
                    <Trophy size={19} /> Interactive “How to Hit 700/1000” Strategy Calculator
                  </h2>
                  <p className="bh-muted" style={{ marginBottom: 0 }}>
                    Good news for beginners: you don’t need a perfect 1000! Drag the sliders to see how partial credit adds up to Silver promotion.
                  </p>
                </div>
                <div className={`bh-sim-score-pill ${simPass ? 'ok' : 'warn'}`}>
                  <span className="mono strong">{simTotal} / 1000</span>
                  <span>{simTotal === 1000 ? 'Instant Promo!' : simPass ? 'Promoted to Silver!' : 'Need 700+'}</span>
                </div>
              </div>

              <div className="bh-sim-bar-wrap">
                <div className="bh-sim-bar">
                  <div className={`bh-sim-fill ${simPass ? 'ok' : ''}`} style={{ width: `${simTotal / 10}%` }} />
                  <div className="bh-sim-marker" style={{ left: '70%' }}>
                    <span>700 Cutoff</span>
                  </div>
                </div>
              </div>

              <div className="bh-sim-sliders">
                {[
                  { label: 'Problem 1 (Easiest)', val: simP1, set: setSimP1 },
                  { label: 'Problem 2 (Medium)', val: simP2, set: setSimP2 },
                  { label: 'Problem 3 (Hardest)', val: simP3, set: setSimP3 },
                ].map((s) => (
                  <label key={s.label} className="bh-sim-slider-card">
                    <div className="bh-sim-lbl-row">
                      <span>{s.label}</span>
                      <strong className="mono">
                        {s.val}/10 tests ({Math.round((s.val / 10) * 333)} pts)
                      </strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={s.val}
                      onChange={(e) => s.set(Number(e.target.value))}
                      className="bh-slider"
                    />
                  </label>
                ))}
              </div>
            </section>

            {/* 8-Day Tutor Sprint Plan */}
            <section className="bh-panel-card">
              <div className="bh-check-head">
                <div>
                  <h2 className="bh-section-h2">
                    8-Day Sprint to Jan 8–11, 2027 ({stats.sprintDaysDone}/{SPRINT_PLAN.length} days checked)
                  </h2>
                  <p className="bh-muted" style={{ marginBottom: 0 }}>
                    Realistic 75–120 min/day pace designed for a beginner. Click a day’s checkbox when finished!
                  </p>
                </div>
              </div>
              <div className="bh-sprint-grid">
                {SPRINT_PLAN.map((d) => {
                  const done = Boolean(hubState.sprintDone[d.day]);
                  return (
                    <div key={d.day} className={`bh-sprint-card ${done ? 'done' : ''}`}>
                      <div className="bh-sprint-top">
                        <span className="bh-sprint-day">
                          {d.day} · {d.time}
                        </span>
                        <button
                          type="button"
                          className={`bh-day-check ${done ? 'checked' : ''}`}
                          onClick={() => toggleSprintDay(d.day)}
                          aria-label={`Mark ${d.day} complete`}
                        >
                          {done ? <Check size={12} /> : null}
                        </button>
                      </div>
                      <h3 className="bh-sprint-focus">{d.focus}</h3>
                      <p className="bh-sprint-goal">{renderRichText(d.goal)}</p>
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
                  );
                })}
              </div>
            </section>

            {/* Schedule + Cutoffs */}
            <div className="bh-two-col">
              <section className="bh-panel-card">
                <h2 className="bh-section-h2">Official {CONTEST_INFO.season} Schedule</h2>
                <p className="bh-muted">{CONTEST_INFO.formatSummary} · {CONTEST_INFO.timeLimitNote}.</p>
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
                <div className="bh-cutoffs">
                  {CONTEST_INFO.recentCutoffs.map((c) => (
                    <div key={c.contest} className="bh-cutoff-row">
                      <span className="bh-cutoff-name">
                        {c.contest}
                        <small className="bh-cutoff-sub">{c.participants}</small>
                      </span>
                      <div className="bh-cutoff-bar">
                        <div className="bh-cutoff-fill" style={{ width: `${(c.cutoff / c.total) * 100}%` }} />
                      </div>
                      <span className="bh-cutoff-val mono">
                        {c.cutoff}/{c.total}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="bh-io-reminder">{CONTEST_INFO.pythonStatsNote}</div>
                <div className="bh-io-reminder muted">{CONTEST_INFO.trainingPagesNote}</div>
              </section>
            </div>

            {/* Official Debugging Checklist + Pre-Contest Checklist */}
            <div className="bh-two-col">
              <section className="bh-panel-card">
                <h2 className="bh-section-h2">
                  <Bug size={18} /> When Your Code Fails (Debug Playbook)
                </h2>
                <div className="bh-debug-list">
                  {CONTEST_INFO.debugChecklist.map((d) => (
                    <div key={d.id} className="bh-debug-row">
                      <span className={`bh-dbg-tag tag-${d.code.toLowerCase()}`}>{d.code}</span>
                      <div>
                        <strong>{d.title}</strong>
                        <p>{renderRichText(d.tip)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bh-panel-card">
                <div className="bh-check-head">
                  <h2 className="bh-section-h2">
                    Pre-Contest Checklist ({stats.checklistDone}/{SPRINT_CHECKLIST.length})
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
                        <span className="bh-check-box">{checked ? <Check size={13} /> : null}</span>
                        <span className="bh-check-text">
                          <span className="bh-check-group">{item.group}</span>
                          <span>{renderRichText(item.text)}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Grading Codes + Integrity + Verified Links */}
            <section className="bh-panel-card">
              <h2 className="bh-section-h2">USACO Grading Codes</h2>
              <div className="bh-grades-grid three">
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

            <div className="bh-two-col">
              <section className="bh-panel-card">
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
