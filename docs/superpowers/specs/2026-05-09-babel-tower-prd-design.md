# 产品需求文档 - 巴别塔 (Babel Tower)

| 文档版本 | 2.0 |
| :--- | :--- |
| 发布日期 | 2026年5月9日 |
| 产品代号 | **巴别塔 (Babel Tower)** |
| 核心功能代号 | **巴别鱼 (Babel Fish)** |
| 口号 | **重建巴别，从此相通 (Rebuild Babel, Reconnect All)** |
| 本文档范围 | **MVP (Phase 1: 基石)** |

---

## 1. 产品概述

### 1.1 愿景
创造一座数字世界的"巴别塔"——人类终极的语言学习与交流平台。它不止于教授知识，而是**重建人类因语言隔阂而断裂的连接**。让任何一个地球公民，都能通过母语，轻松链接、学习并理解任何一门他族语言，从根源上消除沟通带来的隔阂。

### 1.2 产品简介
"巴别塔"是一款革命性的语言学习与实时交流工具。它将世界上所有语言，按其血缘谱系编织成一副**语言星图**。通过**词根溯源**、**语法对比**和**日常场景拆解**，让学习者在掌握一句话的同时，就理解了另一种文化的心智骨架。其内建的 **"巴别鱼"** 翻译引擎，不仅提供实时翻译，更能将翻译过程转化为透明的学习材料，让每一次沟通，都成为一次深度学习。

### 1.3 核心价值
- **从"学语言"到"连接彼此"**：产品最终交付的不是单词和语法，而是跨文化理解与沟通的能力。
- **"对比参照"学习法**：看见语言的亲属关系，一次性掌握一组语言的底层逻辑，降低学习焦虑，提升认知深度。
- **学习即工具，工具即学习**：学习场景与实用工具无缝融合，所学即所用，无需切换。

### 1.4 MVP 定位
MVP 阶段聚焦于**个人学习工具**，验证"对比学习"核心循环。社交功能（巴别鱼聊天室、阅读器）延后至 Phase 2。

---

## 2. 目标用户与核心场景

### 2.1 目标用户（MVP 阶段）
1. **语言好奇心客**：被文化吸引，希望对某个语系有概论式理解，而非立刻精通单一语言的人。
2. **多语种进阶者**：已掌握一门语言，希望利用现有知识，系统突破其亲属语言的效率型学习者。

> "跨文化生活/工作者"（需要实时对话工具）留至 Phase 2 作为市场扩展，MVP 聚焦前两类用户。

### 2.2 MVP 核心场景
- **场景一：族群式入门**
  用户小明对日韩文化着迷。他打开"巴别塔"，进入【汉藏星群】，从"日常问候"课开始。屏幕同时显示：**中文、日语、韩语**三列。当他学到"谢谢"时，系统高亮展示三个语言中表达感谢的词汇结构差异。他豁然开朗，对三种语言的距离感瞬间消失。

- **场景二：拆解式理解**
  母语中文的小红正在学法语。她进入对比课堂，选择"点餐"场景。每句例句下面，系统标注了每个词的语法功能（主/谓/宾），并用颜色标记语序差异。她直观"看见"了不同语言的思维骨架。

---

## 3. 产品架构

### 3.1 系统架构图

```
+-------------------------------------------------------+
|                     用户表现层 (UI)                      |
|  [语系概览] [对比课堂] [词汇拆解] [单词本]              |
+----------+----------------------------+----------------+
           |                            |
+----------v----------+    +------------v----------------+
|   语言知识图谱引擎   |    |       AI 服务层             |
| - 语言包加载器       |    | - 翻译接口 (LLM API)       |
| - 多语对齐器         |    | - 词根/语法解析            |
| - 同源词查询         |    | - 逐词直译生成             |
+----------+----------+    +------------+----------------+
           |                            |
+----------v----------------------------v----------------+
|              数据层 (PostgreSQL + JSON数据包)           |
| [用户数据] [学习进度] [语言数据包(8种语言)] [同源词组]   |
+-------------------------------------------------------+
```

### 3.2 技术栈

| 层级 | 技术选型 | 说明 |
|:---|:---|:---|
| 框架 | Next.js 15 (App Router) | 全栈框架，SSR/SSG 支持 |
| 样式 | Tailwind CSS + Radix UI | 原子化CSS + 无障碍组件库 |
| 语言 | TypeScript | 全栈类型安全 |
| 数据库 | PostgreSQL | 结构化数据存储 |
| ORM | Prisma | 类型安全的数据库操作 |
| 状态管理 | Zustand | 轻量级客户端状态 |
| AI | Anthropic SDK / OpenAI SDK | LLM API 调用（Phase 2+，MVP 不使用） |
| 国际化 | next-intl | 应用界面多语言 |
| 可视化 | Three.js / R3F | 星图（Phase 2+） |
| 测试 | Vitest + Playwright | 单元测试 + E2E 测试 |
| 部署 | Vercel (MVP) / 自托管 (后期) | |

### 3.3 项目目录结构

```
babel-tower/
├── src/
│   ├── app/                       # Next.js App Router 页面
│   │   ├── layout.tsx             # 全局布局（含 i18n provider）
│   │   ├── page.tsx               # 首页（语系概览入口）
│   │   ├── explore/               # 语系探索页
│   │   │   └── [familyId]/
│   │   ├── classroom/             # 对比课堂
│   │   │   ├── page.tsx           # 场景选择
│   │   │   └── [sceneId]/         # 具体课程页
│   │   ├── wordbook/              # 单词本
│   │   │   └── page.tsx
│   │   └── api/                   # API Routes
│   │       ├── words/             # 词汇查询
│   │       └── progress/          # 学习进度
│   ├── components/
│   │   ├── language/              # 多语渲染组件
│   │   │   ├── MultiLangSentence.tsx   # 多语对照句子组件
│   │   │   ├── WordCard.tsx            # 词汇卡片（弹出层）
│   │   │   └── CognateHighlight.tsx    # 同源词高亮
│   │   ├── classroom/             # 课堂 UI 组件
│   │   │   ├── SceneCard.tsx
│   │   │   ├── SentenceRow.tsx
│   │   │   └── WordPopover.tsx
│   │   ├── wordbook/              # 单词本组件
│   │   └── ui/                    # 通用 UI 组件 (基于 Radix)
│   ├── lib/
│   │   ├── language-engine/       # 语言知识图谱引擎
│   │   │   ├── loader.ts          # 语言包加载器
│   │   │   ├── cognate.ts         # 同源词查询
│   │   │   ├── aligner.ts         # 多语对齐
│   │   │   └── types.ts           # 引擎类型定义
│   │   ├── ai/                    # AI 服务封装（Phase 2 预留）
│   │   │   ├── translator.ts
│   │   │   ├── analyzer.ts
│   │   │   └── prompts/
│   │   └── db/                    # 数据库层
│   │       └── queries/           # 数据查询函数
│   └── types/                     # 全局 TypeScript 类型
│       ├── language.ts            # 语言、语系类型
│       ├── lesson.ts              # 课程、场景类型
│       └── word.ts                # 词汇、同源词类型
├── data/
│   └── languages/                 # 语言数据包（插件化）
│       ├── _schema/               # 数据格式规范
│       ├── _shared/               # 跨语言共享数据
│       │   └── cognate-groups.json
│       ├── zh/                    # 中文
│       ├── ja/                    # 日语
│       ├── ko/                    # 韩语
│       ├── vi/                    # 越南语
│       ├── en/                    # 英语
│       ├── de/                    # 德语
│       ├── fr/                    # 法语
│       └── es/                    # 西班牙语
├── public/
│   └── audio/                     # 发音音频文件
├── prisma/
│   ├── schema.prisma              # Prisma Schema
│   └── migrations/                # 数据库迁移文件
├── docs/                          # 项目文档
├── tests/                         # 测试文件
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 4. 数据模型设计

### 4.1 语言知识图谱

这是整个系统最核心的基础设施。所有语言功能（对比课堂、词根追溯、同源词高亮）都建立在此之上。

#### 实体关系

```
LanguageFamily (语系)
  ├── id: string                    # 如 "sino-tibetan", "indo-european"
  ├── name: Record<string, string>  # 多语名称 {"zh": "汉藏语系", "en": "Sino-Tibetan"}
  ├── description: Record<string, string>
  └── LanguageGroup[]               # 下属语族

LanguageGroup (语族)
  ├── id: string                    # 如 "sinitic", "germanic", "romance"
  ├── familyId: string
  ├── name: Record<string, string>
  └── Language[]

Language (语言)
  ├── code: string                  # ISO 639-1 如 "zh", "ja", "en"
  ├── name: Record<string, string>  # 多语名称
  ├── nativeName: string            # 自称 "中文", "日本語", "English"
  ├── familyId: string
  ├── scripts: Script[]             # 书写系统
  ├── direction: "ltr" | "rtl"     # 文字方向
  ├── grammarProfile                # 语法特征摘要
  │   ├── wordOrder: "SVO" | "SOV" | "VSO" | ...
  │   ├── hasCaseSystem: boolean
  │   ├── hasGenderSystem: boolean
  │   └── tenseSystem: string
  └── phonology
      ├── consonants: string[]
      └── vowels: string[]

Word (词)
  ├── id: string
  ├── languageCode: string
  ├── writtenForms: WrittenForm[]   # 多文字系统
  │   ├── text: string              # 书写文本
  │   ├── script: string            # "latn", "hant", "hira", "cyrl"
  │   └── romanization: string      # 罗马化转写
  ├── pronunciation
  │   ├── ipa: string               # 国际音标
  │   └── audioUrl: string          # 发音音频
  ├── partOfSpeech: string[]        # ["noun", "verb"]
  ├── meanings: Meaning[]
  │   ├── gloss: Record<string, string>  # 各语言的简短释义
  │   └── definition: Record<string, string>
  ├── etymology
  │   ├── protoForms: Array<{       # 词源演化链（支持中间阶段）
  │   │   language: string          # 如 "PIE", "Proto-Germanic", "Old English"
  │   │   form: string              # 如 "*méh₂tēr", "*mōdēr", "mōdor"
  │   │ }>
  │   ├── cognateGroupId: string    # 同源词组 ID
  │   ├── relationType: "cognate" | "borrowed" | "uncertain"  # 关系类型
  │   └── notes: string
  └── frequency: number             # 使用频率排名

CognateGroup (同源词组)
  ├── id: string
  ├── protoForm: string             # 原始语形式
  ├── meaning: Record<string, string>  # 含义
  ├── words: Array<{languageCode, wordId, form}>  # 各语言对应词
  └── confidence: "cognate" | "borrowed" | "uncertain"  # 发生学同源 / 文化借用 / 存疑
```

#### 多语句子对齐模型（AlignmentGroup 方案）

采用 **对齐组（AlignmentGroup）** 替代逐词 alignmentIndex，更灵活、更健壮。

```typescript
// 句子级别数据
interface Sentence {
  id: string
  sceneId: string
  // 各语言的完整句子文本（用于直接展示）
  translations: Record<string, string>  // { "zh": "我吃饭了", "ja": "私はご飯を食べた" }
  // 对齐组（核心创新：跨语言的语义成分对齐）
  alignmentGroups: AlignmentGroup[]
  audioUrls: Record<string, string>
}

// 对齐组：同一语义成分在各语言中的对应表达
interface AlignmentGroup {
  groupId: number            // 组内唯一标识
  role: string               // 语法角色: "subject" | "object" | "verb" | "particle" | "auxiliary" | ...
  words: Record<string, {    // 各语言的对应词（支持缺省）
    text: string             // 原文词
    lemma?: string           // 词元（原形）
  }>
}

// 示例："我吃饭了" / "私はご飯を食べた" / "I ate rice"
// {
//   "groupId": 1, "role": "subject",
//   "words": { "zh": {"text":"我","lemma":"我"}, "ja": {"text":"私","lemma":"私"}, "en": {"text":"I","lemma":"I"} }
// },
// {
//   "groupId": 2, "role": "object",
//   "words": { "zh": {"text":"饭","lemma":"饭"}, "ja": {"text":"ご飯","lemma":"ご飯"}, "en": {"text":"rice","lemma":"rice"} }
// },
// {
//   "groupId": 3, "role": "verb",
//   "words": { "zh": {"text":"吃了","lemma":"吃"}, "ja": {"text":"食べた","lemma":"食べる"}, "en": {"text":"ate","lemma":"eat"} }
// },
// {
//   "groupId": 4, "role": "particle",
//   "words": { "ja": {"text":"は"} }  // 中文和英语无对应助词，缺省即可
// }
```

**AlignmentGroup 优势**：
- 支持某语言无对应词（缺省）—— 如日语的助词"は"在中文中没有对应
- 新增语言只需在 `words` 中添加对应条目，不影响现有对齐
- `role` 标签直接用于 UI 颜色编码，实现"语法功能地图"

```
Scene (场景)
  ├── id: string                    # "greetings", "ordering-food", ...
  ├── name: Record<string, string>  # 多语名称
  ├── description: Record<string, string>
  ├── icon: string                  # 场景图标
  ├── difficulty: "beginner" | "intermediate" | "advanced"
  └── sentences: Sentence[]
```

### 4.2 用户数据模型

```prisma
// prisma/schema.prisma

model User {
  id             String    @id @default(cuid())
  email          String?   @unique
  name           String?
  nativeLanguage String    // ISO 639-1
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt

  progress        UserProgress[]
  wordbook        WordbookEntry[]
  targetLanguages UserTargetLanguage[]
}

model UserTargetLanguage {
  id           String  @id @default(cuid())
  userId       String
  user         User    @relation(fields: [userId], references: [id])
  languageCode String  // ISO 639-1
  addedAt      DateTime @default(now())

  @@unique([userId, languageCode])
}

model UserProgress {
  id           String   @id @default(cuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id])
  sceneId      String   // 场景 ID
  languageCode String   // 目标语言
  completed    Boolean  @default(false)
  score        Int      @default(0)  // 0-100
  updatedAt    DateTime @updatedAt

  @@unique([userId, sceneId, languageCode])
}

model WordbookEntry {
  id           String    @id @default(cuid())
  userId       String
  user         User      @relation(fields: [userId], references: [id])
  wordId       String    // 语言包中的词 ID
  languageCode String
  note         String?   // 用户笔记
  mastery      Int       @default(0) // 0=new, 1=learning, 2=familiar, 3=mastered
  addedAt      DateTime  @default(now())
  reviewedAt   DateTime?

  @@unique([userId, wordId, languageCode])
}
```

---

## 5. 语言模块插件架构

### 5.1 设计原则

1. **自包含**：每个语言包是一个独立目录，包含该语言所有必要数据
2. **声明式**：通过 `manifest.json` 描述语言元信息和运行时依赖，系统自动加载
3. **可校验**：每个语言包必须通过 Schema 校验才能被系统加载（包括校验同源词指向的 wordId 是否存在）
4. **可扩展**：新语言只需添加目录和数据文件，无需修改代码
5. **依赖透明**：语言包的运行时依赖（如 `_shared` 同源词数据）在 `manifest.json` 中显式声明

### 5.2 语言包目录结构

```
data/languages/
├── _schema/                       # 数据格式校验 Schema
│   ├── manifest.schema.json       # manifest 格式规范
│   ├── word.schema.json           # 词汇数据格式规范
│   └── sentence.schema.json       # 句子数据格式规范
├── _shared/                       # 跨语言共享数据
│   ├── cognate-groups.json        # 同源词组
│   └── proto-forms.json           # 原始语形式
├── zh/                            # === 中文语言包 ===
│   ├── manifest.json              # 语言元信息（必填）
│   ├── words.json                 # 词汇数据（必填）
│   ├── sentences.json             # 例句数据（必填）
│   └── grammar.json               # 语法特征（可选，高级功能）
├── ja/                            # === 日语语言包 ===
│   ├── manifest.json
│   ├── words.json
│   ├── sentences.json
│   └── grammar.json
├── ...                            # 其他语言包同构
└── [lang]/                        # === 新语言模板 ===
    ├── manifest.json              # 复制此模板开始
    ├── words.json
    └── sentences.json
```

### 5.3 manifest.json 格式

```json
{
  "code": "ja",
  "version": "1.0.0",
  "name": {
    "zh": "日语",
    "en": "Japanese",
    "ja": "日本語"
  },
  "nativeName": "日本語",
  "familyId": "japonic",
  "groupId": "japanese",
  "scripts": [
    { "code": "hira", "name": "平假名" },
    { "code": "kata", "name": "片假名" },
    { "code": "kanji", "name": "汉字" },
    { "code": "romaji", "name": "罗马字" }
  ],
  "direction": "ltr",
  "grammarProfile": {
    "wordOrder": "SOV",
    "hasCaseSystem": true,
    "hasGenderSystem": false,
    "tenseSystem": "past/non-past",
    "politenessLevels": ["plain", "polite", "honorific"]
  },
  "stats": {
    "wordCount": 0,
    "sentenceCount": 0,
    "sceneCount": 0
  },
  "dependencies": ["_shared"]
}
```

### 5.4 同源词组格式

```json
[
  {
    "id": "cog-mother",
    "protoForm": "*méh₂tēr",
    "protoLanguage": "PIE",
    "meaning": { "zh": "母亲", "en": "mother" },
    "confidence": "cognate",
    "source": "AHD of Indo-European Roots (Watkins)",
    "words": [
      { "languageCode": "en", "wordId": "en-mother", "form": "mother" },
      { "languageCode": "de", "wordId": "de-mutter", "form": "Mutter" },
      { "languageCode": "fr", "wordId": "fr-mere", "form": "mère" },
      { "languageCode": "es", "wordId": "es-madre", "form": "madre" }
    ]
  },
  {
    "id": "cog-study",
    "protoForm": "學 (xué)",
    "protoLanguage": "Middle Chinese",
    "meaning": { "zh": "学习", "en": "study" },
    "confidence": "borrowed",
    "source": "Sino-Xenic vocabulary (汉字借词)",
    "words": [
      { "languageCode": "zh", "wordId": "zh-xue", "form": "学" },
      { "languageCode": "ja", "wordId": "ja-gaku", "form": "学 (がく)" },
      { "languageCode": "ko", "wordId": "ko-hak", "form": "학 (hak)" },
      { "languageCode": "vi", "wordId": "vi-hoc", "form": "học" }
    ]
  }
]
```

### 5.5 新增语言流程

```
1. 复制语言包模板目录
2. 编辑 manifest.json（语言元信息）
3. 填充 words.json（基础词汇）
4. 填充 sentences.json（例句 + 多语对齐）
5. 运行校验脚本: npm run validate-lang [lang-code]
6. 在 _shared/cognate-groups.json 中补充同源词关系
7. 合并到主分支
```

---

## 6. MVP 功能需求详述

### 6.1 语系概览页（简化版星图）

**路由**：`/` 和 `/explore/[familyId]`

**功能**：
- 首页展示两个语言群的卡片，并用标签区分其性质：
  - **`[文化圈]` 汉字文化圈**（中日韩越）— 因大量汉语借词，在词汇层面存在系统对应，标注"借词对应"关系
  - **`[语系]` 印欧语系**（英德法西）— 发生学同源关系，标注"同源词"关系
- 每张卡片展示：语言群名称、包含语言列表、关系性质说明、简短介绍
- 点击进入详情页，展示层级关系和各语言卡片
- 语言卡片展示：语言名（自称 + 母语名）、文字系统、一句话特色
- 用户可选择"设为母语"或"添加学习"

**设计风格**：深色背景 + 发光节点效果，暗示未来的"星空"愿景，但当前使用 2D 布局

**学术严谨性说明**：
- 日语、韩语的语系归属尚存学术争议（通常视为孤立语或归入阿尔泰语系假说），越南语属南亚语系
- 它们与汉语的关系是**文化借用**（汉字词 / Sino-Xenic vocabulary），而非发生学同源
- 产品中使用"汉字文化圈"而非"汉藏语系"来归类，以准确反映这种借词对应关系
- 在同源词展示中，汉字文化圈内的词汇对应标记为 `[汉字借词]`（confidence: `borrowed`），区别于印欧语系的 `[同源词]`（confidence: `cognate`）

### 6.2 对比课堂

**路由**：`/classroom` 和 `/classroom/[sceneId]`

**功能**：
- 场景选择页展示 10 个日常场景卡片：问候、自我介绍、点餐、购物、问路、家庭、时间、天气、兴趣爱好、告别
- 用户选择母语和目标语（**MVP 最多同时选择 2 种目标语言**，加母语共 3 列），保证 UI 清晰
- 每个场景包含 5-8 个例句
- 每个例句以多语对照表格展示，支持横滑和"聚焦模式"（只显示母语 + 1 种目标语切换）

```
| 中文 (母语)     | 日语              | 语法标注    |
|----------------|-------------------|------------|
| 你好           | こんにちは        | 问候语     |
| [高亮:同源词]  | [高亮:同源词]     |            |
```

- 每行可展开查看逐词对齐和语法功能标注
- 场景完成后标记进度

### 6.3 词汇拆解弹窗

**触发**：点击对比课堂中的任意单词

**功能**：
- **基本信息**：原文、罗马化转写、IPA 音标、发音播放
- **语法功能**：词性、在句子中的角色（主/谓/宾）
- **同源词**：若属于同源词组，展示其他语言中的对应词（如 "mother" → "Mutter" → "mère"）
- **词源追溯**：原始语形式（如 PIE 词根）
- **一键收藏**：添加到个人单词本

### 6.4 个人单词本

**路由**：`/wordbook`

**功能**：
- 按语言分组展示收藏的词汇
- 每个词条展示：原文、发音、释义、收藏时间
- 支持搜索和筛选
- 学习状态标记：新词 → 学习中 → 熟悉 → 掌握
- 统计数据：总词汇量、各语言词汇量、掌握率

---

## 7. AI 服务设计（Phase 2 预览）

> **MVP 决策**：MVP 阶段**完全不使用 AI 服务**，所有功能依赖预构建的静态语言数据包。
> 这确保了内容质量的确定性、零 API 成本、以及零延迟。
> AI 服务将在 Phase 2 随巴别鱼聊天室和阅读器上线时引入。
> 以下设计作为 Phase 2 的预规划，不在 MVP 中实现。

### 7.1 AI 职责边界（Phase 2）

| 功能 | AI 负责 | 静态数据负责 |
|:---|:---|:---|
| 基础翻译 | - | 预构建的句子翻译数据 |
| 词汇释义 | - | 预构建的词义数据 |
| 同源词关系 | - | 预构建的同源词组 |
| 逐词直译补充 | 是（补充未覆盖的词） | 已覆盖的词用静态数据 |
| 语法功能解析 | 是（补充复杂句式） | 基础句式用静态数据 |
| 用户自定义句子翻译 | 是（实时） | - |

**原则**：基础内容用静态数据保证质量和一致性，AI 负责补充和扩展。

### 7.2 AI 接口设计（Phase 2）

```typescript
// src/lib/ai/translator.ts
interface TranslationService {
  // 逐词直译（补充静态数据未覆盖的部分）
  wordByWordTranslate(
    sentence: string,
    fromLang: string,
    toLang: string
  ): Promise<AlignedWord[]>

  // 语法功能解析
  analyzeGrammar(
    sentence: string,
    language: string
  ): Promise<GrammarAnnotation>
}

// src/lib/ai/analyzer.ts
interface AnalysisService {
  // 词根解析（闪米特语等）
  analyzeRoot(word: string, language: string): Promise<RootAnalysis>

  // 自定义句子翻译 + 对齐
  translateAndAlign(
    sentence: string,
    fromLang: string,
    toLangs: string[]
  ): Promise<MultiLangTranslation>
}
```

### 7.3 Prompt 工程方向

- 翻译 Prompt 需要求 LLM 输出结构化 JSON（逐词对齐）
- 语法解析 Prompt 需指定输出格式（成分标注 + 语序标注）
- 所有 Prompt 需包含语言学术语上下文，确保输出质量

---

## 8. 内容制作方案

### 8.1 内容制作规范

#### 词汇选取标准
- **核心 200 词**：从 **Swadesh list**（斯瓦迪士核心词表）和 **Leipzig-Jakarta list** 选取，覆盖最基础的人体、自然、动作、数量等概念
- **场景补充 100 词**：根据 10 个日常场景需求补充高频场景词汇
- 选取原则：跨语言可比性强、文化中性、使用频率高

#### 例句制作标准
- 由母语者创作，遵循 **KISS 原则**（Keep It Simple, Standard）
- 每句控制在 5-10 词以内，避免复杂从句
- 每句必须能在所有 MVP 语言中自然表达（不可有某种语言无法自然表达的概念）
- 由**另一位母语者交叉校验**自然度和准确性

#### 同源词数据来源
- **印欧语系同源词**：引用已出版的词源词典
  - *The American Heritage Dictionary of Indo-European Roots* (Calvert Watkins)
  - *Etymological Dictionary of Proto-Indo-European* (Vladimir Orel)
- **汉字借词对应**：参考 *Sino-Xenic* 词汇研究文献
- 所有同源词数据在包中注明**来源和置信度**，避免原创臆断
- 置信度标注：
  - `cognate`：发生学同源（如英语 mother ↔ 德语 Mutter）
  - `borrowed`：文化借用（如日语 学問 ↔ 中文 学问）
  - `uncertain`：关系存疑

#### 审核流程
```
1. AI 辅助生成初版数据（基于开源词表和词典）
2. 语言学顾问审核词源和同源词关系准确性
3. 每种语言的母语者校验例句自然度
4. 交叉校验：语言 A 的母语者检查语言 B 翻译是否准确
5. 最终审核通过后入库
```

#### 人力需求（最低配置）
- 语言学顾问 × 1（历史语言学/对比语言学背景）
- 各语言母语者 × 2（创作 + 校验）
- AI 辅助工具作为生产力倍增器

1. **参考成熟语言学习网站**的内容框架和场景设计
2. **AI 辅助整理**：使用 LLM 生成初版多语对照数据
3. **人工审核**：语言学知识审核、母语者校对
4. **开源数据**：参考 Wiktionary、Ethnologue 等开源语言数据

### 8.2 MVP 内容规模

| 语言 | 词汇量目标 | 句子量目标 | 场景覆盖 |
|:---|:---|:---|:---|
| 中文 (zh) | 300 词 | 80 句 | 10 场景 |
| 日语 (ja) | 300 词 | 80 句 | 10 场景 |
| 韩语 (ko) | 300 词 | 80 句 | 10 场景 |
| 越南语 (vi) | 300 词 | 80 句 | 10 场景 |
| 英语 (en) | 300 词 | 80 句 | 10 场景 |
| 德语 (de) | 300 词 | 80 句 | 10 场景 |
| 法语 (fr) | 300 词 | 80 句 | 10 场景 |
| 西班牙语 (es) | 300 词 | 80 句 | 10 场景 |

**同源词组**目标：印欧语系同源词 50 组，汉字文化圈借词对应 30 组

---

## 9. 非功能需求

### 9.1 性能指标
- 页面首屏加载 < 2 秒
- 语言数据包加载 < 1 秒
- AI 辅助翻译响应 < 3 秒（Phase 2 引入时适用）
- 词汇弹窗交互延迟 < 200ms

### 9.2 国际化
- 应用界面首批支持：中文、英文、日文
- 所有语言数据本身天然支持多语

### 9.3 可访问性
- 支持键盘导航
- 符合 WCAG 2.1 AA 标准
- 正确处理 RTL（从右到左）文字（为阿拉伯语、希伯来语等预留）
- 词汇弹窗与导航支持焦点陷阱（focus trap）和 Esc 关闭，确保屏幕阅读器用户不会在弹窗和底层页面之间迷路

### 9.4 安全
- API Key 通过环境变量管理，不暴露到客户端
- 用户数据加密存储
- AI 调用需要速率限制

---

## 10. 实施路线图

### Phase 1: 基石 (MVP) — 本文档范围

**目标**：验证"对比学习"核心循环

**功能清单**：
- [x] 语系概览页（简化版，2D 卡片布局）
- [x] 对比课堂（10 场景 × 8 语言）
- [x] 词汇拆解弹窗（同源词 + 词源）
- [x] 个人单词本
- [x] 语言知识图谱基础数据模型
- [x] 语言模块插件架构
- [x] 8 种语言的数据包

**技术基建**：
- [x] Next.js 项目初始化 + TypeScript
- [x] PostgreSQL + Prisma 配置
- [x] Tailwind CSS + Radix UI 配置
- [x] 语言包加载器 + Schema 校验
- [x] AI 服务基础封装（Phase 2 预留接口，MVP 不实现）

**交付标准**：
- 用户能选择母语和目标语，浏览 10 个日常场景
- 每个场景能看到多语对照句子
- 点击任意单词能看到拆解信息和同源词
- 能收藏词汇到单词本

### Phase 2: 溯源与巴别鱼

**目标**：上线核心交流与词源模块，形成闭环

**功能清单**：
- 3D 语言星图（Three.js / React Three Fiber）
- 词根工厂（进化树 + 闪米特词根沙盘）
- 语法透镜（语序调色板 + 功能地图）
- 巴别鱼聊天室（一对一私聊，三行对照翻译）
- 巴别鱼阅读器 Beta
- 引入闪米特语群（阿拉伯语、希伯来语）

### Phase 3: 巴别时代

**目标**：社区共建与全球化

**功能清单**：
- 用户创建的语言星群与课程
- 巴别鱼聊天室多人群聊
- 全球巴别塔共建系统
- 语言数据贡献平台
- 全平台移动应用（React Native / PWA）

---

## 11. 风险与备注

### 11.1 法务
- "巴别鱼"名称创意来源于道格拉斯·亚当斯的《银河系漫游指南》，作为内部代号与致敬设定，商业发布前需就正式名进行法务评估

### 11.2 语言精确性
- AI 翻译及词源解析可能出现谬误
- 构建"学者 + 用户"双层纠错机制
- 所有语言数据标注"置信度"（cognate/borrowed/uncertain）

### 11.3 内容版权
- 参考成熟网站内容需注意版权合规
- 优先使用开源语言数据（Wiktionary、Ethnologue）

---

*这份文档，就是这座数字高塔的蓝图。MVP 是第一块基石——验证"对比学习"的核心体验，让用户第一次感受到"原来如此简单"的顿悟时刻。*
