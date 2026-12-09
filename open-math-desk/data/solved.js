window.SOLVED_DATA = {
"updated": "2026-11-28",
"policy": "solved = 已有 Lean 机器核验或已发表证明；claimed = 有团队宣称解决但未获独立复核；open = 仍未解。",
"counts": {
"solved": 21,
"claimed": 113
},
"items": [
{
"id": "itp-entropy-region",
"st": "solved",
"d": "2026-11-28",
"cat": "信息论",
"t": "四变量熵区域闭包是否半代数",
"te": "Semialgebraicity of the four-variable entropy region",
"n": "答：不是。四个随机变量的熵区域闭包 Γ*_4 不是半代数集；2026-11-28 的 Lean 证明（仅标准公理）给出指数族不等式，迫使该闭包的一个截面指数式变薄，而任何半代数集都不允许这种形状。Matúš (2007) 只证到非多面体。",
"ne": "Answer: no — the closure of the four-variable entropy region is not semialgebraic. The Lean proof of 28 Nov 2026 (standard axioms only) uses a family of information inequalities to force an exponentially thin slice of the closure, which no semialgebraic set admits. Matúš (2007) had only shown it is not polyhedral.",
"src": [
{
"l": "arXiv 1510.02658",
"le": "arXiv 1510.02658",
"u": "https://arxiv.org/abs/1510.02658"
},
{
"l": "arXiv 2502.20355",
"le": "arXiv 2502.20355",
"u": "https://arxiv.org/abs/2502.20355"
}
]
},
{
"id": "tarski-finite-basis-semigroups",
"st": "solved",
"d": "2026-11-27",
"cat": "逻辑 · 判定性",
"t": "Tarski 有限半群有限基问题",
"te": "Tarski's finite basis problem for finite semigroups",
"n": "2026-11-27 Ábel Czupor 发布经 Lean 核验的候选证明，结论为「不可判定」：235 个 Lean 模块，Lean 4.19.0 + Mathlib，仅用标准公理。手稿的独立人类复核尚在进行；该题在此之前一直被视为开放。",
"ne": "On 27 Nov 2026 Ábel Czupor published a Lean-checked candidate proof that the problem is undecidable: 235 Lean modules on Lean 4.19.0 + Mathlib, using only the standard axioms. Independent human review of the manuscript is pending; the problem was regarded as open before it.",
"src": [
{
"l": "DOI",
"le": "DOI",
"u": "https://doi.org/10.5281/zenodo.24567351"
},
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/AbelCz/finite-semigroup-identity-bases"
}
]
},
{
"id": "Green64.green_64",
"st": "solved",
"d": "2026-11-27",
"cat": "组合",
"t": "Green 公开问题 64",
"te": "Green's Open Problem 64",
"n": "在 formal-conjectures 的上游提交中已被标记为已解决（有形式证明或已发表解），形式陈述与证明文件可直接查看。",
"ne": "Marked solved upstream in formal-conjectures (research solved, with a formal proof or a published solution); the statement file and its proof are directly readable.",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/google-deepmind/formal-conjectures/blob/f606af1/FormalConjectures/GreensOpenProblems/64.lean"
}
]
},
{
"id": "MovingSofa.ambidextrousSofaConstant_eq_romiksSofa_area",
"st": "solved",
"d": "2026-11-27",
"cat": "几何",
"t": "移动沙发问题：两种沙发常数相等",
"te": "Moving Sofa Problem — ambidextrousSofaConstant eq romiksSofa area",
"n": "在 formal-conjectures 的上游提交中已被标记为已解决（有形式证明或已发表解）。移动沙发的最优面积问题本身早在 2024 年由 Baek 给出解析解，本条是其中的形式化陈述。",
"ne": "Marked solved upstream in formal-conjectures (research solved, with a formal proof or a published solution). The moving-sofa optimal-area problem itself was settled analytically by Baek in 2024; this entry is its formal statement.",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/google-deepmind/formal-conjectures/blob/f606af1/FormalConjectures/Wikipedia/MovingSofa.lean"
}
]
},
{
"id": "OpenQuantumProblem23.sicPOVMs",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在每个维度存在（Zauner 猜想）",
"te": "SIC-POVMs in every dimension (Zauner's existence conjecture)",
"n": "2026-11-26 登记的 Lean 4 证明核验通过（Palomar 注册表 PALOMAR-2026-11-26-000040），只依赖标准公理，形式陈述即 formal-conjectures 的 OpenQuantumProblem23.sicPOVMs。另有 Radchenko–Wheeler 论文主张全维存在，该文未经同行评审、由作者自述大量由语言模型生成。",
"ne": "A Lean 4 proof registered on 26 Nov 2026 passes kernel checking with only the standard axioms (Palomar PALOMAR-2026-11-26-000040) and proves exactly the formal-conjectures statement OpenQuantumProblem23.sicPOVMs. A separate Radchenko–Wheeler manuscript claims existence in every dimension; it is not peer reviewed and the authors say it was largely model-generated.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2609.21892",
"le": "arXiv 2609.21892",
"u": "https://arxiv.org/abs/2609.21892"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "arXiv 2611.01524",
"le": "arXiv 2611.01524",
"u": "https://arxiv.org/abs/2611.01524"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_64",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 64 存在",
"te": "SIC-POVM in dimension 64",
"n": "维度 64 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，64 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 64: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 64 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/Hayata-Yamasaki-Group/sic-povm/releases/tag/v1.0.0"
},
{
"l": "DOI",
"le": "DOI",
"u": "https://doi.org/10.5281/zenodo.24599010"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_56",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 56 存在",
"te": "SIC-POVM in dimension 56",
"n": "维度 56 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，56 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 56: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 56 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_58",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 58 存在",
"te": "SIC-POVM in dimension 58",
"n": "维度 58 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，58 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 58: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 58 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_59",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 59 存在",
"te": "SIC-POVM in dimension 59",
"n": "维度 59 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，59 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 59: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 59 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_60",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 60 存在",
"te": "SIC-POVM in dimension 60",
"n": "维度 60 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，60 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 60: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 60 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_68",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 68 存在",
"te": "SIC-POVM in dimension 68",
"n": "维度 68 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，68 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 68: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 68 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_69",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 69 存在",
"te": "SIC-POVM in dimension 69",
"n": "维度 69 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，69 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 69: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 69 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_70",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 70 存在",
"te": "SIC-POVM in dimension 70",
"n": "维度 70 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，70 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 70: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 70 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_71",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 71 存在",
"te": "SIC-POVM in dimension 71",
"n": "维度 71 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，71 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 71: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 71 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_72",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 72 存在",
"te": "SIC-POVM in dimension 72",
"n": "维度 72 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，72 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 72: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 72 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "OpenQuantumProblem23.hasSICPOVM_75",
"st": "solved",
"d": "2026-11-26",
"cat": "量子信息",
"t": "SIC-POVM 在维度 75 存在",
"te": "SIC-POVM in dimension 75",
"n": "维度 75 的 SIC-POVM：由 2026-11-26 登记的 Lean 4 证明覆盖（Palomar PALOMAR-2026-11-26-000040，仅标准公理）。此前公开的精确解只覆盖 d ≤ 53 与若干更大维度，75 不在其中；数值解不能证明存在性。",
"ne": "A SIC-POVM in dimension 75: covered by the Lean 4 proof registered on 26 Nov 2026 (Palomar PALOMAR-2026-11-26-000040, standard axioms only). Exact solutions had been published only for d ≤ 53 and a few larger dimensions; 75 was not among them, and numerical solutions do not prove existence.",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-26-000040&version=1"
},
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2610.00186"
},
{
"l": "arXiv 2501.03970",
"le": "arXiv 2501.03970",
"u": "https://arxiv.org/abs/2501.03970"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/SIC-POVM"
}
]
},
{
"id": "oeis-a395976",
"st": "solved",
"d": "2026-11-25",
"cat": "组合",
"t": "A395976 的渐近（Kotesovec 猜想）",
"te": "A395976 asymptotic (Kotesovec)",
"n": "OEIS 条目现已记录：Vaclav Kotesovec 关于 a(n)/A395977(n) 的渐近猜想，已由 Le Duy Phuc 于 2026-11-25 证明。",
"ne": "The OEIS entry now records that Vaclav Kotesovec’s conjectured asymptotic for a(n)/A395977(n) was proved by Le Duy Phuc on 25 Nov 2026.",
"src": [
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A395976"
}
]
},
{
"id": "wp-generalized-riemann-hypothesis",
"st": "solved",
"d": "2026-11-24",
"cat": "数论",
"t": "广义黎曼猜想（Dirichlet L 函数）",
"te": "Generalized Riemann hypothesis (Dirichlet L-functions)",
"n": "由与黎曼猜想同一套 Lean 开发覆盖；formal-conjectures 已把本原 Dirichlet 特征的广义黎曼猜想标为已解决，并附形式证明链接。扩展黎曼猜想（Dedekind ζ）、Selberg 类猜想与大黎曼猜想仍未解。",
"ne": "Covered by the same Lean development as the Riemann hypothesis; formal-conjectures now marks GRH for primitive Dirichlet characters as solved with a link to the formal proof. The Extended Riemann Hypothesis (Dedekind zeta), the Selberg-class conjectures and the Grand Riemann Hypothesis remain open.",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/google-deepmind/formal-conjectures/commit/6bc2f74"
},
{
"l": "Lean FRO 公告",
"le": "Lean FRO announcement",
"u": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
}
]
},
{
"id": "wp-do-siegel-zeros-exist",
"st": "solved",
"d": "2026-11-24",
"cat": "数论",
"t": "西格尔零点是否存在",
"te": "Do Siegel zeros exist?",
"n": "答：不存在。西格尔零点即 Dirichlet L 函数在临界线外的实零点，2026-11 在 Lean 中完成的 Dirichlet 特征广义黎曼猜想直接排除它。OpenAI 另于 10-06 宣称给出直接证明。",
"ne": "Answer: no. A Siegel zero would be a real zero of a Dirichlet L-function off the critical line, which the Lean proof of GRH for Dirichlet characters (Nov 2026) rules out. OpenAI separately claimed a direct proof on 6 Oct 2026.",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/google-deepmind/formal-conjectures/commit/6bc2f74"
},
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "wp-riemann-hypothesis",
"st": "solved",
"d": "2026-11-21",
"cat": "数论",
"t": "黎曼猜想",
"te": "Riemann hypothesis",
"n": "2026-11-20 Levent Alpöge 与 Claude 宣布证明；11-21 Lean FRO 与 Mathlib Initiative 认定 Mathlib 的 RiemannHypothesis 陈述以及约 1,700 万行 Lean 证明均正确。克雷研究所尚未就奖金作出裁定。",
"ne": "Announced on 20 Nov 2026 by Levent Alpöge with Claude; on 21 Nov 2026 the Lean FRO and the Mathlib Initiative certified both the Mathlib statement RiemannHypothesis and the ~17-million-line Lean proof. The Clay Institute has not yet ruled on the prize.",
"src": [
{
"l": "Lean FRO 公告",
"le": "Lean FRO announcement",
"u": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
},
{
"l": "Scientific American",
"le": "Scientific American",
"u": "https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/"
}
]
},
{
"id": "wp-erdos-conjecture-on-arithmetic-progressions",
"st": "solved",
"d": "2026-10-16",
"cat": "组合",
"t": "Erdős 等差数列猜想（Erdős 问题 3）",
"te": "Erdős conjecture on arithmetic progressions (Erdős Problem 3)",
"n": "2026-09 由 OpenAI 内部模型证明并给出 Lean 证明，formal-conjectures 把 erdos_3 链接为形式证明。erdosproblems.com 的非形式状态在人类读者消化该证明之前仍写作 open。",
"ne": "Proved by an internal OpenAI model in September 2026 with a Lean proof that formal-conjectures links as the formal proof of erdos_3. erdosproblems.com still lists the informal status as open until a human reader digests the proof.",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/google-deepmind/formal-conjectures/blob/9097e2f90e66d2f6244209cb1c07f7120d17ec53/FormalConjectures/ErdosProblems/3.lean"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/3"
}
]
},
{
"id": "oeis-a375179",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a375179",
"te": "oeis-a375179",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/rbajaj5/a183068-supercongruence"
}
]
},
{
"id": "oeis-a352373",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a352373",
"te": "oeis-a352373",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/rbajaj5/a183068-supercongruence"
}
]
},
{
"id": "oeis-a053599",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a053599",
"te": "oeis-a053599",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/thatnealpatel/proofs"
}
]
},
{
"id": "oeis-a375178",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a375178",
"te": "oeis-a375178",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/the-omega-institute/trureturing"
},
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/rbajaj5/a183068-supercongruence"
}
]
},
{
"id": "oeis-a049473",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a049473",
"te": "oeis-a049473",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/the-omega-institute/trureturing"
}
]
},
{
"id": "oeis-a361552",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a361552",
"te": "oeis-a361552",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/the-omega-institute/trureturing"
}
]
},
{
"id": "oeis-a158119",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a158119",
"te": "oeis-a158119",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/the-omega-institute/trureturing"
}
]
},
{
"id": "oeis-a380711",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a380711",
"te": "oeis-a380711",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/the-omega-institute/trureturing"
}
]
},
{
"id": "oeis-a005558",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a005558",
"te": "oeis-a005558",
"n": "",
"ne": "",
"src": [
{
"l": "Zenodo",
"le": "Zenodo",
"u": "https://zenodo.org/records/23112421"
}
]
},
{
"id": "oeis-a052274",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a052274",
"te": "oeis-a052274",
"n": "",
"ne": "",
"src": [
{
"l": "原文",
"le": "Original",
"u": "http://math.colgate.edu/~integers/x62/x62.pdf"
}
]
},
{
"id": "oeis-a225603",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a225603",
"te": "oeis-a225603",
"n": "",
"ne": "",
"src": [
{
"l": "原文",
"le": "Original",
"u": "https://projecteuclid.org/journals/rocky-mountain-journal-of-mathematics/volume-50/issue-3"
}
]
},
{
"id": "oeis-a284946",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a284946",
"te": "oeis-a284946",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/joaquimmj/oeis-conjectures"
}
]
},
{
"id": "oeis-a033485",
"st": "claimed",
"d": "2026-11-28",
"cat": "未分类",
"t": "oeis-a033485",
"te": "oeis-a033485",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/joaquimmj/oeis-conjectures"
}
]
},
{
"id": "wpc-vp-vs-vnp",
"st": "claimed",
"d": "2026-11-27",
"cat": "未分类",
"t": "VP versus VNP",
"te": "VP versus VNP",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/VP_vs._VNP_problem"
}
]
},
{
"id": "oeis-a337993",
"st": "claimed",
"d": "2026-11-26",
"cat": "未分类",
"t": "A337993: finiteness conjecture",
"te": "A337993: finiteness conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A337993"
}
]
},
{
"id": "wpc-omega-equals-two",
"st": "claimed",
"d": "2026-11-24",
"cat": "未分类",
"t": "Is the exponent of matrix multiplication ω equal to 2?",
"te": "Is the exponent of matrix multiplication ω equal to 2?",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/main/history.md"
},
{
"l": "arXiv 2611.09716",
"le": "arXiv 2611.09716",
"u": "https://arxiv.org/abs/2611.09716"
}
]
},
{
"id": "oeis-a340882",
"st": "claimed",
"d": "2026-11-17",
"cat": "未分类",
"t": "OEIS A340882 conjecture",
"te": "OEIS A340882 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-17-000003&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A340882"
}
]
},
{
"id": "oeis-a357559",
"st": "claimed",
"d": "2026-11-17",
"cat": "未分类",
"t": "OEIS A357559 conjecture",
"te": "OEIS A357559 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-17-000001&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A357559"
}
]
},
{
"id": "mo-464808",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "Tao's question on the relations of a Lie subalgebra",
"te": "Tao's question on the relations of a Lie subalgebra",
"n": "",
"ne": "",
"src": [
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2611.00542v1"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/the-relations-of-a-lie-subalgebra-considered-by-tao-a-complete-presentation"
}
]
},
{
"id": "oeis-a012780",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "OEIS A012780 conjecture",
"te": "OEIS A012780 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-16-000023&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A012780"
}
]
},
{
"id": "oeis-a372213",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "OEIS A372213 conjecture",
"te": "OEIS A372213 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-16-000017&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A372213"
}
]
},
{
"id": "oeis-a371710",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "OEIS A371710 conjecture",
"te": "OEIS A371710 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-16-000006&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A371710"
}
]
},
{
"id": "oeis-a364111",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "OEIS A364111 conjecture",
"te": "OEIS A364111 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-16-000004&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A364111"
}
]
},
{
"id": "oeis-a326097",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "OEIS A326097 conjecture",
"te": "OEIS A326097 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-16-000002&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A326097"
}
]
},
{
"id": "wp-reinhardt-s-conjecture",
"st": "claimed",
"d": "2026-11-16",
"cat": "未分类",
"t": "Reinhardt's conjecture",
"te": "Reinhardt's conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2611.21470",
"le": "arXiv 2611.21470",
"u": "https://arxiv.org/abs/2611.21470"
}
]
},
{
"id": "oeis-a082579",
"st": "claimed",
"d": "2026-11-14",
"cat": "未分类",
"t": "OEIS A082579 conjecture",
"te": "OEIS A082579 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-14-000009&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A082579"
}
]
},
{
"id": "oeis-a186783",
"st": "claimed",
"d": "2026-11-10",
"cat": "未分类",
"t": "Diameter of S_n with the LRX generators (A186783)",
"te": "Diameter of S_n with the LRX generators (A186783)",
"n": "",
"ne": "",
"src": [
{
"l": "Hexagon",
"le": "Hexagon",
"u": "https://hexagonmath.org/2611.00333v1"
},
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-10-000010&version=1"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/diameter-of-the-symmetric-group-s-n-with-lrx-generators"
}
]
},
{
"id": "erdos-1117",
"st": "claimed",
"d": "2026-11-06",
"cat": "未分类",
"t": "Erdős Problem 1117",
"te": "Erdős Problem 1117",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-06-000007&version=1"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/1117"
}
]
},
{
"id": "OpenQuantumProblem13.mutuallyUnbiasedBases_dim6",
"st": "claimed",
"d": "2026-11-04",
"cat": "未分类",
"t": "Maximal number of mutually unbiased bases in dimension 6",
"te": "Maximal number of mutually unbiased bases in dimension 6",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2611.06917",
"le": "arXiv 2611.06917",
"u": "https://arxiv.org/abs/2611.06917"
},
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/tree/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-maximum-number-of-mutually-unbiased-bases-in-dimension-six-September-24-2026"
},
{
"l": "原文",
"le": "Original",
"u": "https://openquantumproblems.com/"
}
]
},
{
"id": "burdzy-concatenated-bounded-brownian-pieces",
"st": "claimed",
"d": "2026-10-28",
"cat": "未分类",
"t": "Concatenated bounded Brownian pieces (Burdzy's problem 8)",
"te": "Concatenated bounded Brownian pieces (Burdzy's problem 8)",
"n": "",
"ne": "",
"src": [
{
"l": "原文",
"le": "Original",
"u": "https://sites.math.washington.edu/~burdzy/AI_files/ConcatenatedBMs.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://sites.math.washington.edu/~burdzy/open_mathjax.php"
}
]
},
{
"id": "wpc-local-smoothing-conjecture",
"st": "claimed",
"d": "2026-10-25",
"cat": "未分类",
"t": "Sogge's local smoothing conjecture",
"te": "Sogge's local smoothing conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/sogge-s-local-smoothing-conjecture"
}
]
},
{
"id": "wp-bochner-riesz-conjecture",
"st": "claimed",
"d": "2026-10-25",
"cat": "未分类",
"t": "Bochner–Riesz conjecture",
"te": "Bochner–Riesz conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/bochner-riesz-conjecture-r3"
}
]
},
{
"id": "Kakeya.kakeya_set_conjecture",
"st": "claimed",
"d": "2026-10-25",
"cat": "未分类",
"t": "Kakeya set conjecture",
"te": "Kakeya set conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/kakeya-set-conjecture-r4"
}
]
},
{
"id": "wpc-restriction-conjecture",
"st": "claimed",
"d": "2026-10-25",
"cat": "未分类",
"t": "Stein's Fourier restriction conjecture",
"te": "Stein's Fourier restriction conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf"
}
]
},
{
"id": "erdos-836",
"st": "claimed",
"d": "2026-10-14",
"cat": "未分类",
"t": "Erdős Problem 836",
"te": "Erdős Problem 836",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-10-14-000004&version=1"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/836"
}
]
},
{
"id": "EllipticCurveRank.RatEllipticCurve.goldfeld_conjecture",
"st": "claimed",
"d": "2026-10-07",
"cat": "未分类",
"t": "Goldfeld's conjecture",
"te": "Goldfeld's conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-October-7-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/goldfeld-conjecture-quadratic-twists"
}
]
},
{
"id": "Hilbert5.hilbert_smith_conjecture",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "Hilbert5.hilbert_smith_conjecture",
"te": "Hilbert5.hilbert_smith_conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "Hilbert5.hilbert_smith_padic_formulation",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "Hilbert5.hilbert_smith_padic_formulation",
"te": "Hilbert5.hilbert_smith_padic_formulation",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "Erdos508.HadwigerNelsonProblem",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "Erdos508.HadwigerNelsonProblem",
"te": "Erdos508.HadwigerNelsonProblem",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "wp-unique-games-conjecture",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "wp-unique-games-conjecture",
"te": "wp-unique-games-conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "wp-nearby-lagrangian-conjecture",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "wp-nearby-lagrangian-conjecture",
"te": "wp-nearby-lagrangian-conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "wp-gaussian-moat-problem",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "wp-gaussian-moat-problem",
"te": "wp-gaussian-moat-problem",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "opg-the-crossing-number-of-the-complete-bipartite-graph",
"st": "claimed",
"d": "2026-10-06",
"cat": "未分类",
"t": "opg-the-crossing-number-of-the-complete-bipartite-graph",
"te": "opg-the-crossing-number-of-the-complete-bipartite-graph",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers"
}
]
},
{
"id": "wp-is-every-finitely-presented-periodic-group-finite",
"st": "claimed",
"d": "2026-10-05",
"cat": "未分类",
"t": "Is every finitely presented periodic group finite?",
"te": "Is every finitely presented periodic group finite?",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/An-infinite-finitely-presented-residually-finite-2-group-October-5-2026/residually-finite-torsion.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/finitely-presented-burnside-problem"
}
]
},
{
"id": "wpc-3sum-conjecture",
"st": "claimed",
"d": "2026-10-05",
"cat": "未分类",
"t": "3SUM conjecture",
"te": "3SUM conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2610.06783",
"le": "arXiv 2610.06783",
"u": "https://arxiv.org/abs/2610.06783"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/3sum-hypothesis"
}
]
},
{
"id": "erdos-956",
"st": "claimed",
"d": "2026-10-04",
"cat": "未分类",
"t": "Erdős Problem 956",
"te": "Erdős Problem 956",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-10-04-000008&version=1"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/956"
}
]
},
{
"id": "erdos-809",
"st": "claimed",
"d": "2026-09-30",
"cat": "未分类",
"t": "Erdős Problem 809",
"te": "Erdős Problem 809",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-09-30-000004&version=1"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/809"
}
]
},
{
"id": "wp-ryser-s-conjecture",
"st": "claimed",
"d": "2026-09-27",
"cat": "未分类",
"t": "Ryser's conjecture",
"te": "Ryser's conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Balanced-Counterexamples-to-Rysers-Conjecture-at-Prime-Orders-September-27-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/ryser-conjecture"
}
]
},
{
"id": "DeGiorgi.DeGiorgi_eight",
"st": "claimed",
"d": "2026-09-26",
"cat": "未分类",
"t": "De Giorgi's conjecture in dimension 8",
"te": "De Giorgi's conjecture in dimension 8",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/De-Giorgis-conjecture-in-dimension-eight-September-26-2026/article.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/de-giorgi-conjecture-allen-cahn"
}
]
},
{
"id": "DeGiorgi.DeGiorgi_le_eight",
"st": "claimed",
"d": "2026-09-26",
"cat": "未分类",
"t": "De Giorgi's conjecture in dimension ≤ 8",
"te": "De Giorgi's conjecture in dimension ≤ 8",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/De-Giorgis-conjecture-in-dimension-eight-September-26-2026/article.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/de-giorgi-conjecture-allen-cahn"
}
]
},
{
"id": "DeGiorgi.DeGiorgi_seven",
"st": "claimed",
"d": "2026-09-26",
"cat": "未分类",
"t": "De Giorgi's conjecture in dimension 7",
"te": "De Giorgi's conjecture in dimension 7",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/De-Giorgis-conjecture-in-dimension-eight-September-26-2026/article.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/de-giorgi-conjecture-allen-cahn"
}
]
},
{
"id": "DeGiorgi.DeGiorgi_six",
"st": "claimed",
"d": "2026-09-26",
"cat": "未分类",
"t": "De Giorgi's conjecture in dimension 6",
"te": "De Giorgi's conjecture in dimension 6",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/De-Giorgis-conjecture-in-dimension-eight-September-26-2026/article.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/de-giorgi-conjecture-allen-cahn"
}
]
},
{
"id": "DeGiorgi.DeGiorgi_five",
"st": "claimed",
"d": "2026-09-26",
"cat": "未分类",
"t": "De Giorgi's conjecture in dimension 5",
"te": "De Giorgi's conjecture in dimension 5",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/De-Giorgis-conjecture-in-dimension-eight-September-26-2026/article.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/de-giorgi-conjecture-allen-cahn"
}
]
},
{
"id": "DeGiorgi.DeGiorgi_four",
"st": "claimed",
"d": "2026-09-26",
"cat": "未分类",
"t": "De Giorgi's conjecture in dimension 4",
"te": "De Giorgi's conjecture in dimension 4",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/De-Giorgis-conjecture-in-dimension-eight-September-26-2026/article.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/de-giorgi-conjecture-allen-cahn"
}
]
},
{
"id": "Erdos551.erdos_551",
"st": "claimed",
"d": "2026-09-25",
"cat": "未分类",
"t": "Cycle–clique Ramsey numbers (Erdős Problem 551)",
"te": "Cycle–clique Ramsey numbers (Erdős Problem 551)",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Cycle-clique-Ramsey-numbers-September-25-2026/Cycle-clique-Ramsey-numbers-September-25-2026.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-551-cycle-clique-ramsey"
}
]
},
{
"id": "erdos-970",
"st": "claimed",
"d": "2026-09-25",
"cat": "未分类",
"t": "Jacobsthal's function: is h(k) = O(k²)? (Erdős Problem 970)",
"te": "Jacobsthal's function: is h(k) = O(k²)? (Erdős Problem 970)",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/jacobsthal-function-quadratic-bound"
}
]
},
{
"id": "Erdos416.erdos_416.parts.ii",
"st": "claimed",
"d": "2026-09-25",
"cat": "未分类",
"t": "Asymptotic formula for the number of totients (Erdős Problem 416)",
"te": "Asymptotic formula for the number of totients (Erdős Problem 416)",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/An-asymptotic-formula-for-the-number-of-totients-September-25-2026/An-asymptotic-formula-for-the-number-of-totients-September-25-2026.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-416-number-of-totients"
}
]
},
{
"id": "wpc-barendregt-geuvers-klop",
"st": "claimed",
"d": "2026-09-25",
"cat": "未分类",
"t": "Barendregt–Geuvers–Klop conjecture",
"te": "Barendregt–Geuvers–Klop conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Weak-and-strong-normalization-in-pure-type-systems-September-25-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/barendregt-geuvers-klop-conjecture-beta"
}
]
},
{
"id": "wp-convergence-of-the-flint-hills-series",
"st": "claimed",
"d": "2026-09-24",
"cat": "未分类",
"t": "Convergence of the Flint Hills series",
"te": "Convergence of the Flint Hills series",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/flint-hills-series-convergence"
}
]
},
{
"id": "FlintCooksonHills.flint_hills_series_converges",
"st": "claimed",
"d": "2026-09-24",
"cat": "未分类",
"t": "Convergence of the Flint Hills series",
"te": "Convergence of the Flint Hills series",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/flint-hills-series-convergence"
}
]
},
{
"id": "erdos-371",
"st": "claimed",
"d": "2026-09-24",
"cat": "未分类",
"t": "Erdős Problem 371",
"te": "Erdős Problem 371",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-371-largest-prime-factor-consecutive"
}
]
},
{
"id": "wp-finite-lattice-representation-problem",
"st": "claimed",
"d": "2026-09-24",
"cat": "未分类",
"t": "Finite lattice representation problem",
"te": "Finite lattice representation problem",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Finite-Congruence-Lattices-Characterization-and-Undecidability-September-24-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/finite-lattice-representation-problem"
}
]
},
{
"id": "wp-does-the-partition-principle-pp-imply-the-axiom-of-choice-ac",
"st": "claimed",
"d": "2026-09-24",
"cat": "未分类",
"t": "Does the partition principle imply the axiom of choice?",
"te": "Does the partition principle imply the axiom of choice?",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-Partition-Principle-does-not-imply-Choice-September-24-2026/partition-principle-without-choice.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/partition-principle-implies-choice"
}
]
},
{
"id": "wp-nagata-s-conjecture-on-curves",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Nagata's conjecture on curves",
"te": "Nagata's conjecture on curves",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Nagatas-Conjecture-for-Plane-Curves-September-23-2026/main.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/nagata-conjecture-plane-curves"
}
]
},
{
"id": "wp-nagata-biran-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Nagata–Biran conjecture",
"te": "Nagata–Biran conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Nagatas-Conjecture-for-Plane-Curves-September-23-2026/main.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/nagata-biran-szemberg-maximal-seshadri"
}
]
},
{
"id": "wp-zariski-lipman-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Zariski–Lipman conjecture",
"te": "Zariski–Lipman conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/A-singular-normal-affine-surface-with-free-tangent-sheaf-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/lipman-zariski-conjecture"
}
]
},
{
"id": "wp-falconer-s-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Falconer's distance conjecture",
"te": "Falconer's distance conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-Falconer-distance-conjecture-in-all-dimensions-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/falconer-distance-conjecture"
}
]
},
{
"id": "wp-banach-s-problem-is-there-an-ergodic-system-with-simple-lebesgue-spectrum",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Banach's simple Lebesgue spectrum problem",
"te": "Banach's simple Lebesgue spectrum problem",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/A-smooth-three-torus-diffeomorphism-with-simple-Lebesgue-spectrum-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/banach-simple-lebesgue-spectrum"
}
]
},
{
"id": "wp-rokhlin-s",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Rokhlin's multiple mixing problem",
"te": "Rokhlin's multiple mixing problem",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Rokhlins-multiple-mixing-problem-for-one-transformation-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/rokhlin-multiple-mixing-problem"
}
]
},
{
"id": "wp-turan-s-brick-factory-problem",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Turán's brick factory problem",
"te": "Turán's brick factory problem",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-crossing-number-of-complete-graphs-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/zarankiewicz-crossing-number-conjecture"
}
]
},
{
"id": "erdos-181",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Burr–Erdős hypercube Ramsey conjecture (Erdős Problem 181)",
"te": "Burr–Erdős hypercube Ramsey conjecture (Erdős Problem 181)",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-hypercube-Ramsey-number-has-linear-order-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/hypercube-ramsey-conjecture"
}
]
},
{
"id": "wp-ryser-s-conjecture-on-circulant-hadamard-matrices",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Ryser's circulant Hadamard conjecture",
"te": "Ryser's circulant Hadamard conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-circulant-Hadamard-conjecture-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/circulant-hadamard-conjecture"
}
]
},
{
"id": "SerreMultiplicityConjectures.intersectionMultiplicity_pos",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Serre's positivity conjecture for intersection multiplicities",
"te": "Serre's positivity conjecture for intersection multiplicities",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Positivity-of-Serres-Intersection-Multiplicity-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/serre-positivity-conjecture"
}
]
},
{
"id": "SerreMultiplicityConjectures.intersectionMultiplicity_pos_quotient",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Serre's positivity conjecture for intersection multiplicities",
"te": "Serre's positivity conjecture for intersection multiplicities",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Positivity-of-Serres-Intersection-Multiplicity-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/serre-positivity-conjecture"
}
]
},
{
"id": "SmallCohenMacaulayModules.exists_isSmallCohenMacaulay",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Small Cohen–Macaulay modules conjecture",
"te": "Small Cohen–Macaulay modules conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/A-Complete-Local-Domain-Without-a-Small-Cohen-Macaulay-Module-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/small-cohen-macaulay-module-conjecture"
}
]
},
{
"id": "wpc-nakayama-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Nakayama conjecture",
"te": "Nakayama conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/An-explicit-counterexample-to-the-Auslander-Reiten-conjecture-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/nakayama-conjecture-dominant-dimension"
}
]
},
{
"id": "wp-eilenberg-ganea-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Eilenberg–Ganea conjecture",
"te": "Eilenberg–Ganea conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/A-finitely-generated-counterexample-to-the-Eilenberg-Ganea-conjecture-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/eilenberg-ganea-conjecture"
}
]
},
{
"id": "wp-baum-connes-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Baum–Connes conjecture",
"te": "Baum–Connes conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/A-Torsion-Free-Counterexample-to-Reduced-Baum-Connes-Injectivity-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/baum-connes-conjecture"
}
]
},
{
"id": "wp-cartan-hadamard-conjecture",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Cartan–Hadamard conjecture",
"te": "Cartan–Hadamard conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Generalized-Cartan-Hadamard-isoperimetry-and-Euclidean-equality-rigidity-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/cartan-hadamard-isoperimetric-conjecture"
}
]
},
{
"id": "wp-regularity-of-solutions-of-vlasov-maxwell-equations",
"st": "claimed",
"d": "2026-09-23",
"cat": "未分类",
"t": "Regularity of solutions of Vlasov–Maxwell equations",
"te": "Regularity of solutions of Vlasov–Maxwell equations",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/Global-classical-solutions-of-the-three-dimensional-relativistic-Vlasov-Maxwell-system-September-23-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/relativistic-vlasov-maxwell-global-regularity"
}
]
},
{
"id": "wp-mahler-s-conjecture",
"st": "claimed",
"d": "2026-09-22",
"cat": "未分类",
"t": "Mahler's conjecture (volume product)",
"te": "Mahler's conjecture (volume product)",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/openai/math/blob/3344da59991ed94f9ba711217b29c1d760badfa6/preprints/The-symmetric-Mahler-conjecture-and-its-equality-cases-September-22-2026/paper.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/symmetric-mahler-conjecture"
}
]
},
{
"id": "erdos-689",
"st": "claimed",
"d": "2026-09-20",
"cat": "未分类",
"t": "Erdős Problem 689",
"te": "Erdős Problem 689",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-09-20-000002&version=1"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/689"
}
]
},
{
"id": "wpc-k-server-conjecture",
"st": "claimed",
"d": "2026-09-14",
"cat": "未分类",
"t": "Deterministic k-server conjecture",
"te": "Deterministic k-server conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2609.15979",
"le": "arXiv 2609.15979",
"u": "https://arxiv.org/abs/2609.15979"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/deterministic-k-server-conjecture"
}
]
},
{
"id": "wp-eden-s-conjecture",
"st": "claimed",
"d": "2026-09-13",
"cat": "未分类",
"t": "Eden's conjecture",
"te": "Eden's conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/Eval-stack/edens-conjecture"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/eden-s-conjecture"
}
]
},
{
"id": "oeis-a071642",
"st": "claimed",
"d": "2026-09-11",
"cat": "未分类",
"t": "OEIS A071642 conjecture",
"te": "OEIS A071642 conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-09-11-000004&version=1"
},
{
"l": "OEIS 条目",
"le": "OEIS entry",
"u": "https://oeis.org/A071642"
}
]
},
{
"id": "wpc-komlos-conjecture",
"st": "claimed",
"d": "2026-09-10",
"cat": "未分类",
"t": "Komlós conjecture",
"te": "Komlós conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2609.11189",
"le": "arXiv 2609.11189",
"u": "https://arxiv.org/abs/2609.11189"
},
{
"l": "arXiv 2609.20979",
"le": "arXiv 2609.20979",
"u": "https://arxiv.org/abs/2609.20979"
},
{
"l": "arXiv 2609.27172",
"le": "arXiv 2609.27172",
"u": "https://arxiv.org/abs/2609.27172"
},
{
"l": "arXiv 2611.03427",
"le": "arXiv 2611.03427",
"u": "https://arxiv.org/abs/2611.03427"
}
]
},
{
"id": "BeckFiala.beck_fiala_conjecture",
"st": "claimed",
"d": "2026-09-10",
"cat": "未分类",
"t": "Beck–Fiala conjecture",
"te": "Beck–Fiala conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2609.11189",
"le": "arXiv 2609.11189",
"u": "https://arxiv.org/abs/2609.11189"
},
{
"l": "arXiv 2609.20979",
"le": "arXiv 2609.20979",
"u": "https://arxiv.org/abs/2609.20979"
}
]
},
{
"id": "NavierStokes.navier_stokes_existence_and_smoothness_R3",
"st": "claimed",
"d": "2026-09-08",
"cat": "未分类",
"t": "NavierStokes.navier_stokes_existence_and_smoothness_R3",
"te": "NavierStokes.navier_stokes_existence_and_smoothness_R3",
"n": "",
"ne": "",
"src": [
{
"l": "原文",
"le": "Original",
"u": "https://www.kcl.ac.uk/news/openais-navier-stokes-proof-called-into-question"
},
{
"l": "Scientific American",
"le": "Scientific American",
"u": "https://www.scientificamerican.com/article/did-openai-solve-the-wrong-navier-stokes-problem/"
}
]
},
{
"id": "NavierStokes.navier_stokes_existence_and_smoothness_periodic",
"st": "claimed",
"d": "2026-09-08",
"cat": "未分类",
"t": "NavierStokes.navier_stokes_existence_and_smoothness_periodic",
"te": "NavierStokes.navier_stokes_existence_and_smoothness_periodic",
"n": "",
"ne": "",
"src": [
{
"l": "原文",
"le": "Original",
"u": "https://www.kcl.ac.uk/news/openais-navier-stokes-proof-called-into-question"
}
]
},
{
"id": "Mathoverflow235893.mathoverflow_235893",
"st": "claimed",
"d": "2026-09-05",
"cat": "未分类",
"t": "A bijection of ℝⁿ that is connected but whose inverse is not",
"te": "A bijection of ℝⁿ that is connected but whose inverse is not",
"n": "",
"ne": "",
"src": [
{
"l": "DOI",
"le": "DOI",
"u": "https://doi.org/10.5281/zenodo.22346412"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/does-there-exist-a-bijection-of-mathbb-r-n-to-itself-such-that-the-forward-map-i"
}
]
},
{
"id": "wp-regularity-of-solutions-of-euler-equations",
"st": "claimed",
"d": "2026-09-03",
"cat": "未分类",
"t": "Regularity of solutions of Euler equations",
"te": "Regularity of solutions of Euler equations",
"n": "",
"ne": "",
"src": [
{
"l": "原文",
"le": "Original",
"u": "https://cdn.openai.com/pdf/315b36cd-ec98-4023-8342-93345194ece1/euler.pdf"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/finite-time-blowup-for-the-3d-incompressible-euler-equations-unforced"
}
]
},
{
"id": "Erdos390.erdos_390",
"st": "claimed",
"d": "2026-08-28",
"cat": "未分类",
"t": "Erdős Problem 390",
"te": "Erdős Problem 390",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/390"
},
{
"l": "代码仓库",
"le": "Code repository",
"u": "https://github.com/ShouqiaoW/erdos/tree/61325b10bbdc29f4fb5e0618b414b9f2189333ad/390/lean"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/sentos"
}
]
},
{
"id": "Erdos501.erdos_501",
"st": "claimed",
"d": "2026-08-19",
"cat": "未分类",
"t": "Erdős Problem 501",
"te": "Erdős Problem 501",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/501"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-501-infinite-independent-sets"
},
{
"l": "Palomar 注册表",
"le": "Palomar registry",
"u": "https://palomar-registry.org/entry.html?id=PALOMAR-2026-08-19-000002&version=3"
}
]
},
{
"id": "wp-caratheodory-conjecture",
"st": "claimed",
"d": "2026-08-19",
"cat": "未分类",
"t": "Carathéodory conjecture",
"te": "Carathéodory conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/Carath%C3%A9odory_conjecture"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/mathbb-c-infty-caratheodory-conjecture"
}
]
},
{
"id": "wp-imbalance-conjecture",
"st": "claimed",
"d": "2026-08-10",
"cat": "未分类",
"t": "Imbalance conjecture",
"te": "Imbalance conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2608.09191",
"le": "arXiv 2608.09191",
"u": "https://arxiv.org/abs/2608.09191"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/kozerenko-skochko-imbalance-conjecture"
}
]
},
{
"id": "opg-edge-antipodal-colorings-of-cubes",
"st": "claimed",
"d": "2026-07-21",
"cat": "未分类",
"t": "Norine's antipodal colouring conjecture",
"te": "Norine's antipodal colouring conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2607.19276",
"le": "arXiv 2607.19276",
"u": "https://arxiv.org/abs/2607.19276"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/norine-antipodal-coloring-conjecture"
}
]
},
{
"id": "mo-98449",
"st": "claimed",
"d": "2026-07-19",
"cat": "未分类",
"t": "Strict cosingularity and adjoints for separable range",
"te": "Strict cosingularity and adjoints for separable range",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2607.17388",
"le": "arXiv 2607.17388",
"u": "https://arxiv.org/abs/2607.17388"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/strict-cosingularity-adjoints-separable-range"
}
]
},
{
"id": "erdos-796",
"st": "claimed",
"d": "2026-07-13",
"cat": "未分类",
"t": "Erdős Problem 796",
"te": "Erdős Problem 796",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/796"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-796"
}
]
},
{
"id": "erdos-336",
"st": "claimed",
"d": "2026-07-13",
"cat": "未分类",
"t": "Erdős Problem 336",
"te": "Erdős Problem 336",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/336"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-336"
}
]
},
{
"id": "erdos-1188",
"st": "claimed",
"d": "2026-07-13",
"cat": "未分类",
"t": "Erdős Problem 1188",
"te": "Erdős Problem 1188",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/1188"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-1188"
}
]
},
{
"id": "Erdos538.erdos_538",
"st": "claimed",
"d": "2026-07-13",
"cat": "未分类",
"t": "Erdős Problem 538",
"te": "Erdős Problem 538",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/538"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-538"
}
]
},
{
"id": "Erdos1038.erdos_1038.parts.i",
"st": "claimed",
"d": "2026-07",
"cat": "未分类",
"t": "Erdős Problem 1038",
"te": "Erdős Problem 1038",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/1038"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-1038"
}
]
},
{
"id": "Erdos1061.erdos_1061",
"st": "claimed",
"d": "2026-06-24",
"cat": "未分类",
"t": "Erdős Problem 1061",
"te": "Erdős Problem 1061",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2606.25849",
"le": "arXiv 2606.25849",
"u": "https://arxiv.org/abs/2606.25849"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/1061"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-1061-sum-of-divisors"
}
]
},
{
"id": "Erdos768.erdos_768",
"st": "claimed",
"d": "2026-06-23",
"cat": "未分类",
"t": "Erdős Problem 768",
"te": "Erdős Problem 768",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2606.24872",
"le": "arXiv 2606.24872",
"u": "https://arxiv.org/abs/2606.24872"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/768"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-768"
}
]
},
{
"id": "erdos-451",
"st": "claimed",
"d": "2026-06-18",
"cat": "未分类",
"t": "Erdős Problem 451",
"te": "Erdős Problem 451",
"n": "",
"ne": "",
"src": [
{
"l": "arXiv 2606.19863",
"le": "arXiv 2606.19863",
"u": "https://arxiv.org/abs/2606.19863"
},
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/451"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-consecutive-integers-prime-factors"
}
]
},
{
"id": "erdos-870",
"st": "claimed",
"d": "2026-05-02",
"cat": "未分类",
"t": "Erdős Problem 870",
"te": "Erdős Problem 870",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/870"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-870"
}
]
},
{
"id": "erdos-1151",
"st": "claimed",
"d": "2026-04-30",
"cat": "未分类",
"t": "Erdős Problem 1151",
"te": "Erdős Problem 1151",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/1151"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-1151"
}
]
},
{
"id": "erdos-953",
"st": "claimed",
"d": "2026-04-27",
"cat": "未分类",
"t": "Erdős Problem 953",
"te": "Erdős Problem 953",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/953"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-953"
}
]
},
{
"id": "Erdos906.erdos_906",
"st": "claimed",
"d": "2026-04-25",
"cat": "未分类",
"t": "Erdős Problem 906",
"te": "Erdős Problem 906",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/906"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-906"
}
]
},
{
"id": "Erdos856.erdos_856",
"st": "claimed",
"d": "2026-04-15",
"cat": "未分类",
"t": "Erdős Problem 856",
"te": "Erdős Problem 856",
"n": "",
"ne": "",
"src": [
{
"l": "erdosproblems",
"le": "erdosproblems",
"u": "https://www.erdosproblems.com/856"
},
{
"l": "原文",
"le": "Original",
"u": "https://vibemathed.com/problem/erdos-856"
}
]
},
{
"id": "wp-telescope-conjecture",
"st": "claimed",
"d": "2023-06-06",
"cat": "未分类",
"t": "Telescope conjecture",
"te": "Telescope conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/Ravenel%27s_conjectures"
}
]
},
{
"id": "wp-mckay-conjecture",
"st": "claimed",
"d": "2023",
"cat": "未分类",
"t": "McKay conjecture",
"te": "McKay conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/McKay_conjecture"
}
]
},
{
"id": "wp-brumer-stark-conjecture",
"st": "claimed",
"d": "2023",
"cat": "未分类",
"t": "Brumer–Stark conjecture",
"te": "Brumer–Stark conjecture",
"n": "",
"ne": "",
"src": [
{
"l": "维基百科",
"le": "Wikipedia",
"u": "https://en.wikipedia.org/wiki/Brumer%E2%80%93Stark_conjecture"
}
]
}
]
};