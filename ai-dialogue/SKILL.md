---
name: ai-dialogue
description: Use when user wants AI agents to collaborate directly with other AIs or tools — searching, integrating information, completing tasks through multi-agent dialogue. Triggers on: dialogue, talk to AI, ask Doubao/ChatGPT, collaborate with, delegate to, multi-agent, tool-to-tool.
---

# AI Dialogue

Enable direct tool-to-tool dialogue for any task. Agents communicate with web-based AIs (Doubao, ChatGPT, DeepSeek) or between subagents to search, integrate, and accomplish goals — not limited to philosophical exploration.

## Core Concept

**This is about giving AI agents the ability to talk to other AIs directly.**

The dialogue is task-driven and open-ended:
- "Search for X and summarize findings"
- "Ask Doubao about Y, then cross-reference with our data"
- "Have two agents debate the best approach for Z"
- "Collaborate with ChatGPT to draft a solution"

## When to Use

- User wants to ask another AI for information or opinion
- User wants multiple AIs to collaborate on a task
- User wants to search/verify/aggregate information across AI sources
- User wants to delegate part of a task to an external AI
- User wants structured debate or multi-perspective analysis
- User mentions talking to Doubao, ChatGPT, DeepSeek, or similar

## Quick Start

```
/ai-dialogue 'research topic X'                           # Agent talks to default AI
/ai-dialogue --ai doubao 'summarize latest AI papers'     # Task-oriented with specific AI
/ai-dialogue --mode debate 'best approach for Y'          # Two agents debate
/ai-dialogue --ai chatgpt 'verify this analysis'          # Cross-reference with another AI
```

## Workflow

### Step 1: Parse Intent

Extract from user input:
- **Goal** — What to accomplish (search, verify, debate, collaborate, explore)
- **Mode** — `external-ai` (default), `subagent-debate`, or `multi-ai`
- **Platform** — `doubao` (default), `chatgpt`, `deepseek`, etc.
- **Task type** — `search`, `verify`, `integrate`, `debate`, `explore`, `custom`
- **Framework** — Optional. `first-principles`, `socratic`, `5why`, `devils-advocate`, or `none`
- **Identity** — Custom persona or default
- **Max rounds** — Default 10 for tasks, 20 for exploration

### Step 2: Determine Task Strategy

Based on task type, adapt the dialogue approach:

| Task Type | Strategy |
|-----------|----------|
| `search` | Ask AI to find information, follow up on leads, compile results |
| `verify` | Present claim, ask for evidence/counter-evidence, cross-reference |
| `integrate` | Feed information from multiple sources, ask AI to synthesize |
| `debate` | Two agents argue different positions, moderator synthesizes |
| `explore` | Open-ended investigation, optionally use exploration frameworks |
| `custom` | User-defined dialogue pattern |

**Frameworks are optional tools**, not defaults. Use them when they add value:
- Deep investigation → `first-principles` or `5why`
- Multi-perspective analysis → `socratic` or `devils-advocate`
- Task completion → no framework needed

### Step 3: Load Platform Experience

For external-ai mode, read `platforms/{platform}.md` to get:
- Selectors for input, send button, reply area
- Wait strategy
- Known pitfalls

### Step 4: Initialize Dialogue

**External AI mode:**
1. Check web-access skill availability
2. Open platform URL in new browser tab
3. Verify page loaded (input element exists)

**Subagent mode:**
1. Define agent roles based on task
2. Prepare initial context/information

### Step 5: Run Dialogue Loop

For each round (up to max rounds):

**External AI mode:**
1. Construct message based on task strategy + context
2. Send message via `scripts/dialogue-loop.mjs send`
3. Receive reply
4. Evaluate: does this advance the goal?
5. Update context, adjust next message
6. Check ending conditions

**Subagent mode:**
1. Present task/context to agent
2. Receive response
3. Evaluate progress toward goal
4. Forward relevant information to other agent
5. Check ending conditions

### Step 6: Context Management

Every 5 rounds, compress early dialogue:
- Summarize progress toward goal
- Preserve: findings, decisions, key information
- Lose: redundant details, failed attempts

Maintain three layers:
1. **Core** (always present): goal, task type, key findings so far
2. **Recent** (sliding window): last 3-5 full rounds
3. **Historical** (compressed): summary of earlier progress

### Step 7: Ending Conditions

Check after each round:
- **Goal achieved:** Task objective met → end
- **Saturation:** 3 consecutive rounds with no progress → end
- **Max rounds:** Reached limit → force end
- **User interrupt:** New user message → pause and handle

### Step 8: Generate Output

Based on task type, produce appropriate output:

| Task Type | Output |
|-----------|--------|
| `search` | Compiled findings with sources |
| `verify` | Verification report (confirmed/disputed/uncertain) |
| `integrate` | Synthesized summary from multiple sources |
| `debate` | Debate summary with arguments from both sides |
| `explore` | Exploration report with findings and insights |
| `custom` | User-defined format |

Use `scripts/report-gen.mjs` or generate directly.

## Error Handling

**Browser errors:**
- Retryable (network/timeout) → wait + retry 3x
- Login required → notify user, pause
- Unrecoverable → generate partial output

**Low-quality replies:**
- 1st time → rephrase, be more specific
- 2nd time → provide more context/constraints
- 3rd time → try different approach
- 3 failures → report issue, continue with available info

**Subagent errors:**
- Role break → redirect with role reminder
- Off-topic → reset with clearer instructions
- Over-speaking → enforce token limit

## File References

| File | When to Load |
|------|-------------|
| `frameworks/*.md` | Optional: when exploration framework adds value |
| `platforms/*.md` | Step 3: when using external-ai mode |
| `adapters/*.md` | Step 4: for platform-specific operations |
| `scripts/browser-ops.mjs` | Step 4-5: for browser automation |
| `scripts/dialogue-loop.mjs` | Step 5: for send-wait-receive cycle |
| `scripts/report-gen.mjs` | Step 8: for output generation |
