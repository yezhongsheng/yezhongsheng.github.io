# 考拉兹猜想 / Collatz Conjecture

<!-- omd:agent
{"id":"collatz","slug":"collatz","title":"考拉兹猜想","title_en":"Collatz Conjecture","field":"动力系统","field_en":"","difficulty":36,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/collatz","md":"https://yezhongsheng.github.io/open-math-desk/agent/collatz.md","updated":"2026-12-10"}
-->

- id: `collatz`
- 领域 / Field: 动力系统
- 难度 / Difficulty: 36 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Lothar Collatz（1937）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/collatz
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/collatz.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

对任意正整数，偶数就除以 2，奇数就乘 3 加 1，反复下去是否总会到达 1？

## 背景 / Background

规则小学生都能懂，却没有任何数学工具能处理它。Erdős 曾说：「数学还没准备好回答这类问题。」

## 形式化 / Formalisation

Mathlib4 中有 Collatz 映射的形式化定义与若干有限步长度的验证，但猜想本身尚未形式化证明。2026 年在 AI 辅助形式化领域出现重要安全事件：研究者 Ramana Kumar 公开了一份借助 AI 完成的 Collatz"反证"，代码不含 sorry 却利用了 Lean 内核处理嵌套归纳类型时的漏洞；

## 出处 / Sources

- Erdős Problems

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/collatz/` 目录，然后开一个 PR（标题 `[solution] collatz`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/collatz/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
