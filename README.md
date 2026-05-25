# AI Dialogue — Tool-to-Tool Direct Communication for AI Agents

[English](#english) | [中文](#中文)

---

## English

### What is this?

**AI Dialogue** is a skill that enables AI agents (Claude, Codex, etc.) to **talk directly to other AIs** — web-based assistants like Doubao (豆包), ChatGPT, DeepSeek, Kimi, and more. It's not about casual chat. It's about giving your AI agent the ability to **search, verify, integrate, and collaborate** with external AI tools to get work done.

### Why?

AI agents are powerful, but they're isolated. They can't:
- Ask Doubao for the latest information
- Cross-reference findings with ChatGPT
- Have two AI perspectives debate a problem
- Delegate research to a specialized AI

**AI Dialogue bridges that gap.** Your agent can now reach out to other AIs as tools — searching, verifying, integrating information, and completing tasks through direct multi-agent communication.

### Use Cases

| Scenario | What Happens |
|----------|-------------|
| **Research** | "Ask Doubao about quantum computing advances, then summarize" |
| **Verification** | "Cross-check this analysis with ChatGPT" |
| **Multi-perspective** | "Have two agents debate the best architecture for our system" |
| **Information integration** | "Combine insights from Doubao and DeepSeek on this topic" |
| **Task delegation** | "Ask another AI to draft a solution, then we'll refine it" |
| **Deep exploration** | "Use first-principles to investigate consciousness with an AI" |

### Features

- **Multiple dialogue modes**: 1v1 with external AI, subagent debate, multi-AI collaboration
- **Task-driven**: Search, verify, integrate, debate, explore — any task
- **Optional exploration frameworks**: First Principles, Socratic, 5Why, Devil's Advocate
- **Cross-platform**: Works with Claude Code, Codex, and similar agent tools
- **Browser automation**: Talks to web-based AIs through their UI (CDP)
- **Auto-generated reports**: Structured output after each dialogue session
- **Extensible**: Add new AI platforms by creating experience files

### Supported AI Platforms

| Platform | Status |
|----------|--------|
| Doubao (豆包) | Supported |
| ChatGPT | Config ready |
| DeepSeek | Config ready |
| Kimi | Coming soon |
| Claude.ai | Coming soon |

### How It Works

```
User: "Research the latest AI safety papers and summarize key findings"
  │
  ▼
Agent (Claude/Codex)
  │
  ├─ Opens Doubao in browser via CDP
  ├─ Asks Doubao to search for AI safety papers
  ├─ Reads the response
  ├─ Follows up with deeper questions
  ├─ Compiles findings
  │
  ▼
Output: Structured summary with key findings
```

### Installation

**For Claude Code:**
```bash
# Clone into your skills directory
git clone https://github.com/gyaoshi/dialogue-skill.git ~/.claude/skills/ai-dialogue

# Or copy the ai-dialogue folder
cp -r ai-dialogue ~/.claude/skills/
```

**Requirements:**
- [web-access](https://github.com/eze-is/web-access) skill installed (for browser automation)
- Node.js 22+
- Chrome/Edge with remote debugging enabled

### Quick Start

```
# Talk to Doubao about a topic
/ai-dialogue --ai doubao 'latest developments in AI agents'

# Two agents debate an approach
/ai-dialogue --mode debate 'microservices vs monolith for our startup'

# Cross-reference with ChatGPT
/ai-dialogue --ai chatgpt 'verify this technical analysis'

# Deep exploration with a framework
/ai-dialogue --framework first-principles 'what makes a good API design'
```

### Architecture

```
ai-dialogue/
├── SKILL.md                    # Orchestration logic
├── scripts/
│   ├── browser-ops.mjs         # CDP browser operations
│   ├── dialogue-loop.mjs       # Dialogue loop management
│   └── report-gen.mjs          # Report generation
├── frameworks/
│   ├── first-principles.md     # First Principles Analysis
│   ├── socratic.md             # Socratic Questioning
│   ├── 5why.md                 # 5 Why Deep Dive
│   └── devils-advocate.md      # Devil's Advocate
├── platforms/
│   └── doubao.md               # Doubao site experience
└── adapters/
    └── claude-code.md          # Claude Code adapter
```

### Adding New Platforms

To add support for a new AI platform, create a file in `platforms/`:

```markdown
---
domain: example.com
updated: 2026-05-24
---

## Platform Characteristics
- URL structure
- Input/output selectors
- Wait strategy

## Effective Patterns
- How to send messages
- How to detect reply completion

## Known Pitfalls
- Rate limits, login requirements, etc.
```

### Contributing

Contributions welcome! Areas that need help:
- More platform experience files (ChatGPT, DeepSeek, Kimi, etc.)
- Better selector detection for UI changes
- New exploration frameworks
- Platform adapters for Codex, Claw, etc.

### License

MIT

---

## 中文

### 这是什么？

**AI Dialogue** 是一个 skill，让 AI Agent（Claude、Codex 等）能够**直接与其他 AI 对话** — 包括豆包、ChatGPT、DeepSeek、Kimi 等网页 AI。不是闲聊，而是让 AI Agent 能够**搜索、验证、整合信息、协作完成任务**。

### 为什么需要？

AI Agent 很强大，但它们是孤立的。它们不能：
- 向豆包询问最新信息
- 与 ChatGPT 交叉验证发现
- 让两个 AI 视角辩论一个问题
- 将研究任务委托给专业 AI

**AI Dialogue 弥合了这个鸿沟。** 你的 Agent 现在可以将其他 AI 作为工具使用 — 搜索、验证、整合信息，通过直接的多 Agent 通信完成任务。

### 使用场景

| 场景 | 发生什么 |
|------|---------|
| **研究** | "问豆包关于量子计算的最新进展，然后总结" |
| **验证** | "与 ChatGPT 交叉检查这个分析" |
| **多视角** | "让两个 Agent 辩论最佳系统架构" |
| **信息整合** | "综合豆包和 DeepSeek 对这个话题的见解" |
| **任务委托** | "让另一个 AI 起草方案，然后我们优化" |
| **深度探索** | "用第一性原理与 AI 探讨意识的本质" |

### 安装

```bash
git clone https://github.com/gyaoshi/dialogue-skill.git ~/.claude/skills/ai-dialogue
```

### 快速开始

```
/ai-dialogue --ai doubao 'AI Agent 的最新发展'
/ai-dialogue --mode debate '微服务 vs 单体架构'
/ai-dialogue --ai chatgpt '验证这个技术分析'
```

---

**Keywords**: AI dialogue, multi-agent, AI-to-AI, tool communication, agent collaboration, Doubao, 豆包, ChatGPT, DeepSeek, Claude Code skill, browser automation, CDP, first principles, Socratic questioning, research automation, information integration, cross-platform AI
