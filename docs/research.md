# 论文阅读助手 · DeepSeek Harness 插件选型与构造方案

> 这是 2026-12-20 的选题与开源调研原稿，保留当时的判断、候选项目与取舍过程。后续实现把「可调配比的三路论文推荐」收敛为主入口，并加入了「论文阅读」「种子论文推荐」「论文关系网」；当前状态以项目首页和 [iteration-log.md](iteration-log.md) 为准。

2026 年 12 月 20 日　｜　设计评审稿　｜　首版面向用中英文读计算机论文的研究生

**建议交付一个可以单独安装的 DSH Web 插件。** 用两段已经跑通的开源代码解决论文检索与本地保存。把开发时间留给三件事：切换课题后推荐跟着变，读完只需说一句话，几周后换一种说法也能把论文和当时的想法一起找回来。

## 1　一次完整使用

以下为拟议交互。论文题名取自 arXiv，个人笔记与排序均为演示。

1. 在侧栏选「Agent 评测」，输入「我想研究过程奖励能不能比只看最终成功更早发现错误」。也可直接放两三篇种子论文。插件提炼共同问题和每篇独有的关键词，允许删改，不要求用户填完表单。
2. 打开「发现」，先看一屏候选。每张卡回答两个问题：为什么给我看？相对已读论文多了什么？例如 [Agent-as-a-Judge](https://arxiv.org/abs/2410.10934) 的摘要提到中间步骤反馈，适合作为过程评估线索。是否实验证明了“更早发现错误”仍待查。
3. 读完在聊天里说「记一下，这篇对我有用的是中间步骤也给反馈，下次组会要问怎么验证裁判」。保存这句原话，自动带上当前论文、课题、日期和来源。只浏览过就点「看过」，也能日后找回。
4. 切换到「论文信息抽取」。同一篇可以在新课题下追加「考虑按抽取步骤评估」，不会复制论文或改变旧课题的推荐判断。
5. 几周后问「上次想在组会上聊的那篇，模型能看做题过程，不光看做没做对」。先查已读与笔记，显示候选、匹配笔记和原文链接。没命中时允许跨课题扩大范围，不自动把网络新论文混进来。
6. 点「课题脉络」，按研究问题看当前已读记录。例如「评什么 → 最终结果 / 中间过程」「谁来评 → 人 / 模型」「怎么知道裁判可信 → 目前笔记未覆盖」。每条归纳可点回笔记。用户能改分组，模型推测的联系需标出。

## 2　仓库取舍

以下链接指向本轮核对的 GitHub 版本。标为“复用”的项目仍需保留相应许可证与版权说明，依赖清单单独记录。只参考交互的项目不把源码打进包。

| 项目与源码入口 | 本轮核对到的能力 | 建议 |
|---|---|---|
| [xiyu452/dsh-paper-kb](https://github.com/xiyu452/dsh-paper-kb/tree/f02c65d992195aa4b26247f63e3e74c80bf53ed2) · MIT · [数据库](https://github.com/xiyu452/dsh-paper-kb/blob/f02c65d992195aa4b26247f63e3e74c80bf53ed2/lib/db.js) · [工作区](https://github.com/xiyu452/dsh-paper-kb/blob/f02c65d992195aa4b26247f63e3e74c80bf53ed2/lib/workspace.js) | Node 内置 SQLite，FTS5 trigram、短词回退、按 uid 导入、Markdown 笔记。原版读取外部 paper-radar 的 JSONL，[附的是导出补丁](https://github.com/xiyu452/dsh-paper-kb/blob/f02c65d992195aa4b26247f63e3e74c80bf53ed2/extras/paper-radar/README.md)。 | **存储起点**。取数据库与导出逻辑，移除对外部雷达的依赖。改造单课题和单条笔记模型。原版只注册工作区，并未提供我们需要的三栏页面。 |
| [zhaoxuejie/dsh-plugin-academic-paper](https://github.com/zhaoxuejie/dsh-plugin-academic-paper/tree/f9bf18f34fce8d951ebad11dd8b09594a0528f42) · MIT · [入口](https://github.com/zhaoxuejie/dsh-plugin-academic-paper/blob/f9bf18f34fce8d951ebad11dd8b09594a0528f42/src/index.ts) · [arXiv](https://github.com/zhaoxuejie/dsh-plugin-academic-paper/blob/f9bf18f34fce8d951ebad11dd8b09594a0528f42/src/sources/arxiv.ts) · [Semantic Scholar](https://github.com/zhaoxuejie/dsh-plugin-academic-paper/blob/f9bf18f34fce8d951ebad11dd8b09594a0528f42/src/sources/semantic-scholar.ts) | 导出 searchArxiv、arxivDetail、searchSemanticScholar 等。原版[文献库](https://github.com/zhaoxuejie/dsh-plugin-academic-paper/blob/f9bf18f34fce8d951ebad11dd8b09594a0528f42/src/library.ts)在会话内存里。 | **数据源起点**。复用检索、解析、超时与重试模块。另补完整日期、分类、版本号和种子扩展。原版 DOI 搜索可能回退第一条，必须严格验证后才合并。 |
| [wkqian06/dsh-knowledgepalace](https://github.com/wkqian06/dsh-knowledgepalace/tree/c4a060daa94ddba7b42424500d2e3812ef388003) · MIT · [候选池](https://github.com/wkqian06/dsh-knowledgepalace/blob/c4a060daa94ddba7b42424500d2e3812ef388003/knowledge_palace/expansion/candidates.py) · [入口](https://github.com/wkqian06/dsh-knowledgepalace/blob/c4a060daa94ddba7b42424500d2e3812ef388003/index.js) · [侧栏](https://github.com/wkqian06/dsh-knowledgepalace/blob/c4a060daa94ddba7b42424500d2e3812ef388003/client.js) | 已有多源检索、候选来源记录、按范围决策、带证据的主张卡片、图谱与写作。安装还涉及 Python 3.12+，PDF 全文另有依赖。 | **优先借鉴设计**。保留发现路径、按课题判断、区分摘要和全文，参考侧栏及命令对接。若以后做证据写作可增加导出。第一周不引入整套 Python 运行环境。 |
| [Soren-ABT/dsh-knowledge](https://github.com/Soren-ABT/dsh-knowledge/tree/6be691616f3287b7e64df0db505e92ad43d5c84c) · AGPL-3.0 · [KnowledgeService](https://github.com/Soren-ABT/dsh-knowledge/blob/6be691616f3287b7e64df0db505e92ad43d5c84c/src/knowledge/index.ts) | 默认可做本地关键词检索，可选向量、目录同步、OCR。能看到服务注册、search 和 readDocumentEvidence 方法。 | **可选增强**。后续用单独知识库索引导出的 Markdown 或用户选择的全文。先确认安装、权限和接口兼容性，再考虑服务联动。首版无需用户额外安装。 |
| [EurFelux/paper-manager](https://github.com/EurFelux/paper-manager/tree/b9cac4195e2a8c4fc3f97359b8ae3584e5249029) · MIT · [表结构](https://github.com/EurFelux/paper-manager/blob/b9cac4195e2a8c4fc3f97359b8ae3584e5249029/src/db/schema.ts) | CLI、SQLite、FAISS、DOI、键值笔记。单篇记录带一个 knowledgeBaseId，向量检索需配置模型。 | 可参考元数据处理或后续做 CLI 导入。和本地库职能重叠，首版不同时维护两套数据库。 |
| [khoj-ai/openpaper](https://github.com/khoj-ai/openpaper/tree/b3ecfe25d5f0b1a2b6ed059228e30e3a204b198a) · AGPL-3.0 · [批注界面](https://github.com/khoj-ai/openpaper/blob/b3ecfe25d5f0b1a2b6ed059228e30e3a204b198a/client/src/components/AnnotationsView.tsx) | PDF 高亮、批注、跨论文查找等完整应用交互。 | 参考「匹配片段 → 原文」的展示。 |
| [WangQrkkk/PaperQuay](https://github.com/WangQrkkk/PaperQuay/tree/5f36b0ee698ea40c911c0c9ae94d3dae3099a2ea) · AGPL-3.0-only · [笔记跳转](https://github.com/WangQrkkk/PaperQuay/blob/5f36b0ee698ea40c911c0c9ae94d3dae3099a2ea/src/features/reader/documentReaderNotes.ts) | 桌面阅读、笔记、Zotero、定位原文。 | 参考原文与笔记互跳。暂不移植 Electron 阅读器。 |
| [Future-Scholars/paperlib](https://github.com/Future-Scholars/paperlib/tree/da10c04ab827dc08463e89fe7ca0e51637d827bf) · GPL-3.0 · [功能边界](https://github.com/Future-Scholars/paperlib/blob/da10c04ab827dc08463e89fe7ca0e51637d827bf/README.md) | 文献管理、标签、RSS、全文检索。部分 AI 能力由扩展提供。 | 参考智能筛选与标签组织，后续按需求兼容文献库导入。 |
| [GGboya/dsh-paper-reader](https://github.com/GGboya/dsh-paper-reader/tree/54c03f03edc0bbb62aa364c813f1dd3eb22791a4) · MIT · [笔记锚点](https://github.com/GGboya/dsh-paper-reader/blob/54c03f03edc0bbb62aa364c813f1dd3eb22791a4/src/notes.ts) · [引用片段](https://github.com/GGboya/dsh-paper-reader/blob/54c03f03edc0bbb62aa364c813f1dd3eb22791a4/src/citations.ts) | 对每条摘录保留文档版本、页和字符范围。 | 参考笔记格式。只有拿到相应文本层时才记录字符偏移。首版先保留链接、摘录和可核实页码。 |
| [TideDra/zotero-arxiv-daily](https://github.com/TideDra/zotero-arxiv-daily/tree/808e6a05e9db02ab946744a331a2ee3f922e4d12) · AGPL-3.0 · [重排实现](https://github.com/TideDra/zotero-arxiv-daily/blob/808e6a05e9db02ab946744a331a2ee3f922e4d12/src/zotero_arxiv_daily/reranker/base.py) | 计算候选与库内摘要的相似度，按加入文献库的先后顺序衰减加权。 | 借鉴近期兴趣信号。只看当前课题，固定种子不随时间淡出。 |
| [Zilize/parallax-dsh](https://github.com/Zilize/parallax-dsh/tree/023ffadd6dea3af30587b89feb6073ffdd142c68) · Apache-2.0 · [规则](https://github.com/Zilize/parallax-dsh/blob/023ffadd6dea3af30587b89feb6073ffdd142c68/src/sets/rules.ts) | 本地 arXiv 语料、集合筛选、分类和可查的中间结果。 | 参考多路召回的解释方式。首版无需建全量语料库。 |
| [poco-ai/agentero-dsh-plugin](https://github.com/poco-ai/agentero-dsh-plugin/tree/ddef4e13ff83a48ded5622ace66f52f7e903c765) · [用法](https://github.com/poco-ai/agentero-dsh-plugin/blob/ddef4e13ff83a48ded5622ace66f52f7e903c765/README.md) | DSH 内已有文献库、PDF 阅读器、对话写笔记与导出。 | 适合作为同类产品对照。未在所查根目录核实独立 LICENSE，暂不复制代码。 |

## 3　怎么做成原生插件

按 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/tree/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b) 的 [组合包规范](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/docs/user/develop/basic/publish.zh.md)、[工具编写规范](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/docs/cookbook/adding-a-tool.zh.md) 与 [Host / Client 通信指南](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/docs/cookbook/adding-a-remote-api.zh.md) 设计。核对时 [npm 的 DSH latest](https://registry.npmjs.org/@deepseek-ai%2Fdsh/latest) 为 0.3.0-rc.4，Node 要求为 ^24.22.3 或 >=26.13.1。开发预览版可能发生不兼容变更，第一周固定 rc.4 和 Node 24.22.3，验收后再声明兼容范围。

```text
dsh-paper-trail/                 暂定名
  package.json                   声明 dsh.bundle.patch、dsh.client 和版本范围
  cordis.patch.yml               加载 Host 插件
  src/index.ts                   注册工具、命令和服务
  src/client/                    侧栏入口、发现、文献库、课题脉络
  src/sources/                   arXiv、HF Daily、可选 Semantic Scholar
  src/core/                      课题、候选、筛选、笔记、找回、归纳
  src/store/                     SQLite、检索索引、Markdown 导出
  skills/                        选题扩展、阅读归档、模糊找回的工作说明
  tests/                         API 固定样本、课题隔离、重复导入、检索测试
```

**两个入口，共用一套业务逻辑。** 宿主在 apply(ctx) 中通过 ctx.tools.register 注册模型工具。客户端参考 KnowledgePalace 在 sidebar.panellist 和 main 注册视图，通过宿主接口读写同一份状态。聊天指令与点击按钮调用相同服务。可直接点击「待读」，不必让模型转述一次。Skill 随包提供，由插件按请求加载对应说明。命令名和工具名均为拟议命名。

| 拟议入口 | 负责的动作 | 可信边界 |
|---|---|---|
| paper_topic | 设大方向，按描述或种子建课题，切换课题 | 当前会话只记选中的课题 ID，课题数据跨会话保留 |
| paper_discover | 查询真实候选，去重、分组、排序 | 模型只对候选 ID 提供解释，程序核对来源与标识 |
| paper_feedback | 待读、跳过、看过、设为种子 | 记录课题、来源和时间。跳过默认只影响当前课题 |
| paper_note | 保存用户原话、可选摘录和 AI 草稿 | 用户明确要求保存即可写入原话。AI 归纳单列，不覆盖原笔记 |
| paper_recall | 在已读、收藏和笔记中检索 | 返回具体命中片段、时间、课题和原文链接 |
| paper_map | 读取按问题组织的已读记录，生成可编辑提纲 | 每个节点绑定笔记或论文 ID，未覆盖处明确留空 |

**存储约定。** 论文主表 papers 只保留一份元数据。paper_ids 存 DOI、arXiv ID 等别名，版本号另外保留，只有标题相似时提示核对。topics 与 topic_papers 允许一文多课题。events 存每次推荐来源和用户动作。notes 允许多条、可带课题，区分原话、摘录、模型草稿。SQLite 为主，Markdown 为可重建导出，首版不做双向同步，也不静默覆盖用户改过的导出文件。

## 4　推荐与归档的具体规则

**分配展示名额，和每组内部的排序分开。** 例如每次 8 篇，试用时先给课题 5 篇、热点 2 篇、探索 1 篇。比例可改，三路都能关闭或增减，至少留一路。这个比例只是试用起点。按用户选择的模式保存到各课题，不因一次点击自动改变。

- **课题。** 从描述和种子标题、摘要提炼少量英文检索词，分开查询共同问题与各自独有的方法。对新方向允许经典论文，对跟进任务优先新作。排序先看能否回答当前问题，再看与某篇种子、近期明确收藏的联系。显示最接近的种子和具体差异。种子少时不训练个性化模型。
- **热点。** 取近七天 [Hugging Face Daily Papers](https://huggingface.co/papers) 的每日候选，按大方向过滤、按主题分组。参考同日赞数和讨论数，每组优先选一篇。显示时间窗和来源，称为「HF 社区近期热门」。只有做了跨时间窗对比才能说某主题正在升温。
- **探索。** 从近期未见的小方向中先抽主题再选论文，允许跨出初始兴趣。保留「换一个」和「收为新课题」。不把“和当前课题不相似”当作唯一价值，也不把每次探索点击写成长期偏好。
- **合并。** 经多个渠道发现的论文只展示一次，保留全部来源。在当前课题过滤已跳过和已待读项，已读论文有新用途时放在「读过的相关工作」。某路失败时标明缺口，允许补位但保留真实标签。对外只发必要的检索词或公开论文 ID，默认不把个人笔记传给文献 API。
- **留痕。** 最小操作是「看过」，自动存题录、时间和当时的推荐理由。用户愿意时再说一句自己的判断。生成卡片区分“论文做了什么”“我为什么留下它”“还没想清楚什么”，后两项没有信息就留空。只有摘要时明确写明。
- **找回。** 先识别时间、课题、阅读状态等条件，再生成几组中英文近义表达，分多次检索并合并。先看个人笔记和原句，再看题名摘要。候选少时交给 DSH 模型重排并显示命中依据。若完全无词面重合，这条路径仍可能漏检，需用真实改写题比较向量增强的收益。
- **形成框架。** 自动提出分组建议，用户能改名、移动或合并。每次新增只提示“可补进哪个问题”“与哪篇的做法不同”“还缺什么证据”。已读记录不足时展示提纲和缺口，不自动宣称领域共识。经用户选中的缺口可以变成下一轮检索问题。

## 5　已做验证与仍需验证的部分

在 Node 24.22.3、内存 SQLite 中测试，未安装或启动 DSH。以下是小规模接口与模块检查，不代表推荐准确率或用户效果。

| 检查 | 本次观察 | 影响 |
|---|---|---|
| [arXiv 查询样本](https://export.arxiv.org/api/query?search_query=ti%3Aagent&start=0&max_results=3) → 检索模块 → 知识库 | 下载真实 Atom 响应，调整 TS 导入路径后用样本回放 searchArxiv，映射 id、链接等字段。解析 3 篇，入库 3 篇，按 Agent-as-a-Judge 查到 1 篇。 | 两段开源代码可以衔接。尚未验证插件整体加载或网络重试。 |
| [HF 2026-12-16 样本](https://huggingface.co/api/daily_papers?date=2026-12-16) | 该次响应有 39 条，含论文 ID、投票、评论。映射后 39 条均可导入。 | 能支撑社区热门样例。票数随时间变化，不能据此证明全领域趋势。 |
| 单条合成笔记 | 写入「先画路线图，再让智能体逐步执行」。查「路线图」和「执行」各命中 1 条，查「先做规划再采取行动」命中 0 条。 | 关键词检索能用，模糊回忆需要单独开发和测量。此条为测试文本，不是所附论文的结论。 |
| 同一篇从课题 A 再导入课题 B | 笔记保留，但按 A 搜索为 0，按 B 搜索为 1。 | 必须增加多对多关系，不能直接沿用原版 profile 字段。 |
| [Semantic Scholar](https://www.semanticscholar.org/product/api) | 一个原生 paperId 的推荐请求返回 3 条，尝试 arXiv 标识遇到空结果或 404，另一次元数据查询收到 429。 | 首版以 arXiv 关键词扩展保底，推荐接口作为增强，设置缓存与退避。尚未验证多种子推荐质量。 |

## 6　七天实施建议

| 时间 | 交付与验收 |
|---|---|
| 第 1 天 | 先在固定版本 DSH 中加载本地组合包，侧栏和模型工具读到同一条样例。让试用者提供课题、种子以及真实记得但难找的旧论文。 |
| 第 2 天 | 建持久库和一文多课题关系，验证重启不丢数据、A 课题跳过不影响 B。 |
| 第 3 天 | 接入 arXiv 与 HF，跑通三个来源、去重和失败提示。 |
| 第 4 天 | 让同学先试推荐与一句话归档，保留他们使用的原始说法，收集第一批问题。 |
| 第 5 天 | 加自然语言找回与问题提纲，检查每条关系能否回到记录。 |
| 第 6 天 | 同学换种说法找回前两天存的论文，与只搜关键词比较。按来源记录被选为待读的数量、错误推荐理由和没找到的例子。 |
| 第 7 天 | 根据实测最严重的问题修一轮，用新 profile 验证安装，交付本地可装包、仓库、样例、演示和试用记录。 |

**首版取舍。** 优先确保同学装一个包就能完成上述路径。完整 PDF 阅读器、自动抓取全文、定时推送、全量图谱和强制向量模型都可后置。若时间不足，保留问题提纲与回链，暂缓复杂的分组编辑。验收先看三个问题：用户为什么愿意打开这篇？记一句话够不够？几天后只凭模糊记忆能否从前三条里认出目标？
