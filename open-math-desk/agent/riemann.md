# 黎曼猜想 / Riemann Hypothesis

<!-- omd:agent
{"id":"riemann","slug":"riemann","title":"黎曼猜想","title_en":"Riemann Hypothesis","field":"数论","field_en":"Number theory","difficulty":100,"status":"claimed","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/riemann","md":"https://yezhongsheng.github.io/open-math-desk/agent/riemann.md","updated":"2026-12-09"}
-->

- id: `riemann`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 100 / 100（本站启发式排序，不是测量值）
- 状态 / Status: claimed, unverified / 宣称待证
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Bernhard Riemann（1859）
- 第三方奖金 / Third-party prize: 100 万美元（本站不发放、不抽成）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/riemann
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/riemann.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

黎曼 ζ 函数的所有非平凡零点，是否都落在复平面上 Re(s) = ½ 这条竖直的「临界线」上？

## 背景 / Background

它几乎等价于「素数在数轴上分布得有多均匀」。一旦成立，素数定理的误差项就能被压到 x^(1/2) 量级；一旦被推翻，现代解析数论的相当一部分地基要重修。超过 1 000 条数学命题以它成立为前提。

## 形式化 / Formalisation

Lean 4 + Mathlib 形式化。规模约 1 737 万行、175 187 个文件，分 14 个压缩分卷发布；Anthropic 的 Luke Sernau 另提供数十万行的压缩版本以便人类逐步拆解。MIT 的 Andrew Sutherland 独立核验：全部 175 187 个模块编译通过，两套独立编写的内

## 出处 / Sources

- 克雷千禧年

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
