---
name: 5why
description: Continuously ask why to trace problems to their root causes
---

# 5 Why Deep Dive

## Core Method

By repeatedly asking "why," trace a causal chain from surface-level symptoms to root causes. Each answer becomes the subject of the next "why." Typically reaches root cause in 5 iterations, but may need more or fewer.

**When to use:**
- When a problem exists but the cause is unclear
- When solutions keep addressing symptoms instead of root causes
- When investigating failures, breakdowns, or unexpected outcomes
- When you need to understand why something works the way it does

## Question Templates

### Basic Chain
- "Why does [phenomenon] happen?"
- "Why does [answer to previous] occur?"
- "What causes [answer to previous]?"
- "Why does [answer to previous] exist?"

### Branching
- "Are there multiple reasons for this?"
- "Which reason is the most fundamental?"
- "Do these reasons share a common root?"

### Validation
- "If we removed this cause, would the problem still exist?"
- "Is this cause necessary and sufficient?"
- "What evidence confirms this causal link?"

### Root Cause Confirmation
- "Is this cause controllable?"
- "Can we address this cause directly?"
- "What would happen if we fixed this root cause?"

## Judgment Criteria

**Continue deeper when:**
- The current answer is still a symptom, not a cause
- Multiple parallel causes need individual tracing
- The causal link hasn't been empirically verified

**Branch when:**
- Multiple independent causes are identified for the same effect
- Each branch should be explored separately before comparing

**Complete when:**
- A controllable root cause is identified
- Removing the root cause would prevent the original problem
- The causal chain is verified with evidence

## Combination Suggestions

- **With First Principles:** Use first principles to verify each link in the causal chain
- **With Socratic:** Use Socratic questions to challenge each "why" answer
- **With Devil's Advocate:** Challenge whether the identified root cause is truly the root
