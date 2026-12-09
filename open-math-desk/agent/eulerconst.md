# 欧拉常数 γ 是否无理 / Irrationality of Euler–Mascheroni Constant

<!-- omd:agent
{"id":"eulerconst","slug":"eulerconst","title":"欧拉常数 γ 是否无理","title_en":"Irrationality of Euler–Mascheroni Constant","field":"分析","field_en":"Analysis","difficulty":50,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/eulerconst","md":"https://yezhongsheng.github.io/open-math-desk/agent/eulerconst.md","updated":"2026-12-09"}
-->

- id: `eulerconst`
- 领域 / Field: 分析 / Analysis
- 难度 / Difficulty: 50 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Leonhard Euler（1735）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/eulerconst
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/eulerconst.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

γ = lim(1+1/2+…+1/n − ln n) ≈ 0.5772，它是无理数吗？

## 背景 / Background

它是分析学中最基本的常数之一，与素数分布、zeta 函数密切相关，结果至今「毫无进展」——连一点证明的迹象都没有。

## 形式化 / Formalisation

Mathlib4 中有调和数与 γ 的数值形式化定义，以及若干相关的渐近估计与数值逼近；但「γ 无理」这一猜想本身尚无形式化证明。相邻的进展是 Catalan 常数（β(2)）无理性的两套独立声称：OpenAI 的手稿附 Lean 形式化，以及 Zhi-Wei Sun 于 2026-09-03 发布在 arXiv:26

## 出处 / Sources

- 经典教科书

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
