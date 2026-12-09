(function (g) {
  'use strict';
  var EN = function () { return g.I18N && g.I18N.lang === 'en'; };
  var L = function (zh, en) { return EN() ? en : zh; };
  var FIELD = {
    'Number Theory': {
      zh: '数论', en: 'Number theory',
      methods: [
        ['解析方法：L 函数 / 圆法 / 大筛法与指数和估计', 'Analytic methods: L-functions, the circle method, large sieves and exponential-sum bounds'],
        ['筛法：Selberg 筛、GPY 型筛、Friedlander–Iwaniec 型渐近筛', 'Sieves: Selberg, GPY-type, Friedlander–Iwaniec asymptotic sieves'],
        ['代数与几何：模形式、椭圆曲线、Galois 表示与自守性提升', 'Algebra and geometry: modular forms, elliptic curves, Galois representations, automorphy lifting'],
        ['初等与组合：p 进赋值、同余构造、概率数论模型做启发式检验', 'Elementary and combinatorial: p-adic valuations, congruence constructions, probabilistic heuristics']
      ],
      search: ['analytic number theory survey', 'sieve methods', 'exponential sums bound'],
      formal: ['Mathlib 的 Nat.Prime / Nat.totient / ZMod 适合先把「同余型」陈述形式化；解析型陈述通常要先补实分析估计层。',
        'Mathlib\'s Nat.Prime / Nat.totient / ZMod make congruence-type statements easy to formalise first; analytic statements usually need an extra real-analysis layer.']
    },
    'Combinatorics': {
      zh: '组合', en: 'Combinatorics',
      methods: [
        ['计数与双射：生成函数、容斥、概率方法（Lovász 局部引理）', 'Counting and bijections: generating functions, inclusion–exclusion, the probabilistic method (Lovász local lemma)'],
        ['极值组合：极值图论、Ramsey 型递推、超图容器方法', 'Extremal combinatorics: extremal graph theory, Ramsey-type recursion, hypergraph containers'],
        ['代数组合：线性代数方法、多项式方法（Combinatorial Nullstellensatz）', 'Algebraic combinatorics: linear-algebra method, polynomial method (Combinatorial Nullstellensatz)'],
        ['结构分解：正则引理、图极限与 flag algebra 数值搜索', 'Structural decomposition: regularity lemma, graph limits and flag-algebra numerics']
      ],
      search: ['extremal combinatorics survey', 'container lemma', 'flag algebras'],
      formal: ['Mathlib 的 Finset / SimpleGraph 能覆盖有限计数与图论陈述；极值型命题常需先补「渐近记号 + 有限图族」的定义层。',
        'Mathlib\'s Finset / SimpleGraph cover finite counting and graph statements; extremal claims usually need an asymptotic-notation and finite-graph-family layer first.']
    },
    'Algebraic Geometry': {
      zh: '代数几何', en: 'Algebraic geometry',
      methods: [
        ['上同调与层论：凝聚层上同调、谱序列、消失定理', 'Cohomology and sheaves: coherent cohomology, spectral sequences, vanishing theorems'],
        ['极小模型纲领：奇点消解、丰度、双有理分类', 'Minimal model program: resolution of singularities, abundance, birational classification'],
        ['模空间：稳定性、形变理论、Gromov–Witten / Donaldson–Thomas 不变量', 'Moduli spaces: stability, deformation theory, Gromov–Witten / Donaldson–Thomas invariants'],
        ['特征 p 与算术几何：Frobenius 结构、p 进 Hodge 理论', 'Characteristic p and arithmetic geometry: Frobenius structures, p-adic Hodge theory']
      ],
      search: ['minimal model program survey', 'moduli of stable sheaves', 'cohomology vanishing theorem'],
      formal: ['Mathlib 的代数几何层仍在扩充；多数陈述要先局部化到仿射情形才能落地。',
        'Mathlib\'s algebraic-geometry layer is still growing; most statements must be reduced to the affine case first.']
    },
    'General Algebra': {
      zh: '一般代数', en: 'General algebra',
      methods: [
        ['结构定理：子群/理想格、同构定理、直和分解', 'Structure theorems: subgroup and ideal lattices, isomorphism theorems, direct-sum decompositions'],
        ['表示论：特征标理论、模表示、诱导与限制', 'Representation theory: characters, modular representations, induction and restriction'],
        ['泛代数：簇与等式理论、自由对象、Birkhoff 定理', 'Universal algebra: varieties and equational theories, free objects, Birkhoff\'s theorem'],
        ['计算：Gröbner 基、Smith 标准形、GAP / Magma 小规模反例搜索', 'Computation: Gröbner bases, Smith normal form, small-case counterexample search in GAP / Magma']
      ],
      search: ['universal algebra identities', 'representation theory survey', 'Gröbner basis applications'],
      formal: ['Mathlib 的 Group / Ring / Module 层次完整，是题库里最容易直接形式化的一类。',
        'Mathlib\'s Group / Ring / Module hierarchy is complete; this is the easiest family in the catalogue to formalise directly.']
    },
    'General Topology': {
      zh: '一般拓扑', en: 'General topology',
      methods: [
        ['基数不变量：可数性公理、紧性、分离性之间的独立性问题', 'Cardinal invariants: independence between countability axioms, compactness and separation'],
        ['集合论拓扑：forcing、Martin 公理、连续统假设下的分叉', 'Set-theoretic topology: forcing, Martin\'s axiom, branching under CH'],
        ['构造技巧：Stone–Čech 紧化、超积、拓扑群与一致空间', 'Constructions: Stone–Čech compactification, ultraproducts, topological groups and uniform spaces'],
        ['描述集合论：Borel / 解析集的层谱', 'Descriptive set theory: the Borel and analytic hierarchies']
      ],
      search: ['set theoretic topology survey', 'forcing axioms', 'cardinal invariants of the continuum'],
      formal: ['Mathlib 的 TopologicalSpace / Filter 库覆盖良好；独立性结果需先在元理论层面写清「在哪个公理系统下」。',
        'Mathlib\'s TopologicalSpace / Filter library is solid; independence results must first state which axiom system is meant.']
    },
    'Operator Theory': {
      zh: '算子理论', en: 'Operator theory',
      methods: [
        ['谱理论：谱测度、函数演算、本质谱与 Fredholm 指标', 'Spectral theory: spectral measures, functional calculus, essential spectrum and Fredholm index'],
        ['C*-/von Neumann 代数：表示、因子分类、迹与 K 理论', 'C*- and von Neumann algebras: representations, factor classification, traces, K-theory'],
        ['不变子空间与模型理论：收缩算子、特征函数', 'Invariant subspaces and model theory: contractions, characteristic functions'],
        ['扰动与数值域：相似问题、数值半径估计', 'Perturbation and numerical range: similarity problems, numerical-radius bounds']
      ],
      search: ['invariant subspace problem survey', 'C*-algebra classification', 'spectral theory unbounded operators'],
      formal: ['Mathlib 已有 Hilbert 空间与有界线性算子基础层；无界算子与谱测度仍需较多前置。',
        'Mathlib already has Hilbert spaces and bounded operators; unbounded operators and spectral measures need more groundwork.']
    },
    'Probability': {
      zh: '概率', en: 'Probability',
      methods: [
        ['极限定理：CLT / 大偏差 / 稳定律，特征函数与 Stein 方法', 'Limit theorems: CLT, large deviations, stable laws, characteristic functions and Stein\'s method'],
        ['随机过程：鞅、Markov 半群、Itô 积分与 SDE', 'Stochastic processes: martingales, Markov semigroups, Itô integrals, SDEs'],
        ['随机图与渗流：临界窗口、二级相变、熵方法', 'Random graphs and percolation: critical windows, phase transitions, entropy methods'],
        ['集中不等式：Talagrand、log-Sobolev、运输不等式', 'Concentration: Talagrand, log-Sobolev, transport inequalities']
      ],
      search: ['concentration inequalities survey', 'stochastic processes lecture notes', 'percolation critical window'],
      formal: ['Mathlib 的 MeasureTheory 已能表达独立性与期望；路径空间上的陈述通常要自建类型。',
        'Mathlib\'s MeasureTheory can express independence and expectation; path-space statements usually need bespoke types.']
    },
    'Logic & Foundations': {
      zh: '逻辑与基础', en: 'Logic and foundations',
      methods: [
        ['证明论：切消、序数分析、一致性强度比较', 'Proof theory: cut elimination, ordinal analysis, consistency-strength comparisons'],
        ['模型论：紧致性、类型、稳定性与简单理论', 'Model theory: compactness, types, stability and simplicity'],
        ['可计算性：图灵度、算术层级、可判定性归约', 'Computability: Turing degrees, the arithmetical hierarchy, decidability reductions'],
        ['集合论：forcing、大基数、内模型', 'Set theory: forcing, large cardinals, inner models']
      ],
      search: ['proof theory ordinal analysis', 'model theory stability', 'computability reducibility'],
      formal: ['这类题目与 Lean 关系最直接：可判定性可用 Lean 写归约，一致性陈述必须放在元语言里说清。',
        'These problems map onto Lean most directly: decidability can be coded as a reduction, while consistency claims must be stated in the meta-language.']
    },
    'Differential Geometry': {
      zh: '微分几何', en: 'Differential geometry',
      methods: [
        ['曲率与比较：Ricci 曲率、共轭点、Bonnet–Myers 型论证', 'Curvature and comparison: Ricci curvature, conjugate points, Bonnet–Myers arguments'],
        ['几何流：Ricci 流、平均曲率流的奇点分析', 'Geometric flows: Ricci flow, mean-curvature-flow singularity analysis'],
        ['变分与极小曲面：稳定性、面积泛函、标定', 'Variational methods and minimal surfaces: stability, area functional, calibrations'],
        ['指标定理与示性类：Atiyah–Singer、Chern–Weil', 'Index theorems and characteristic classes: Atiyah–Singer, Chern–Weil']
      ],
      search: ['Ricci flow survey', 'minimal surfaces existence', 'index theorem applications'],
      formal: ['Mathlib 的流形与纤维丛层较薄；建议先把陈述降维到 ℝⁿ 上的具体张量方程再形式化。',
        'Mathlib\'s manifold and fibre-bundle layers are thin; reduce the statement to a concrete tensor equation on ℝⁿ first.']
    },
    'Group Theory': {
      zh: '群论', en: 'Group theory',
      methods: [
        ['有限群：Sylow 分析、可解/幂零结构、特征标次数', 'Finite groups: Sylow analysis, solvable and nilpotent structure, character degrees'],
        ['计算群论：Todd–Coxeter、Schreier–Sims、小阶群穷举', 'Computational group theory: Todd–Coxeter, Schreier–Sims, enumeration of small groups'],
        ['几何群论：双曲群、Cayley 图、增长级数', 'Geometric group theory: hyperbolic groups, Cayley graphs, growth series'],
        ['表示与上同调：群上同调、诱导表示', 'Representations and cohomology: group cohomology, induced representations']
      ],
      search: ['finite group classification survey', 'geometric group theory', 'computational group theory'],
      formal: ['Mathlib 的 GroupTheory 覆盖 Sylow、可解、置换群，是形式化性价比最高的领域之一。',
        'Mathlib\'s GroupTheory covers Sylow, solvability and permutation groups — one of the best value-for-effort areas.']
    },
    'Harmonic Analysis': {
      zh: '调和分析', en: 'Harmonic analysis',
      methods: [
        ['算子插值与分解：Calderón–Zygmund、Littlewood–Paley', 'Interpolation and decomposition: Calderón–Zygmund, Littlewood–Paley'],
        ['振荡积分：驻相法、decoupling、restriction 估计', 'Oscillatory integrals: stationary phase, decoupling, restriction estimates'],
        ['Fourier 限制与 Kakeya 型问题', 'Fourier restriction and Kakeya-type problems'],
        ['加权估计：Ap 权、外测度与稀疏算子', 'Weighted estimates: Ap weights, outer measure, sparse operators']
      ],
      search: ['Calderón-Zygmund theory', 'restriction conjecture survey', 'decoupling theorem'],
      formal: ['需要先有 Lebesgue 积分与 Fourier 变换的完整层；Mathlib 的 Fourier 部分正在补齐。',
        'Needs a complete Lebesgue-integration and Fourier layer; Mathlib\'s Fourier part is still being filled in.']
    },
    'PDEs': {
      zh: '偏微分方程', en: 'PDEs',
      methods: [
        ['先验估计：能量法、极大值原理、Sobolev 嵌入', 'A priori estimates: energy methods, maximum principles, Sobolev embeddings'],
        ['弱解与正则性：Galerkin、De Giorgi–Nash–Moser', 'Weak solutions and regularity: Galerkin, De Giorgi–Nash–Moser'],
        ['色散与双曲：Strichartz 估计、守恒律激波', 'Dispersive and hyperbolic: Strichartz estimates, conservation-law shocks'],
        ['数值验证：有限元/谱方法做小参数趋势检验', 'Numerical checks: finite elements or spectral methods for small-parameter trends']
      ],
      search: ['elliptic regularity survey', 'dispersive PDE introduction', 'weak solutions existence'],
      formal: ['建议先把方程写成 Lean 中的函数空间假设 + 弱形式，再逐条形式化估计。',
        'Write the equation as function-space hypotheses plus a weak form in Lean, then formalise the estimates one by one.']
    },
    'Computational Complexity': {
      zh: '计算复杂性', en: 'Computational complexity',
      methods: [
        ['归约与完全性：Karp / Levin 归约、多项式层级', 'Reductions and completeness: Karp / Levin reductions, the polynomial hierarchy'],
        ['下界技术：对角化、随机限制、电路复杂度', 'Lower bounds: diagonalisation, random restrictions, circuit complexity'],
        ['代数化：算术电路、sum-check 协议、PCP 定理', 'Algebraisation: arithmetic circuits, sum-check protocols, the PCP theorem'],
        ['去随机化与伪随机生成器', 'Derandomisation and pseudorandom generators']
      ],
      search: ['computational complexity modern approach', 'circuit lower bounds survey', 'PCP theorem'],
      formal: ['Mathlib 有图灵机与可计算性基础；多项式时间层级需要自行定义资源界。',
        'Mathlib has Turing machines and computability basics; polynomial-time hierarchies need a resource-bound definition.']
    },
    'Convex & Discrete Geometry': {
      zh: '凸与离散几何', en: 'Convex and discrete geometry',
      methods: [
        ['凸体理论：Brunn–Minkowski、等周不等式、对偶体', 'Convex bodies: Brunn–Minkowski, isoperimetric inequalities, polar bodies'],
        ['排列与配置：Erdős–Szekeres 型、Delaunay / Voronoi', 'Arrangements and configurations: Erdős–Szekeres type, Delaunay / Voronoi'],
        ['代数方法：多项式划分', 'Algebraic methods: polynomial partitioning'],
        ['概率与测度集中：球面集中、随机投影', 'Probability and concentration: spherical concentration, random projections']
      ],
      search: ['convex geometry survey', 'discrete geometry Erdős–Szekeres', 'polynomial partitioning'],
      formal: ['Mathlib 的 Convex 层可用；组合几何陈述通常需要自定义有限点集结构。',
        'Mathlib\'s Convex layer is usable; combinatorial-geometry statements usually need a bespoke finite point-set structure.']
    }
  };
  var KIND = {
    open: ['开放问题', 'Open problem', '通常没有已知完整证明；价值在「部分结果 + 可检验的进展」。',
      'Usually no known complete proof; value lies in partial results and checkable progress.'],
    known: ['已知结果', 'Known result', '已有公认证明，适合作为形式化练习与验证靶子。',
      'A generally accepted proof exists; good as a formalisation exercise or verification target.'],
    warmup: ['热身题', 'Warm-up', '难度较低，用来验证工具链与形式化环境是否跑通。',
      'Low difficulty; use it to check that the toolchain and formal environment work.'],
    unformalized: ['未形式化', 'Unformalised', '有自然语言陈述但没有 Lean 目标，第一步是把它写成可判定的命题。',
      'A natural-language statement with no Lean goal; step one is to phrase it as a decidable proposition.'],
    longtail: ['长尾条目', 'Long-tail entry', '来自百科/序列类条目，颗粒度较细，常是某个猜想的特例。',
      'From encyclopaedic or sequence entries; fine-grained, often a special case of a conjecture.'],
    mathoverflow: ['MathOverflow 提问', 'MathOverflow question', '研究者的真实提问，往往比正式猜想更具体，也更可能已有部分答案。',
      'A researcher\'s actual question — often more concrete than a formal conjecture, and more likely to have partial answers.']
  };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fieldOf(cat) {
    /* 题库里的 cat 是英文（Number Theory…），本站策展条目是中文（数论…），两边都要能查 */
    if (!cat) return null;
    if (FIELD[cat]) return FIELD[cat];
    for (var k in FIELD) {
      if (FIELD[k].zh === cat || FIELD[k].en === cat) return FIELD[k];
    }
    return null;
  }
  function scholar(q) { return 'https://scholar.google.com/scholar?q=' + encodeURIComponent(q); }
  function arxiv(q) { return 'https://arxiv.org/a?searchtype=all&query=' + encodeURIComponent(q); }
  function pick(a) { return EN() ? a[1] : a[0]; }
  /* 免费部分：概述 + 定位 */
  function free(p) {
    var k = KIND[p.kind] || KIND.open, f = fieldOf(p.cat);
    var h = '<div class="detail"><h3>' + esc(p.title) + '</h3>';
    if (p.sum) h += '<p>' + esc(p.sum) + '</p>';
    h += '<p class="muted">' + esc(f ? (EN() ? f.en : f.zh) : (p.cat || L('未分类', 'Uncategorised'))) + ' · ' + esc(k[EN() ? 1 : 0]) +
      ' · Lv.' + esc(p.lv == null ? '?' : p.lv) + ' · ' + (p.lean ? L('已有 Lean 陈述', 'has Lean statement') : L('无 Lean 陈述', 'no Lean statement')) + '</p>';
    h += '<p class="fine">' + esc(k[EN() ? 3 : 2]) + '</p></div>';
    return h;
  }
  /* 完整档案：仅订阅可见 */
  function full(p) {
    var f = fieldOf(p.cat), k = KIND[p.kind] || KIND.open;
    var out = '';
    out += '<h3 class="mt">1 · ' + L('攻略路线', 'Approach') + (f ? '（' + esc(EN() ? f.en : f.zh) + '）' : '') + '</h3><ul class="perks">';
    (f ? f.methods : [
      [L('先把陈述拆成「对象 / 条件 / 断言」三部分，逐条检查是否可判定', 'Split the statement into objects, conditions and assertion, and check each for decidability'),
        'Split the statement into objects, conditions and assertion, and check each for decidability'],
      ['在最小特例（n=1,2,3 或低维）上算清楚，寻找反例与不变量', 'Work out the smallest cases (n = 1, 2, 3 or low dimension) and look for counterexamples and invariants'],
      ['找出该领域的标准工具箱，逐一尝试并记录失败原因', 'Identify the field\'s standard toolbox, try each tool and record why it fails'],
      ['把结果写成可被机器检查的形式，哪怕只有一小步', 'Write the result in machine-checkable form, even if only one small step']
    ]).forEach(function (m) { out += '<li>' + esc(pick(m)) + '</li>'; });
    out += '</ul>';
    out += '<h3 class="mt">2 · ' + L('形式化路径', 'Formalisation path') + '</h3>';
    if (p.lean) {
      out += '<p class="muted">' + L('本题已带 Lean 目标（' + esc(p.module || '模块未知') + '）。建议顺序：先 import Mathlib 编译通，再补 sorry 骨架，最后逐个子目标填证明。',
        'This problem already carries a Lean goal (' + esc(p.module || 'module unknown') + '). Suggested order: get import Mathlib compiling, then fill a sorry skeleton, then discharge subgoals one by one.') + '</p>' +
        '<pre class="code-out">' + esc(p.lean) + '</pre>';
    } else {
      out += '<p class="muted">' + esc(f ? pick(f.formal) : L('本题没有现成 Lean 陈述：先把它写成 Lean 命题（哪怕是带 sorry 的骨架），再决定攻哪一段。',
        'No Lean statement exists yet: first write it as a Lean proposition (even a skeleton with sorry), then decide which part to attack.')) + '</p>';
    }
    out += '<h3 class="mt">3 · ' + L('检索式', 'Search strings') + '</h3><p class="fine">' +
      L('用下面的查询去找已有部分结果，避免重复劳动：', 'Use these queries to find existing partial results and avoid duplicated work:') + '</p><div class="row">';
    (f && f.search ? f.search : [p.title]).slice(0, 3).forEach(function (q) {
      out += '<a class="btn sm" href="' + scholar(q) + '" target="_blank" rel="noopener">Scholar: ' + esc(q.slice(0, 28)) + '</a>';
    });
    out += '<a class="btn sm" href="' + arxiv(p.title) + '" target="_blank" rel="noopener">arXiv</a>';
    if (p.ref) out += '<a class="btn sm" href="' + esc(p.ref) + '" target="_blank" rel="noopener">' + L('原始来源', 'Original source') + '</a>';
    out += '</div>';
    out += '<h3 class="mt">4 · ' + L('元数据与合规', 'Metadata and licensing') + '</h3><table><tbody>' +
      '<tr><td>' + L('题目 id', 'Problem id') + '</td><td><code>' + esc(p.id) + '</code></td></tr>' +
      '<tr><td>' + L('类型', 'Kind') + '</td><td>' + esc(k[EN() ? 1 : 0]) + '（' + esc(p.kind || '') + '）</td></tr>' +
      '<tr><td>' + L('领域', 'Field') + '</td><td>' + esc(p.cat || '') + '</td></tr>' +
      '<tr><td>' + L('难度', 'Difficulty') + '</td><td>Lv.' + esc(p.lv == null ? '?' : p.lv) + ' / 100</td></tr>' +
      '<tr><td>' + L('来源', 'Source') + '</td><td>' + esc(p.source || '—') + '</td></tr>' +
      '<tr><td>' + L('许可', 'Licence') + '</td><td>' + esc(p.license || '—') + '</td></tr>' +
      (p.module ? '<tr><td>' + L('Lean 模块', 'Lean module') + '</td><td><code>' + esc(p.module) + '</code></td></tr>' : '') +
      '</tbody></table>';
    out += '<p class="fine mt">' + L('档案由题目元数据自动汇编，只做导航与检索，<b>不构成数学裁定</b>；「有 Lean 陈述」只表示存在机器可检查的目标，不代表已解决，也不代表学界接受。',
      'This dossier is compiled automatically from problem metadata for navigation and retrieval. It is <b>not mathematical adjudication</b>; "has Lean statement" only means a machine-checkable target exists — not that the problem is solved, and not academic acceptance.') + '</p>';
    return out;
  }
  g.Dossier = { free: free, full: full, field: fieldOf, kind: KIND, esc: esc };
})(window);