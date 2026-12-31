// USACO Bronze Interactive Learning Hub — Official 2026–2027 Curriculum Data
// Grounded in usaco.org official details/instructions/results & usaco.guide/bronze modules.

export const CONTEST_INFO = {
  season: '2026–2027',
  firstContestDateIso: '2027-01-08T08:00:00-08:00', // Friday Jan 8, 2027 PT
  targetProfile: 'Eastlake HS · 11th Grade · Sammamish, WA',
  formatSummary: '3 problems · 4 continuous hours · 1000 points total (~333 pts each)',
  timeLimits: {
    cpp: '2 seconds per test case (g++ -O2, C++17)',
    java: '4 seconds per test case (OpenJDK 11)',
    python: '4 seconds per test case (Python 3)',
  },
  memoryLimitMb: 256,
  schedule: [
    {
      name: 'First Contest',
      dates: 'Jan 8–11, 2027',
      window: '4 hours (Fri–Mon)',
      status: 'next',
      note: 'Primary Bronze target — start strong with 700+ pace',
    },
    {
      name: 'Second Contest',
      dates: 'Jan 29–Feb 1, 2027',
      window: '4 hours (Fri–Mon)',
      status: 'upcoming',
      note: 'Second chance to promote or compete in Silver',
    },
    {
      name: 'Third Contest',
      dates: 'Feb 19–22, 2027',
      window: '4 hours (Fri–Mon)',
      status: 'upcoming',
      note: 'Final regular-season window before US Open',
    },
    {
      name: 'US Open Contest',
      dates: 'Mar 13, 2027',
      window: '5 hours (Sat, tougher)',
      status: 'upcoming',
      note: 'Season championship — historically slightly harder problems',
    },
  ],
  recentCutoffs: [
    { contest: '2025 US Open', cutoff: 700, total: 1000 },
    { contest: '2025–26 Contest 1', cutoff: 700, total: 1000 },
    { contest: '2025–26 Contest 2', cutoff: 700, total: 1000 },
    { contest: '2025–26 Contest 3', cutoff: 700, total: 1000 },
  ],
  gradingCodes: [
    { code: '*', tone: 'ac', label: 'Correct', desc: 'Exact match within time and memory limits.' },
    { code: 'X', tone: 'wa', label: 'Wrong Answer', desc: 'Output did not match expected output (check edge cases, ties, formatting, trailing newline).' },
    { code: 'T', tone: 'tle', label: 'Time Limit', desc: 'Too slow — algorithm complexity or I/O overhead exceeded 2s (C++) or 4s (Java/Python).' },
    { code: '!', tone: 'err', label: 'Runtime / Memory', desc: 'Crash, out-of-bounds index, division by zero, stack overflow, or exceeded 256 MB.' },
    { code: 'E', tone: 'wa', label: 'Empty Output', desc: 'Program exited cleanly but produced no output (forgot to print or flush).' },
    { code: 'M', tone: 'err', label: 'Missing Output File', desc: 'Legacy pre-Dec 2020 problems only: wrong .out filename or forgot writer.close().' },
  ],
  languageGuide: [
    {
      key: 'java',
      name: 'Java (OpenJDK 11)',
      share: '~10% of USACO entries',
      limit: '4s per test',
      eastlakeFit: 'Best match with Eastlake HS AP CS A!',
      pros: 'Familiar syntax from AP CS A, 2× longer time limit than C++, strong static types catch bugs early.',
      watchOuts: 'Remove any package declaration, match public class name to filename, avoid Scanner on large inputs (use BufferedReader + StringTokenizer + StringBuilder), and watch Arrays.sort(int[]) worst-case O(N²).',
    },
    {
      key: 'python',
      name: 'Python 3',
      share: '~17% of USACO entries',
      limit: '4s per test',
      eastlakeFit: 'Fastest to prototype on Bronze #1 and string/set logic.',
      pros: 'Zero boilerplate, built-in arbitrary-precision integers (no 32-bit overflow!), effortless sets/dicts/tuples/sorting.',
      watchOuts: 'Much slower inner loops (~10–30× slower than C++), default recursion limit is 1000 (use iterative BFS/DFS or sys.setrecursionlimit), use sys.stdin.read().split() for big inputs.',
    },
    {
      key: 'cpp',
      name: 'C++17 (g++ -O2)',
      share: '~74% of USACO entries',
      limit: '2s per test',
      eastlakeFit: 'Worth considering after Bronze promotion or if hitting TLE.',
      pros: 'Fastest raw execution speed, STL containers (vector, set, map, sort), huge competitive programming resource base.',
      watchOuts: 'Manual long long for > 2×10⁹, undefined behavior on out-of-bounds access, steeper syntax if coming from Java.',
    },
  ],
  integrityRules: [
    'Solo effort only — no collaboration, hints, or discussion while any contest window is open.',
    'Zero AI assistants, copilots, or LLMs during contests (violating results in ban & school notification).',
    'No pre-written code templates copied into the editor; type your own fast I/O and helpers fresh.',
    'No VPNs or anonymous relays; only standard language documentation (syntax/library reference) is allowed.',
    'Unlimited resubmissions with no penalty — only your LAST submission counts, so never break an AC solution.',
  ],
  verifiedLinks: [
    { label: 'USACO Guide — Bronze Curriculum', url: 'https://usaco.guide/bronze', tag: 'Core Roadmap' },
    { label: 'USACO Official Details & 2026–27 Dates', url: 'https://usaco.org/index.php?page=details', tag: 'Official' },
    { label: 'USACO Official Contest Instructions', url: 'https://usaco.org/index.php?page=instructions', tag: 'Rules' },
    { label: 'USACO Guide — Choosing a Language', url: 'https://usaco.guide/general/choosing-lang', tag: 'Guide' },
    { label: 'USACO Training Gateway', url: 'https://usaco.org/index.php?page=training', tag: 'Archive' },
    { label: 'USACO Past Contests & Test Data', url: 'https://usaco.org/index.php?page=contests', tag: 'Archive' },
  ],
};

export const COMPLEXITY_BOUNDS = [
  { key: 'o1', label: 'O(1)', maxN: 1e18, desc: 'Formula, direct math, constant grid', calc: () => 1 },
  { key: 'ologn', label: 'O(log N)', maxN: 1e18, desc: 'Binary search, halving, gcd', calc: (n) => Math.max(1, Math.ceil(Math.log2(Math.max(2, n)))) },
  { key: 'on', label: 'O(N)', maxN: 5e6, desc: 'Single pass, prefix sums, greedy scan', calc: (n) => n },
  { key: 'onlogn', label: 'O(N log N)', maxN: 5e5, desc: 'Sorting, sweep line, TreeSet/TreeMap', calc: (n) => n * Math.max(1, Math.log2(Math.max(2, n))) },
  { key: 'onsqrtn', label: 'O(N√N)', maxN: 7e4, desc: 'Divisor checks, sqrt decomposition', calc: (n) => n * Math.sqrt(n) },
  { key: 'on2', label: 'O(N²)', maxN: 7500, desc: 'All pairs, grid flood fill, simple BFS per node', calc: (n) => n * n },
  { key: 'on3', label: 'O(N³)', maxN: 400, desc: 'All triplets, 3 nested loops', calc: (n) => n * n * n },
  { key: 'o2n', label: 'O(2ⁿ · N)', maxN: 20, desc: 'Subsets / bitmask recursion', calc: (n) => (n > 35 ? 1e30 : Math.pow(2, n) * n) },
  { key: 'onfact', label: 'O(N!)', maxN: 10, desc: 'Permutations / unpruned backtracking', calc: (n) => {
    if (n > 15) return 1e30;
    let r = 1;
    for (let i = 2; i <= n; i += 1) r *= i;
    return r;
  } },
];

export const COMPLEXITY_PRESETS = [
  { label: 'N = 8', n: 8 },
  { label: 'N = 20', n: 20 },
  { label: 'N = 100', n: 100 },
  { label: 'N = 400', n: 400 },
  { label: 'N = 3,000', n: 3000 },
  { label: 'N = 5,000', n: 5000 },
  { label: 'N = 100,000', n: 100000 },
  { label: 'N = 500,000', n: 500000 },
  { label: 'N = 10⁹', n: 1e9 },
];

export const SPRINT_PLAN = [
  {
    day: 'Day 1 · Dec 31',
    focus: 'Baseline & Time Complexity',
    goal: 'Lock down stdin/stdout vs file I/O, Big-O bounds, and fast Java/Python I/O habits.',
    moduleIds: ['time-comp', 'intro-ds'],
    problemIds: ['dec15-bronze-3', 'jan19-bronze-1'],
  },
  {
    day: 'Day 2 · Jan 1',
    focus: 'Simulation Mastery',
    goal: 'Practice range discretization, cyclic arrays, and 2D grid checks cleanly without bugs.',
    moduleIds: ['simulation'],
    problemIds: ['dec15-bronze-2', 'dec18-bronze-1', 'open18-bronze-1'],
  },
  {
    day: 'Day 3 · Jan 2',
    focus: 'Complete Search (Very Frequent)',
    goal: 'Spot small bounds, avoid floating-point sqrt, and reduce huge coordinates to input points.',
    moduleIds: ['intro-complete'],
    problemIds: ['open22-bronze-2', 'feb22-bronze-1', 'open25-bronze-3'],
  },
  {
    day: 'Day 4 · Jan 3',
    focus: 'Sorting, Sets & Maps',
    goal: 'Master frequency maps, sorting thresholds, and Java Integer[] / Comparator safety.',
    moduleIds: ['intro-sorting', 'intro-sets'],
    problemIds: ['dec22-bronze-1', 'feb21-bronze-1', 'dec24-bronze-3'],
  },
  {
    day: 'Day 5 · Jan 4',
    focus: 'Greedy & Casework (Very Frequent)',
    goal: 'Find sorted-suffix invariants, backward deductions, and clean disjoint cases.',
    moduleIds: ['casework', 'intro-greedy'],
    problemIds: ['jan18-bronze-3', 'feb18-bronze-3', 'feb25-bronze-2'],
  },
  {
    day: 'Day 6 · Jan 5',
    focus: 'Ad Hoc & 2025–26 Style',
    goal: 'Work through recent Bronze twists: draw small cases, prove invariants, handle big integers.',
    moduleIds: ['ad-hoc'],
    problemIds: ['s26c1-bronze-1', 's26c2-bronze-1', 's26c3-bronze-2'],
  },
  {
    day: 'Day 7 · Jan 6',
    focus: 'Recursion, Graphs & Rectangles',
    goal: 'Cover rarer high-payoff tools: subset/permutation recursion, degree counts, overlap clamping.',
    moduleIds: ['complete-rec', 'intro-graphs', 'rect-geo'],
    problemIds: ['open19-bronze-2', 'dec16-bronze-1', 'cses-1622'],
  },
  {
    day: 'Day 8 · Jan 7',
    focus: 'Mock 10-Q Quiz & Contest Check',
    goal: 'Score 80%+ on the Readiness Quiz, review mistakes, verify usaco.org login, and sleep early!',
    moduleIds: ['bronze-conclusion'],
    problemIds: ['s26c2-bronze-3'],
  },
];

export const SPRINT_CHECKLIST = [
  { id: 'acct', group: 'Setup & Rules', text: 'Log in to usaco.org and confirm your account password & division (Bronze) work.' },
  { id: 'rules', group: 'Setup & Rules', text: 'Review academic integrity rules: solo, zero AI/Copilot, no copied templates, no VPN.' },
  { id: 'window', group: 'Setup & Rules', text: 'Block a quiet 4-hour window during Fri Jan 8 – Mon Jan 11, 2027 (no distractions).' },
  { id: 'io', group: 'Language Habits', text: 'Type fast I/O cleanly from memory (Java: BufferedReader + StringTokenizer + StringBuilder; Python: sys.stdin.read().split()).' },
  { id: 'newline', group: 'Language Habits', text: 'Remember Dec 2020+ uses stdin/stdout (no .in/.out files) and always ends output with a trailing newline.' },
  { id: 'overflow', group: 'Language Habits', text: 'Check integer bounds: whenever sums or products can pass 2×10⁹, switch to long (Java) or long long (C++).' },
  { id: 'sort-trap', group: 'Language Habits', text: 'In Java: avoid Arrays.sort(int[]) on worst-case inputs — use Integer[] or shuffle before sorting.' },
  { id: 'read-all', group: 'Contest Execution', text: 'Spend the first 10 minutes reading ALL 3 problems before writing code; pick the cleanest win first.' },
  { id: 'subtasks', group: 'Contest Execution', text: 'Claim partial subtask points early if stuck on full constraints — 700/1000 promoted every 2025–26 contest!' },
  { id: 'edge-cases', group: 'Contest Execution', text: 'Before submitting, manually trace N = 1, all-equal values, zero/negative differences, and sample output.' },
];

export const BRONZE_PHASES = [
  { id: 'phase-1', number: 1, title: 'Getting Started & Implementation', subtitle: 'Complexity, data structures, and bug-free simulation' },
  { id: 'phase-2', number: 2, title: 'Complete Search', subtitle: 'Exhaustive loops, boundary reductions, and recursion' },
  { id: 'phase-3', number: 3, title: 'Sorting, Sets & Maps', subtitle: 'Ordering data and O(1)/O(log N) lookups' },
  { id: 'phase-4', number: 4, title: 'Core Patterns & Contest Playbook', subtitle: 'Casework, greedy, ad hoc, graphs, geometry & 2026–27 strategy' },
];

export const BRONZE_MODULES = [
  {
    id: 'time-comp',
    phaseId: 'phase-1',
    order: 1,
    title: 'Time Complexity & Constraints',
    shortTitle: 'Time Complexity',
    frequency: 'Foundation',
    frequencyTone: 'foundation',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/time-comp',
    summary: 'Estimate whether your idea passes within 2s (C++) or 4s (Java/Python) BEFORE you write a single line of code.',
    eastlakeTip: 'Think in AP CS A loop counts: two nested loops over N cost ~N². Before coding a solution in Java or Python, plug the max constraint N into our Complexity Lab.',
    keyConcepts: [
      {
        title: 'The ~10⁸ Operations Budget',
        detail: 'A conservative contest rule of thumb is roughly 10⁸ elementary operations per second in C++. Even though Java and Python get 4s instead of 2s, aim safely below ~5×10⁷ simple ops in Java and ~10⁷ in Python.',
        formula: 'Safe budget ≈ 10⁸ ops/s (C++) · tighter in Python',
      },
      {
        title: 'Read N Backwards to Spot the Algorithm',
        detail: 'Input constraints are giant hints: N ≤ 20 screams subsets/recursion; N ≤ 100–400 allows O(N³); N ≤ 5,000 allows O(N²); N ≤ 10⁵–5×10⁵ needs O(N log N) or O(N); N ≤ 10⁹+ needs O(log N) or O(1) math.',
        formula: 'N ≤ 10⁵ → O(N log N) or O(N)',
      },
      {
        title: 'Beware Multiple Bounds (N, M, Q, T)',
        detail: 'Multiply nested limits together! If there are T = 100 test cases and N = 10⁵, you need sum-of-N behavior (check if the problem says ΣN ≤ 2×10⁵). Always sum/multiply all loop variables.',
        formula: 'Total ops = T × work(N) or Q × work(N)',
      },
      {
        title: 'Drop Constants & Lower-Order Terms (Mostly)',
        detail: 'In asymptotic notation, O(3N² + 20N) simplifies to O(N²). Still, in real Python/Java judging, heavy object allocation (HashMap boxing inside a tight loop) adds big constant factors.',
      },
    ],
    pitfalls: [
      {
        title: 'Assuming N ≤ 100 means O(N³) is intended',
        fix: 'Small constraints in Bronze often allow a much simpler O(N) or O(N log N) solution — don’t force a messy triple loop if a clean invariant exists.',
      },
      {
        title: 'Hidden O(N) inside a loop',
        fix: 'Calling list.contains() / arr.indexOf() / string concatenation s += ch inside an N-iteration loop silently turns O(N) into O(N²). Use StringBuilder / list.append + join / HashSet!',
      },
    ],
    codePatterns: {
      java: {
        label: 'Fast I/O + O(N) loop (Java)',
        code: `import java.io.*;
import java.util.*;

public class Main {
  public static void main(String[] args) throws Exception {
    BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    int n = Integer.parseInt(br.readLine().trim());
    StringTokenizer st = new StringTokenizer(br.readLine());
    long sum = 0; // use long to avoid 32-bit overflow!
    for (int i = 0; i < n; i++) {
      sum += Long.parseLong(st.nextToken());
    }
    System.out.println(sum);
  }
}`,
      },
      python: {
        label: 'Fast I/O + O(N) loop (Python)',
        code: `import sys

def solve():
    data = sys.stdin.read().split()
    n = int(data[0])
    total = sum(int(x) for x in data[1:n + 1])
    print(total)

solve()`,
      },
      cpp: {
        label: 'Fast I/O + O(N) loop (C++17)',
        code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        sum += x;
    }
    cout << sum << '\\n';
}`,
      },
    },
    arenaProblemIds: ['dec20-bronze-2', 'open22-bronze-2', 'feb22-bronze-1'],
    quiz: [
      {
        id: 'tc-1',
        difficulty: 'Core',
        question: 'A Bronze problem states 1 ≤ N ≤ 100,000 with a 2s (C++) / 4s (Java/Python) limit. Which complexity is the safest choice to aim for?',
        choices: ['O(N³)', 'O(N²)', 'O(N log N) or O(N)', 'O(2ᴺ)'],
        answerIndex: 2,
        explanation: 'At N = 100,000, N² = 10¹⁰ operations — way over ~10⁸/sec (guaranteed TLE). N log₂ N ≈ 1.7×10⁶ operations runs effortlessly in every language.',
      },
      {
        id: 'tc-2',
        difficulty: 'Trap',
        question: 'What is the actual time complexity of this Java loop when building a string of length N = 200,000?',
        code: `String s = "";
for (int i = 0; i < n; i++) {
  s = s + "a";
}`,
        choices: ['O(N)', 'O(N log N)', 'O(N²)', 'O(1)'],
        answerIndex: 2,
        explanation: 'Java String is immutable, so s = s + "a" copies the entire string so far on every iteration: 1 + 2 + … + N = N(N+1)/2 = O(N²). Use StringBuilder.append("a") for O(N).',
      },
      {
        id: 'tc-3',
        difficulty: 'Contest',
        question: 'A multi-test problem says T ≤ 100 and N ≤ 5,000, with NO guarantee on the sum of N across tests. An O(N²) solution runs in how many worst-case steps?',
        choices: ['5 × 10⁵', '2.5 × 10⁷', '2.5 × 10⁹ (risks TLE!)', '5 × 10¹¹'],
        answerIndex: 2,
        explanation: 'Worst case is T × N² = 100 × 5,000² = 100 × 2.5×10⁷ = 2.5×10⁹ operations! Always multiply by T unless the statement bounds ΣN.',
      },
    ],
  },
  {
    id: 'intro-ds',
    phaseId: 'phase-1',
    order: 2,
    title: 'Data Structures, Strings & Memory',
    shortTitle: 'Data Structures',
    frequency: 'Foundation',
    frequencyTone: 'foundation',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/intro-ds',
    summary: 'Pick the right built-in container (arrays, lists, strings, pairs) and calculate memory against the 256 MB cap.',
    eastlakeTip: 'AP CS A already taught you arrays vs ArrayList! Remember int[] is much faster and uses far less memory than ArrayList<Integer> because it avoids object boxing.',
    keyConcepts: [
      {
        title: '256 MB Memory Math',
        detail: 'One 32-bit int takes 4 bytes; one 64-bit long takes 8 bytes. So 256 MB holds at most ~64 million ints (~32 million longs), and realistically keep arrays under ~10–20M elements to leave room for runtime overhead.',
        formula: '256 MB / 4 bytes ≈ 64,000,000 ints',
      },
      {
        title: 'Static Arrays vs Dynamic Lists',
        detail: 'Use fixed-size arrays when N is known (fast, zero resizing). Use ArrayList (Java) / list (Python) / vector (C++) when items are appended dynamically.',
      },
      {
        title: '32-bit vs 64-bit Overflow',
        detail: 'Java int and C++ int cap at 2,147,483,647 (~2.1×10⁹). Multiplying two values around 10⁵ immediately overflows int! Always reach for long (Java, up to 9.2×10¹⁸) or long long (C++). Python ints never overflow.',
        formula: '10⁵ × 10⁵ = 10¹⁰ > 2.1×10⁹ (OVERFLOW!)',
      },
      {
        title: 'Frequency Arrays Over Maps for Small Alphabets',
        detail: 'For uppercase letters A–Z (size 26), lowercase a–z (size 26), or values 0..1000, a plain array int[26] using ch - \'A\' is cleaner and faster than a HashMap.',
      },
    ],
    pitfalls: [
      {
        title: 'Integer overflow before assignment',
        fix: 'In Java/C++, `long area = w * h;` still overflows if `w` and `h` are `int`! Cast first: `long area = (long) w * h;`.',
      },
      {
        title: 'Off-by-one 0-indexed vs 1-indexed',
        fix: 'USACO labels cows and barns 1..N. Allocating size N + 1 lets you index directly with 1..N without subtracting 1 everywhere.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Char frequency array + safe 64-bit product',
        code: `int[] freq = new int[26];
for (char c : word.toCharArray()) {
  freq[c - 'A']++;
}

int w = 100000, h = 100000;
long area = (long) w * h; // cast BEFORE multiplying!`,
      },
      python: {
        label: 'Char frequency list + 1-indexed array',
        code: `freq = [0] * 26
for c in word:
    freq[ord(c) - ord('A')] += 1

# 1-indexed array for barns 1..n
visited = [False] * (n + 1)`,
      },
      cpp: {
        label: 'vector + safe 64-bit product',
        code: `int freq[26] = {};
for (char c : word) {
    freq[c - 'A']++;
}

int w = 100000, h = 100000;
long long area = 1LL * w * h;`,
      },
    },
    arenaProblemIds: ['jan22-bronze-1', 'dec15-bronze-2', 'feb17-bronze-1', 'jan12-bronze-2'],
    quiz: [
      {
        id: 'ds-1',
        difficulty: 'Trap',
        question: 'In Java, what value does `long x = a * b;` store when `int a = 100000;` and `int b = 100000;`?',
        choices: ['10000000000L', '0L', '1410065408L (overflowed 32-bit int first!)', 'A compilation error'],
        answerIndex: 2,
        explanation: 'Both a and b are int, so a * b is computed in 32-bit arithmetic first (10¹⁰ mod 2³² = 1,410,065,408) and only THEN widened to long. Write `(long) a * b`.',
      },
      {
        id: 'ds-2',
        difficulty: 'Core',
        question: 'Approximately how many 32-bit integers fit inside USACO’s 256 MB memory limit (ignoring small runtime overhead)?',
        choices: ['~256,000', '~4 million', '~64 million', '~256 million'],
        answerIndex: 2,
        explanation: '256 MB ≈ 256 × 10⁶ bytes. Dividing by 4 bytes per 32-bit int gives ~64 million ints (2²⁶ = 67,108,864 ints). A 10,000 × 10,000 int grid (100M ints) would MLE!',
      },
      {
        id: 'ds-3',
        difficulty: 'Core',
        question: 'Which structure is best for counting occurrences of uppercase letters A–Z inside a string of length 10⁵?',
        choices: ['int[26] indexed by ch - \'A\'', 'ArrayList of Strings', '2D array int[26][26]', 'Recursive function'],
        answerIndex: 0,
        explanation: 'An array of size 26 gives guaranteed O(1) lookup, zero hashing/boxing overhead, and instant iteration from \'A\' to \'Z\'.',
      },
    ],
  },
  {
    id: 'simulation',
    phaseId: 'phase-1',
    order: 3,
    title: 'Simulation & Grid/Array Manipulation',
    shortTitle: 'Simulation',
    frequency: 'Somewhat Frequent',
    frequencyTone: 'medium',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/simulation',
    summary: 'Faithfully model the rules step-by-step — using range discretization, cyclic modulo, and clean helper loops to prevent bugs.',
    eastlakeTip: 'Bronze #1 is often a pure simulation! Read every boundary carefully ("strictly greater" vs "at least", inclusive vs exclusive endpoints) and test your state updates on paper.',
    keyConcepts: [
      {
        title: 'Discretize Small Ranges Instead of Intervals',
        detail: 'In Speeding Ticket, the road is always 100 miles long. Expanding segments into two length-100 arrays (limit[0..99], bessie[0..99]) wipes out overlapping interval edge cases completely.',
        formula: 'Fill [pos .. pos + len - 1], then pos += len',
      },
      {
        title: 'Cyclic Indexing with Modulo',
        detail: 'When pouring milk around 3 buckets or moving in a ring of length K, step `i % K` cycles 0, 1, 2, 0, 1, 2... cleanly with zero if-else wrap logic.',
        formula: 'from = i % 3,  to = (i + 1) % 3',
      },
      {
        title: 'Simulate All Small Starting States',
        detail: 'In Shell Game, you don’t know which cup holds the pebble initially — just simulate all 3 starting cups independently and take the max score!',
      },
      {
        title: 'Extract Winning Lines / Direction Arrays',
        detail: 'For 2D grids or Tic-Tac-Toe, define clean direction arrays `dr/dc` or list all 8 triples instead of copy-pasting 8 separate if-blocks where typos hide.',
      },
    ],
    pitfalls: [
      {
        title: 'Forgetting to reset a pointer between sections',
        fix: 'In Speeding Ticket, reset `pos = 0` before reading Bessie’s M segments after reading the N road-limit segments!',
      },
      {
        title: 'Double-counting identical winners across lines',
        fix: 'In Team Tic Tac Toe, a pair like (B, C) can win on both a row and a diagonal. Insert canonical sorted pairs into a Set to deduplicate automatically.',
      },
      {
        title: 'Mutating while iterating on a pouring/swap step',
        fix: 'Compute `int pour = Math.min(amount[from], cap[to] - amount[to]);` FIRST, then update `amount[from] -= pour` and `amount[to] += pour`.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Cyclic milk pour (Mixing Milk)',
        code: `for (int i = 0; i < 100; i++) {
  int from = i % 3;
  int to = (i + 1) % 3;
  int pour = Math.min(milk[from], cap[to] - milk[to]);
  milk[from] -= pour;
  milk[to] += pour;
}`,
      },
      python: {
        label: 'Range discretization (Speeding Ticket)',
        code: `limit, bessie = [], []
for length, speed in road_segs:
    limit.extend([speed] * length)
for length, speed in bessie_segs:
    bessie.extend([speed] * length)
ans = max(0, max(b - l for b, l in zip(bessie, limit)))`,
      },
      cpp: {
        label: 'Cyclic milk pour (C++17)',
        code: `for (int i = 0; i < 100; i++) {
    int from = i % 3, to = (i + 1) % 3;
    int pour = min(milk[from], cap[to] - milk[to]);
    milk[from] -= pour;
    milk[to] += pour;
}`,
      },
    },
    arenaProblemIds: ['jan19-bronze-1', 'dec18-bronze-1', 'dec15-bronze-2', 'open18-bronze-1', 'jan21-bronze-1', 'feb15-bronze-1', 'dec20-silver-3'],
    quiz: [
      {
        id: 'sim-1',
        difficulty: 'Core',
        question: 'In Mixing Milk (3 buckets, indices 0, 1, 2), pour `i` (0-indexed) moves milk from bucket `i % 3` to bucket `(i + 1) % 3`. What does `pour` equal?',
        choices: ['milk[from]', 'cap[to] - milk[to]', 'min(milk[from], cap[to] - milk[to])', 'min(cap[from], cap[to])'],
        answerIndex: 2,
        explanation: 'You stop pouring either when the source bucket runs empty (`milk[from]`) OR when the target bucket becomes full (`cap[to] - milk[to]`), whichever happens first.',
      },
      {
        id: 'sim-2',
        difficulty: 'Trap',
        question: 'On a 3×3 Team Tic Tac Toe board, one row contains `AAA`. Should cow `A` count as a 1-cow winner, a 2-cow team `(A, A)`, or both?',
        choices: ['Only a 1-cow winner (set size = 1)', 'Only a 2-cow team', 'Both 1-cow and 2-cow', 'Neither'],
        answerIndex: 0,
        explanation: 'Put the 3 characters into a Set S. `len(S) == 1` means a single cow claimed the entire line. A 2-cow team requires `len(S) == 2` (both cows appear at least once).',
      },
      {
        id: 'sim-3',
        difficulty: 'Contest',
        question: 'In Speeding Ticket, Bessie drives slower than the limit on every mile (e.g., max(bessie[i] - limit[i]) = -5). What must your program print?',
        choices: ['-5', '0', '5', '100'],
        answerIndex: 1,
        explanation: 'Initialize `maxOver = 0`, not `-INF`, because the question asks for the maximum amount OVER the speed limit (0 if she never sped).',
      },
    ],
  },
  {
    id: 'intro-complete',
    phaseId: 'phase-2',
    order: 4,
    title: 'Basic Complete Search (Brute Force)',
    shortTitle: 'Complete Search',
    frequency: 'Very Frequent',
    frequencyTone: 'high',
    estimatedMinutes: 30,
    guideUrl: 'https://usaco.guide/bronze/intro-complete',
    summary: 'Systematically test every candidate answer — and shrink giant search spaces to just the critical boundary points.',
    eastlakeTip: 'Complete Search is one of the highest-yield Bronze topics! Always ask two questions: (1) Can I just try every pair/triplet/candidate? (2) If coordinates hit 10⁹, do answers only change at the N input values?',
    keyConcepts: [
      {
        title: 'Loops Over Distinct Pairs & Triplets',
        detail: 'Start inner loops at `j = i + 1` (and `k = j + 1`) so you test each unordered pair/triplet exactly once instead of double-counting or comparing an item with itself.',
        formula: 'for i in 0..n-1: for j in i+1..n-1',
      },
      {
        title: 'Never Use Math.sqrt() for Distance Comparisons',
        detail: 'Comparing Euclidean distance with floating-point `sqrt` can introduce rounding bugs (e.g., casting to int truncates). Compare squared distances using 64-bit integers instead!',
        formula: '(x₁ - x₂)² + (y₁ - y₂)² ≤ R²',
      },
      {
        title: 'Boundary-Point Reduction (Huge Space → N Points)',
        detail: 'In Counting Liars, x can be anywhere in [0, 10⁹], yet truth values only flip at the N clues p_i. Testing only x = p_i turns an impossible 10⁹ scan into crisp O(N²)!',
      },
      {
        title: 'Hypothesis Testing (Separate Valid vs Aggregate)',
        detail: 'In Contaminated Milk, loop each candidate milk m = 1..M: first verify every sick person drank m STRICTLY before getting sick (t_drink < t_sick), then count DISTINCT drinkers of m.',
      },
    ],
    pitfalls: [
      {
        title: 'Strict vs non-strict inequalities (< vs ≤)',
        fix: 'In Contaminated Milk, drinking milk at time 3 and getting sick at time 3 does NOT count (use <). In Counting Liars, "G 5" is TRUE at x = 5 (count liar only when x < 5).',
      },
      {
        title: 'Double-counting log rows instead of distinct people',
        fix: 'If person 2 drank milk 1 five times, they only need 1 dose of medicine! Use a `boolean[N+1]` or `Set`, or `earliestDrink[p][m] < INF`.',
      },
      {
        title: 'Testing unreachable target sums instead of divisors',
        fix: 'In Sleeping in Class, target sum S must divide totalSum, cutting candidates dramatically — don’t simulate unreachable values.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Squared distance + Boundary test (Java)',
        code: `// 1. Exact squared Euclidean distance (no sqrt / float bugs!)
long dx = (long) x[i] - x[j];
long dy = (long) y[i] - y[j];
long distSq = dx * dx + dy * dy;

// 2. Counting Liars: test each clue's coordinate p[i]
int best = n;
for (int i = 0; i < n; i++) {
  int cand = p[i], liars = 0;
  for (int j = 0; j < n; j++) {
    if (type[j] == 'G' && cand < p[j]) liars++;
    if (type[j] == 'L' && cand > p[j]) liars++;
  }
  best = Math.min(best, liars);
}`,
      },
      python: {
        label: 'Contaminated Milk hypothesis test (Python)',
        code: `INF = 10**9
earliest = [[INF] * (m + 1) for _ in range(n + 1)]
for p, milk, t in drinks:
    if t < earliest[p][milk]:
        earliest[p][milk] = t

ans = 0
for milk in range(1, m + 1):
    if all(earliest[p][milk] < t_sick for p, t_sick in sick):
        drinkers = sum(1 for p in range(1, n + 1) if earliest[p][milk] < INF)
        ans = max(ans, drinkers)`,
      },
      cpp: {
        label: 'Distinct pairs & squared distance (C++17)',
        code: `long long maxDistSq = 0;
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        long long dx = x[i] - x[j];
        long long dy = y[i] - y[j];
        maxDistSq = max(maxDistSq, dx * dx + dy * dy);
    }
}`,
      },
    },
    arenaProblemIds: ['feb22-bronze-1', 'dec20-bronze-2', 'open22-bronze-2', 'dec15-bronze-3', 'open16-bronze-2', 'open25-bronze-3', 'open17-silver-2'],
    quiz: [
      {
        id: 'cs-1',
        difficulty: 'Core',
        question: 'In Counting Liars, Bessie hides at any integer in [0, 10⁹] and N ≤ 1,000 cows say "G pᵢ" or "L pᵢ". Why do we only test x ∈ {p₁, p₂, …, pₙ}?',
        choices: ['The answer is always the median of p', 'Inequalities are non-strict, so truth values only change at the pᵢ endpoints', 'Bessie can only stand where a cow stood', 'Because 10⁹ / 1000 = 10⁶'],
        answerIndex: 1,
        explanation: 'Between consecutive pᵢ values, the set of lying cows never changes; since G/L are inclusive (≥ / ≤), sliding x onto a boundary pᵢ never increases liars.',
      },
      {
        id: 'cs-2',
        difficulty: 'Trap',
        question: 'A cow drank milk #2 at t = 3 and t = 7, and got sick at t = 3. Could milk #2 be contaminated?',
        choices: ['Yes, because she drank it at t = 3', 'Yes, because she drank it twice', 'No — the contaminated milk must be drunk STRICTLY earlier (t_drink < t_sick)', 'Only if she drank no other milk'],
        answerIndex: 2,
        explanation: 'The problem requires drinking the bad milk strictly BEFORE getting sick. Her earliest drink of milk #2 is t = 3, which is NOT < 3, so milk #2 is ruled out!',
      },
      {
        id: 'cs-3',
        difficulty: 'Trap',
        question: 'You want the maximum integer squared distance between N = 500 points with coordinates in [-10⁵, 10⁵]. Why is `int d = (x[i]-x[j])*(x[i]-x[j]) + (y[i]-y[j])*(y[i]-y[j]);` buggy in Java/C++?',
        choices: ['Nested loops over N = 500 will TLE', 'Math.sqrt() is required to compare distances', 'Max squared distance reaches 8 × 10¹⁰, overflowing 32-bit int', 'Squared distances can be negative'],
        answerIndex: 2,
        explanation: 'With dx and dy up to 2 × 10⁵, dx² + dy² can hit 8 × 10¹⁰, which far exceeds 32-bit int max (~2.14 × 10⁹). Cast dx and dy to long / long long before squaring!',
      },
      {
        id: 'cs-4',
        difficulty: 'Core',
        question: 'To inspect every unordered pair of distinct cows among indices 0..N-1 exactly once, how should the nested loops run?',
        choices: ['i = 0..N-1, j = 0..N-1', 'i = 0..N-1, j = i..N-1', 'i = 0..N-1, j = i+1..N-1', 'i = 0..N-2, j = 1..N-1'],
        answerIndex: 2,
        explanation: 'Starting j at i + 1 guarantees i < j, testing all N(N-1)/2 distinct pairs with zero self-pairs and zero duplicates.',
      },
    ],
  },
  {
    id: 'complete-rec',
    phaseId: 'phase-2',
    order: 5,
    title: 'Complete Search with Recursion & Backtracking',
    shortTitle: 'Recursion & Backtrack',
    frequency: 'Not Frequent',
    frequencyTone: 'low',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/complete-rec',
    summary: 'Generate subsets (2ᴺ), permutations (N!), and pruned grid searches cleanly by choose → recurse → undo.',
    eastlakeTip: 'Less frequent than loops/greedy, but shows up on tough Bronze #2/#3 (like Air Cownditioning II & Wormholes). Remember the 3-step template: choose, recurse, UNDO!',
    keyConcepts: [
      {
        title: 'Subset Search (2ᴺ Choices)',
        detail: 'For each item i, make two recursive calls: skip item i, or include item i. With N ≤ 20, 2²⁰ ≈ 10⁶ branches (Apple Division, Air Cownditioning II).',
        formula: 'recurse(i+1, sum1+w[i], sum2) & recurse(i+1, sum1, sum2+w[i])',
      },
      {
        title: 'Frequency-Array Backtracking (Auto-Dedup!)',
        detail: 'Instead of generating duplicate permutations and putting them in a Set, count letters in `cnt[26]` and loop `a..z`. Every generated string in Creating Strings is unique AND alphabetically sorted!',
      },
      {
        title: 'State Undo (Backtracking Invariant)',
        detail: 'When modifying shared arrays (`col[c]`, `diag1[r+c]`, `diag2[r-c+7]`, `visited[r][c]`), ALWAYS reset the flag back to `false` right after the recursive call returns.',
      },
      {
        title: 'Geometric Pruning (CSES Grid Paths)',
        detail: 'Padding a 7×7 grid inside a 9×9 sentinel border removes bounds checks. Cutting dead ends (corridor splits where up/down are blocked while left/right are open) shrinks ~76 billion paths by 1000×!',
      },
    ],
    pitfalls: [
      {
        title: 'Forgetting to undo state changes on return',
        fix: 'Every `used[x] = true` (or `cnt[c]--`) before `recurse(...)` MUST be paired with `used[x] = false` (or `cnt[c]++`) immediately afterward.',
      },
      {
        title: 'Negative diagonal index in N-Queens',
        fix: 'For row r and col c (0..7), `r - c` ranges from -7 to +7! Shift by `+ 7` (`diag2[r - c + 7]`) so array indices stay in 0..14.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Frequency-array backtracking (Creating Strings)',
        code: `static void dfs(int depth, int n, int[] cnt, StringBuilder cur, StringBuilder out) {
  if (depth == n) {
    out.append(cur).append('\\n');
    return;
  }
  for (int c = 0; c < 26; c++) {
    if (cnt[c] == 0) continue;
    cnt[c]--;                      // 1. choose
    cur.append((char) ('a' + c));
    dfs(depth + 1, n, cnt, cur, out); // 2. recurse
    cur.deleteCharAt(cur.length() - 1);
    cnt[c]++;                      // 3. undo!
  }
}`,
      },
      python: {
        label: 'Subset recursion (Apple Division)',
        code: `def dfs(i, sum1, sum2):
    if i == n:
        return abs(sum1 - sum2)
    take1 = dfs(i + 1, sum1 + w[i], sum2)
    take2 = dfs(i + 1, sum1, sum2 + w[i])
    return min(take1, take2)`,
      },
      cpp: {
        label: 'N-Queens backtracking (Chessboard & Queens)',
        code: `void dfs(int r) {
    if (r == 8) { ans++; return; }
    for (int c = 0; c < 8; c++) {
        if (board[r][c] == '*' || col[c] || d1[r+c] || d2[r-c+7]) continue;
        col[c] = d1[r+c] = d2[r-c+7] = true;
        dfs(r + 1);
        col[c] = d1[r+c] = d2[r-c+7] = false;
    }
}`,
      },
    },
    arenaProblemIds: ['cses-1623', 'cses-1622', 'cses-1624', 'jan23-bronze-2', 'dec13-bronze-3', 'cses-1625', 'open16-silver-1'],
    quiz: [
      {
        id: 'rec-1',
        difficulty: 'Core',
        question: 'In the 8×8 Chessboard and Queens problem, two squares (r₁, c₁) and (r₂, c₂) share a top-left-to-bottom-right diagonal when:',
        choices: ['r₁ + c₁ == r₂ + c₂', 'r₁ - c₁ == r₂ - c₂', 'r₁ * c₁ == r₂ * c₂', '|r₁ - r₂| == 1'],
        answerIndex: 1,
        explanation: 'Moving down-right adds +1 to both r and c, so `r - c` stays constant! Shift by `+ 7` when indexing an array (range 0..14). `r + c` identifies the anti-diagonal (/).',
      },
      {
        id: 'rec-2',
        difficulty: 'Core',
        question: 'Why does backtracking over `cnt[26]` beat generating all N! index permutations in Creating Strings?',
        choices: ['It uses less recursion depth', 'It automatically produces each unique string once in sorted alphabetical order', 'It runs in O(N²) time', 'It avoids base cases'],
        answerIndex: 1,
        explanation: 'For input `"aaab"`, index permutations emit 24 strings (6 duplicates of each), while frequency backtracking loops a..z once per position and emits only the 4 unique strings already sorted!',
      },
      {
        id: 'rec-3',
        difficulty: 'Trap',
        question: 'In Apple Division (N ≤ 20, weights up to 10⁹), what is the maximum total recursion leaf count `dfs(i, sum1, sum2)` visits?',
        choices: ['20', '400', '2²⁰ ≈ 1,048,576', '20! ≈ 2.4 × 10¹⁸'],
        answerIndex: 2,
        explanation: 'Each apple makes a binary choice (group 1 or group 2), so there are 2ᴺ leaves — about 1 million for N = 20, completely doable in Java/C++ (and tight but fast in Python).',
      },
    ],
  },
  {
    id: 'intro-sorting',
    phaseId: 'phase-3',
    order: 6,
    title: 'Introduction to Sorting',
    shortTitle: 'Sorting',
    frequency: 'Not Frequent',
    frequencyTone: 'low',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/intro-sorting',
    summary: 'Sorting in O(N log N) reveals optimal thresholds, groups duplicates together, and makes two-array matching trivial.',
    eastlakeTip: 'Huge Java trap from AP CS A: `Arrays.sort(int[])` uses dual-pivot quicksort, which has O(N²) worst-case tests! Use `Integer[]` (Timsort, guaranteed O(N log N)) or shuffle first.',
    keyConcepts: [
      {
        title: 'Sorting Reveals Optimal Cutoffs',
        detail: 'In Cow College (N ≤ 10⁵), sort tuition caps ascending. At index i, `n - i` cows are willing to pay `c[i]`, so test revenue `(long) c[i] * (n - i)` in one linear pass!',
        formula: 'revenue(i) = c[i] × (N - i)',
      },
      {
        title: 'Small Fixed Inputs Become 1 Line',
        detail: 'In Do You Know Your ABCs?, sort the 7 numbers! `A = arr[0]`, `B = arr[1]`, and `C = arr[6] - A - B` (since arr[6] = A+B+C and A+B could be smaller than C, never assume arr[2] = C!).',
      },
      {
        title: 'Tie-Breaking & Sorting Pairs/Events',
        detail: 'Sort custom objects/pairs by primary key (e.g., timestamp), breaking ties consistently with `Integer.compare(a, b)` — never `a - b`, which overflows on large negatives/positives!',
      },
    ],
    pitfalls: [
      {
        title: 'Java Arrays.sort(int[]) O(N²) worst case',
        fix: 'Sort `Integer[]` (uses Timsort O(N log N)) or Fisher-Yates shuffle the `int[]` array before sorting.',
      },
      {
        title: 'Comparator subtraction overflow `a - b`',
        fix: 'If `a = -2×10⁹` and `b = 2×10⁹`, `a - b` overflows! Always write `Integer.compare(a, b)` or `Long.compare(a, b)`.',
      },
      {
        title: 'Assuming `arr[2]` is C in ABCs',
        fix: 'If `A = 2, B = 2, C = 10`, then `A + B = 4` comes at index 2! Always compute `C = arr[6] - A - B`.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Safe O(N log N) sort + Cow College scan (Java)',
        code: `Integer[] c = new Integer[n]; // Timsort avoids O(N^2) quicksort!
for (int i = 0; i < n; i++) c[i] = Integer.parseInt(st.nextToken());
Arrays.sort(c);

long bestRev = 0;
int bestPrice = 0;
for (int i = 0; i < n; i++) {
  long rev = (long) c[i] * (n - i);
  if (rev > bestRev) { // strict > keeps smallest tuition on ties!
    bestRev = rev;
    bestPrice = c[i];
  }
}`,
      },
      python: {
        label: 'Timsort + Cow College scan (Python)',
        code: `c.sort()
best_rev, best_price = 0, 0
for i, price in enumerate(c):
    rev = price * (n - i)
    if rev > best_rev:
        best_rev, best_price = rev, price`,
      },
      cpp: {
        label: 'std::sort + Cow College scan (C++17)',
        code: `sort(c.begin(), c.end());
long long bestRev = 0, bestPrice = 0;
for (int i = 0; i < n; i++) {
    long long rev = 1LL * c[i] * (n - i);
    if (rev > bestRev) {
        bestRev = rev;
        bestPrice = c[i];
    }
}`,
      },
    },
    arenaProblemIds: ['dec20-bronze-1', 'dec22-bronze-1', 'jan21-bronze-3'],
    quiz: [
      {
        id: 'srt-1',
        difficulty: 'Trap',
        question: 'In Do You Know Your ABCs?, you sort the 7 values `[A, B, C, A+B, B+C, C+A, A+B+C]` in ascending order to get `x[0..6]`. Which formula ALWAYS recovers `C` (where A ≤ B ≤ C)?',
        choices: ['x[2]', 'x[3]', 'x[6] - x[0] - x[1]', 'x[5] - x[0]'],
        answerIndex: 2,
        explanation: 'A + B could be smaller than C (e.g., 2, 2, 10 → sorted 2, 2, 4, 10, 12, 12, 14), so x[2] fails! x[0]=A, x[1]=B, and x[6]=A+B+C always holds, so C = x[6] - x[0] - x[1].',
      },
      {
        id: 'srt-2',
        difficulty: 'Trap',
        question: 'In Java, why do competitive programmers prefer `Arrays.sort(Integer[])` (or shuffling first) over `Arrays.sort(int[])` on N = 100,000?',
        choices: ['int[] cannot hold negative numbers', 'Arrays.sort(int[]) has O(N²) worst-case time on adversarial inputs', 'Integer[] uses half the memory', 'Arrays.sort(int[]) sorts in descending order'],
        answerIndex: 1,
        explanation: 'Java’s primitive dual-pivot quicksort can degrade to O(N²) on crafted inputs. Object arrays use Timsort, guaranteeing O(N log N) worst-case performance.',
      },
      {
        id: 'srt-3',
        difficulty: 'Core',
        question: 'In Cow College, we sort tuition caps `c[0..N-1]` ascending and want the SMALLEST tuition that maximizes revenue on ties. Which comparison handles ties correctly?',
        choices: ['if (rev >= bestRev)', 'if (rev > bestRev)', 'Sort descending and use >', 'Break immediately on first decrease'],
        answerIndex: 1,
        explanation: 'Because we scan prices in ascending order, strict `>` only updates `bestPrice` when a strictly higher revenue is found, automatically preserving the smallest tied price!',
      },
    ],
  },
  {
    id: 'intro-sets',
    phaseId: 'phase-3',
    order: 7,
    title: 'Sets, Maps & Sweep Line',
    shortTitle: 'Sets & Maps',
    frequency: 'Somewhat Frequent',
    frequencyTone: 'medium',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/intro-sets',
    summary: 'Track distinct items, string-keyed states, frequencies, and active intervals in O(1) expected or O(log N) time.',
    eastlakeTip: 'In Java, remember `HashMap`/`HashSet` are O(1) expected (and USACO historically doesn’t use anti-hash hacks), while `TreeMap`/`TreeSet` give sorted keys in O(log N). Never mutate a Set while iterating it!',
    keyConcepts: [
      {
        title: 'Hash vs Tree Containers',
        detail: 'Use `HashSet`/`HashMap` (Python `set`/`dict`) when order doesn’t matter. Use `TreeSet`/`TreeMap` (C++ `set`/`map`) when you need min/max, sorted traversal, or predecessor/successor queries.',
      },
      {
        title: 'State & Relative-Offset Maps',
        detail: 'In Year of the Cow, map `cowName → relativeBirthYear` anchored at Bessie = 0. Watch negative modulo and same-animal ("previous Ox Ox" = -12, NOT 0!).',
        formula: 'step ±1 until zodiac[(y % 12 + 12) % 12] == target',
      },
      {
        title: 'Frequency Maps & Counting Pairs',
        detail: 'In Cities and States and It’s Mooin’ Time, count occurrences of keys `(cityPrefix + state)` or length-3 substrings `"abb"` inside a map to answer matches in O(1) instead of O(N²).',
      },
      {
        title: 'Active-Set Sweep Line (10⁹ Timestamps)',
        detail: 'In Lifeguards (Silver Bridge), convert each shift `[s, e]` into events `(s, id)` and `(e, id)`. Sort all 2N events, toggle `id` in an `active` set, and credit `alone[soleGuard] += t - prevTime` whenever `active.size() == 1`!',
      },
    ],
    pitfalls: [
      {
        title: 'Same-animal off-by-12 bug in Year of the Cow',
        fix: 'Start moving `year += dir` FIRST inside a do-while loop (or step once before checking zodiac) so "previous Ox Ox" goes back 12 years instead of staying at 0.',
      },
      {
        title: 'Negative modulo in Java/C++',
        fix: 'In Java, `-1 % 12` is `-1`, NOT `11`! Always normalize with `((y % 12) + 12) % 12` (Python `%` already handles negatives safely).',
      },
      {
        title: 'ConcurrentModificationException / mutating while looping',
        fix: 'Never call `set.remove(x)` inside a `for (x : set)` loop in Java or Python. Collect items to remove in a separate list or use an Iterator.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Frequency map + safe negative modulo (Java)',
        code: `Map<String, Integer> freq = new HashMap<>();
for (String key : items) {
  freq.put(key, freq.getOrDefault(key, 0) + 1);
}

// Always normalize negative modulo in Java!
int idx = ((year % 12) + 12) % 12;`,
      },
      python: {
        label: 'Active-set sweep line (Lifeguards)',
        code: `events = []
for i, (s, e) in enumerate(shifts):
    events.append((s, i))
    events.append((e, i))
events.sort()

active = set()
alone = [0] * n
total = 0
prev = events[0][0]
for t, gid in events:
    if active:
        total += t - prev
    if len(active) == 1:
        alone[next(iter(active))] += t - prev
    active.symmetric_difference_update([gid])
    prev = t
print(total - min(alone))`,
      },
      cpp: {
        label: 'Map + active-set sweep line (C++17)',
        code: `unordered_map<string, int> freq;
for (const auto& k : items) freq[k]++;

// Safe positive modulo in C++:
int idx = ((year % 12) + 12) % 12;`,
      },
    },
    arenaProblemIds: ['feb21-bronze-1', 'dec24-bronze-3', 'feb17-bronze-1', 'dec16-silver-2', 'open18-silver-2', 'jan18-silver-1'],
    quiz: [
      {
        id: 'set-1',
        difficulty: 'Trap',
        question: 'In Java or C++, what does `-1 % 12` evaluate to?',
        choices: ['11', '-1', '1', '0'],
        answerIndex: 1,
        explanation: 'Java and C++ preserve the dividend’s sign for `%`, returning `-1` (which crashes array indexing!). Always write `((x % 12) + 12) % 12`. Python returns `11`.',
      },
      {
        id: 'set-2',
        difficulty: 'Contest',
        question: 'In Year of the Cow, "Elsie born in previous Ox year from Bessie" (Bessie is an Ox born in year 0). What is Elsie’s year?',
        choices: ['0', '-1', '-11', '-12'],
        answerIndex: 3,
        explanation: 'The statement asks for the previous Ox year strictly BEFORE Bessie’s birth year, so you must step at least once before checking the zodiac — landing at -12, not 0.',
      },
      {
        id: 'set-3',
        difficulty: 'Core',
        question: 'In Lifeguards (timestamps up to 10⁹), we sort 2N endpoint events and track `active`. If we fire lifeguard `i`, total remaining covered time equals:',
        choices: ['total - totalShift[i]', 'total - alone[i]', 'max(alone)', 'total - 2 * alone[i]'],
        answerIndex: 1,
        explanation: 'Any interval covered by 2+ lifeguards stays covered after firing guard `i`. Only the time guard `i` worked alone (`alone[i]`) is lost, so max remaining = `total - min(alone)`.',
      },
    ],
  },
  {
    id: 'casework',
    phaseId: 'phase-4',
    order: 8,
    title: 'Casework & Clean Splitting',
    shortTitle: 'Casework',
    frequency: 'Not Frequent',
    frequencyTone: 'low',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/casework',
    summary: 'Break messy conditions into a small set of mutually exclusive, collectively exhaustive cases before coding.',
    eastlakeTip: 'Write your cases down on scratch paper before typing! Clean disjoint cases eliminate deeply nested if-else spaghetti and catch overlooked equalities.',
    keyConcepts: [
      {
        title: 'Enumerate All Small Alternatives Directly',
        detail: 'In Teleportation (a → b with teleporter x ↔ y), there are ONLY 3 routes: walk straight `|a - b|`, use `a → x → y → b`, or use `a → y → x → b`. Take the min of those 3!',
        formula: 'min(|a-b|, |a-x|+|b-y|, |a-y|+|b-x|)',
      },
      {
        title: 'Parity Casework (Even vs Odd)',
        detail: 'In Even More Odd Photos, values don’t matter — only counts of `even` and `odd`! Two odds sum to an even, letting you balance counts with a clean while-loop reduction.',
      },
      {
        title: 'Backward Accounting (No Simulation Needed)',
        detail: 'In Promotion Counting, Platinum gained `after[3] - before[3]` promotions — all of which MUST have come from Gold! Work backwards from Platinum → Gold → Silver → Bronze.',
      },
    ],
    pitfalls: [
      {
        title: 'Overlooking an extra odd in Even More Odd Photos',
        fix: 'When `odd > even`, reduce `odd -= 2; even += 1;`. Stop when `even >= odd`, and if `even > odd + 1`, cap `even = odd + 1`! Total groups = `even + odd`.',
      },
      {
        title: 'Double-counting overlapping cases',
        fix: 'In Leaders, check the two disjoint ways a pair `(gLeader, hLeader)` forms: (1) both cover all cows of their breed, or (2) one covers all of its breed and the other includes that leader’s index — never add the same pair twice!',
      },
    ],
    codePatterns: {
      java: {
        label: 'Teleportation 3-case min + Promotion Counting (Java)',
        code: `// Teleportation: 3 exhaustive routes
int direct = Math.abs(a - b);
int viaXY = Math.abs(a - x) + Math.abs(b - y);
int viaYX = Math.abs(a - y) + Math.abs(b - x);
int ans = Math.min(direct, Math.min(viaXY, viaYX));

// Promotion Counting: work backwards from Platinum
int gToP = after[3] - before[3];
int sToG = after[2] - before[2] + gToP;
int bToS = after[1] - before[1] + sToG;`,
      },
      python: {
        label: 'Even More Odd Photos reduction (Python)',
        code: `while odd > even:
    odd -= 2
    even += 1
if even > odd + 1:
    even = odd + 1
print(even + odd)`,
      },
      cpp: {
        label: 'Teleportation + Promotion Counting (C++17)',
        code: `int ans = min({abs(a - b), abs(a - x) + abs(b - y), abs(a - y) + abs(b - x)});
int gToP = after[3] - before[3];
int sToG = after[2] - before[2] + gToP;
int bToS = after[1] - before[1] + sToG;`,
      },
    },
    arenaProblemIds: ['feb18-bronze-1', 'jan21-bronze-2', 'jan16-bronze-1', 'jan23-bronze-1'],
    quiz: [
      {
        id: 'cw-1',
        difficulty: 'Core',
        question: 'In Even More Odd Photos, you have `even = 0` and `odd = 5`. What is the maximum number of alternating Even, Odd, Even, … groups?',
        choices: ['2', '3', '4', '5'],
        answerIndex: 1,
        explanation: 'Merge two pairs of odds into evens (`odd: 5→3→1`, `even: 0→1→2`). Now `even=2, odd=1`, forming 3 groups: Even(2 odds), Odd(1 odd), Even(2 odds)!',
      },
      {
        id: 'cw-2',
        difficulty: 'Core',
        question: 'In Promotion Counting (participants only move upward one division at a time), Silver grew from 10 to 12, Gold grew from 5 to 7, and Platinum grew from 1 to 2. How many promoted from Silver to Gold?',
        choices: ['2', '3', '4', '5'],
        answerIndex: 1,
        explanation: '1 person entered Platinum from Gold (`gToP = 2 - 1 = 1`). Gold gained +2 net AND lost 1 upward to Platinum, so `sToG = (7 - 5) + 1 = 3`!',
      },
      {
        id: 'cw-3',
        difficulty: 'Core',
        question: 'For Teleportation (`a=3, b=10, x=8, y=2`), what is the shortest distance?',
        choices: ['2', '3', '5', '7'],
        answerIndex: 1,
        explanation: 'Route via `y` then `x`: `|3 - 2| + |10 - 8| = 1 + 2 = 3`, beating direct `|3 - 10| = 7` and `viaXY = |3-8|+|10-2| = 13`.',
      },
    ],
  },
  {
    id: 'intro-greedy',
    phaseId: 'phase-4',
    order: 9,
    title: 'Greedy Algorithms & Invariants',
    shortTitle: 'Greedy Algorithms',
    frequency: 'Very Frequent',
    frequencyTone: 'high',
    estimatedMinutes: 30,
    guideUrl: 'https://usaco.guide/bronze/intro-greedy',
    summary: 'Make locally optimal decisions backed by a crisp invariant — turning scary problems into 10-line O(N) or O(N log N) solutions.',
    eastlakeTip: 'Greedy is tied for #1 most frequent in modern USACO Bronze (including 2025–26!). Always test your greedy idea with a quick counterexample AND ask "can I scan right-to-left instead?"',
    keyConcepts: [
      {
        title: 'Find the Fixed / Sorted Suffix (Sleepy Cow Sorting)',
        detail: 'Walk backward from N - 1 to find the rightmost drop `p[i] > p[i+1]`. Every cow from 0..i MUST move at least once, and inserting each directly into the sorted suffix finishes in exactly `i + 1` steps!',
        formula: 'Rightmost drop i → answer = i + 1 (0 if sorted)',
      },
      {
        title: 'Backward Deduction (Taming the Herd)',
        detail: 'Known log value `a[i] > 0` forces `a[i-1] = a[i]-1`, `a[i-2] = a[i]-2`, back to a breakout `0`. Sweeping right-to-left checks contradictions and bounds min/max breakouts in O(N).',
      },
      {
        title: 'Sorted-Comparison Invariant (Out of Place)',
        detail: 'Copy and sort `heights` into `sorted`. Let `k` be the number of indices where `heights[i] != sorted[i]`. Duplicates sitting in their sorted slots cancel automatically, so min arbitrary swaps = `max(0, k - 1)`!',
      },
      {
        title: 'Watch Extension vs Restart / Powers of 2',
        detail: 'In Watching Mooloo, each new day either extends the subscription (`d[i] - d[i-1]`) or restarts (`1 + K`) — take `min(gap, 1 + K)`. In Purchasing Milk, prune strictly worse packs and decide greedily from largest power of 2 down.',
      },
    ],
    pitfalls: [
      {
        title: 'Initializing Sleepy Cow Sorting answer to N - 1 instead of 0',
        fix: 'If the cows are ALREADY sorted (including N = 1), there is no drop and the answer is `0`, not `N - 1`!',
      },
      {
        title: 'Forgetting `a[0] = 0` in Taming the Herd',
        fix: 'Day 0 is guaranteed to be a breakout! If `a[0] > 0`, immediately output `-1`; if `a[0] == -1`, set `a[0] = 0` before sweeping backward.',
      },
      {
        title: 'Returning -1 when array is already sorted in Out of Place',
        fix: 'When `k == 0`, return `Math.max(0, k - 1)` → `0`, NOT `-1`.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Sleepy Cow Sorting + Out of Place (Java)',
        code: `// Sleepy Cow Sorting: scan right-to-left for rightmost drop
int ans = 0; // 0 when already sorted!
for (int i = n - 2; i >= 0; i--) {
  if (p[i] > p[i + 1]) {
    ans = i + 1;
    break;
  }
}

// Out of Place: count mismatches vs sorted copy
int[] sorted = h.clone();
Arrays.sort(sorted);
int k = 0;
for (int i = 0; i < n; i++) if (h[i] != sorted[i]) k++;
int swaps = Math.max(0, k - 1);`,
      },
      python: {
        label: 'Taming the Herd backward deduction (Python)',
        code: `if a[0] > 0:
    print(-1)
else:
    a[0] = 0
    expected = -1
    ok = True
    for i in range(n - 1, -1, -1):
        if a[i] >= 0:
            if expected != -1 and a[i] != expected:
                ok = False
                break
            expected = a[i]
        elif expected != -1:
            a[i] = expected
        if expected > 0:
            expected -= 1
        elif expected == 0:
            expected = -1
    print(-1 if not ok else f"{a.count(0)} {a.count(0) + a.count(-1)}")`,
      },
      cpp: {
        label: 'Watching Mooloo greedy decision (C++17)',
        code: `long long cost = 1 + k;
for (int i = 1; i < n; i++) {
    cost += min(d[i] - d[i - 1], 1 + k);
}
cout << cost << '\\n';`,
      },
    },
    arenaProblemIds: ['jan18-bronze-3', 'feb18-bronze-3', 'jan19-bronze-2', 'feb23-bronze-3', 'feb25-bronze-2', 's26c2-bronze-3'],
    quiz: [
      {
        id: 'gr-1',
        difficulty: 'Core',
        question: 'In Sleepy Cow Sorting, the current order is `[1, 2, 4, 3, 5]`. What is the minimum number of steps?',
        choices: ['1', '2', '3', '4'],
        answerIndex: 2,
        explanation: 'Scan right-to-left: `3 < 5` ok, `4 > 3` is a drop between index 2 and index 3! So all `2 + 1 = 3` cows `[1, 2, 4]` must move once each (sorted suffix is `[3, 5]`).',
      },
      {
        id: 'gr-2',
        difficulty: 'Contest',
        question: 'In Out of Place, `heights = [2, 3, 3, 4]` became `[3, 3, 4, 2]`. How many mismatches `k` exist vs `sorted`, and what is the answer?',
        choices: ['k = 4, ans = 3', 'k = 3, ans = 2', 'k = 2, ans = 1', 'k = 3, ans = 3'],
        answerIndex: 1,
        explanation: 'Compare index-by-index: `[3, 3, 4, 2]` vs `[2, 3, 3, 4]`. Index 1 matches (`3 == 3`), leaving `k = 3` mismatches → `k - 1 = 2` swaps!',
      },
      {
        id: 'gr-3',
        difficulty: 'Core',
        question: 'In Making Mexes, to make MEX(array) equal exactly `k` (all values 0..k-1 appear ≥1 time, and `k` appears 0 times), what is the minimum operations needed?',
        choices: ['count[k] + missingBelow(k)', 'max(count[k], missingBelow(k))', 'min(count[k], missingBelow(k))', 'count[k]'],
        answerIndex: 1,
        explanation: 'Each operation changes one element to any value — so one move can simultaneously remove an unwanted copy of `k` AND fill a missing value in `0..k-1`! Thus answer = `max(count[k], missingBelow(k))`.',
      },
      {
        id: 'gr-4',
        difficulty: 'Trap',
        question: 'In Taming the Herd, `log = [-1, -1, 3, -1]` (day 0..3). Is this log valid?',
        choices: ['Yes, min = 1, max = 2', 'Yes, min = 1, max = 1', 'No — output -1 (contradiction at day 0!)', 'Only if day 1 is 0'],
        answerIndex: 2,
        explanation: 'Day 2 reading `3` forces day 1 = `2` and day 0 = `1`. That contradicts the guarantee that day 0 had a breakout (`a[0] = 0`), so output `-1`!',
      },
    ],
  },
  {
    id: 'ad-hoc',
    phaseId: 'phase-4',
    order: 10,
    title: 'Ad Hoc Problems & Observation',
    shortTitle: 'Ad Hoc',
    frequency: 'Very Frequent',
    frequencyTone: 'high',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/ad-hoc',
    summary: 'Modern 2024–2026 Bronze heavily favors clever math, invariants, and small-case pattern spotting over memorized templates.',
    eastlakeTip: 'When no textbook algorithm jumps out, DON’T panic — draw N = 1, 2, 3, 4 on paper! Most modern Bronze Ad Hoc problems collapse once you spot a parity, invariant, or worst-case bottleneck.',
    keyConcepts: [
      {
        title: 'Work with Small Examples First',
        detail: 'List outputs for N = 1, 2, 3, 4, 5 by hand. Look for what stays invariant (parity, sum mod k, monotonicity, or block structure).',
      },
      {
        title: 'Worst-Case Adversarial Thinking (Chip Exchange)',
        detail: 'When a problem asks "minimum extra chips so you ALWAYS reach target regardless of initial state," maximize the leftover useless chips just below every threshold!',
      },
      {
        title: 'Work Backwards from Final Output (It’s Mooin’ Time IV)',
        detail: 'Reversing a toggle operation from right-to-left tracks a single `parity` bit in O(N) — flipping every time you output an `O`!',
      },
      {
        title: 'Check Huge String / Binary Numbers (Strange Function)',
        detail: 'If an input number has 10⁵ digits, never parse it into `int`/`long`! Process it directly as a string of characters/bits.',
      },
    ],
    pitfalls: [
      {
        title: 'Coding before proving on a small counterexample',
        fix: 'Spend 5 minutes trying to break your observation with N = 2, equal elements, all-0s, and alternating sequences.',
      },
      {
        title: 'Ignoring modulo or integer-division edge cases',
        fix: 'Double-check `floor` vs `ceil`: for non-negative integers `a, b`, `ceil(a / b) = (a + b - 1) / b` — never use `Math.ceil((double) a / b)` on big longs (precision loss!).',
      },
    ],
    codePatterns: {
      java: {
        label: 'Exact integer ceiling & right-to-left parity flip (Java)',
        code: `// Exact ceil(a / b) without floating-point precision loss!
long ceilDiv = (a + b - 1) / b;

// Right-to-left parity toggle pattern (O(N))
int flip = 0;
char[] ans = new char[n];
for (int i = n - 1; i >= 0; i--) {
  char cur = s.charAt(i);
  if (flip == 1) cur = (cur == 'M') ? 'O' : 'M';
  ans[i] = cur;
  if (cur == 'O') flip ^= 1;
}`,
      },
      python: {
        label: 'Right-to-left parity toggle & exact ceil div (Python)',
        code: `ceil_div = (a + b - 1) // b

flip = 0
out = [''] * n
for i in range(n - 1, -1, -1):
    ch = s[i]
    if flip:
        ch = 'O' if ch == 'M' else 'M'
    out[i] = ch
    if ch == 'O':
        flip ^= 1`,
      },
      cpp: {
        label: 'Exact ceil div & parity toggle (C++17)',
        code: `long long ceilDiv = (a + b - 1) / b;

int flip = 0;
string ans(n, 'M');
for (int i = n - 1; i >= 0; i--) {
    char c = s[i];
    if (flip) c = (c == 'M' ? 'O' : 'M');
    ans[i] = c;
    if (c == 'O') flip ^= 1;
}`,
      },
    },
    arenaProblemIds: ['jan23-bronze-1', 'feb25-bronze-3', 's26c1-bronze-1', 's26c2-bronze-1', 's26c3-bronze-2'],
    quiz: [
      {
        id: 'ah-1',
        difficulty: 'Core',
        question: 'When a Bronze problem gives NO familiar algorithm cue (no graph, small recursion, or obvious sort), what is the BEST first 5-minute move?',
        choices: ['Immediately code a brute force for N = 10¹⁸', 'Write out small cases (N = 1, 2, 3, 4) and hunt for an invariant or reverse process', 'Pick a random HashMap', 'Skip the contest immediately'],
        answerIndex: 1,
        explanation: 'Small manual cases expose parity patterns, forced transitions, and worst-case adversarial configurations in minutes.',
      },
      {
        id: 'ah-2',
        difficulty: 'Trap',
        question: 'You need `ceil(a / b)` where `a` and `b` are positive 64-bit `long` values up to 10¹⁸. Which expression avoids floating-point rounding bugs AND overflow?',
        choices: ['(long) Math.ceil((double) a / b)', '(a - 1) / b + 1', 'a / b + 1', '(long) (a * 1.0 / b)'],
        answerIndex: 1,
        explanation: 'A `double` only has 53 bits of precision (~9×10¹⁵), losing digits on 10¹⁸! Integer `(a - 1) / b + 1` is exact for positive integers and even avoids `a + b` overflowing 64-bit `long`.',
      },
      {
        id: 'ah-3',
        difficulty: 'Contest',
        question: 'Why does simulating It’s Mooin’ Time IV backwards (right-to-left) make the toggle rule easy?',
        choices: ['Because prefixes are sorted', 'Only presses of key O affect characters strictly before it, so one parity bit captures all future flips', 'Because strings must be reversed in Java', 'It doesn’t — left-to-right is identical'],
        answerIndex: 1,
        explanation: 'Typing `O` flips all previously typed characters. Walking backward means you already know the exact parity of future `O`s using a single `flip` bit in O(N)!',
      },
    ],
  },
  {
    id: 'intro-graphs',
    phaseId: 'phase-4',
    order: 11,
    title: 'Introduction to Graphs & Trees',
    shortTitle: 'Graphs & Trees',
    frequency: 'Rare',
    frequencyTone: 'low',
    estimatedMinutes: 25,
    guideUrl: 'https://usaco.guide/bronze/intro-graphs',
    summary: 'Spot hidden graphs (trees, sinks, degrees, functional paths) — often solvable in 10 lines once modeled as nodes and edges!',
    eastlakeTip: 'Bronze graph problems rarely require fancy algorithms! Count degrees (Milk Factory, Grass Planting, Hoofball) first; and if you use DFS/BFS in Python, write it iteratively so N ≥ 1000 never hits RecursionError.',
    keyConcepts: [
      {
        title: 'Tree Property: N Nodes & N − 1 Edges',
        detail: 'A connected graph with N nodes and N − 1 edges has zero cycles. In Milk Factory, a directed tree has a universal reachable station if and only if EXACTLY ONE node has `outDegree == 0`!',
        formula: 'Unique sink (outDegree == 0) → answer, else -1',
      },
      {
        title: 'Degrees Explain Graph Coloring & Sources',
        detail: 'In Grass Planting (tree), no two adjacent or distance-2 nodes share a color — the answer is simply `maxDegree + 1`! In Hoofball, inspect `inDegree == 0` sources plus isolated 2-cycles.',
      },
      {
        title: 'Adjacency List & Avoiding Visited on Trees',
        detail: 'Store edges as `adj[u]`. On an undirected tree, simply pass `(node, parent)` to DFS so you never step straight back — zero `visited[]` reset needed across queries (MooTube)!',
      },
      {
        title: 'Iterative BFS/DFS for Deep Chains (N ≥ 1000)',
        detail: 'Python’s default recursion limit is 1,000, and Java can overflow stack on deep 10⁵-node paths. Use `ArrayDeque` (Java) or `collections.deque` (Python) for safe iterative traversal.',
      },
    ],
    pitfalls: [
      {
        title: 'Two sinks in Milk Factory',
        fix: 'If 2+ stations have `outDegree == 0`, neither sink can reach the other — immediately output `-1`!',
      },
      {
        title: 'Using recursive DFS on a path of length 3,000+ in Python',
        fix: 'Use an explicit stack (`list`) or queue (`collections.deque`) and mark `visited` WHEN PUSHING, not when popping!',
      },
      {
        title: 'Counting the starting node itself in MooTube',
        fix: 'Video `v` is not recommended to someone already watching `v` — subtract 1 from the reached node count!',
      },
    ],
    codePatterns: {
      java: {
        label: 'Unique Sink (Milk Factory) + Iterative BFS (Java)',
        code: `// O(N) unique sink check on a directed tree
int sink = -1, sinkCount = 0;
for (int i = 1; i <= n; i++) {
  if (outDeg[i] == 0) { sink = i; sinkCount++; }
}
System.out.println(sinkCount == 1 ? sink : -1);

// Safe iterative BFS (no StackOverflowError!)
ArrayDeque<Integer> q = new ArrayDeque<>();
boolean[] vis = new boolean[n + 1];
q.add(start);
vis[start] = true; // mark on PUSH!
while (!q.isEmpty()) {
  int u = q.poll();
  for (int v : adj[u]) {
    if (!vis[v]) { vis[v] = true; q.add(v); }
  }
}`,
      },
      python: {
        label: 'Iterative BFS with deque (Python)',
        code: `from collections import deque

vis = [False] * (n + 1)
vis[start] = True  # mark on PUSH!
q = deque([start])
count = 0
while q:
    u = q.popleft()
    count += 1
    for v in adj[u]:
        if not vis[v]:
            vis[v] = True
            q.append(v)`,
      },
      cpp: {
        label: 'Tree DFS without visited[] (C++17)',
        code: `int dfs(int u, int parent, int k) {
    int cnt = 0;
    for (auto [v, w] : adj[u]) {
        if (v != parent && w >= k) {
            cnt += 1 + dfs(v, u, k);
        }
    }
    return cnt;
}`,
      },
    },
    arenaProblemIds: ['open19-bronze-2', 'feb19-bronze-2', 'feb18-bronze-2', 'open18-bronze-3', 'open19-bronze-3', 'jan19-silver-1', 'dec16-silver-3', 'open16-silver-3', 'jan18-silver-3'],
    quiz: [
      {
        id: 'gph-1',
        difficulty: 'Core',
        question: 'In Milk Factory (directed tree with N stations and N - 1 conveyor belts), station 2 and station 5 both have `outDegree == 0`. What is the answer?',
        choices: ['2 (the smaller index)', '5 (the larger index)', '-1 (impossible)', 'Sum 7'],
        answerIndex: 2,
        explanation: 'Neither sink has any outgoing belt, so station 2 cannot reach 5 and station 5 cannot reach 2. Only a UNIQUE sink (`sinkCount == 1`) is reachable from everywhere.',
      },
      {
        id: 'gph-2',
        difficulty: 'Trap',
        question: 'When running iterative BFS on a grid or graph, WHEN should you set `visited[v] = true` to avoid pushing duplicates (MLE / TLE)?',
        choices: ['When popping `v` from the queue', 'When pushing `v` onto the queue', 'After the queue empties', 'Never — queues deduplicate automatically'],
        answerIndex: 1,
        explanation: 'If you mark on pop, multiple neighbors can enqueue the same node `v` before `v` is popped — causing exponential blowup on grids! Always mark `visited[v] = true` when pushing.',
      },
      {
        id: 'gph-3',
        difficulty: 'Contest',
        question: 'In Grass Planting (an undirected tree where nodes within distance 2 must have different grass types), if the maximum degree of any field is `D = 5`, how many grass types are required?',
        choices: ['5', '6', '7', '10'],
        answerIndex: 1,
        explanation: 'The hub field and its `D` direct neighbors are all pairwise within distance ≤ 2, forcing at least `D + 1 = 6` colors — and greedy DFS shows `D + 1` always suffices!',
      },
    ],
  },
  {
    id: 'rect-geo',
    phaseId: 'phase-4',
    order: 12,
    title: 'Rectangle Geometry',
    shortTitle: 'Rectangle Geo',
    frequency: 'Rare',
    frequencyTone: 'low',
    estimatedMinutes: 12,
    guideUrl: 'https://usaco.guide/bronze/rect-geo',
    summary: 'Master axis-aligned bounding boxes, intersection area clamping, and the classic negative×negative trap.',
    eastlakeTip: 'Quick 10-minute win! Every axis-aligned rectangle is just 4 integers `(x1, y1, x2, y2)` representing bottom-left and top-right. Memorize the `max(0, ...)` clamp!',
    keyConcepts: [
      {
        title: 'Rectangle Area & Bounding Box',
        detail: 'Area is `(x2 - x1) * (y2 - y1)`. To enclose two rectangles in the smallest square (Square Pasture), take global `minX/maxX/minY/maxY`, `side = max(maxX - minX, maxY - minY)`, and output `side²`.',
        formula: 'side = max(maxX - minX, maxY - minY)',
      },
      {
        title: 'Safe Intersection Area (Clamp Each Axis!)',
        detail: 'Compute `ox = Math.max(0, Math.min(ax2, bx2) - Math.max(ax1, bx1))` and `oy = Math.max(0, Math.min(ay2, by2) - Math.max(ay1, by1))`. Intersection area is `ox * oy`!',
        formula: 'max(0, min(tr_x) - max(bl_x)) × max(0, min(tr_y) - max(bl_y))',
      },
      {
        title: 'No-Overlap Check',
        detail: 'Two rectangles do NOT overlap (positive area) when one sits completely left, right, below, or above the other: `ax2 ≤ bx1 || bx2 ≤ ax1 || ay2 ≤ by1 || by2 ≤ ay1`.',
      },
    ],
    pitfalls: [
      {
        title: 'The negative × negative = positive bug!',
        fix: 'If rectangles are separated on BOTH x and y axes, `(minX - maxX)` and `(minY - maxY)` are both negative — multiplying them yields a fake POSITIVE overlap! Always wrap each axis in `max(0, ...)`!',
      },
      {
        title: 'Integer overflow on large coordinates',
        fix: 'If coordinates span `[-10⁹, 10⁹]`, width × height reaches `4×10¹⁸` — always use `long` (Java) / `long long` (C++)!',
      },
    ],
    codePatterns: {
      java: {
        label: 'Overlap area + Square Pasture bounding box (Java)',
        code: `long ox = Math.max(0L, Math.min(ax2, bx2) - Math.max(ax1, bx1));
long oy = Math.max(0L, Math.min(ay2, by2) - Math.max(ay1, by1));
long overlap = ox * oy;

long side = Math.max(
  Math.max(ax2, bx2) - Math.min(ax1, bx1),
  Math.max(ay2, by2) - Math.min(ay1, by1)
);
System.out.println(side * side);`,
      },
      python: {
        label: 'Overlap area + Square Pasture (Python)',
        code: `ox = max(0, min(ax2, bx2) - max(ax1, bx1))
oy = max(0, min(ay2, by2) - max(ay1, by1))
overlap = ox * oy

side = max(max(ax2, bx2) - min(ax1, bx1), max(ay2, by2) - min(ay1, by1))
print(side * side)`,
      },
      cpp: {
        label: 'Overlap area + Square Pasture (C++17)',
        code: `long long ox = max(0LL, min(ax2, bx2) - max(ax1, bx1));
long long oy = max(0LL, min(ay2, by2) - max(ay1, by1));
long long overlap = ox * oy;`,
      },
    },
    arenaProblemIds: ['dec16-bronze-1'],
    quiz: [
      {
        id: 'rg-1',
        difficulty: 'Trap',
        question: 'Rectangle A is `[0,0]–[2,2]` and Rectangle B is `[5,5]–[8,8]`. What goes wrong if you omit `max(0, ...)` when computing `(min(ax2,bx2)-max(ax1,bx1)) * (min(ay2,by2)-max(ay1,by1))`?',
        choices: ['Returns 0', 'Returns -9', 'Returns (-3) × (-3) = +9 (fake positive overlap!)', 'Division by zero'],
        answerIndex: 2,
        explanation: 'Both axis differences are negative (`2 - 5 = -3`), so multiplying them cancels the signs and gives `+9` even though the rectangles never touch! Always clamp each axis with `max(0, ...)`.',
      },
      {
        id: 'rg-2',
        difficulty: 'Core',
        question: 'In Square Pasture, Rectangle A is `(6,6)–(8,8)` and Rectangle B is `(1,8)–(4,9)`. What is the minimum square pasture area covering both?',
        choices: ['25', '36', '49', '64'],
        answerIndex: 2,
        explanation: 'Bounding box spans x: `[1, 8]` (width 7) and y: `[6, 9]` (height 3). Square side = `max(7, 3) = 7`, so area = `7² = 49`.',
      },
      {
        id: 'rg-3',
        difficulty: 'Core',
        question: 'Two rectangles touch only along an edge (`ax2 == bx1`). What overlap area does the clamped formula return?',
        choices: ['Positive edge length', '0', '-1', 'Undefined'],
        answerIndex: 1,
        explanation: '`min(ax2, bx2) - max(ax1, bx1) = ax2 - bx1 = 0`, so `0 * oy = 0`. Zero area!',
      },
    ],
  },
  {
    id: 'bronze-conclusion',
    phaseId: 'phase-4',
    order: 13,
    title: 'Contest Strategy & 2026–27 Readiness',
    shortTitle: 'Contest Strategy',
    frequency: 'Capstone',
    frequencyTone: 'capstone',
    estimatedMinutes: 15,
    guideUrl: 'https://usaco.guide/bronze/bronze-conclusion',
    summary: 'Execute a calm, disciplined 4-hour contest plan on Jan 8–11, 2027 to hit the 700/1000 Bronze → Silver promotion mark.',
    eastlakeTip: 'You do NOT need 1000/1000 to promote — every 2025–26 contest promoted at 700/1000! Secure #1 (333 pts) + #2 (333 pts) cleanly, then harvest partial subtask points on #3 (or vice versa).',
    keyConcepts: [
      {
        title: 'The 4-Hour Pacing Blueprint',
        detail: 'Minutes 0–10: Read ALL 3 problems & constraints. Minutes 10–70: Solve & verify the easiest one cleanly (333 pts). Minutes 70–160: Solve #2 (667 pts). Minutes 160–240: Claim subtasks first on #3, then push for full AC!',
        formula: 'Read all 3 (10m) → #1 → #2 → #3 subtasks → full AC',
      },
      {
        title: 'Partial Subtasks Are Gold',
        detail: 'If full constraints hit TLE, write the simple O(N²) or N ≤ 100 brute force to lock in partial points FIRST, save a copy, then optimize for the remaining test cases.',
      },
      {
        title: 'Only the LAST Submission Counts',
        detail: 'USACO allows unlimited resubmissions with no penalty, EXCEPT only your final submission is graded. If a risky optimization drops your score from 8/10 to 4/10, immediately resubmit the working 8/10 version before the timer ends!',
      },
      {
        title: '2025–26 Style: Practice Recent Problems!',
        detail: 'Notice the shift from 2015–19 file-I/O problems to 2024–26 stdin/stdout Ad Hoc & Greedy problems (e.g. It’s Mooin’ Time I–IV, Chip Exchange, Making Mexes, Purchasing Milk). Complete the 2024–26 Bronze Prep pack below!',
      },
    ],
    pitfalls: [
      {
        title: 'Tunnel-visioning on one hard problem for 2 hours',
        fix: 'If you make zero progress for 25 minutes, switch to another problem! A fresh read often spots an easy win or subtask points.',
      },
      {
        title: 'Submitting without checking trailing newline or filename',
        fix: 'Dec 2020+ uses `stdin`/`stdout` (always end with `\n`). Never leave debug print statements inside your submitted code!',
      },
      {
        title: 'Breaking an AC rule by accident',
        fix: 'Turn off IDE Copilot/AI autocomplete BEFORE starting the contest clock, and do not paste pre-written template files.',
      },
    ],
    codePatterns: {
      java: {
        label: 'Clean from-scratch contest starter (Java)',
        code: `import java.io.*;
import java.util.*;

public class Solution { // match filename! NO package line!
  public static void main(String[] args) throws Exception {
    BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    StringBuilder out = new StringBuilder();
    // Read input with StringTokenizer; avoid Scanner on N >= 10^5
    System.out.print(out);
  }
}`,
      },
      python: {
        label: 'Clean from-scratch contest starter (Python)',
        code: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)
    # Example: n = int(next(it))
    # Collect answers in out[] and print("\\n".join(out))

if __name__ == "__main__":
    solve()`,
      },
      cpp: {
        label: 'Clean from-scratch contest starter (C++17)',
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Solve here, emit '\\n' (not endl) inside loops!
}`,
      },
    },
    arenaProblemIds: ['dec24-bronze-3', 'feb25-bronze-2', 'feb25-bronze-3', 'open25-bronze-3', 's26c1-bronze-1', 's26c2-bronze-1', 's26c2-bronze-3', 's26c3-bronze-2'],
    quiz: [
      {
        id: 'csf-1',
        difficulty: 'Core',
        question: 'What was the Bronze → Silver promotion cutoff across ALL 2025–2026 contests and the 2025 US Open?',
        choices: ['600 / 1000', '700 / 1000', '800 / 1000', '900 / 1000'],
        answerIndex: 1,
        explanation: 'Every 2025–26 contest (1, 2, 3) and the 2025 US Open promoted at 700 / 1000. Getting a perfect 1000 even grants instant in-contest promotion to try Silver in the same weekend window!',
      },
      {
        id: 'csf-2',
        difficulty: 'Trap',
        question: 'With 5 minutes left, you submit an experimental rewrite that passes 3/10 cases (earlier you passed 10/10). What score counts?',
        choices: ['10/10 (best submission)', 'Average 6.5/10', '3/10 (ONLY the last submission counts!)', 'Penalty-adjusted 8/10'],
        answerIndex: 2,
        explanation: 'USACO grades ONLY your last submission (unlimited resubmissions, no time penalty). Always resubmit your best working version before time runs out!',
      },
      {
        id: 'csf-3',
        difficulty: 'Core',
        question: 'Which practice is strictly ALLOWED during an official USACO contest?',
        choices: ['Using GitHub Copilot autocomplete', 'Pasting a saved Java fast-I/O template from GitHub', 'Checking official Java/Python standard library syntax docs', 'Asking a friend about test case #3'],
        answerIndex: 2,
        explanation: 'Only official language/library syntax docs are permitted. No AI tools, no pre-written templates, no VPNs, and zero collaboration.',
      },
    ],
  },
];

// Optional Silver-Bridge extras already inside the 61-problem Arena catalog
export const BONUS_BRIDGE_PROBLEM_IDS = [
  { id: 'jan12-bronze-2', label: '1D Difference Array (Bronze!)' },
  { id: 'jan17-silver-2', label: 'Prefix Sums Split Point' },
  { id: 'feb17-silver-2', label: 'Sliding Window / Prefix Sums' },
  { id: 'dec17-silver-1', label: 'Suffix Min & Exact Fractions' },
  { id: 'cses-1652', label: '2D Prefix Sums' },
  { id: 'jan19-silver-2', label: 'Grid Flood Fill (Iterative BFS)' },
];

// Deterministically rebalance non-numeric quiz choices so A/B/C/D are evenly distributed
// while preserving natural ascending order on numeric choices and sim-2.
const SKIP_SHUFFLE = new Set(['sim-2']);
(function balanceQuizChoices() {
  let idx = 0;
  for (const mod of BRONZE_MODULES) {
    for (const q of mod.quiz) {
      if (SKIP_SHUFFLE.has(q.id)) continue;
      const isNumeric = q.choices.every((c) => /^-?\d/.test(String(c).trim()));
      if (isNumeric) continue;
      const target = idx % q.choices.length; // cycles 0,1,2,3 evenly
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

// Flat list of every quiz question across all 13 modules (41 questions total)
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
