# 奇完全数是否存在 / Existence of Odd Perfect Numbers

<!-- omd:agent
{"id":"oddperfect","slug":"oddperfect","title":"奇完全数是否存在","title_en":"Existence of Odd Perfect Numbers","field":"数论","field_en":"Number theory","difficulty":19,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/oddperfect","md":"https://yezhongsheng.github.io/open-math-desk/agent/oddperfect.md","updated":"2026-12-10"}
-->

- id: `oddperfect`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 19 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: 古希腊时期
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/oddperfect
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/oddperfect.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

是否存在一个奇数，恰好等于它所有真因数之和？偶完全数早已被完全刻画（6、28、496…），但奇的一个都没找到。

## 背景 / Background

欧几里得与欧拉把偶完全数彻底解决了，奇完全数却成了漏网之鱼。数学家掌握了大量「如果它存在就必须是…」的条件，却既没找到也没排除。

## 形式化 / Formalisation

Mathlib4 中有完全数（perfect number）的形式化定义与欧拉型偶完全数（2^(p-1)(2^p−1) 形式）的证明，包括梅森素数充分必要条件相关的工作；但"奇完全数不存在"这一猜想本身尚无形式化证明。相关进展包括 Euler 奇完美数形式与 Touchard 定理在文献中的机器辅助检验工作。

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/oddperfect/` 目录，然后开一个 PR（标题 `[solution] oddperfect`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/oddperfect/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
