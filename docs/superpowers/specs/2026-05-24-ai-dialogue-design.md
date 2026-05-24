# AI Dialogue Skill Design Specification

## Overview

**ai-dialogue** is a skill that enables AI agents to have deep, exploratory dialogues with web-based AIs (Doubao, ChatGPT, DeepSeek, etc.) or between subagents. The dialogue is not casual conversation — it's structured exploration based on first principles, using proven thinking frameworks.

**Core principle:** Facilitate meaningful intellectual exploration through structured AI-to-AI dialogue, generating insights that neither participant would reach alone.

## Goals

1. Enable Agent to have exploratory dialogues with web-based AIs
2. Support multiple dialogue modes (1v1 external AI, subagent debate, multi-AI discussion)
3. Provide a library of exploration frameworks (First Principles, Socratic, 5Why, Devil's Advocate)
4. Generate automatic summary reports after dialogue completion
5. Support cross-platform usage (Claude Code, Codex, Claw)
6. Start with Doubao (豆包), expand to other platforms later

## Non-Goals

- Casual everyday conversation
- Real-time streaming of dialogue to user
- Supporting every AI platform in v1
- Replacing existing web-access skill functionality

---

## Architecture

### Component Overview

```
┌─────────────────────────────────────────────────┐
│                    User Command                  │
│         /ai-dialogue 'topic' or natural language │
└──────────────────────┬──────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────┐
│              SKILL.md (Orchestration)            │
│  ┌─────────────┐  ┌──────────┐  ┌────────────┐ │
│  │ Intent Parse │→│ Mode Sel │→│ Identity +  │ │
│  │              │  │          │  │ Framework   │ │
│  └─────────────┘  └──────────┘  └────────────┘ │
│         │              │              │          │
│         ▼              ▼              ▼          │
│  ┌─────────────────────────────────────────────┐│
│  │           Dialogue Engine                    ││
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ││
│  │  │  Send    │→│  Wait    │→│ Analyze  │  ││
│  │  │  Message │  │  Reply   │  │ Response │  ││
│  │  └──────────┘  └──────────┘  └──────────┘  ││
│  │       ↑                           │          ││
│  │       └───────── Loop ────────────┘          ││
│  └─────────────────────────────────────────────┘│
│                      │                           │
│                      ▼                           │
│  ┌─────────────────────────────────────────────┐│
│  │           Report Generation                  ││
│  └─────────────────────────────────────────────┘│
└──────────────────────┬──────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Browser Auto │ │ Subagent Mode│ │ Frameworks   │
│ (scripts/)   │ │ (Agent Tool) │ │ (frameworks/)│
└──────────────┘ └──────────────┘ └──────────────┘
```

### Directory Structure

```
ai-dialogue/
├── SKILL.md                    # Main skill file (orchestration logic)
├── scripts/
│   ├── browser-ops.mjs         # CDP browser operations
│   ├── dialogue-loop.mjs       # Dialogue loop management
│   └── report-gen.mjs          # Report generation
├── frameworks/
│   ├── first-principles.md     # First Principles Analysis
│   ├── socratic.md             # Socratic Questioning
│   ├── 5why.md                 # 5 Why Deep Dive
│   └── devils-advocate.md      # Devil's Advocate / Reverse Thinking
├── platforms/
│   ├── doubao.md               # Doubao site experience
│   ├── chatgpt.md              # ChatGPT site experience (future)
│   └── deepseek.md             # DeepSeek site experience (future)
└── adapters/
    ├── claude-code.md          # Claude Code platform adapter
    ├── codex.md                # Codex platform adapter (future)
    └── claw.md                 # Claw platform adapter (future)
```

---

## Dialogue Modes

### Mode 1: Agent ↔ External AI (1v1)

```
Agent (Claude/Codex)  ←→  Browser  ←→  External AI (Doubao/ChatGPT)
```

**Flow:**
1. Agent opens target AI website via CDP
2. Agent constructs message (based on exploration framework) → inputs to dialogue box → sends
3. Waits for AI reply → reads reply content
4. Agent analyzes reply, constructs next question
5. Loop until intelligent ending or max rounds reached

**Use case:** Deep exploration of a topic, leveraging external AI's knowledge and perspective

### Mode 2: Subagent Debate

```
Subagent A (Pro)  ←→  Main Agent (Moderator)  ←→  Subagent B (Con)
```

**Flow:**
1. Main Agent creates two subagents, assigns roles (pro/con)
2. Main Agent proposes debate topic
3. Pro subagent speaks → Main Agent forwards to con
4. Con subagent responds → Main Agent forwards to pro
5. Main Agent analyzes dialogue quality, guides deeper when needed
6. Loop until topic is fully explored

**Use case:** Multi-angle analysis, discovering blind spots

### Mode 3: Multi-AI Discussion (Extension)

```
Agent (Orchestrator)  ←→  External AI A (Doubao)
                      ←→  External AI B (ChatGPT)
                      ←→  Subagent C (Local)
```

**Flow:** Combination of Mode 1 and Mode 2, Agent acts as moderator coordinating multiple speakers

**Use case:** Complex topics requiring multiple perspectives

### Mode Selection Logic

- User specifies `/ai-dialogue --mode debate 'topic'` → Mode 2
- User specifies `/ai-dialogue --ai doubao 'topic'` → Mode 1
- User natural language → Agent determines based on context

---

## Identity System

### Default Identities

| Mode | Role | Description |
|------|------|-------------|
| Mode 1 (Agent ↔ External AI) | Explorer | Curious, deep, first-principles based questioner |
| Mode 2 (Pro subagent) | Constructive Thinker | Builds arguments, finds possibilities |
| Mode 2 (Con subagent) | Critical Analyst | Finds flaws, challenges assumptions |

### Custom Identities

```bash
/ai-dialogue --persona "You are a quantum physicist, analyze problems from physics perspective" 'nature of consciousness'
```

**Identity Definition Elements:**
- `role` — Role (e.g., physicist, philosopher, engineer)
- `perspective` — Perspective (e.g., first principles, systems thinking, empiricism)
- `style` — Dialogue style (e.g., Socratic questioning, direct challenge, guided discovery)
- `constraints` — Constraints (e.g., only known facts, avoid assumptions, must give examples)

**Identity Injection:**
- External AI mode: Identity reflected in Agent's constructed messages
- Subagent mode: Identity as subagent's system prompt

---

## Exploration Frameworks

### Framework Structure

Each framework is an independent `.md` file defining:
1. **Core Method** — What this framework is and how to use it
2. **Question Templates** — Ready-to-use question patterns
3. **Judgment Criteria** — When to deepen, when to shift, when to end
4. **Combination Suggestions** — How to pair with other frameworks

### Four Core Frameworks

#### 1. First Principles Analysis (`first-principles.md`)

**Core:** Start from the most basic facts, strip all assumptions, reconstruct understanding

**Question Templates:**
- "What do we know for certain about X?"
- "If thinking from scratch, what's the first step?"
- "What assumptions does this conclusion depend on? Do they hold?"
- "Is there a more fundamental principle that explains this phenomenon?"

**Judgment Criteria:**
- When "everyone says so" appears → Challenge consensus
- When "it's always been this way" appears → Ask why
- When reaching indivisible basic facts → Complete

#### 2. Socratic Questioning (`socratic.md`)

**Core:** Guide through continuous questioning to reveal logical flaws

**Question Templates:**
- "What exactly do you mean by X?"
- "How do you know this is correct?"
- "Are there counterexamples?"
- "If X holds, shouldn't Y also hold?"
- "Do your premises support your conclusion?"

**Judgment Criteria:**
- When contradictions emerge → Deep dive into contradiction
- When uncertainty admitted → Explore boundaries of uncertainty
- When logical chain is complete → Move to next topic

#### 3. 5 Why Deep Dive (`5why.md`)

**Core:** Continuously ask "why" to reach root cause

**Question Templates:**
- "Why does this happen?"
- "What caused this cause?"
- "What's the reason behind this reason?"
- "If this cause didn't exist, would the problem still occur?"

**Judgment Criteria:**
- Each round follows same causal chain
- Stop when reaching uncontrollable external factors
- Branch when discovering multiple parallel causes

#### 4. Devil's Advocate (`devils-advocate.md`)

**Core:** Deliberately think from opposite side, discover blind spots and limitations

**Question Templates:**
- "What if this view is completely wrong?"
- "What would opponents say?"
- "What evidence could overturn this conclusion?"
- "Where is this plan most likely to fail?"
- "Are there overlooked alternatives?"

**Judgment Criteria:**
- When strong counterarguments found → Deep analysis
- When counterarguments reasonably addressed → Shift to next blind spot
- When all major objections handled → Complete

### Framework Usage

**Single framework:**
```bash
/ai-dialogue --framework first-principles 'future of quantum computing'
```

**Multiple frameworks:**
```bash
/ai-dialogue --frameworks "first-principles,socratic" 'nature of consciousness'
```

**Auto-selection:**
```bash
/ai-dialogue 'is this plan feasible'  # Agent auto-selects appropriate framework
```

---

## Browser Automation Layer

### Technical Approach

Leverage web-access skill's CDP capabilities:

```bash
# Reuse web-access CDP Proxy
node "${WEB_ACCESS_SKILL_DIR}/scripts/check-deps.mjs"

# Use CDP API to operate browser
curl -s -X POST --data-raw 'https://www.doubao.com' http://localhost:3456/new
curl -s -X POST "http://localhost:3456/eval?target=ID" -d '...'
curl -s -X POST "http://localhost:3456/click?target=ID" -d '.send-button'
```

### Dialogue Loop Script (`scripts/dialogue-loop.mjs`)

**Responsibilities:**
1. Open target AI website
2. Locate input box and send button
3. Send message
4. Wait for and read reply
5. Return reply content to Agent

**Interface:**
```javascript
// Initialize browser session
await initSession(platform: 'doubao' | 'chatgpt' | ...)

// Send message and get reply
const reply = await sendMessage(message: string)

// Close session
await closeSession()
```

### Platform Adaptation (`platforms/`)

Each platform has an experience file recording:
- URL structure
- Input box selector
- Send button selector
- Reply area selector
- Wait strategy (streaming vs one-time)
- Known pitfalls

### Intelligent Wait Strategy

```
Send message
  │
  ▼
Detect "typing" indicator
  │
  ├─ Exists → Wait for disappearance
  │
  ▼
Detect reply content changes
  │
  ├─ Still changing → Continue waiting (500ms polling)
  │
  ▼
Reply stable → Extract content
  │
  ▼
Return to Agent
```

---

## Context Management

### Layered Context

**Layer 1: Core Context (Always Retained)**
- Dialogue topic
- Exploration framework
- Identity settings
- Key findings summary

**Layer 2: Recent Context (Sliding Window)**
- Last 3-5 rounds of complete dialogue
- Current exploration direction

**Layer 3: Historical Summary (Load on Demand)**
- Compressed summary of earlier dialogue
- Explored directions and conclusions
- Rejected hypotheses

### Context Compression Strategy

- Agent performs compression every 5 rounds (not script)
- Agent analyzes early dialogue rounds and generates structured summary
- Retain key insights, conclusions, rejected hypotheses
- Lose specific dialogue details, keep directional information
- Compression prompt: "Summarize rounds 1-N, preserving: key findings, rejected hypotheses, exploration direction changes"

---

## Intelligent Ending

### Ending Signals

1. **Convergence Signal** — AI starts repeating previous views, no new insights
2. **Completion Signal** — All dimensions of exploration framework covered
3. **Saturation Signal** — 3 consecutive rounds with no substantial new information

### Judgment Logic

```
After each dialogue round:
  1. Extract key information from this round
  2. Compare with historical summary
  3. Calculate "new information" score (0-10 scale)
  4. If 3 consecutive rounds score < 3 → Trigger ending

Score criteria:
  - 0-2: Repetitive or irrelevant content
  - 3-5: Minor variations on known points
  - 6-8: New perspectives or deeper insights
  - 9-10: Breakthrough insights or paradigm shifts

Also check:
  - Max rounds reached → Force end
  - User manual intervention → Respect user
```

### Max Round Limit

- Default: 20 rounds
- User customizable: `/ai-dialogue --max-rounds 50 'topic'`
- Force end at max rounds even if dialogue not saturated

---

## Report Generation

### Report Structure

```markdown
# Exploration Report: [Topic]

## Basic Information
- Dialogue Mode: Agent ↔ Doubao
- Exploration Framework: First Principles + Socratic Questioning
- Dialogue Rounds: 15 rounds
- Duration: ~25 minutes

## Core Findings
1. [Finding 1]
2. [Finding 2]
3. [Finding 3]

## Key Insights
- [Insight 1]
- [Insight 2]

## Verified Hypotheses
- [Hypothesis 1] → Confirmed
- [Hypothesis 2] → Partially confirmed

## Rejected Hypotheses
- [Hypothesis 3] → Overturned, reason: ...

## Unexplored Directions
- [Direction 1] — Worth further exploration
- [Direction 2] — May have new perspective

## Dialogue Summary
[Compressed dialogue history, preserving key turning points]
```

---

## Error Handling

### Browser Operation Errors

**Common Errors:**
1. Page load failure — Network issues, platform maintenance
2. Element location failure — Platform UI update
3. Reply timeout — AI response slow or stuck
4. Login state lost — Need re-login

**Handling Strategy:**
```
Error occurs
  │
  ├─ Retryable (network, timeout) → Wait + retry (max 3 times)
  │
  ├─ Needs user intervention (login lost) → Notify user + pause
  │
  ├─ Unrecoverable (platform unavailable) → Log error + generate partial report
  │
  └─ Unknown error → Log details + suggest user check
```

### Dialogue Quality Assurance

**Problem:** External AI may give low-quality replies (repetitive, irrelevant, refusal)

**Detection Signals:**
- Reply too short (< 50 chars) with no substance
- Reply contains no keywords from the question or topic
- Reply is standard refusal template (e.g., "I can't help with that")
- Multiple rounds with >80% similar content (Agent judges semantic similarity)

**Response Strategy:**
```
Low quality reply detected
  │
  ├─ 1st time → Rephrase question, different angle
  │
  ├─ 2nd time → Explicitly tell AI what you want
  │
  ├─ 3rd time → Switch exploration framework
  │
  └─ 3 consecutive failures → Log issue + skip this direction
```

### Subagent Mode Boundaries

**Problem:** Subagents may break character or dialogue may go out of control

**Safeguards:**
- Check subagent maintains role after each round
- Set per-round max token limit to prevent over-speaking
- Main Agent has right to intervene and guide direction at any time
- When dialogue drifts off-topic, Main Agent resets direction

### User Interruption Handling

**Supported Interruptions:**
- User sends new message → Pause dialogue, process user instruction
- User presses Ctrl+C → Graceful exit, generate partial report
- User requests direction change → Adjust exploration framework, continue dialogue

---

## Cross-Platform Support

### Platform Abstraction Layer

**Core idea:** SKILL.md defines workflow logic, doesn't depend on any platform's tools. Platform adaptation layer maps to specific tools.

**Supported Agent Platforms:**

| Platform | Browser Ops | Subagent Creation | Trigger Method |
|----------|------------|-------------------|----------------|
| Claude Code | web-access skill CDP | Agent tool | Skill tool + natural language |
| Codex | Similar CDP or Playwright | Built-in agent mechanism | Similar skill mechanism |
| Claw | TBD | TBD | TBD |

### Platform Adaptation Files

**`adapters/claude-code.md`:**
```markdown
## Claude Code Adapter

### Browser Operations
Use web-access skill's CDP capabilities:
- Check deps: node "${WEB_ACCESS_SKILL_DIR}/scripts/check-deps.mjs"
- Create tab: curl -s -X POST --data-raw 'URL' http://localhost:3456/new
- Execute JS: curl -s -X POST "http://localhost:3456/eval?target=ID" -d '...'

### Subagent Creation
Use Agent tool:
- Agent({ prompt: '...', subagent_type: 'general-purpose' })

### Trigger Methods
- Skill tool: Skill({ skill: 'ai-dialogue', args: '...' })
- Natural language: Agent auto-recognizes intent
```

---

## Trigger Methods

### Slash Command

```bash
# Basic usage
/ai-dialogue 'topic'

# With options
/ai-dialogue --ai doubao --framework first-principles --max-rounds 30 'topic'

# Debate mode
/ai-dialogue --mode debate --frameworks "first-principles,devils-advocate" 'topic'

# Custom identity
/ai-dialogue --persona "You are a philosopher" --ai chatgpt 'meaning of life'
```

### Natural Language

User describes intent in natural language, Agent automatically recognizes and invokes skill:

- "Have a deep conversation with Doubao about quantum computing"
- "Debate whether AI will replace programmers"
- "Explore the nature of consciousness using first principles with ChatGPT"

---

## Future Extensions

### Phase 2 (After v1)
- Support ChatGPT, DeepSeek, Kimi, etc.
- Custom framework creation
- Dialogue templates for common scenarios
- Multi-round report comparison

### Phase 3 (Long-term)
- Real-time dialogue monitoring UI
- Dialogue replay and analysis
- Community-shared frameworks and templates
- Integration with knowledge management systems
