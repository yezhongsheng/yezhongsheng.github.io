# 孪生素数猜想 / Twin Prime Conjecture

<!-- omd:agent
{"id":"twin","slug":"twin","title":"孪生素数猜想","title_en":"Twin Prime Conjecture","field":"数论","field_en":"Number theory","difficulty":39,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/twin","md":"https://yezhongsheng.github.io/open-math-desk/agent/twin.md","updated":"2026-12-09"}
-->

- id: `twin`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 39 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Alphonse de Polignac（1846）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/twin
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/twin.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

是否存在无穷多对相差恰好为 2 的素数，例如 11 与 13、17 与 19？

## 背景 / Background

它问的是素数之间的最小间隔会不会反复出现。答案几乎可以肯定是「会」，但证明它需要全新的工具。

## 形式化 / Formalisation

Mathlib4 中已有素数间隔（prime gaps）的形式化结果，包括 Baker–Hales 定理与 Ford–Green–Konyagin–Maynard–Tao 的存在性结果，可用于支持 Maynard–Tao 框架的中间步骤；但"间隔恰好为 2"这一最强结论尚无完整的 Lean 4 证明。差距为 246 的

## 出处 / Sources

- Erdős Problems

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
