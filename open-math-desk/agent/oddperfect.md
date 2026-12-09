# 奇完全数是否存在 / Existence of Odd Perfect Numbers

<!-- omd:agent
{"id":"oddperfect","slug":"oddperfect","title":"奇完全数是否存在","title_en":"Existence of Odd Perfect Numbers","field":"数论","field_en":"Number theory","difficulty":19,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/oddperfect","md":"https://yezhongsheng.github.io/open-math-desk/agent/oddperfect.md","updated":"2026-12-09"}
-->

- id: `oddperfect`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 19 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: 古希腊时期
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/oddperfect
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/oddperfect.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

是否存在一个奇数，恰好等于它所有真因数之和？偶完全数早已被完全刻画（6、28、496…），但奇的一个都没找到。

## 背景 / Background

欧几里得与欧拉把偶完全数彻底解决了，奇完全数却成了漏网之鱼。数学家掌握了大量「如果它存在就必须是…」的条件，却既没找到也没排除。

## 形式化 / Formalisation

Mathlib4 中有完全数（perfect number）的形式化定义与欧拉型偶完全数（2^(p-1)(2^p−1) 形式）的证明，包括梅森素数充分必要条件相关的工作；但"奇完全数不存在"这一猜想本身尚无形式化证明。相关进展包括 Euler 奇完美数形式与 Touchard 定理在文献中的机器辅助检验工作。

## 出处 / Sources

- 经典教科书

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
