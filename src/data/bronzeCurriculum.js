// USACO Bronze Interactive Hub — 100% Python 3.6.9 Edition (Default Hub)
// Grounded in official usaco.org details/instructions/results & usaco.guide/bronze + general modules.
// Tailored for a beginner 11th grader preparing for the Jan 8–11, 2027 USACO First Contest.

export const CONTEST_INFO = {
  season: '2026–2027',
  firstContestDateIso: '2027-01-08T08:00:00-08:00',
  targetProfile: 'Python 3 Focus · Beginner → Bronze',
  formatSummary: '3 problems · 4 continuous hours · 1000 points total (~333 pts each)',
  pythonVersion: 'Python 3.6.9',
  timeLimitNote: '4 seconds per test case · 256 MB memory limit',
  schedule: [
    {
      name: 'First Contest',
      dates: 'Jan 8–11, 2027',
      window: '4 hours (Fri–Mon)',
      status: 'next',
      note: 'Our #1 target! Start anytime Fri–Mon; timer runs 4 continuous hours.',
    },
    {
      name: 'Second Contest',
      dates: 'Jan 29–Feb 1, 2027',
      window: '4 hours (Fri–Mon)',
      status: 'upcoming',
      note: 'Backup shot to promote (or your first Silver contest if you promote in Jan!).',
    },
    {
      name: 'Third Contest',
      dates: 'Feb 19–22, 2027',
      window: '4 hours (Fri–Mon)',
      status: 'upcoming',
      note: 'Final regular-season window before the US Open.',
    },
    {
      name: 'US Open Contest',
      dates: 'Mar 13, 2027',
      window: '5 hours (Sat)',
      status: 'upcoming',
      note: 'Season championship (slightly harder problems, extra hour).',
    },
  ],
  recentCutoffs: [
    { contest: '2025 US Open', cutoff: 700, total: 1000, participants: '2,461 Bronze' },
    { contest: '2025–26 Contest 1', cutoff: 700, total: 1000, participants: '10,377 Bronze' },
    { contest: '2025–26 Contest 2', cutoff: 700, total: 1000, participants: '5,137 Bronze' },
    { contest: '2025–26 Contest 3', cutoff: 700, total: 1000, participants: '3,014 Bronze' },
  ],
  pythonStatsNote:
    'In the 2025–26 season, Python 3.6.9 made up ~15–17% of all graded submissions (over 10,800 Python submissions across Contests 1–3!). USACO gives Python 4 seconds (double C++’s 2s) and is working on adding PyPy support.',
  trainingPagesNote:
    'Note from USACO Guide FAQ: Official USACO Training Pages are not beginner-friendly (they hide solutions until solved and miss modern styles). For an 8-day Jan 2027 sprint, focus strictly on USACO Guide + curated Arena problems below.',
  gradingCodes: [
    { code: '*', tone: 'ac', label: 'Accepted', desc: 'Exact match within 4s and 256 MB.' },
    { code: 'X', tone: 'wa', label: 'Wrong Answer', desc: 'Output didn’t match (check edge cases, ties, extra spaces, leftover debug prints).' },
    { code: 'T', tone: 'tle', label: 'Time Limit', desc: 'Exceeded 4s — algorithm too slow, infinite loop, or slow inner list lookup.' },
    { code: '!', tone: 'err', label: 'Runtime / Memory', desc: 'Crash, IndexError, ZeroDivisionError, RecursionError (>1000 depth), or >256 MB.' },
    { code: 'E', tone: 'wa', label: 'Empty Output', desc: 'Program exited cleanly without printing anything.' },
    { code: 'M', tone: 'err', label: 'Missing Output File', desc: 'Old pre-Dec 2020 problems only: wrong .out filename or forgot to close/flush.' },
  ],
  debugChecklist: [
    { id: 'dbg-fmt', code: 'WA', title: 'Check output formatting & stray prints', tip: 'No trailing spaces like `print(x, end=" ")`, no extra blank lines (`\\n\\n`), and delete all debug `print()` lines before submitting!' },
    { id: 'dbg-corner', code: 'WA', title: 'Trace corner cases by hand', tip: 'Always test `N = 1`, all-equal values, `0` answers, maximum bounds, and ties — sample cases rarely test tricky corners.' },
    { id: 'dbg-multi', code: 'WA', title: 'Reset variables on multi-test `T` inputs', tip: 'Put per-test logic inside a `solve_one()` function so lists, dicts, and counters start fresh on every test case.' },
    { id: 'dbg-read', code: 'WA', title: 'Re-read the problem for strict `<` vs `≤`', tip: 'Swapping `N` and `M`, `i` and `j`, or `<` and `<=` causes most Bronze Wrong Answers.' },
    { id: 'dbg-idx', code: 'RE', title: 'Check `IndexError` & recursion limit', tip: 'Remember Python lists are 0-indexed (`0..N-1`). If using DFS on `N >= 1000`, switch to an iterative stack/queue (`deque`).' },
    { id: 'dbg-tle', code: 'TLE', title: 'Hunt hidden `O(N)` inside loops', tip: 'Replace `x in my_list` with `x in my_set`, replace `list.pop(0)` with `deque.popleft()`, and replace `s += ch` with `"".join(parts)`.' },
    { id: 'dbg-stderr', code: 'TIP', title: 'Use `sys.stderr` while testing', tip: '`print("debug", x, file=sys.stderr)` is ignored by the online judge (still delete huge prints before submitting to avoid TLE).' },
  ],
  integrityRules: [
    'Solo effort only — zero help, hints, or discussion with anyone while a contest window is open.',
    'Turn OFF AI assistants, Copilot, and ChatGPT before starting (violations lead to bans & school notification).',
    'No pre-written code templates copied in — type your Python I/O fresh from memory (it’s only 3 lines!).',
    'No VPNs; only standard Python library documentation (syntax reference) is permitted.',
    'Unlimited resubmissions with NO penalty — only your LAST submission counts, so never break a working solution!',
  ],
  verifiedLinks: [
    { label: 'USACO Guide — Bronze Curriculum', url: 'https://usaco.guide/bronze', tag: 'Core Roadmap' },
    { label: 'USACO Guide — Expected Knowledge', url: 'https://usaco.guide/general/expected-knowledge', tag: 'Beginner' },
    { label: 'USACO Guide — Input & Output', url: 'https://usaco.guide/general/input-output', tag: 'Beginner' },
    { label: 'USACO Guide — How to Practice', url: 'https://usaco.guide/general/practicing', tag: 'Strategy' },
    { label: 'USACO Guide — How to Debug', url: 'https://usaco.guide/general/debugging-general', tag: 'Debug' },
    { label: 'USACO Official 2026–27 Dates & FAQ', url: 'https://usaco.org/index.php?page=details', tag: 'Official' },
    { label: 'USACO Official Contest Rules', url: 'https://usaco.org/index.php?page=instructions', tag: 'Rules' },
    { label: 'USACO Past Contests & Test Data', url: 'https://usaco.org/index.php?page=contests', tag: 'Archive' },
  ],
};

// Python 3 Cheat Sheet & Python 3.6.9 Compatibility Reference
export const PYTHON_PLAYBOOK = {
  ioRecipes: [
    {
      title: '1. Single Integer or Word',
      when: 'Line 1 is just `N` or a string `S`',
      code: `n = int(input().strip())
s = input().strip()`,
    },
    {
      title: '2. Multiple Integers on One Line',
      when: 'e.g., `3 10 8 2`',
      code: `a, b, x, y = map(int, input().split())`,
    },
    {
      title: '3. List of N Integers',
      when: 'e.g., `1 2 4 3 5`',
      code: `arr = list(map(int, input().split()))`,
    },
    {
      title: '4. Fast Token Reader (Best for N ≥ 10⁴!)',
      when: 'Handles weird line breaks & multi-test `T` effortlessly',
      code: `import sys

def solve():
    data = sys.stdin.read().split()
    it = iter(data)
    n = int(next(it))
    arr = [int(next(it)) for _ in range(n)]
    # Collect lines in out[] and print once:
    print(sum(arr))

solve()`,
    },
    {
      title: '5. Legacy File I/O (Pre-Dec 2020 Only)',
      when: 'Only when the problem explicitly says `cow.in` / `cow.out`',
      code: `with open("speeding.in", "r") as fin:
    data = fin.read().split()
# ... compute ans ...
with open("speeding.out", "w") as fout:
    fout.write(str(ans) + "\\n")`,
    },
    {
      title: '6. Multiple Independent Test Cases (`T`)',
      when: 'Modern 2024–26 Bronze problems often start with `T`',
      code: `import sys
data = sys.stdin.read().split()
it = iter(data)
t = int(next(it))
out = []
for _ in range(t):
    n = int(next(it))
    # Solve cleanly with fresh variables!
    out.append(str(ans))
sys.stdout.write("\\n".join(out) + "\\n")`,
    },
  ],
  essentials: [
    { name: 'Sort numbers / custom key', code: 'arr.sort()  # or sorted(arr, key=lambda x: (x[1], -x[0]))' },
    { name: '2D grid (SAFE — no aliasing!)', code: 'grid = [[0] * cols for _ in range(rows)]' },
    { name: 'Count frequencies in O(N)', code: 'from collections import Counter\ncnt = Counter(arr)' },
    { name: 'Fast queue for BFS', code: 'from collections import deque\nq = deque([start])  # use q.popleft(), NOT list.pop(0)!' },
    { name: 'Letter index A–Z or a–z', code: 'idx = ord(ch) - ord("A")  # 0..25' },
    { name: 'Exact integer ceil(a / b)', code: 'ceil_div = (a - 1) // b + 1  # for positive a, b' },
    { name: 'Fast string building', code: 'parts = []; parts.append("M"); s = "".join(parts)' },
    { name: 'Join output list cleanly', code: 'print(" ".join(map(str, ans)))  # zero trailing space!' },
  ],
  compat369: [
    { feature: 'f-strings `f"{a} {b}"`', ok: true, note: 'Supported since Python 3.6!' },
    { feature: '`collections.Counter`, `deque`, `defaultdict`', ok: true, note: 'All work great in 3.6.9.' },
    { feature: '`math.gcd(a, b)`', ok: true, note: 'Supported in 3.6.9 (`lcm = a // math.gcd(a, b) * b`).' },
    { feature: 'Walrus operator `:=`', ok: false, note: 'Added in 3.8 — causes SyntaxError on USACO!' },
    { feature: '`math.comb()`, `math.perm()`, `math.lcm()`, `math.isqrt()`', ok: false, note: 'Added in 3.8–3.9 — write simple helpers instead!' },
    { feature: 'Type hints like `list[int]` or `dict[str, int]`', ok: false, note: 'Added in 3.9 — omit hints or skip them in contests.' },
    { feature: '`str.removeprefix()` / `match-case`', ok: false, note: 'Added in 3.9–3.10 — use slicing / `if-elif`.' },
    { feature: '`functools.cache`', ok: false, note: 'Added in 3.9 — use `@lru_cache(None)` from `functools`.' },
  ],
  bugFlashcards: [
    {
      id: 'fc-alias',
      front: 'grid = [[0] * 3] * 3\ngrid[0][0] = 9\n# What is grid[1][0]?',
      back: '9! (TRAP!) Multiplying a list copies the SAME row reference 3 times. Fix: `grid = [[0] * 3 for _ in range(3)]`.',
    },
    {
      id: 'fc-strsort',
      front: 'nums = input().split()  # "10 2 9"\nnums.sort()\n# What is nums?',
      back: '["10", "2", "9"]! Strings sort alphabetically ("1" < "2"). Always convert first: `list(map(int, input().split()))`.',
    },
    {
      id: 'fc-pop0',
      isProse: true,
      front: 'Why does `q.pop(0)` cause TLE when `N = 100,000`?',
      back: 'Removing index 0 shifts all remaining elements left — O(N) each, so O(N²) total! Use `collections.deque` and `q.popleft()` for O(1).',
    },
    {
      id: 'fc-listin',
      front: 'if x in seen_list:\n    # inside loop of 100,000',
      back: 'O(N²) total! Scanning a `list` takes O(N). Convert to a `set` (`seen = set()`) for O(1) average lookup.',
    },
    {
      id: 'fc-float',
      front: 'x = 10**18 + 2\nprint(x // 2 == int(x / 2))',
      back: 'False! `x // 2` is `...001`, while `int(x / 2)` rounds to `...000` because `/` uses 53-bit floats. ALWAYS use `//` for integer math!',
    },
    {
      id: 'fc-copy',
      front: 'b = a\nb.sort()\n# Did a change too?',
      back: 'YES! `b = a` only makes another name for the SAME list. Write `b = sorted(a)` or `b = a[:]` to keep `a` unchanged.',
    },
    {
      id: 'fc-space',
      front: 'for x in ans:\n    print(x, end=" ")',
      back: 'Prints a TRAILING SPACE at the end of the line (can cause WA!). Use `print(" ".join(map(str, ans)))` instead.',
    },
    {
      id: 'fc-rec',
      isProse: true,
      front: 'What happens with recursive DFS on a path of `N = 3,000` nodes?',
      back: 'CRASH: `RecursionError` (Python default limit is ~1,000). Use an iterative stack (`list`) or queue (`deque`) instead!',
    },
  ],
};

// Calibrated conservatively for Python 3.6.9 (4-second limit per test case on USACO)
export const COMPLEXITY_BOUNDS = [
  { key: 'o1', label: 'O(1)', maxN: 1e18, desc: 'Direct math formula, constant grid', calc: () => 1 },
  { key: 'ologn', label: 'O(log N)', maxN: 1e18, desc: 'Halving, binary search, math.gcd', calc: (n) => Math.max(1, Math.ceil(Math.log2(Math.max(2, n)))) },
  { key: 'on', label: 'O(N)', maxN: 1e6, desc: 'Single pass, greedy scan, prefix sums', calc: (n) => n },
  { key: 'onlogn', label: 'O(N log N)', maxN: 2e5, desc: 'Timsort `.sort()`, sweep line', calc: (n) => n * Math.max(1, Math.log2(Math.max(2, n))) },
  { key: 'onsqrtn', label: 'O(N√N)', maxN: 2e4, desc: 'Divisor loops up to √x', calc: (n) => n * Math.sqrt(n) },
  { key: 'on2', label: 'O(N²)', maxN: 3000, desc: 'Nested loops over all pairs `(i, j)`', calc: (n) => n * n },
  { key: 'on3', label: 'O(N³)', maxN: 200, desc: 'Triple loop over triplets `(i, j, k)`', calc: (n) => n * n * n },
  { key: 'o2n', label: 'O(2ⁿ · N)', maxN: 18, desc: 'Recursive subsets (skip / take)', calc: (n) => (n > 35 ? 1e30 : Math.pow(2, n) * n) },
  { key: 'onfact', label: 'O(N!)', maxN: 9, desc: 'Permutations / backtracking', calc: (n) => {
    if (n > 15) return 1e30;
    let r = 1;
    for (let i = 2; i <= n; i += 1) r *= i;
    return r;
  } },
];

export const COMPLEXITY_PRESETS = [
  { label: 'N = 8', n: 8 },
  { label: 'N = 18', n: 18 },
  { label: 'N = 100', n: 100 },
  { label: 'N = 400', n: 400 },
  { label: 'N = 1,000', n: 1000 },
  { label: 'N = 3,000', n: 3000 },
  { label: 'N = 100,000', n: 100000 },
  { label: 'N = 500,000', n: 500000 },
  { label: 'N = 10⁹', n: 1e9 },
];

// Official USACO Guide Beginner Starter Ladder (Easy → First Full Contests)
export const STARTER_LADDER_IDS = [
  { id: 'feb18-bronze-1', step: 1, tag: 'First Win (10 min)', why: 'Pure 3-case math + file I/O warmup.' },
  { id: 'dec20-bronze-1', step: 2, tag: 'First stdin Win', why: 'Sort 7 ints and subtract — zero tricks!' },
  { id: 'jan19-bronze-1', step: 3, tag: 'First Simulation', why: 'Try all 3 starting cups & track swaps.' },
  { id: 'dec18-bronze-1', step: 4, tag: 'Cyclic Modulo', why: '100 pours with `i % 3` and `min()`.' },
  { id: 'dec15-bronze-2', step: 5, tag: 'Expand 100 Miles', why: 'Turn intervals into simple length-100 lists.' },
  { id: 'jan16-bronze-1', step: 6, tag: 'Backward Thinking', why: 'Official USACO Guide FAQ starter!' },
];

export const SPRINT_PLAN = [
  {
    day: 'Day 1 · Dec 31',
    time: '~90 min',
    focus: 'USACO 101, Python I/O & First 3 Wins',
    goal: 'Learn how contests & 700/1000 scoring work, master `input()` vs `sys.stdin`, and grab 3 confidence-building ACs!',
    moduleIds: ['start-here', 'time-comp'],
    problemIds: ['feb18-bronze-1', 'dec20-bronze-1', 'jan19-bronze-1'],
  },
  {
    day: 'Day 2 · Jan 1',
    time: '~90 min',
    focus: 'Python Data Structures & Simulation',
    goal: 'Practice safe 2D lists, frequency lists, cyclic `%`, and range discretization (`Speeding Ticket`).',
    moduleIds: ['intro-ds', 'simulation'],
    problemIds: ['dec18-bronze-1', 'dec15-bronze-2', 'open18-bronze-1'],
  },
  {
    day: 'Day 3 · Jan 2',
    time: '~2 hrs',
    focus: 'Complete Search (Very Frequent!)',
    goal: 'Master `i < j` loops, boundary-point reduction (`10⁹ → N`), and hypothesis testing (`Contaminated Milk`).',
    moduleIds: ['intro-complete'],
    problemIds: ['dec20-bronze-2', 'open22-bronze-2', 'dec15-bronze-3'],
  },
  {
    day: 'Day 4 · Jan 3',
    time: '~90 min',
    focus: 'Sorting, Sets & Dicts',
    goal: 'Use `.sort()`, `set`, and `dict`/`Counter` to beat `O(N²)` TLE and track states cleanly.',
    moduleIds: ['intro-sorting', 'intro-sets'],
    problemIds: ['dec22-bronze-1', 'feb17-bronze-1', 'feb21-bronze-1'],
  },
  {
    day: 'Day 5 · Jan 4',
    time: '~2 hrs',
    focus: 'Casework & Greedy (Very Frequent!)',
    goal: 'Build right-to-left intuition: sorted suffix, backward deduction, and duplicate-safe comparisons.',
    moduleIds: ['casework', 'intro-greedy'],
    problemIds: ['jan16-bronze-1', 'jan19-bronze-2', 'jan18-bronze-3', 'feb18-bronze-3'],
  },
  {
    day: 'Day 6 · Jan 5',
    time: '~2 hrs',
    focus: 'Ad Hoc & Real 2024–26 Bronze Style',
    goal: 'Tackle modern multi-test stdin problems: draw small cases, spot invariants, use `//` not `/`.',
    moduleIds: ['ad-hoc'],
    problemIds: ['dec24-bronze-3', 'feb25-bronze-2', 's26c1-bronze-1'],
  },
  {
    day: 'Day 7 · Jan 6',
    time: '~90 min',
    focus: 'High-Payoff Extras (Rects, Graphs, Rec)',
    goal: 'Learn `max(0, ...)` overlap clamping, unique-sink trees, and basic subset/backtrack recursion.',
    moduleIds: ['rect-geo', 'intro-graphs', 'complete-rec'],
    problemIds: ['dec16-bronze-1', 'open19-bronze-2', 'cses-1622'],
  },
  {
    day: 'Day 8 · Jan 7',
    time: '~75 min',
    focus: 'Dress Rehearsal & Mock 700+ Check',
    goal: 'Score 70%+ on the Readiness Exam, flip through Python 3.6.9 flashcards, check usaco.org login & rest!',
    moduleIds: ['bronze-conclusion'],
    problemIds: ['s26c2-bronze-1', 's26c2-bronze-3'],
  },
];

export const SPRINT_CHECKLIST = [
  { id: 'acct', group: 'Account & Rules', text: 'Create/verify free account on usaco.org and confirm you are in Bronze division.' },
  { id: 'rules', group: 'Account & Rules', text: 'Disable AI/Copilot/ChatGPT completely — solo work only, no templates, no VPN.' },
  { id: 'window', group: 'Account & Rules', text: 'Pick one quiet 4-hour block between Fri Jan 8 and Mon Jan 11, 2027 (with scratch paper!).' },
  { id: 'py369', group: 'Python 3.6.9 Setup', text: 'Avoid 3.8+ syntax: NO `:=`, NO `math.comb/lcm/isqrt`, NO `list[int]` hints, NO `match`.' },
  { id: 'fastio', group: 'Python 3.6.9 Setup', text: 'Type `sys.stdin.read().split()` cleanly from memory for big inputs and multi-test `T`.' },
  { id: 'grid', group: 'Python 3.6.9 Setup', text: 'Build 2D grids with `[[0] * cols for _ in range(rows)]` — never `[[0] * cols] * rows`.' },
  { id: 'div', group: 'Python 3.6.9 Setup', text: 'Use integer `//` (never float `/`) and `"".join()` instead of `s += ch`.' },
  { id: 'read-all', group: 'Contest Execution', text: 'First 10 min: read ALL 3 problems before coding — attack the easiest one first.' },
  { id: 'subtasks', group: 'Contest Execution', text: 'Grab partial subtask points early! 700/1000 promoted every single 2025–26 contest.' },
  { id: 'last-sub', group: 'Contest Execution', text: 'Remember ONLY your last submission counts — never overwrite a passing solution with a broken one!' },
];

export const BRONZE_PHASES = [
  { id: 'phase-0', number: 1, title: 'Start Here & Foundations', subtitle: 'USACO 101, Python I/O, Big-O, and lists' },
  { id: 'phase-1', number: 2, title: 'Implementation & Complete Search', subtitle: 'Simulation, brute force, and basic recursion' },
  { id: 'phase-2', number: 3, title: 'Sorting, Sets & Dicts', subtitle: 'Ordering data and fast O(1) lookups in Python' },
  { id: 'phase-3', number: 4, title: 'Core Patterns & Jan 2027 Strategy', subtitle: 'Casework, greedy, ad hoc, graphs, geometry & exam plan' },
];

export const BRONZE_MODULES = [
  {
    id: 'start-here',
    phaseId: 'phase-0',
    order: 1,
    title: 'Start Here: USACO 101 & Python I/O',
    shortTitle: 'Start Here (101)',
    frequency: 'Start First',
    frequencyTone: 'capstone',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/general/expected-knowledge',
    analogy: 'Think of USACO like a 3-question open-scratch-paper puzzle contest with a super-picky automatic robot grader: if you print even one extra space or debug word, the robot marks it wrong!',
    spotCue: 'If a problem is from Dec 2020 onward (including Jan 2027), it uses standard input/output (`input()` / `print()`). Older problems say `problem.in` / `problem.out`.',
    summary: 'Everything a first-time competitor needs: how contests are scored out of 1000, how to read input cleanly in Python 3.6.9, and how to grab your first 3 AC wins.',
    tutorTip: 'Everyone starts in Bronze! You do NOT need to solve all 3 problems perfectly — every 2025–26 contest promoted to Silver at 700 / 1000 (~2 full solves + a few subtask cases!). On practice problems, try on paper for 15–20 min before peeking at a hint.',
    keyConcepts: [
      {
        title: 'How the 1000-Point Score Works',
        detail: 'Each contest has 3 problems worth ~333.3 pts each. The sample test case (Test #1) is worth 0 points and must pass to unlock feedback on hidden cases. Every hidden test counts equally (e.g., 11 hidden tests ≈ 30.3 pts each).',
        formula: '333.3 pts × 2 solved + 34 pts subtasks ≥ 700 ✓',
      },
      {
        title: 'Reading Input in Python (Two Modes)',
        detail: 'Small inputs? Use `map(int, input().split())`. Large or multi-line/multi-test `T` inputs? Use `sys.stdin.read().split()` with an iterator — it ignores weird blank lines and is way faster.',
        formula: 'a, b = map(int, input().split())',
      },
      {
        title: 'Python 3.6.9 on USACO!',
        detail: 'USACO’s official judge runs `Python 3.6.9`. f-strings (`f"{x}"`), `Counter`, `deque`, and `math.gcd` all work — but `:=`, `math.comb()`, `math.lcm()`, `list[int]` hints, and `match` will crash!',
        formula: 'Stick to Python 3.6 syntax (no `:=`, no `math.comb`)',
      },
      {
        title: 'The 15–20 Minute Practice Rule',
        detail: 'From USACO Guide’s top winners: wrestle with a Bronze problem on paper for 15–20 min. If truly stuck, read ONLY the first hint, close it, and finish coding yourself — typing the code builds contest muscle memory.',
      },
    ],
    pitfalls: [
      {
        title: 'Leaving debug `print()` or trailing spaces',
        fix: 'Remove every debug line (or write to `sys.stderr`). To print a list on one line without a trailing space, use `print(" ".join(map(str, ans)))`.',
      },
      {
        title: 'Sorting strings instead of integers',
        fix: '`input().split()` gives STRINGS (`"10" < "2"`!). Always convert with `int(...)` or `map(int, ...)` immediately when reading numbers.',
      },
      {
        title: 'Using `math.comb` / `math.lcm` / `:=` in contest',
        fix: 'Those require Python 3.8+, which fails on USACO’s Python 3.6.9 judge. Compute `lcm = a // math.gcd(a, b) * b` instead.',
      },
    ],
    pythonPattern: {
      label: 'Starter Python 3.6.9 stdin template (type fresh in contests)',
      when: 'Use this for any modern Dec 2020+ / Jan 2027 Bronze problem.',
      code: `import sys

def solve():
    # Read all whitespace-separated tokens safely
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)

    # Example: read N, then N integers
    n = int(next(it))
    nums = [int(next(it)) for _ in range(n)]

    # Compute answer and print cleanly
    print(sum(nums))

if __name__ == "__main__":
    solve()`,
    },
    arenaProblemIds: ['feb18-bronze-1', 'dec20-bronze-1', 'jan19-bronze-1'],
    quiz: [
      {
        id: 'st-1',
        difficulty: 'Core',
        question: 'In a USACO Bronze contest, there are 3 problems (1000 points total). What score promoted students to Silver in ALL 2025–2026 contests?',
        choices: ['500 / 1000', '700 / 1000', '850 / 1000', '1000 / 1000 only'],
        answerIndex: 1,
        explanation: 'All three 2025–26 contests and the 2025 US Open promoted at 700 / 1000 (~2 full solves plus a small slice of partial credit on the 3rd!).',
      },
      {
        id: 'st-2',
        difficulty: 'Trap',
        question: 'Which line of code will CRASH with a `SyntaxError` or `AttributeError` on USACO’s Python 3.6.9 judge?',
        choices: ['print(f"{a} {b}")', 'math.gcd(12, 18)', 'math.lcm(12, 18)', 'Counter(nums)'],
        answerIndex: 2,
        explanation: '`math.lcm()` was added in Python 3.9! On USACO’s Python 3.6.9, use `a // math.gcd(a, b) * b` instead. f-strings, `math.gcd`, and `Counter` all work in 3.6.9.',
      },
      {
        id: 'st-3',
        difficulty: 'Trap',
        question: 'You read `vals = input().split()` on input `"10 2 9"` and call `vals.sort()`. What is `vals[0]`?',
        choices: ['2', '"2"', '"10"', '9'],
        answerIndex: 2,
        explanation: '`input().split()` returns strings, not ints! Alphabetically, `"10"` comes before `"2"`. Always convert with `list(map(int, input().split()))`.',
      },
      {
        id: 'st-4',
        difficulty: 'Core',
        question: 'How does the sample test case (Test #1) count toward your official USACO score?',
        choices: ['Worth 100 points', 'Worth 0 points, but must pass before hidden tests count cleanly', 'Worth double the other tests', 'Only graded if you use file I/O'],
        answerIndex: 1,
        explanation: 'Sample test cases do NOT count toward your 1000-point score — only hidden cases do (e.g., 10–30 tests split evenly across 333.3 pts per problem).',
      },
    ],
  },
  {
    id: 'time-comp',
    phaseId: 'phase-0',
    order: 2,
    title: 'Time Complexity & Reading Constraints',
    shortTitle: 'Time Complexity',
    frequency: 'Foundation',
    frequencyTone: 'foundation',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/time-comp',
    analogy: 'Constraints are like a speed limit sign on the highway: before you even start the car, `N = 100,000` tells you a double loop (`N² = 10 billion` steps) will crash into a Time Limit Exceeded (`T`) wall.',
    spotCue: 'Look at the max `N` in the Input section first! `N ≤ 100` → simple loops work. `N ≤ 3,000` → `O(N²)`. `N ≤ 100,000` → `O(N log N)` or `O(N)`. `N ≤ 10⁹` → formula / `O(1)`.',
    summary: 'Estimate whether your Python solution finishes inside USACO’s 4-second limit BEFORE you write a line of code.',
    tutorTip: 'Keep your Python loops lean! Aim for ≤ 2×10⁷ simple loop iterations inside the 4s limit — if nested loops hit 10⁸+, stop and look for a `set`, `dict`, `sort()`, or math formula.',
    keyConcepts: [
      {
        title: 'Python’s Safe Operations Budget',
        detail: 'Even with a 4-second limit, Python loops have interpreter overhead. Stay safely around ≤ 2×10⁷ simple steps (roughly 10⁷ if doing dicts/sorting/strings inside the loop).',
        formula: 'Safe Python budget ≈ 2 × 10⁷ ops (4s limit)',
      },
      {
        title: 'Read N Backwards to Pick the Strategy',
        detail: 'N ≤ 18 → recursive subsets; N ≤ 200 → O(N³); N ≤ 3,000 → O(N²); N ≤ 2×10⁵ → O(N log N) or O(N); N ≤ 10⁹+ → math / O(log N) / O(1).',
        formula: 'N = 10⁵ → N² = 10¹⁰ (TLE!) · N log N ≈ 1.7×10⁶ (AC ✓)',
      },
      {
        title: 'Multiply Multi-Test Bounds (`T × N`)',
        detail: 'If a problem has `T = 100` test cases and `N = 5,000` with NO sum-of-N bound, worst case is `100 × 5,000² = 2.5×10⁹` (TLE!). Check for "the sum of N over all tests does not exceed..."',
        formula: 'Total work = T × work(N)',
      },
      {
        title: 'Hidden O(N) Operations in Python',
        detail: '`x in my_list`, `my_list.pop(0)`, and `s = s + "a"` each take O(N) inside a loop — secretly turning an innocent O(N) loop into O(N²)!',
      },
    ],
    pitfalls: [
      {
        title: 'Forgetting `x in list` scans the entire list',
        fix: 'Put lookup values into a `set()` (`seen = set()`) so `x in seen` takes O(1) average time instead of O(N).',
      },
      {
        title: 'Building huge strings with `s += ch` inside a loop',
        fix: 'Append pieces to a list (`parts.append(ch)`) and finish with `"".join(parts)`.',
      },
    ],
    pythonPattern: {
      label: 'Replacing O(N²) hidden loops with O(N) Python',
      when: 'Whenever `N ≥ 10,000` and you check membership or build a string.',
      code: `# Membership check: O(N) instead of O(N^2)!
seen = set()
duplicates = 0
for x in nums:
    if x in seen:
        duplicates += 1
    seen.add(x)

# String build: O(N) instead of repeated copies!
parts = []
for ch in text:
    if ch != "x":
        parts.append(ch)
result = "".join(parts)`,
    },
    arenaProblemIds: ['dec20-bronze-2', 'open22-bronze-2', 'feb22-bronze-1'],
    quiz: [
      {
        id: 'tc-1',
        difficulty: 'Core',
        question: 'A Bronze problem says `1 ≤ N ≤ 100,000`. Which Python time complexity is safely AC within 4 seconds?',
        choices: ['O(N³)', 'O(N²)', 'O(N log N) or O(N)', 'O(2ᴺ)'],
        answerIndex: 2,
        explanation: 'At `N = 100,000`, `N² = 10¹⁰` operations (instant TLE). `N log₂ N ≈ 1.7×10⁶` runs easily in well under 1 second in Python.',
      },
      {
        id: 'tc-2',
        difficulty: 'Trap',
        question: 'What makes this Python code time out (`T`) when `nums` has `100,000` distinct numbers?',
        code: `seen = []
for x in nums:
    if x not in seen:
        seen.append(x)`,
        choices: ['for loops cannot run 100,000 times', '`x not in seen` scans the entire list every time (O(N²)!)', '`append()` only works on strings', 'It uses more than 256 MB'],
        answerIndex: 1,
        explanation: 'Checking membership in a `list` walks from index 0 to the end (~5 billion checks total!). Changing `seen = []` to `seen = set()` and `seen.add(x)` makes it O(N).',
      },
      {
        id: 'tc-3',
        difficulty: 'Contest',
        question: 'A problem states `T ≤ 100` test cases and `N ≤ 5,000` (no bound on ΣN). What is the worst-case step count of an `O(N²)` algorithm?',
        choices: ['5 × 10⁵', '2.5 × 10⁷', '2.5 × 10⁹ (TLE in Python!)', '5 × 10¹¹'],
        answerIndex: 2,
        explanation: '`T × N² = 100 × 2.5×10⁷ = 2.5×10⁹`, over 100× above Python’s safe budget! Always multiply by `T`.',
      },
    ],
  },
  {
    id: 'intro-ds',
    phaseId: 'phase-0',
    order: 3,
    title: 'Python Lists, 2D Grids & Big Numbers',
    shortTitle: 'Lists & Grids',
    frequency: 'Foundation',
    frequencyTone: 'foundation',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/intro-ds',
    analogy: 'Think of a Python list as a row of numbered lockers (`0, 1, 2, …`). Making a 2D locker grid with `*` is a famous trap — it copies the SAME key onto every row!',
    spotCue: 'Grid problems, character counting (`A–Z`), or barn IDs numbered `1..N`.',
    summary: 'Build bug-free 1D/2D lists, frequency arrays, safe copies, and understand Python’s exact integer division.',
    tutorTip: 'Huge Python superpower: integers NEVER overflow! You can store `10**100` cleanly — just watch out for float division `/` which loses precision past `~9×10¹⁵`!',
    keyConcepts: [
      {
        title: 'Safe 2D Grids (List Comprehension)',
        detail: 'Always create 2D lists with `[[0] * cols for _ in range(rows)]`. Never write `[[0] * cols] * rows`, which makes every row point to the same list in memory!',
        formula: 'grid = [[0] * C for _ in range(R)]',
      },
      {
        title: '1-Indexed Lists Save Brainpower',
        detail: 'USACO numbers cows and barns `1..N`. Allocating `visited = [False] * (n + 1)` lets you index directly with `barn` without typing `barn - 1` everywhere.',
      },
      {
        title: 'Letter Frequency Lists (`ord`)',
        detail: 'For uppercase `A–Z` or lowercase `a–z`, `freq = [0] * 26` with `freq[ord(c) - ord("A")] += 1` is super fast and keeps letters in exact alphabetical order.',
      },
      {
        title: 'Safe Copying & Exact `//` Division',
        detail: 'Writing `b = a` does NOT copy a list — changes to `b` mutate `a`! Use `b = sorted(a)` or `b = a[:]`. Always use `//` for integer division, never `/`.',
      },
    ],
    pitfalls: [
      {
        title: 'Aliasing rows with `[[0] * m] * n`',
        fix: 'Changing `grid[0][1] = 5` silently changes `grid[1][1]`, `grid[2][1]`, … too! Always use a list comprehension.',
      },
      {
        title: 'Float precision loss with `/` on big ints',
        fix: '`10**18 + 1` divided with `/` rounds! Use `//` for exact integer division.',
      },
    ],
    pythonPattern: {
      label: 'Safe grids, copies, and A–Z frequency counting',
      when: 'Core building blocks used in nearly every Bronze problem.',
      code: `# 1. Safe 2D grid (independent rows!)
grid = [[0] * cols for _ in range(rows)]

# 2. Keep original list intact while sorting a copy
original = [4, 1, 3, 2]
ordered = sorted(original)  # original stays [4, 1, 3, 2]

# 3. Letter counts A..Z
freq = [0] * 26
for ch in word:
    freq[ord(ch) - ord("A")] += 1

# 4. Exact 1-indexed array for barns 1..n
visited = [False] * (n + 1)`,
    },
    arenaProblemIds: ['jan22-bronze-1', 'dec15-bronze-2', 'feb17-bronze-1', 'jan12-bronze-2'],
    quiz: [
      {
        id: 'ds-1',
        difficulty: 'Trap',
        question: 'What does this code print?',
        code: `grid = [[0] * 3] * 3
grid[0][2] = 7
print(grid[2][2])`,
        choices: ['0', '7', '3', 'IndexError'],
        answerIndex: 1,
        explanation: '`[[0] * 3] * 3` creates 3 references to the EXACT same inner list! Modifying row 0 also modifies rows 1 and 2. Always write `[[0] * 3 for _ in range(3)]`.',
      },
      {
        id: 'ds-2',
        difficulty: 'Trap',
        question: 'You want to compare `h` against its sorted version `s`. Why does `s = h; s.sort()` break your comparison?',
        choices: ['`sort()` returns a new list', 'Both `s` and `h` point to the same list, so `h` gets sorted too!', '`s.sort()` only works on tuples', 'It causes MemoryError'],
        answerIndex: 1,
        explanation: 'Use `s = sorted(h)` (or `s = h[:]`) so `h` preserves the original input order!',
      },
      {
        id: 'ds-3',
        difficulty: 'Core',
        question: 'Which expression safely converts uppercase letter `ch` (`"A"`–`"Z"`) into an array index `0`–`25`?',
        choices: ['int(ch)', 'ord(ch) - ord("A")', 'ord(ch) % 26', 'len(ch) - 1'],
        answerIndex: 1,
        explanation: '`ord("A")` is 65 and `ord("Z")` is 90, so subtracting `ord("A")` maps A→0, B→1, …, Z→25 cleanly.',
      },
    ],
  },
  {
    id: 'simulation',
    phaseId: 'phase-1',
    order: 4,
    title: 'Simulation & Grid/Array Modeling',
    shortTitle: 'Simulation',
    frequency: 'Somewhat Frequent',
    frequencyTone: 'medium',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/simulation',
    analogy: 'You’re acting out a board game step by step in Python — if the rules are tiny (100 miles, 3 cups, 100 pours), don’t overthink math shortcuts; act them out cleanly!',
    spotCue: 'Words like "simulate", "pour", "swap", "step by step", "3×3 board", or small fixed totals (100 miles, 100 pours).',
    summary: 'Model contest rules directly without off-by-one bugs using range expansion, `%` wraparound, and clean sets.',
    tutorTip: 'Bronze #1 is frequently a Simulation problem! Act out the sample input with pencil & paper first — if your Python variables match your paper trace line by line, you’ll nail it cleanly.',
    keyConcepts: [
      {
        title: 'Expand Small Intervals into Simple Lists',
        detail: 'In *Speeding Ticket*, the road is always 100 miles. Expanding each segment via `extend([speed] * length)` turns messy interval overlaps into a 1-line `zip()` comparison!',
        formula: 'limit.extend([speed] * length)',
      },
      {
        title: 'Cyclic Wraparound with `%`',
        detail: 'In *Mixing Milk*, pouring around 3 buckets repeats `0 → 1 → 2 → 0`. Using `frm = i % 3` and `to = (i + 1) % 3` removes all if-else wraparound bugs.',
        formula: 'pour = min(milk[frm], cap[to] - milk[to])',
      },
      {
        title: 'Try All Small Starting States',
        detail: 'In *Shell Game*, you don’t know which of the 3 shells started with the pebble — just simulate all 3 starting positions in a loop and take `max()`!',
      },
      {
        title: 'List All 8 Tic-Tac-Toe Lines Cleanly',
        detail: 'Convert each row, column, and diagonal into a `set` of 3 letters. `len(s) == 1` → solo winner; `len(s) == 2` → 2-cow team (`tuple(sorted(s))` avoids double-counting!).',
      },
    ],
    pitfalls: [
      {
        title: 'Initializing `max_over` to `-inf` instead of `0`',
        fix: 'In *Speeding Ticket*, if Bessie never speeds, output `0` — not a negative number! Start with `ans = 0`.',
      },
      {
        title: 'Double-counting a winning cow or team across 2 lines',
        fix: 'Store individual winners in a `set` and team pairs as `tuple(sorted(line_set))` in a second `set`.',
      },
      {
        title: 'Updating `milk[frm]` before computing `pour`',
        fix: 'Always compute `pour = min(milk[frm], cap[to] - milk[to])` FIRST, then subtract from `frm` and add to `to`.',
      },
    ],
    pythonPattern: {
      label: 'Mixing Milk (`%`) + Speeding Ticket (`extend` + `zip`)',
      when: 'Great blueprint for almost every Bronze #1 simulation.',
      code: `# Mixing Milk: 100 cyclic pours
for i in range(100):
    frm = i % 3
    to = (i + 1) % 3
    pour = min(milk[frm], cap[to] - milk[to])
    milk[frm] -= pour
    milk[to] += pour

# Speeding Ticket: expand both 100-mile journeys
limit, bessie = [], []
for length, spd in road_segs:
    limit.extend([spd] * length)
for length, spd in bessie_segs:
    bessie.extend([spd] * length)
max_over = max(0, max(b - l for b, l in zip(bessie, limit)))`,
    },
    arenaProblemIds: ['jan19-bronze-1', 'dec18-bronze-1', 'dec15-bronze-2', 'open18-bronze-1', 'jan21-bronze-1', 'feb15-bronze-1', 'dec20-silver-3'],
    quiz: [
      {
        id: 'sim-1',
        difficulty: 'Core',
        question: 'In *Mixing Milk*, bucket `frm` holds `milk[frm]` and bucket `to` has capacity `cap[to]` with `milk[to]` already inside. How much transfers?',
        choices: ['milk[frm]', 'cap[to] - milk[to]', 'min(milk[frm], cap[to] - milk[to])', 'min(cap[frm], cap[to])'],
        answerIndex: 2,
        explanation: 'Pouring stops as soon as the source empties OR the destination fills up — whichever is smaller.',
      },
      {
        id: 'sim-2',
        difficulty: 'Trap',
        question: 'On a 3×3 *Team Tic Tac Toe* board, a row reads `CCC`. What do we add to our winner sets?',
        choices: ['Only `"C"` to `solo` (`len(set) == 1`)', 'Only `("C", "C")` to `teams`', 'Both `solo` and `teams`', 'Neither'],
        answerIndex: 0,
        explanation: 'A 2-cow team requires TWO distinct cows each occupying at least one square (`len(set) == 2`). `len({"C"}) == 1` is strictly a solo win.',
      },
      {
        id: 'sim-3',
        difficulty: 'Contest',
        question: 'In *Speeding Ticket*, Bessie drives 5 mph BELOW the limit on every mile. What should your code print?',
        choices: ['-5', '0', '5', '100'],
        answerIndex: 1,
        explanation: 'Start with `max_over = 0` so negative differences never replace 0 when she never broke the speed limit.',
      },
    ],
  },
  {
    id: 'intro-complete',
    phaseId: 'phase-1',
    order: 5,
    title: 'Basic Complete Search (Brute Force)',
    shortTitle: 'Complete Search',
    frequency: 'Very Frequent',
    frequencyTone: 'high',
    estimatedMinutes: 30,
    guideUrl: 'https://usaco.guide/bronze/intro-complete',
    analogy: 'Think of trying every key on a small keyring instead of guessing — when there are only 100 or 1,000 possible answers, Python checks ALL of them in a blink!',
    spotCue: 'Small bounds (`N ≤ 50`, `100`, `1,000`), "find the best pair/triplet", "which suspect could be guilty?", or "minimum liars for some `x`".',
    summary: 'Systematically test every candidate — and shrink huge `10⁹` number lines down to just the `N` clue points.',
    tutorTip: 'One of the #1 MOST FREQUENT Bronze topics! Before inventing a complicated trick, ask: "Can I just loop over every candidate answer and check if it works?"',
    keyConcepts: [
      {
        title: 'Loops Over Distinct Pairs (`j = i + 1`)',
        detail: 'Start the inner loop at `i + 1` so each pair `(i, j)` is checked once with zero self-pairs and zero double-counting.',
        formula: 'for i in range(n): for j in range(i + 1, n):',
      },
      {
        title: 'Compare Squared Distances (No `math.sqrt`!)',
        detail: 'Square roots produce messy floats that can round wrong. Compare `(x1 - x2)**2 + (y1 - y2)**2 <= r**2` using exact Python ints!',
        formula: 'dx*dx + dy*dy <= r*r',
      },
      {
        title: 'Boundary-Point Reduction (`10⁹ → N`)',
        detail: 'In *Counting Liars*, `x` could be any integer in `[0, 10⁹]`, yet statements only flip true/false at the `N` given numbers `p_i`. Just test `x = p_i`!',
      },
      {
        title: 'Test Every Hypothesis (*Contaminated Milk*)',
        detail: 'For each milk `m = 1..M`: (1) check EVERY sick person drank `m` STRICTLY before getting sick (`t_drink < t_sick`), then (2) count DISTINCT people who ever drank `m`.',
      },
    ],
    pitfalls: [
      {
        title: 'Strict `<` vs inclusive `<=`',
        fix: 'In *Contaminated Milk*, drinking at `t = 3` and getting sick at `t = 3` does NOT count (use `<`). In *Counting Liars*, `"G 5"` is TRUE at `x = 5` (liar only when `x < 5`).',
      },
      {
        title: 'Counting duplicate drink rows instead of distinct people',
        fix: 'Track `earliest[person][milk] = min(...)` initialized to `INF`, then count how many distinct `p` in `1..N` have `earliest[p][milk] < INF`.',
      },
      {
        title: 'Checking impossible target sums in *Sleeping in Class*',
        fix: 'Only test target sums `S` that evenly divide `total_sum` (`total_sum % S == 0`)!',
      },
    ],
    pythonPattern: {
      label: 'Counting Liars boundary search + Contaminated Milk table',
      when: 'Classic Bronze complete-search templates you can adapt directly.',
      code: `# 1. Counting Liars: only test x = p_i from the clues!
best = n
for _, cand in clues:
    liars = 0
    for kind, pos in clues:
        if kind == "G" and cand < pos:
            liars += 1
        elif kind == "L" and cand > pos:
            liars += 1
    best = min(best, liars)

# 2. Contaminated Milk: earliest drink time per (person, milk)
INF = 10**9
earliest = [[INF] * (m + 1) for _ in range(n + 1)]
for p, milk, t in drinks:
    earliest[p][milk] = min(earliest[p][milk], t)`,
    },
    arenaProblemIds: ['dec20-bronze-2', 'open22-bronze-2', 'dec15-bronze-3', 'feb22-bronze-1', 'open16-bronze-2', 'open25-bronze-3', 'open17-silver-2'],
    quiz: [
      {
        id: 'cs-1',
        difficulty: 'Core',
        question: 'In *Counting Liars*, Bessie hides at any integer in `[0, 10⁹]`. Why is it safe to only test the `N` values `p_i`?',
        choices: ['She always stands on a cow', 'The answer is always the average', 'Truth values of `≥ p_i` and `≤ p_i` only change at the `p_i` points', 'Because `10⁹` is even'],
        answerIndex: 2,
        explanation: 'Between consecutive clue coordinates, no cow changes from truthful to lying; since `G`/`L` are inclusive, sliding onto a boundary `p_i` never hurts.',
      },
      {
        id: 'cs-2',
        difficulty: 'Trap',
        question: 'In *Contaminated Milk*, person 1 drank milk #4 at `t = 5` and `t = 9`, and got sick at `t = 5`. Could milk #4 be bad?',
        choices: ['Yes, because she drank it at t = 5', 'Yes, because she drank it twice', 'No — she had to drink it STRICTLY before getting sick (`t_drink < t_sick`)', 'Only if N = 1'],
        answerIndex: 2,
        explanation: 'Earliest drink of milk #4 is `t = 5`, which is NOT strictly `< 5`! So milk #4 is eliminated.',
      },
      {
        id: 'cs-3',
        difficulty: 'Core',
        question: 'How should we check if `(x1, y1)` is within radius `r` of `(x2, y2)` without floating-point bugs?',
        choices: ['int(math.sqrt((x1-x2)**2 + (y1-y2)**2)) <= r', '(x1-x2)**2 + (y1-y2)**2 <= r*r', 'abs(x1-x2) + abs(y1-y2) <= r', 'round(math.hypot(x1-x2, y1-y2)) <= r'],
        answerIndex: 1,
        explanation: 'Squaring both sides stays 100% in exact Python integers — zero rounding or `int()` truncation mistakes!',
      },
      {
        id: 'cs-4',
        difficulty: 'Core',
        question: 'Which nested loop tests every distinct unordered pair `(i, j)` in a list of length `n` exactly once?',
        choices: ['for i in range(n): for j in range(n):', 'for i in range(n): for j in range(i, n):', 'for i in range(n): for j in range(i + 1, n):', 'for i in range(n - 1): for j in range(1, n):'],
        answerIndex: 2,
        explanation: '`j` starting at `i + 1` ensures `i < j`, visiting all `n*(n-1)//2` distinct pairs with no repeats.',
      },
    ],
  },
  {
    id: 'complete-rec',
    phaseId: 'phase-1',
    order: 6,
    title: 'Recursion & Backtracking Basics',
    shortTitle: 'Recursion',
    frequency: 'Not Frequent',
    frequencyTone: 'low',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/complete-rec',
    analogy: 'Like exploring a maze by leaving breadcrumbs: try a hallway (choose), explore deeper (recurse), and pick up the breadcrumb when stepping back out (undo)!',
    spotCue: 'Very small `N` (`N ≤ 18` for subsets, `N ≤ 8` for permutations/arrangements) or "count all ways to arrange...".',
    summary: 'Generate subsets (`2ᴺ`) and unique permutations cleanly in Python using choose → recurse → undo.',
    tutorTip: 'Optional on Day 7 — focus on Complete Search, Simulation, Greedy, and Ad Hoc first! Still, knowing the 5-line `dfs(i, ...)` subset pattern unlocks harder Bronze #2 problems like *Air Cownditioning II*.',
    keyConcepts: [
      {
        title: 'Binary Subset Recursion (`2ᴺ`)',
        detail: 'At index `i`, either skip item `i` or take item `i`. For `N = 18`, that’s only `2¹⁸ = 262,144` choices!',
        formula: 'dfs(i + 1, s1 + w[i], s2) & dfs(i + 1, s1, s2 + w[i])',
      },
      {
        title: 'Always Undo Your Choice',
        detail: 'Whenever you modify a shared list/counter (`cnt[c] -= 1`, `col[c] = True`, `path.append(...)`), immediately reverse it right after returning from the recursive call.',
      },
      {
        title: 'Frequency Backtracking (No Duplicates!)',
        detail: 'In *Creating Strings*, count letter frequencies `cnt[26]` and loop `0..25`. Every generated string is automatically unique AND sorted alphabetically!',
      },
    ],
    pitfalls: [
      {
        title: 'Forgetting to restore state after returning',
        fix: 'Every `cnt[c] -= 1` / `path.append()` must have a matching `cnt[c] += 1` / `path.pop()` right underneath the recursive call.',
      },
      {
        title: 'Forgetting the base case (`if i == n:`)',
        fix: 'Without a base case returning immediately, Python hits `RecursionError`!',
      },
    ],
    pythonPattern: {
      label: 'Subset recursion + Frequency-array backtracking',
      when: 'Use when `N ≤ 18` (subsets) or string length `N ≤ 8` (permutations).',
      code: `# 1. Creating Strings: unique sorted permutations
cnt = [0] * 26
for ch in s:
    cnt[ord(ch) - ord("a")] += 1

out, path = [], []
def dfs():
    if len(path) == len(s):
        out.append("".join(path))
        return
    for c in range(26):
        if cnt[c] == 0:
            continue
        cnt[c] -= 1                 # choose
        path.append(chr(97 + c))
        dfs()                       # recurse
        path.pop()                  # undo!
        cnt[c] += 1                 # undo!`,
    },
    arenaProblemIds: ['cses-1623', 'cses-1622', 'cses-1624', 'jan23-bronze-2', 'dec13-bronze-3', 'cses-1625', 'open16-silver-1'],
    quiz: [
      {
        id: 'rec-1',
        difficulty: 'Core',
        question: 'In *Apple Division*, each of `N = 20` apples goes into Group 1 or Group 2. How many total leaf calls does `dfs(i, sum1, sum2)` hit?',
        choices: ['20', '400', '2²⁰ ≈ 1,048,576', '20! ≈ 2.4 × 10¹⁸'],
        answerIndex: 2,
        explanation: 'Every apple branches 2 ways (Group 1 or Group 2), creating `2ᴺ` leaves total.',
      },
      {
        id: 'rec-2',
        difficulty: 'Core',
        question: 'Why does looping `c = 0..25` over a letter frequency array `cnt[26]` beat generating all `N!` index permutations in *Creating Strings*?',
        choices: ['Uses less code', 'Emits each unique string ONCE in exact alphabetical order', 'Runs in O(N²)', 'Avoids base cases'],
        answerIndex: 1,
        explanation: 'Duplicate letters never create duplicate branches when you only pick each distinct available letter once per slot in `a..z` order!',
      },
      {
        id: 'rec-3',
        difficulty: 'Trap',
        question: 'In N-Queens on an 8×8 board, two queens `(r1, c1)` and `(r2, c2)` share a top-left-to-bottom-right (`\\`) diagonal when:',
        choices: ['r1 + c1 == r2 + c2', 'r1 - c1 == r2 - c2', 'r1 * c1 == r2 * c2', 'abs(r1 - r2) == 1'],
        answerIndex: 1,
        explanation: 'Moving down-right adds `+1` to both row and column, keeping `r - c` constant! (Top-right-to-bottom-left `/` keeps `r + c` constant.)',
      },
    ],
  },
  {
    id: 'intro-sorting',
    phaseId: 'phase-2',
    order: 7,
    title: 'Sorting in Python (`.sort()` & Keys)',
    shortTitle: 'Sorting',
    frequency: 'Not Frequent',
    frequencyTone: 'low',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/intro-sorting',
    analogy: 'Sorting a messy deck of cards lets you spot the best price, pair smallest with smallest, or group identical values right next to each other in one line of Python!',
    spotCue: 'Order of input doesn’t matter, `N ≤ 10⁵`, or "maximize revenue / count valid assignments / match cows to stalls".',
    summary: 'Leverage Python’s rock-solid O(N log N) Timsort (`arr.sort()` / `sorted()`) and tuple key sorting.',
    tutorTip: 'Python’s Timsort is guaranteed O(N log N) worst-case, and `.sort()` handles tuples like `(time, id)` cleanly out of the box!',
    keyConcepts: [
      {
        title: 'Sorting Reveals Optimal Cutoffs (*Cow College*)',
        detail: 'Sort tuition caps `c` ascending. At index `i`, exactly `n - i` cows will pay `c[i]`, giving revenue `c[i] * (n - i)` in one clean scan!',
        formula: 'revenue = c[i] * (n - i)',
      },
      {
        title: 'Break Ties Cleanly with Strict `>`',
        detail: 'Scanning ascending prices with `if rev > best_rev:` only updates when strictly better — automatically keeping the SMALLEST tied tuition!',
      },
      {
        title: 'Tiny Fixed Inputs (*Do You Know Your ABCs?*)',
        detail: 'Sort all 7 numbers! `A = x[0]`, `B = x[1]`, and `C = x[6] - A - B` (never assume `x[2] == C`, because `A + B` could be smaller than `C`!).',
      },
    ],
    pitfalls: [
      {
        title: 'Assuming `x[2]` is `C` after sorting 7 numbers',
        fix: 'For `A=2, B=2, C=10`, sorted order is `[2, 2, 4, 10, 12, 12, 14]`, so `x[2] = 4 = A+B`! Always compute `C = x[6] - x[0] - x[1]`.',
      },
      {
        title: 'Writing `arr = arr.sort()`',
        fix: '`arr.sort()` sorts IN PLACE and returns `None`! Either write `arr.sort()` alone OR `arr = sorted(arr)`.',
      },
    ],
    pythonPattern: {
      label: 'Cow College + Do You Know Your ABCs? in Python',
      when: 'When order doesn’t matter and a threshold or grouping pops right out.',
      code: `# Cow College: sort ascending, keep smallest tied price
c.sort()
best_rev, best_price = 0, 0
for i, price in enumerate(c):
    rev = price * (n - i)
    if rev > best_rev:
        best_rev, best_price = rev, price

# Do You Know Your ABCs?: 7 sorted ints
x = sorted(map(int, input().split()))
a, b = x[0], x[1]
c_val = x[6] - a - b
print(a, b, c_val)`,
    },
    arenaProblemIds: ['dec20-bronze-1', 'dec22-bronze-1', 'jan21-bronze-3'],
    quiz: [
      {
        id: 'srt-1',
        difficulty: 'Trap',
        question: 'What happens if you write `nums = nums.sort()` in Python?',
        choices: ['Sorts descending', 'Sets `nums` to `None`!', 'Raises SyntaxError', 'Creates a copy'],
        answerIndex: 1,
        explanation: '`.sort()` mutates the list in place and returns `None`! Call `nums.sort()` as its own statement, or use `nums = sorted(nums)`.',
      },
      {
        id: 'srt-2',
        difficulty: 'Trap',
        question: 'After sorting the 7 numbers `[A, B, C, A+B, B+C, C+A, A+B+C]` into `x[0..6]`, which formula ALWAYS equals `C` (with A ≤ B ≤ C)?',
        choices: ['x[2]', 'x[3]', 'x[6] - x[0] - x[1]', 'x[5] - x[1]'],
        answerIndex: 2,
        explanation: '`x[0]=A`, `x[1]=B`, and `x[6]=A+B+C` always hold, even when `A+B < C` puts `A+B` at `x[2]`.',
      },
      {
        id: 'srt-3',
        difficulty: 'Core',
        question: 'In *Cow College*, `c = [1, 6, 4, 6]`. After sorting `[1, 4, 6, 6]`, which tuition maximizes revenue (picking the smaller price on a tie)?',
        choices: ['1 (rev 4)', '4 (rev 12)', '6 (rev 12)', '6 (rev 18)'],
        answerIndex: 1,
        explanation: 'At price `4`, 3 cows pay (`4×3 = 12`). At price `6`, 2 cows pay (`6×2 = 12`). Using strict `>` while scanning ascending picks the smaller price `4`!',
      },
    ],
  },
  {
    id: 'intro-sets',
    phaseId: 'phase-2',
    order: 8,
    title: 'Sets, Dicts & Counting Frequencies',
    shortTitle: 'Sets & Dicts',
    frequency: 'Somewhat Frequent',
    frequencyTone: 'medium',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/intro-sets',
    analogy: 'A `set` is a club guest list that answers "is Bob inside?" in an instant; a `dict` (or `Counter`) is a tally sheet mapping any name or string to a number!',
    spotCue: 'Need "distinct items", "count how many times each string/pair appeared", "last known side of cow X", or timestamps up to `10⁹`.',
    summary: 'Replace slow linear scans with O(1) `set` / `dict` / `Counter` lookups and learn the event sweep-line idea.',
    tutorTip: 'In Python, `set`, `dict`, and `tuple` keys take just 1 line! Just remember: a `list` can’t be a dict key or set item — convert it to a `tuple` first.',
    keyConcepts: [
      {
        title: 'Counting with `dict` / `Counter`',
        detail: 'Use `freq[key] = freq.get(key, 0) + 1` (or `collections.Counter`) to count substrings like `"abb"` (*It’s Mooin’ Time*) or city-state pairs in O(N).',
        formula: 'freq[k] = freq.get(k, 0) + 1',
      },
      {
        title: 'State Tracking (`cow_side` dict)',
        detail: 'In *Why Did the Cow Cross the Road*, store each cow’s last seen side in a dict. Whenever `cow in side` and `side[cow] != cur_side`, increment `crossings`!',
      },
      {
        title: 'Relative Offsets & Same-Animal Trap',
        detail: 'In *Year of the Cow*, Python’s `%` handles negative years cleanly (`-1 % 12 == 11`!). Just step `year += step` FIRST before checking zodiac so "previous Ox Ox" moves `-12`, not `0`!',
      },
      {
        title: 'Sweep Line with an Active Set (Stretch)',
        detail: 'For `10⁹` intervals (*Lifeguards*), sort `(start, id)` and `(end, id)` events, toggle `id` in an `active` set, and credit `alone[sole]` whenever `len(active) == 1`.',
      },
    ],
    pitfalls: [
      {
        title: 'Same-animal off-by-12 bug in *Year of the Cow*',
        fix: 'Move `year += dir` at least once BEFORE comparing `ZODIAC[year % 12]` to the target animal!',
      },
      {
        title: 'Checking `if d[k]:` when `d` might not have `k`',
        fix: 'Use `d.get(k, 0)` or `if k in d:` to avoid `KeyError` crashes.',
      },
      {
        title: 'Modifying a `set` while looping over it',
        fix: 'Never add/remove from a `set` inside `for x in my_set:` — loop over `list(my_set)` or collect changes separately.',
      },
    ],
    pythonPattern: {
      label: 'Dict state tracking + Year of the Cow `% 12` trick',
      when: 'Whenever keys are strings, pairs, or sparse numbers up to `10⁹`.',
      code: `# 1. Track crossings with a dict
last_side = {}
crossings = 0
for cow, side in sightings:
    if cow in last_side and last_side[cow] != side:
        crossings += 1
    last_side[cow] = side

# 2. Year of the Cow: step FIRST so same animal = ±12!
year = birth[other_cow]
step = -1 if direction == "previous" else 1
year += step
while ZODIAC[year % 12] != target_animal:
    year += step
birth[new_cow] = year`,
    },
    arenaProblemIds: ['feb17-bronze-1', 'feb21-bronze-1', 'dec24-bronze-3', 'dec16-silver-2', 'open18-silver-2', 'jan18-silver-1'],
    quiz: [
      {
        id: 'set-1',
        difficulty: 'Core',
        question: 'In Python, what does `-1 % 12` evaluate to (useful in *Year of the Cow*)?',
        choices: ['-1', '1', '11', '0'],
        answerIndex: 2,
        explanation: 'Python’s `%` always matches the sign of the positive divisor `12`, giving `11` directly — safe for list indexing!',
      },
      {
        id: 'set-2',
        difficulty: 'Trap',
        question: 'Bessie is an Ox born in year `0`. Elsie is born in the `previous Ox` year from Bessie. What is Elsie’s birth year?',
        choices: ['0', '-1', '-11', '-12'],
        answerIndex: 3,
        explanation: 'It means strictly before Bessie, so you step at least 1 year back FIRST — landing at `-12`, not `0`!',
      },
      {
        id: 'set-3',
        difficulty: 'Trap',
        question: 'Which of these can be used as a key inside a Python `dict` or element inside a `set`?',
        choices: ['[1, 2] (a list)', '{"a": 1} (a dict)', '(1, 2) (a tuple)', '{1, 2} (a set)'],
        answerIndex: 2,
        explanation: 'Only hashable (immutable) objects can be dict keys / set elements! Use `tuple(sorted(pair))`, never a `list`.',
      },
    ],
  },
  {
    id: 'casework',
    phaseId: 'phase-3',
    order: 9,
    title: 'Casework & Backward Accounting',
    shortTitle: 'Casework',
    frequency: 'Not Frequent',
    frequencyTone: 'low',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/casework',
    analogy: 'Instead of writing one giant messy formula, list the 2 or 3 possible stories on paper ("skip teleporter", "enter at x", "enter at y") and take the best!',
    spotCue: 'Small finite choices (2–4 cases), even/odd parity, or "before and after" counts across levels.',
    summary: 'Split tricky logic into crisp, non-overlapping cases — and try solving from the end backwards.',
    tutorTip: 'Never rush nested `if-elif` chains! Write all cases cleanly in 1 line each, then check if any case overlaps or gets double-counted.',
    keyConcepts: [
      {
        title: 'List All 3 Routes (*Teleportation*)',
        detail: 'Going `a → b` with teleporter `x ↔ y` only has 3 sensible routes: walk direct, enter at `x`, or enter at `y`. Output `min()` of those 3!',
        formula: 'min(|a-b|, |a-x|+|b-y|, |a-y|+|b-x|)',
      },
      {
        title: 'Count Parity Only (*Even More Odd Photos*)',
        detail: 'Values don’t matter — only how many `even` and `odd` cows exist! Two odds merge into one even (`odd -= 2; even += 1`).',
      },
      {
        title: 'Work Backwards (*Promotion Counting*)',
        detail: 'Platinum’s gain `after[3] - before[3]` ALL came from Gold! Propagate promotions backward: Platinum ← Gold ← Silver ← Bronze.',
      },
    ],
    pitfalls: [
      {
        title: 'Forgetting `even > odd + 1` cap in *Even More Odd Photos*',
        fix: 'After reducing `while odd > even:`, if too many evens remain, you must merge extras into one group: `if even > odd + 1: even = odd + 1`.',
      },
      {
        title: 'Forgetting that someone promoted out of Gold reduces Gold’s net gain',
        fix: 'In *Promotion Counting*, `s_to_g = (after[2] - before[2]) + g_to_p` — always add those who left upward!',
      },
    ],
    pythonPattern: {
      label: 'Teleportation, Promotion Counting & Parity Casework',
      when: 'When splitting into clean cases beats brute force or simulation.',
      code: `# Teleportation: 3 routes
ans = min(abs(a - b), abs(a - x) + abs(b - y), abs(a - y) + abs(b - x))

# Promotion Counting: backward from Platinum
g_to_p = after[3] - before[3]
s_to_g = after[2] - before[2] + g_to_p
b_to_s = after[1] - before[1] + s_to_g

# Even More Odd Photos: reduce odds into evens
while odd > even:
    odd -= 2
    even += 1
if even > odd + 1:
    even = odd + 1
print(even + odd)`,
    },
    arenaProblemIds: ['feb18-bronze-1', 'jan16-bronze-1', 'jan21-bronze-2', 'jan23-bronze-1'],
    quiz: [
      {
        id: 'cw-1',
        difficulty: 'Core',
        question: 'In *Teleportation* (`a=3, b=10, x=8, y=2`), what is the shortest distance?',
        choices: ['2', '3', '5', '7'],
        answerIndex: 1,
        explanation: 'Walk `3 → 2` (1), teleport `2 ↔ 8` (0), walk `8 → 10` (2): total `3`, beating direct `7`.',
      },
      {
        id: 'cw-2',
        difficulty: 'Core',
        question: 'In *Even More Odd Photos*, you have `even = 0` and `odd = 5`. What is the max number of alternating groups?',
        choices: ['2', '3', '4', '5'],
        answerIndex: 1,
        explanation: 'Two pairs of odds become evens (`odd: 5→3→1`, `even: 0→1→2`), giving 3 alternating groups: Even, Odd, Even!',
      },
      {
        id: 'cw-3',
        difficulty: 'Contest',
        question: 'In *Promotion Counting*, Gold went `5 → 7` and Platinum went `1 → 2` (only upward promotions happen). How many promoted Silver → Gold?',
        choices: ['2', '3', '4', '5'],
        answerIndex: 1,
        explanation: '1 entered Platinum from Gold, so Gold needed `+2 + 1 = 3` promotions arriving from Silver!',
      },
    ],
  },
  {
    id: 'intro-greedy',
    phaseId: 'phase-3',
    order: 10,
    title: 'Greedy Algorithms & Invariants',
    shortTitle: 'Greedy',
    frequency: 'Very Frequent',
    frequencyTone: 'high',
    estimatedMinutes: 30,
    guideUrl: 'https://usaco.guide/bronze/intro-greedy',
    analogy: 'Like always grabbing the biggest bill first when making change: a simple local rule solves the whole problem in 10 lines — once you verify there’s no counterexample!',
    spotCue: '"Minimum number of moves/operations/cost", "maximum number of...", and `N ≤ 10⁵` (too big for brute force!).',
    summary: 'Spot invariants, sorted suffixes, and right-to-left deductions — tied for #1 most common topic in modern Bronze.',
    tutorTip: 'Whenever a greedy idea feels "almost right", immediately try to break it with a small weird example (`[2, 2, 1]` or `[1, 2, 3, 4]`). Also try scanning RIGHT-TO-LEFT!',
    keyConcepts: [
      {
        title: 'Rightmost Break Point (*Sleepy Cow Sorting*)',
        detail: 'Walk right-to-left for the first drop `p[i] > p[i+1]`. Cows `0..i` MUST move once each into the already-sorted suffix! Output `i + 1` (or `0` if sorted!).',
        formula: 'Rightmost p[i] > p[i+1] → ans = i + 1',
      },
      {
        title: 'Compare vs Sorted Copy (*Out of Place*)',
        detail: 'Let `k` be how many positions differ between `h` and `sorted(h)`. Duplicates already in place cancel automatically, so min arbitrary swaps = `max(0, k - 1)`!',
      },
      {
        title: 'Backward Deduction (*Taming the Herd*)',
        detail: 'Known log `a[i] > 0` forces `a[i-1] = a[i]-1` all the way back to breakout `0`. Sweeping right-to-left catches contradictions (`-1`) in O(N)!',
      },
      {
        title: 'Extend vs Restart (*Watching Mooloo*)',
        detail: 'At each day `d[i]`, pay `min(d[i] - d[i-1], 1 + k)`. Local optimal at every gap gives global minimum!',
      },
    ],
    pitfalls: [
      {
        title: 'Initializing *Sleepy Cow Sorting* to `n - 1` instead of `0`',
        fix: 'If `[1, 2, 3, 4]` is already sorted (or `n == 1`), zero moves are needed (`ans = 0`)!',
      },
      {
        title: 'Returning `-1` on sorted input in *Out of Place*',
        fix: 'When `k == 0`, return `max(0, k - 1)` → `0`, NOT `-1`!',
      },
      {
        title: 'Forgetting day 0 is ALWAYS a breakout in *Taming the Herd*',
        fix: 'If `a[0] > 0`, print `-1`. If `a[0] == -1`, set `a[0] = 0` before sweeping right-to-left.',
      },
    ],
    pythonPattern: {
      label: '3 classic Bronze greedy patterns in ~15 lines',
      when: 'Minimum steps, minimum swaps, or minimum subscription cost.',
      code: `# 1. Sleepy Cow Sorting: scan right-to-left
ans = 0
for i in range(n - 2, -1, -1):
    if p[i] > p[i + 1]:
        ans = i + 1
        break

# 2. Out of Place: mismatches vs sorted copy
s = sorted(h)
k = sum(1 for i in range(n) if h[i] != s[i])
swaps = max(0, k - 1)

# 3. Watching Mooloo: extend vs restart
cost = 1 + k_days
for i in range(1, n):
    cost += min(d[i] - d[i - 1], 1 + k_days)`,
    },
    arenaProblemIds: ['jan19-bronze-2', 'jan18-bronze-3', 'feb18-bronze-3', 'feb23-bronze-3', 'feb25-bronze-2', 's26c2-bronze-3'],
    quiz: [
      {
        id: 'gr-1',
        difficulty: 'Core',
        question: 'In *Sleepy Cow Sorting*, the cows stand in order `[1, 2, 4, 3, 5]`. What is the minimum number of moves?',
        choices: ['1', '2', '3', '4'],
        answerIndex: 2,
        explanation: 'Rightmost drop is `4 > 3` (indices 2 and 3). All 3 cows `[1, 2, 4]` at `0..2` must move into the sorted suffix `[3, 5]`, taking `3` steps.',
      },
      {
        id: 'gr-2',
        difficulty: 'Contest',
        question: 'In *Out of Place*, `[2, 3, 3, 4]` became `[3, 3, 4, 2]`. How many mismatches `k` vs sorted, and min swaps?',
        choices: ['k = 4, ans = 3', 'k = 3, ans = 2', 'k = 2, ans = 1', 'k = 3, ans = 3'],
        answerIndex: 1,
        explanation: 'Index 1 matches (`3 == 3`)! The other `k = 3` positions differ, so `k - 1 = 2` swaps restore sorted order.',
      },
      {
        id: 'gr-3',
        difficulty: 'Core',
        question: 'In *Making Mexes*, each operation sets any one element to any value. Min ops to make MEX equal `k`?',
        choices: ['count[k] + missing_below(k)', 'max(count[k], missing_below(k))', 'min(count[k], missing_below(k))', 'count[k]'],
        answerIndex: 1,
        explanation: 'One move can overwrite an extra `k` WITH a missing number in `0..k-1`, fixing both at once! So `max(count[k], missing_below(k))`.',
      },
      {
        id: 'gr-4',
        difficulty: 'Trap',
        question: 'In *Taming the Herd*, `log = [-1, -1, 3, -1]` (day 0..3). What is the output?',
        choices: ['1 2', '1 1', '-1 (contradiction!)', '2 3'],
        answerIndex: 2,
        explanation: 'Day 2 = `3` forces day 1 = `2` and day 0 = `1`, contradicting the guarantee that day 0 was a breakout (`0`). Output `-1`!',
      },
    ],
  },
  {
    id: 'ad-hoc',
    phaseId: 'phase-3',
    order: 11,
    title: 'Ad Hoc Puzzles & 2024–26 Bronze Style',
    shortTitle: 'Ad Hoc',
    frequency: 'Very Frequent',
    frequencyTone: 'high',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/ad-hoc',
    analogy: 'No memorized recipe needed — think like a detective testing `N = 1, 2, 3, 4` on scratch paper until the hidden rule jumps off the page!',
    spotCue: 'Recent 2024–26 problems (*It’s Mooin’ Time*, *Chip Exchange*, *Strange Function*) with unusual rules or huge numbers up to `10¹⁸`.',
    summary: 'Crack modern Bronze puzzles by drawing small cases, flipping direction (right-to-left), and avoiding float math.',
    tutorTip: 'Look at the real 2025–26 Bronze contests: almost EVERY contest has 1–2 Ad Hoc / observation problems! Don’t freeze if no textbook name pops up — grab scratch paper and trace small cases.',
    keyConcepts: [
      {
        title: 'Test Small Cases First (`N = 1, 2, 3, 4`)',
        detail: 'Patterns (even/odd parity, repeating cycles, worst-case bottlenecks) reveal themselves fast when you write 4 tiny examples by hand.',
      },
      {
        title: 'Flip Direction: Solve Backwards!',
        detail: 'In *It’s Mooin’ Time IV*, pressing `O` flips ALL earlier characters. Scanning RIGHT-TO-LEFT needs just ONE `flip` bit (`flip ^= 1`) in O(N)!',
        formula: 'if ch == "O": flip ^= 1',
      },
      {
        title: 'Huge Digits → Keep as a String!',
        detail: 'In *Strange Function*, if a number has `10⁵` digits (binary or decimal), process characters directly instead of converting to huge ints for arithmetic.',
      },
      {
        title: 'Exact Integer Ceiling Division',
        detail: 'For positive integers `a, b`, compute `ceil(a / b)` as `(a - 1) // b + 1` — never `math.ceil(a / b)`, which fails past `~10¹⁶`!',
      },
    ],
    pitfalls: [
      {
        title: 'Jumping straight to code before checking a small counterexample',
        fix: 'Spend 3 minutes trying to break your own formula on `N = 1`, `N = 2`, all-zeros, and alternating strings.',
      },
      {
        title: 'Using `math.ceil(a / b)` on `10¹⁸` values',
        fix: 'Float division `/` loses digits past 53 bits! Always write `(a - 1) // b + 1`.',
      },
    ],
    pythonPattern: {
      label: 'Right-to-left parity flip + exact integer ceiling',
      when: 'Modern 2025–26 toggle / math / worst-case Bronze problems.',
      code: `# Exact ceil(a / b) for positive ints (works even at 10**18!)
ceil_div = (a - 1) // b + 1

# Right-to-left toggle (It's Mooin' Time IV idea)
flip = 0
ans = [""] * n
for i in range(n - 1, -1, -1):
    ch = target[i]
    if flip:
        ch = "O" if ch == "M" else "M"
    ans[i] = ch
    if ch == "O":
        flip ^= 1
print("".join(ans))`,
    },
    arenaProblemIds: ['dec24-bronze-3', 'feb25-bronze-3', 's26c1-bronze-1', 's26c2-bronze-1', 's26c3-bronze-2', 'jan23-bronze-1'],
    quiz: [
      {
        id: 'ah-1',
        difficulty: 'Core',
        question: 'When a Bronze problem has a weird custom rule and NO obvious algorithm jumps out, what is the best first 5-minute move?',
        choices: ['Guess a random sorting trick', 'Write out `N = 1, 2, 3, 4` by hand & test going backwards', 'Skip the whole contest', 'Write a 200-line recursion'],
        answerIndex: 1,
        explanation: 'Tiny hand-traced examples expose parity, invariants, and reverse-simulation shortcuts faster than staring at code.',
      },
      {
        id: 'ah-2',
        difficulty: 'Trap',
        question: 'For positive integers `a, b` up to `10¹⁸`, which expression computes exact `ceil(a / b)` in Python without float bugs?',
        choices: ['math.ceil(a / b)', '(a - 1) // b + 1', 'a // b + 1', 'round(a / b + 0.5)'],
        answerIndex: 1,
        explanation: '`/` creates a 53-bit float that rounds values above `~9×10¹⁵`! `(a - 1) // b + 1` stays 100% exact integer arithmetic.',
      },
      {
        id: 'ah-3',
        difficulty: 'Contest',
        question: 'Why does reversing *It’s Mooin’ Time IV* (going right-to-left) make it O(N)?',
        choices: ['Strings sort faster reversed', 'Pressing `O` only flips characters strictly BEFORE it, so one `flip` bit tracks all future flips', 'Python strings are mutable backwards', 'It avoids loops'],
        answerIndex: 1,
        explanation: 'Walking backwards lets you know the exact total flips applied to every earlier character using a single `0/1` toggle!',
      },
    ],
  },
  {
    id: 'intro-graphs',
    phaseId: 'phase-3',
    order: 12,
    title: 'Intro to Graphs & Trees (Bronze Shortcuts)',
    shortTitle: 'Graphs & Trees',
    frequency: 'Rare',
    frequencyTone: 'low',
    estimatedMinutes: 20,
    guideUrl: 'https://usaco.guide/bronze/intro-graphs',
    analogy: 'A graph is just dots (stations/cows) connected by arrows or ropes (conveyor belts/paths). On Bronze, just counting how many arrows leave each dot often solves the entire problem!',
    spotCue: '`N` stations connected by `N - 1` belts/roads (a tree!), "can everyone reach station X?", or family relationships.',
    summary: 'Recognize trees and sinks (often 10 lines via `out_deg == 0`!) and write crash-proof iterative BFS in Python.',
    tutorTip: 'Don’t get intimidated by the word "Graph"! Bronze graph problems like *Milk Factory* only need a degree counter array — and if you ever do BFS/DFS in Python, use `deque` so `N = 3,000` never crashes recursion.',
    keyConcepts: [
      {
        title: 'Unique Sink in a Tree (*Milk Factory*)',
        detail: 'A tree has `N` nodes and `N - 1` edges (no cycles!). Station `i` is reachable from everyone if and only if EXACTLY ONE station has `out_deg[i] == 0`.',
        formula: '1 sink → print it · 2+ sinks → print -1',
      },
      {
        title: 'Counting Degrees (*Grass Planting*)',
        detail: 'No two fields within distance 2 can share grass → simply `max(degree) + 1`!',
      },
      {
        title: 'Iterative BFS with `deque`',
        detail: 'Python stops recursion around depth `1,000`. Use `collections.deque` and mark `visited[v] = True` WHEN PUSHING (not popping!) so nodes are never added twice.',
      },
    ],
    pitfalls: [
      {
        title: 'Marking `visited` on pop instead of push',
        fix: 'Multiple neighbors can enqueue the same node before it gets popped, causing huge slowdowns! Mark `visited[v] = True` right before `q.append(v)`.',
      },
      {
        title: 'Recursive DFS on `N ≥ 1,000` in Python',
        fix: 'A straight line of 3,000 barns hits `RecursionError`! Use `collections.deque` iteratively.',
      },
    ],
    pythonPattern: {
      label: 'Milk Factory (`out_deg`) + Safe Iterative BFS',
      when: 'Count degrees first; use `deque` BFS when reachability is needed.',
      code: `# 1. Milk Factory: unique sink check in O(N)
sinks = [i for i in range(1, n + 1) if out_deg[i] == 0]
print(sinks[0] if len(sinks) == 1 else -1)

# 2. Safe iterative BFS (never hits RecursionError!)
from collections import deque
vis = [False] * (n + 1)
vis[start] = True  # mark on PUSH!
q = deque([start])
while q:
    u = q.popleft()
    for v in adj[u]:
        if not vis[v]:
            vis[v] = True
            q.append(v)`,
    },
    arenaProblemIds: ['open19-bronze-2', 'feb19-bronze-2', 'feb18-bronze-2', 'open18-bronze-3', 'open19-bronze-3', 'jan19-silver-1', 'dec16-silver-3', 'open16-silver-3', 'jan18-silver-3'],
    quiz: [
      {
        id: 'gph-1',
        difficulty: 'Core',
        question: 'In *Milk Factory* (directed tree), stations `2` and `5` both have `out_deg == 0`. What is the answer?',
        choices: ['2', '5', '-1 (impossible!)', '7'],
        answerIndex: 2,
        explanation: 'Neither sink has an outgoing belt, so they can never reach each other. Only a UNIQUE sink works.',
      },
      {
        id: 'gph-2',
        difficulty: 'Trap',
        question: 'In iterative BFS using `collections.deque`, WHEN must you set `vis[v] = True`?',
        choices: ['When popping `v`', 'When pushing `v` into the deque', 'After the `while q:` loop ends', 'Only on leaf nodes'],
        answerIndex: 1,
        explanation: 'Marking on push guarantees every node enters the queue AT MOST once — preventing duplicate blowups!',
      },
      {
        id: 'gph-3',
        difficulty: 'Contest',
        question: 'Why do we avoid recursive DFS on a path graph of `N = 3,000` barns in Python?',
        choices: ['Python doesn’t allow functions', 'Default recursion depth is ~1,000 → `RecursionError`!', '`deque` uses less syntax', 'Trees cannot use DFS'],
        answerIndex: 1,
        explanation: 'A chain of length 3,000 exceeds Python’s default ~1,000 call stack limit. Use iterative BFS/DFS with `deque` or a `list` stack.',
      },
    ],
  },
  {
    id: 'rect-geo',
    phaseId: 'phase-3',
    order: 13,
    title: 'Rectangle Geometry',
    shortTitle: 'Rectangles',
    frequency: 'Rare',
    frequencyTone: 'low',
    estimatedMinutes: 10,
    guideUrl: 'https://usaco.guide/bronze/rect-geo',
    analogy: 'Every axis-aligned rectangle is just 4 numbers: left `x1`, bottom `y1`, right `x2`, top `y2`. Overlap width is simply "smallest right wall minus largest left wall" — clamped at `0`!',
    spotCue: '2 or 3 rectangles described by bottom-left `(x1, y1)` and top-right `(x2, y2)` corners.',
    summary: 'Compute bounding boxes and rectangle overlap areas in 3 lines — avoiding the infamous negative × negative bug.',
    tutorTip: 'Easiest 10 minutes of points in Bronze! Memorize `max(0, min(tr) - max(bl))` for BOTH x and y.',
    keyConcepts: [
      {
        title: 'Smallest Square Bounding Box (*Square Pasture*)',
        detail: 'Take global `min_x, max_x, min_y, max_y`. `side = max(max_x - min_x, max_y - min_y)`, output `side * side`!',
        formula: 'side = max(max_x - min_x, max_y - min_y)',
      },
      {
        title: 'Safe Overlap Area (Clamp Each Axis!)',
        detail: 'Wrap BOTH x-overlap and y-overlap in `max(0, ...)`. If they don’t overlap on either axis, area is cleanly `0`.',
        formula: 'max(0, min(ax2,bx2)-max(ax1,bx1)) * max(0, min(ay2,by2)-max(ay1,by1))',
      },
    ],
    pitfalls: [
      {
        title: 'Negative × negative = FAKE positive overlap!',
        fix: 'If rectangles are separated on both axes, `(-3) * (-3) = +9`! Always wrap EACH axis inside `max(0, ...)`.',
      },
    ],
    pythonPattern: {
      label: 'Overlap area + Square Pasture in 6 lines',
      when: 'Whenever rectangles share axis-aligned sides.',
      code: `# Overlap area (safe when rectangles don't touch!)
ox = max(0, min(ax2, bx2) - max(ax1, bx1))
oy = max(0, min(ay2, by2) - max(ay1, by1))
overlap = ox * oy

# Square Pasture: smallest square covering both
side = max(max(ax2, bx2) - min(ax1, bx1), max(ay2, by2) - min(ay1, by1))
print(side * side)`,
    },
    arenaProblemIds: ['dec16-bronze-1'],
    quiz: [
      {
        id: 'rg-1',
        difficulty: 'Trap',
        question: 'Box A is `[0,0]–[2,2]` and Box B is `[5,5]–[8,8]`. What happens if you multiply axis diffs WITHOUT `max(0, ...)`?',
        choices: ['Returns 0', 'Returns -9', 'Returns `(-3) * (-3) = +9` (fake overlap!)', 'Raises ValueError'],
        answerIndex: 2,
        explanation: 'Separated on both x and y gives two negative numbers whose product is positive `+9`! Clamp each axis with `max(0, ...)`.',
      },
      {
        id: 'rg-2',
        difficulty: 'Core',
        question: 'In *Square Pasture*, Box A is `(6,6)–(8,8)` and Box B is `(1,8)–(4,9)`. Smallest square area covering both?',
        choices: ['25', '36', '49', '64'],
        answerIndex: 2,
        explanation: 'Width is `8 - 1 = 7`, height is `9 - 6 = 3`. Square side = `max(7, 3) = 7`, area = `49`.',
      },
      {
        id: 'rg-3',
        difficulty: 'Core',
        question: 'Two rectangles only touch along an edge (`ax2 == bx1`). What does the clamped overlap formula return?',
        choices: ['Edge length', '0', '-1', 'None'],
        answerIndex: 1,
        explanation: '`ox = max(0, ax2 - ax2) = 0`, so `ox * oy = 0`. Zero area!',
      },
    ],
  },
  {
    id: 'bronze-conclusion',
    phaseId: 'phase-3',
    order: 14,
    title: 'Jan 2027 Contest Game Plan',
    shortTitle: 'Exam Game Plan',
    frequency: 'Capstone',
    frequencyTone: 'capstone',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/bronze-conclusion',
    analogy: 'A 4-hour contest is a hike, not a sprint: take 10 minutes to read the map first, bank the two easiest checkpoints cleanly, then climb the third for partial credit!',
    spotCue: 'Run through this exact script the morning of your Jan 8–11, 2027 First Contest.',
    summary: 'Calm 4-hour pacing, subtask harvesting for 700/1000, debugging workflow, and modern 2024–26 practice problems.',
    tutorTip: 'You do NOT need perfection! Passing #1 + #2 cleanly (667 pts) and grabbing just 1–2 subtask cases on #3 pushes you right over **700/1000 → Silver!**',
    keyConcepts: [
      {
        title: 'The 4-Hour Pacing Clock',
        detail: 'Min 0–10: Read ALL 3 problems & constraints on paper. Min 10–70: Solve & test easiest problem (333 pts). Min 70–160: Solve #2 (667 pts). Min 160–240: Grab simple brute-force subtasks on #3 first, then push for full AC!',
        formula: 'Read all 3 (10m) → #1 → #2 → #3 subtasks → full AC',
      },
      {
        title: 'Partial Credit Subtasks Win Promotions',
        detail: 'Stuck on `N = 10⁵`? Submit the simple `N ≤ 100` brute force first to bank real points, THEN optimize in a separate copy!',
      },
      {
        title: 'ONLY the Last Submission Counts',
        detail: 'Unlimited resubmissions, zero penalty — EXCEPT USACO grades your final submission only. Never leave a broken experiment as your last upload!',
      },
      {
        title: 'Practice the Real 2024–26 Style',
        detail: 'Recent Bronze contests use multi-test `T` stdin + clever Ad Hoc / Greedy twists (*Chip Exchange*, *It’s Mooin’ Time I–IV*, *Making Mexes*, *Purchasing Milk*, *Strange Function*).',
      },
    ],
    pitfalls: [
      {
        title: 'Getting stuck on one problem for 90+ minutes',
        fix: 'Set a 25-minute "zero progress" alarm: if nothing clicks, switch to another problem and come back later with fresh eyes!',
      },
      {
        title: 'Forgetting to turn off AI / Copilot extensions',
        fix: 'USACO actively runs integrity checks and notifies schools. Close ChatGPT/Copilot BEFORE clicking Start!',
      },
    ],
    pythonPattern: {
      label: 'Clean Jan 2027 multi-test Python 3.6.9 starter',
      when: 'Type cleanly from memory once the contest window opens.',
      code: `import sys

def solve_one(it):
    n = int(next(it))
    # Solve one test case with fresh local variables!
    return str(n)

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)
    t = int(next(it))
    out = [solve_one(it) for _ in range(t)]
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    main()`,
    },
    arenaProblemIds: ['dec24-bronze-3', 'feb25-bronze-2', 'feb25-bronze-3', 'open25-bronze-3', 's26c1-bronze-1', 's26c2-bronze-1', 's26c2-bronze-3', 's26c3-bronze-2'],
    quiz: [
      {
        id: 'csf-1',
        difficulty: 'Core',
        question: 'With 2 hours left, you finished Problem #1 (333 pts) and #2 (333 pts), and Problem #3 looks hard for `N = 10⁵` but has a subtask `N ≤ 100`. Best move?',
        choices: ['Skip submitting #3 unless you solve `N = 10⁵`', 'Write and submit the clean `N ≤ 100` brute force to lock in 700+ pts first!', 'Rewrite #1 to be shorter', 'Logout early'],
        answerIndex: 1,
        explanation: 'Banking partial credit crosses **700 / 1000** immediately — then you can calmly work on optimizing #3 without stress!',
      },
      {
        id: 'csf-2',
        difficulty: 'Trap',
        question: 'With 5 minutes left, you submit a risky optimization that drops your score from 10/10 to 3/10. What counts?',
        choices: ['10/10 (best)', '6.5/10 (average)', '3/10 (ONLY the last submission counts!)', 'Penalty-adjusted score'],
        answerIndex: 2,
        explanation: 'Immediately re-upload your saved 10/10 version before the timer hits 0:00!',
      },
      {
        id: 'csf-3',
        difficulty: 'Core',
        question: 'Which item IS strictly allowed during an official USACO contest?',
        choices: ['GitHub Copilot autocomplete', 'Copying a pre-written template from GitHub', 'Reading official Python library syntax docs', 'Texting a classmate for a hint'],
        answerIndex: 2,
        explanation: 'Only standard language syntax/library documentation is permitted. Solo work, zero AI, zero templates, zero VPN.',
      },
    ],
  },
];

// Optional Silver-Bridge extras already in the 61-problem Arena catalog
export const BONUS_BRIDGE_PROBLEM_IDS = [
  { id: 'jan12-bronze-2', label: '1D Difference Array (Bronze!)' },
  { id: 'jan17-silver-2', label: 'Prefix Sums Split Point' },
  { id: 'feb17-silver-2', label: 'Sliding Window / Prefix Sums' },
  { id: 'dec17-silver-1', label: 'Suffix Min & Exact Fractions' },
  { id: 'cses-1652', label: '2D Prefix Sums' },
  { id: 'jan19-silver-2', label: 'Grid Flood Fill (Iterative BFS)' },
];

// Deterministically rebalance non-numeric quiz choices across A/B/C/D
const SKIP_SHUFFLE = new Set(['sim-2']);
(function balanceQuizChoices() {
  let idx = 0;
  for (const mod of BRONZE_MODULES) {
    for (const q of mod.quiz) {
      if (SKIP_SHUFFLE.has(q.id)) continue;
      const isNumeric = q.choices.every((c) => /^-?\d/.test(String(c).trim()));
      if (isNumeric) continue;
      const target = idx % q.choices.length;
      idx += 1;
      if (q.answerIndex !== target) {
        const tmp = q.choices[target];
        q.choices[target] = q.choices[q.answerIndex];
        q.choices[q.answerIndex] = tmp;
        q.answerIndex = target;
      }
    }
  }
})();

export function getAllQuizQuestions() {
  const all = [];
  for (const mod of BRONZE_MODULES) {
    for (const q of mod.quiz) {
      all.push({
        ...q,
        moduleId: mod.id,
        moduleTitle: mod.shortTitle,
        frequency: mod.frequency,
        frequencyTone: mod.frequencyTone,
      });
    }
  }
  return all;
}
