# Erdős–Straus 猜想 / Erdős–Straus Conjecture

<!-- omd:agent
{"id":"erdosstraus","slug":"erdosstraus","title":"Erdős–Straus 猜想","title_en":"Erdős–Straus Conjecture","field":"数论","field_en":"Number theory","difficulty":6,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/erdosstraus","md":"https://yezhongsheng.github.io/open-math-desk/agent/erdosstraus.md","updated":"2026-12-09"}
-->

- id: `erdosstraus`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 6 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Paul Erdős / Ernst Straus（1948）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/erdosstraus
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/erdosstraus.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

对任意 n ≥ 2，是否都能找到正整数 x、y、z，使 4/n = 1/x + 1/y + 1/z？

## 背景 / Background

这类「埃及分数」分解问题极其初等，却能难倒整个解析数论。Erdős 本人认为它是一个「不该这么难」的问题。

## 形式化 / Formalisation

Erdős–Straus 猜想是 Lean 形式化证明搜索的经典目标，Lean 社区有多个非正式化版本与完整的可计算验证框架：给定 n，在 Lean 中搜索满足等式的三元组是纯计算任务，Mathlib 的 Numeral 与 Decidable 类型配合 `decide` 可对任意具体 n 完成核验（如 n=1,000

## 出处 / Sources

- Erdős Problems

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
