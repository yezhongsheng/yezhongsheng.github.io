# ABC 猜想 / ABC Conjecture

<!-- omd:agent
{"id":"abc","slug":"abc","title":"ABC 猜想","title_en":"ABC Conjecture","field":"数论","field_en":"Number theory","difficulty":86,"status":"claimed","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/abc","md":"https://yezhongsheng.github.io/open-math-desk/agent/abc.md","updated":"2026-12-09"}
-->

- id: `abc`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 86 / 100（本站启发式排序，不是测量值）
- 状态 / Status: claimed, unverified / 宣称待证
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Joseph Oesterlé / David Masser（1985）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/abc
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/abc.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

若 a + b = c 且三者互素，则 c 通常不会远大于 a、b 各自素因子幂的乘积（根基 rad(abc)）。

## 背景 / Background

它威力惊人：一旦成立，费马大定理（大指数情形）、莫德尔猜想的强化版等大批结果都能得到实质性加强，被称为「数论的总开关」。

## 形式化 / Formalisation

Alpöge 于 2026-12-07 发布 statements_only.tar.gz，含 41 个 Lean 4 文件、7 424 行，全部以 import Mathlib 开头，形式化 abc（数域上统一版、一阶最优、含 Szpiro）、有效 Roth、有效子空间定理、有效 Mordell/Faltings、S

## 出处 / Sources

- Erdős Problems

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
