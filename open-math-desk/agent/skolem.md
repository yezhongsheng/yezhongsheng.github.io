# Skolem 可判定性问题 / Skolem's Problem

<!-- omd:agent
{"id":"skolem","slug":"skolem","title":"Skolem 可判定性问题","title_en":"Skolem's Problem","field":"逻辑与基础","field_en":"","difficulty":78,"status":"claimed","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/skolem","md":"https://yezhongsheng.github.io/open-math-desk/agent/skolem.md","updated":"2026-12-09"}
-->

- id: `skolem`
- 领域 / Field: 逻辑与基础
- 难度 / Difficulty: 78 / 100（本站启发式排序，不是测量值）
- 状态 / Status: claimed, unverified / 宣称待证
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Thoralf Skolem（1930）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/skolem
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/skolem.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

给定一个线性递推序列，是否存在算法判定它是否包含零项？

## 背景 / Background

它是逻辑与可计算性理论中困扰学界约九十年的核心问题，与丢番图方程的可判定性紧密相连。

## 形式化 / Formalisation

Alpöge 于 2026-12-07 发布的 41 个 Lean 陈述文件中，SkolemProblem.lean（183 行）与 SkolemPositivity.lean（215 行）分别形式化了可判定性命题与正值性命题，但两者同样以 theorem statement : Statement := sorry 

## 出处 / Sources

- Kourovka 笔记

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
