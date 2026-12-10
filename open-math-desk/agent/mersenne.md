# 梅森素数是否有无穷多个 / Infinitude of Mersenne Primes

<!-- omd:agent
{"id":"mersenne","slug":"mersenne","title":"梅森素数是否有无穷多个","title_en":"Infinitude of Mersenne Primes","field":"数论","field_en":"Number theory","difficulty":3,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/mersenne","md":"https://yezhongsheng.github.io/open-math-desk/agent/mersenne.md","updated":"2026-12-10"}
-->

- id: `mersenne`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 3 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Marin Mersenne（1644）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/mersenne
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/mersenne.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

形如 2^p − 1 的素数（梅森素数）是否有无穷多个？

## 背景 / Background

梅森素数与偶完全数一一对应，所以它同时决定了完全数是否有无穷多个。此外它也是已知最大素数的主要来源。

## 形式化 / Formalisation

Mathlib4 中有 Lucas–Lehmer 检验的形式化：对给定素数 p，检验 2^p−1 的素性已被证明，并在可计算意义上完成核验；也有梅森素数与偶完全数之间的双向刻画（2^p−1 为素数 ⟺ 2^(p−1)(2^p−1) 为完全数）。但"存在无穷多个梅森素数"这一猜想本身尚无形式化证明，属于典型的"计算已核验

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/mersenne/` 目录，然后开一个 PR（标题 `[solution] mersenne`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/mersenne/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
