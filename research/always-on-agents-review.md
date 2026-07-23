# Always-on、Proactive 与 Lifelong Agent：2025–2026 研究综述

**检索截止：2026-07-24**

## 研究问题

本专题回答两个问题：

1. Long-running、Persistent、Proactive、Event-driven、Ambient、Lifelong 和 Always-on 是否已经各自形成研究 Topic？
2. 哪些研究最接近“全天工作的 Work Agent”：它保存长期目标，在外部事件发生时醒来，判断是否介入，持续执行并安全交付？

## 范围与方法

- 时间仅收录 **2025–2026** 的正式发表论文、Workshop 论文和预印本；更早工作只作为背景，不进入数据表。
- 优先使用 PMLR、OpenReview、ACL Anthology 和 arXiv 原始页面。
- 正式会议、Workshop、预印本在页面上分别标记，不把预印本当成已通过同行评审。
- 排除仅因标题含 “agent” 但不研究长期状态、主动触发、异步事件或持续执行的论文。
- 排除 OpenClaw 及以其为核心的工作。
- 这不是穷举全部 Agent Memory 论文；纳入标准是对“持续工作的 Agent”架构有直接解释力。

## 结论：七个词不是七条互斥赛道

| 概念 | 当前性质 | 核心研究问题 |
| --- | --- | --- |
| Long-running Agent | 成熟研究问题 | 一个任务如何可靠运行数小时或数天，如何检查点、恢复和停止 |
| Persistent Agent | 系统属性 | 如何跨 Session 保存身份、状态、目标和未完成工作 |
| Proactive Agent | 成熟研究主题 | 没有显式 Prompt 时，是否、何时、以何种方式介入 |
| Event-driven Agent | 系统属性 | 邮件、文件、日历或业务事件如何触发可重放的执行 |
| Ambient Agent | 新兴交互范式 | 如何持续感知环境，同时保持低打扰、低功耗和隐私边界 |
| Lifelong Agent | 成熟研究主题 | 如何跨任务积累、选择、更新和遗忘经验 |
| Always-on Agent | 新兴组合标签 | 如何把以上能力与权限、审计、预算和人工审批组合成持续服务 |

因此，**Always-on 不是 Long-running 的同义词**。一个长任务可以持续八小时却不监听任何外部事件；一个事件驱动 Agent 可以平时完全休眠。真正的 Always-on 系统更像五层闭环：

> SENSE（事件与上下文）→ DECIDE（是否介入）→ REMEMBER（持久状态）→ EXECUTE（耐久执行）→ LEARN & GOVERN（经验、权限、审计与停止）

## 五项核心发现

### 1. “主动”首先是一个选择性决策问题

[Proactive Agent](https://arxiv.org/abs/2410.12361)（ICLR 2025）建立了从被动响应到主动帮助的基本任务；[PRISM](https://openreview.net/forum?id=rH6IsmeJrv)（ICLR 2026）进一步把错误打扰和漏掉帮助建模为非对称成本。[ProEvent](https://arxiv.org/abs/2607.17701)、[π-Bench](https://arxiv.org/abs/2605.14678) 和 [ProAct](https://arxiv.org/abs/2602.03430) 则开始评测事件取消、长期偏好和连续多模态环境。

产品含义：主动 Agent 不应把“多做事”当成目标。应分别评估正确触发、错误触发、错过触发、取消处理和用户接受率。

### 2. Always-on 不等于让大模型一直推理

[Do Proactive Agents Really Need an LLM…](https://arxiv.org/abs/2605.30152) 用轻量模型判断何时唤醒；[Lightweight LLM Agent Memory](https://aclanthology.org/2026.acl-long.588/) 用小模型管理记忆。两者共同支持分层架构：低成本组件常驻监听，只有通过门控后才调用大模型和高权限工具。

产品含义：常驻 Agent 的单位成本应按“每个被处理事件”和“每份被接受成果”计算，而不只是 Token。

### 3. 持久记忆必须保存状态变化和因果，不只是语义相似

[Agent Workflow Memory](https://proceedings.mlr.press/v267/wang25bx.html) 将成功轨迹变成可复用工作流。[AMA-Bench](https://arxiv.org/abs/2602.22769) 把 Agent 轨迹中的回忆、因果、状态更新和抽象分开评测，并发现多种记忆系统因压缩有损、缺少因果而落后于完整上下文。时间线、半结构化和偏好感知记忆都在解决事实更新与冲突。

产品含义：面向工作流的记忆至少要区分用户偏好、业务事实、任务状态、操作日志、可复用技能和证据来源。

### 4. 异步环境改变了 Agent Benchmark 的基本假设

[Gaia2](https://openreview.net/forum?id=9gw03JpKK4)（ICLR 2026 Oral）允许环境在 Agent 不动作时独立变化，并验证每个写操作。[ScenDroid](https://openreview.net/forum?id=hBTsLjjw48) 把 GUI 工作扩展到模拟数天或数周。[Long-term Task-oriented Agent](https://arxiv.org/abs/2601.09382) 让长期意图在事件到来时恢复。

产品含义：事件必须有 ID、版本和生命周期；任务要支持等待、恢复、去重、取消、过期和回放，不能把每个 Trigger 当作全新 Prompt。

### 5. “一直运行”会引入新的失败模式

[Agent libOS](https://arxiv.org/abs/2606.03895) 把检查点、能力控制、审批队列和审计提升为运行时原语。[When Agents Do Not Stop](https://arxiv.org/abs/2607.01641) 关注无限循环和无进展重试。长期部署案例证明系统能跑很多天，却不能单独证明它能可靠、安全地交付多种工作。

产品含义：Always-on 系统的首要可靠性指标包括无进展检测、最大预算、停止条件、幂等写入、补偿动作、人工接管和可审计恢复。

## 最接近全天 Work Agent 的核心阅读

1. **[Gaia2](https://openreview.net/forum?id=9gw03JpKK4)** — 动态、异步、事件驱动环境和写操作验证。
2. **[PRISM](https://openreview.net/forum?id=rH6IsmeJrv)** — 是否主动介入的风险敏感门控。
3. **[ProAct](https://arxiv.org/abs/2602.03430)** — 连续多模态感知中的主动触发与动作选择。
4. **[AMA-Bench](https://arxiv.org/abs/2602.22769)** — 工作轨迹的长期记忆、因果与状态更新。
5. **[Long-term Task-oriented Agent](https://arxiv.org/abs/2601.09382)** — 长期意图与事件触发恢复。
6. **[Agent libOS](https://arxiv.org/abs/2606.03895)** — 长任务的检查点、权限、审批和审计运行时。
7. **[ScenDroid](https://openreview.net/forum?id=hBTsLjjw48)** — 跨日 GUI 场景和持续环境。
8. **[When Agents Do Not Stop](https://arxiv.org/abs/2607.01641)** — 无限循环与安全停止。

## 仍然缺少什么

- 面向邮箱、日历、文件和 Office 产物的统一跨周 Benchmark。
- 同时测量主动收益、打扰成本、人工审阅和不可逆操作风险的指标。
- 事件乱序、重复投递、撤销、过期和跨设备恢复的标准测试。
- 长期记忆的隐私边界、来源追踪、删除权和组织数据隔离。
- 常驻端侧模型的功耗、延迟、资源竞争和云端升级策略。
- 多模型协作在长周期工作中的稳定角色分配、共享记忆和责任归属。

## 证据解释限制

本专题跨越主会、领域会议、Workshop 和快速更新的 arXiv 预印本。页面的“论文数量”只是按上述纳入标准得到的策展集合，不代表系统综述意义上的全量文献计量。2026 年 7 月的新预印本尤其应视为待复现的最新信号，而非已稳定结论。
