---
name: ai-dialogue
description: Use when user wants AI-to-AI dialogue, debate, or deep exploration with web-based AIs or subagents. Triggers on keywords like dialogue, debate, discuss with AI, explore topic, talk to Doubao/ChatGPT.
---

# AI Dialogue

Enable deep, exploratory dialogues with web-based AIs (Doubao, ChatGPT, DeepSeek) or between subagents. Not casual chat — structured intellectual exploration using proven thinking frameworks.

## When to Use

- User asks to "discuss", "debate", "explore" a topic with an AI
- User mentions talking to Doubao, ChatGPT, DeepSeek, or similar
- User wants multi-perspective analysis through AI dialogue
- User wants to use frameworks like first principles, Socratic questioning, 5Why, or devil's advocate

## Quick Start

```
/ai-dialogue 'topic'                          # Default: auto-select framework, agent explores
/ai-dialogue --ai doubao 'topic'              # Talk to Doubao
/ai-dialogue --mode debate 'topic'            # Subagent debate
/ai-dialogue --framework first-principles 'topic'  # Specific framework
```

## Workflow

### Step 1: Parse Intent

Extract from user input:
- **Topic** — What to explore
- **Mode** — `external-ai` (default), `subagent-debate`, or `multi-ai`
- **Platform** — `doubao` (default), `chatgpt`, `deepseek`, etc.
- **Framework** — `first-principles`, `socratic`, `5why`, `devils-advocate`, or `auto`
- **Identity** — Custom persona or default
- **Max rounds** — Default 20

### Step 2: Load Framework

Read the appropriate framework file from `frameworks/`:
- `frameworks/first-principles.md`
- `frameworks/socratic.md`
- `frameworks/5why.md`
- `frameworks/devils-advocate.md`

If `auto`, select based on topic:
- Factual/technical → first-principles
- Philosophical/ethical → socratic
- Problem investigation → 5why
- Plan evaluation → devils-advocate

Multiple frameworks: load all specified, use them in sequence.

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

**Subagent debate mode:**
1. Define pro/subagent A identity
2. Define con/subagent B identity
3. Prepare the debate topic

### Step 5: Run Dialogue Loop

For each round (up to max rounds):

**External AI mode:**
1. Construct message using framework + identity + context
2. Send message via `scripts/dialogue-loop.mjs send`
3. Receive reply
4. Analyze reply quality (see Quality Checks)
5. Update context
6. Check ending conditions

**Subagent debate mode:**
1. Send current argument to opposing subagent
2. Receive response
3. Analyze response quality
4. Forward to other side
5. Update context
6. Check ending conditions

### Step 6: Context Management

Every 5 rounds, compress early dialogue:
- Summarize rounds 1-N into key findings
- Preserve: findings, rejected hypotheses, direction changes
- Lose: specific phrasing, redundant details

Maintain three layers:
1. **Core** (always present): topic, framework, identity, key findings
2. **Recent** (sliding window): last 3-5 full rounds
3. **Historical** (compressed): summary of earlier rounds

### Step 7: Ending Conditions

Check after each round:
- **Saturation:** 3 consecutive rounds scoring < 3/10 on new information → end
- **Completion:** All framework dimensions explored → end
- **Max rounds:** Reached limit → force end
- **User interrupt:** New user message → pause and handle

Score criteria (0-10):
- 0-2: Repetitive/irrelevant
- 3-5: Minor variations
- 6-8: New perspectives
- 9-10: Breakthrough insights

### Step 8: Generate Report

Use `scripts/report-gen.mjs` or generate directly:
- Basic info (mode, framework, rounds, duration)
- Core findings (numbered list)
- Key insights
- Verified/rejected hypotheses
- Unexplored directions
- Dialogue summary (key turning points)

## Error Handling

**Browser errors:**
- Retryable (network/timeout) → wait + retry 3x
- Login required → notify user, pause
- Unrecoverable → generate partial report

**Low-quality replies:**
- 1st time → rephrase question
- 2nd time → be explicit about expectations
- 3rd time → switch framework
- 3 failures → skip direction, continue

**Subagent errors:**
- Role break → redirect with identity reminder
- Off-topic → reset direction
- Over-speaking → enforce token limit

## File References

| File | When to Load |
|------|-------------|
| `frameworks/*.md` | Step 2: when selecting exploration framework |
| `platforms/*.md` | Step 3: when using external-ai mode |
| `adapters/*.md` | Step 4: for platform-specific operations |
| `scripts/browser-ops.mjs` | Step 4-5: for browser automation |
| `scripts/dialogue-loop.mjs` | Step 5: for send-wait-receive cycle |
| `scripts/report-gen.mjs` | Step 8: for report generation |
