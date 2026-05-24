# AI Dialogue Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a cross-platform skill that enables AI agents to have deep, exploratory dialogues with web-based AIs or between subagents.

**Architecture:** Hybrid approach — SKILL.md orchestrates the dialogue flow, scripts handle browser automation via CDP, and framework files provide exploration methodology. Platform-specific knowledge lives in experience files.

**Tech Stack:** Node.js (ESM), CDP via web-access skill, Markdown (skill/framework docs)

---

## File Structure

```
ai-dialogue/
├── SKILL.md                    # Main skill file (orchestration logic, ~400 words)
├── scripts/
│   ├── browser-ops.mjs         # CDP browser operations (~150 lines)
│   ├── dialogue-loop.mjs       # Dialogue loop management (~200 lines)
│   └── report-gen.mjs          # Report generation (~100 lines)
├── frameworks/
│   ├── first-principles.md     # First Principles Analysis
│   ├── socratic.md             # Socratic Questioning
│   ├── 5why.md                 # 5 Why Deep Dive
│   └── devils-advocate.md      # Devil's Advocate / Reverse Thinking
├── platforms/
│   └── doubao.md               # Doubao site experience
└── adapters/
    └── claude-code.md          # Claude Code platform adapter
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `ai-dialogue/` directory structure

- [ ] **Step 1: Create directory structure**

```bash
mkdir -p ai-dialogue/scripts
mkdir -p ai-dialogue/frameworks
mkdir -p ai-dialogue/platforms
mkdir -p ai-dialogue/adapters
```

- [ ] **Step 2: Verify structure**

```bash
find ai-dialogue -type d
```

Expected output:
```
ai-dialogue
ai-dialogue/scripts
ai-dialogue/frameworks
ai-dialogue/platforms
ai-dialogue/adapters
```

- [ ] **Step 3: Commit**

```bash
git add ai-dialogue/
git commit -m "chore: create ai-dialogue skill directory structure"
```

---

## Task 2: First Principles Framework

**Files:**
- Create: `ai-dialogue/frameworks/first-principles.md`

- [ ] **Step 1: Create the framework file**

```markdown
---
name: first-principles
description: Break down problems to fundamental facts, strip assumptions, reconstruct understanding
---

# First Principles Analysis

## Core Method

Start from the most basic, verifiable facts. Strip away all assumptions, conventions, and inherited wisdom. Reconstruct understanding from the ground up.

**When to use:**
- When facing a problem everyone "just knows" the answer to
- When existing solutions seem unnecessarily complex
- When you need to challenge established paradigms
- When exploring fundamental questions about nature, technology, or systems

## Question Templates

### Fact Extraction
- "What do we know for certain about [topic]?"
- "What is the empirical evidence for [claim]?"
- "Can we verify this independently?"

### Assumption Identification
- "What assumptions does this conclusion depend on?"
- "Are these assumptions universally valid, or context-dependent?"
- "What would change if this assumption were false?"

### Ground-Up Reconstruction
- "If we were approaching this from scratch, with no prior knowledge, what would be our first step?"
- "What are the irreducible components of this system?"
- "Is there a more fundamental principle that explains this phenomenon?"

### Consensus Challenge
- "Why does everyone believe this?"
- "Is the consensus based on evidence or tradition?"
- "What would it take to overturn this consensus?"

## Judgment Criteria

**Continue deeper when:**
- Assumptions are exposed but not yet examined
- "Everyone knows" is used as justification
- Complexity suggests hidden assumptions

**Shift direction when:**
- A fundamental principle is identified that explains multiple phenomena
- The current branch reaches a dead end (no more basic facts to uncover)

**Complete when:**
- All assumptions have been examined and either validated or replaced
- The understanding is built on verified, irreducible facts
- No simpler explanation exists

## Combination Suggestions

- **With Socratic:** Use Socratic questioning to probe assumptions uncovered by first principles
- **With 5Why:** Use 5Why to drill into why an assumption exists
- **With Devil's Advocate:** Challenge the reconstructed understanding from the opposite side
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/frameworks/first-principles.md
git commit -m "feat: add first principles exploration framework"
```

---

## Task 3: Socratic Questioning Framework

**Files:**
- Create: `ai-dialogue/frameworks/socratic.md`

- [ ] **Step 1: Create the framework file**

```markdown
---
name: socratic
description: Guide through continuous questioning to reveal logical flaws and hidden assumptions
---

# Socratic Questioning

## Core Method

Through systematic questioning, guide the dialogue partner to examine their own beliefs, discover contradictions, and arrive at deeper understanding. Never assert — always ask.

**When to use:**
- When someone holds a strong belief without examined reasoning
- When exploring ethical, philosophical, or value-laden topics
- When you need to reveal logical inconsistencies
- When the goal is understanding rather than persuasion

## Question Templates

### Clarification Questions
- "What exactly do you mean by [term]?"
- "Can you give a specific example?"
- "How does this relate to [related concept]?"

### Probing Assumptions
- "What are you assuming here?"
- "Why would you assume that?"
- "What if you didn't make that assumption?"

### Probing Evidence
- "How do you know this is correct?"
- "What evidence supports this?"
- "Can you think of any counterexamples?"

### Exploring Implications
- "If [X] is true, what else must be true?"
- "What are the consequences of this view?"
- "Does this lead to any contradictions?"

### Questioning the Question
- "Why is this question important?"
- "Is this the right question to ask?"
- "What would change if we asked a different question?"

## Judgment Criteria

**Continue deeper when:**
- Contradictions emerge between stated beliefs
- The partner admits uncertainty — explore the boundaries
- Unexamined assumptions are identified

**Shift direction when:**
- The current line of questioning reaches a logical conclusion
- A new contradiction surfaces that's more fundamental
- The partner has genuinely revised their understanding

**Complete when:**
- The logical chain is fully examined with no unexplored gaps
- The partner can articulate a coherent, self-consistent position
- All major assumptions have been surfaced and examined

## Combination Suggestions

- **With First Principles:** Use Socratic questions to probe assumptions found through first-principles analysis
- **With Devil's Advocate:** Use Socratic method to stress-test the counter-arguments
- **With 5Why:** Use Socratic clarification to ensure the "why" chain is logically sound
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/frameworks/socratic.md
git commit -m "feat: add socratic questioning exploration framework"
```

---

## Task 4: 5Why Deep Dive Framework

**Files:**
- Create: `ai-dialogue/frameworks/5why.md`

- [ ] **Step 1: Create the framework file**

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/frameworks/5why.md
git commit -m "feat: add 5why deep dive exploration framework"
```

---

## Task 5: Devil's Advocate Framework

**Files:**
- Create: `ai-dialogue/frameworks/devils-advocate.md`

- [ ] **Step 1: Create the framework file**

```markdown
---
name: devils-advocate
description: Deliberately argue the opposite position to discover blind spots and strengthen understanding
---

# Devil's Advocate / Reverse Thinking

## Core Method

Deliberately adopt the opposing position. Argue against the prevailing view, find its weaknesses, and identify what's been overlooked. The goal isn't to win an argument — it's to stress-test ideas and discover blind spots.

**When to use:**
- When everyone agrees (groupthink risk)
- When a plan seems too optimistic
- When you need to prepare for objections
- When exploring the limits of a theory or solution

## Question Templates

### Reversal
- "What if this view is completely wrong?"
- "What's the strongest argument against this?"
- "If we had to argue the opposite, what would we say?"

### Attack the Strongest Point
- "What's the most vulnerable part of this argument?"
- "Where is this plan most likely to fail?"
- "What's the single biggest risk?"

### Hidden Alternatives
- "Are there overlooked alternatives?"
- "What solutions haven't been considered?"
- "What would someone from a completely different field suggest?"

### Pre-Mortem
- "Imagine this has failed. Why did it fail?"
- "What would have to go wrong for this to not work?"
- "What's the worst-case scenario?"

### Steel-Man the Opposition
- "What would the most intelligent critic say?"
- "What's the best version of the opposing argument?"
- "What evidence would change your mind?"

## Judgment Criteria

**Continue deeper when:**
- Strong counterarguments are found that need analysis
- The opposing view reveals genuine blind spots
- The original position can't adequately address the challenge

**Shift direction when:**
- The current counterargument has been adequately addressed
- A more fundamental challenge is identified
- The debate is going in circles

**Complete when:**
- All major objections have been identified and addressed
- The original position has been strengthened by surviving challenges
- Both sides can articulate the strongest version of the other's argument

## Combination Suggestions

- **With First Principles:** Challenge the fundamental assumptions from the opposite direction
- **With Socratic:** Use Socratic questioning to probe the devil's advocate position
- **With 5Why:** Ask "why" about the counterarguments to find their root assumptions
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/frameworks/devils-advocate.md
git commit -m "feat: add devil's advocate exploration framework"
```

---

## Task 6: Doubao Platform Experience

**Files:**
- Create: `ai-dialogue/platforms/doubao.md`

- [ ] **Step 1: Create the platform experience file**

```markdown
---
domain: www.doubao.com
aliases: [豆包, Doubao, doubao]
updated: 2026-05-24
---

## Platform Characteristics

- ByteDance's AI assistant
- Streaming output (responses appear word by word)
- Requires login for full functionality
- Input is a textarea element
- Send button is clickable after text input
- Has "stop generation" button during streaming

## Effective Patterns

### Opening a New Chat
```
POST http://localhost:3456/new
Body: https://www.doubao.com/chat/
```

### Locating Input Box
```javascript
// Primary selector
document.querySelector('textarea[placeholder]')

// Fallback: contenteditable div
document.querySelector('[contenteditable="true"]')
```

### Sending a Message
```javascript
// 1. Set input value
const input = document.querySelector('textarea[placeholder]');
input.value = 'message text';
input.dispatchEvent(new Event('input', { bubbles: true }));

// 2. Click send button
document.querySelector('[data-testid="send_button"]')?.click()
  || document.querySelector('button[class*="send"]')?.click();
```

### Detecting Reply Completion
```javascript
// Check if "stop generation" button exists (still streaming)
const isStreaming = !!document.querySelector('[data-testid="stop_button"]')
  || !!document.querySelector('button[class*="stop"]');

// Get latest reply content
const replies = document.querySelectorAll('[class*="message-content"]');
const latestReply = replies[replies.length - 1]?.textContent;
```

### Extracting Reply
```javascript
// Get all assistant message elements
const messages = document.querySelectorAll('[class*="assistant"]');
const lastMessage = messages[messages.length - 1];
return lastMessage?.textContent?.trim() || '';
```

## Known Pitfalls

- **Rate limiting:** Sending messages too quickly (within 2 seconds) may trigger rate limits
- **Login state:** Login may expire; if input box is not found, user may need to re-login
- **Dynamic selectors:** Doubao updates UI frequently; selectors may change
- **Long replies:** Very long replies may require scrolling to fully load
- **Session timeout:** Idle sessions may timeout; creating a new chat is more reliable

## Wait Strategy

1. After sending message, wait 500ms for UI to update
2. Poll for "stop generation" button (indicates streaming)
3. While streaming, wait 500ms between polls
4. When streaming ends, wait 1s for content to stabilize
5. Extract reply content

## Error Recovery

- If input box not found → user needs to log in
- If send button not found → wait 1s and retry (DOM may not be ready)
- If reply times out after 60s → extract partial reply and continue
- If page shows error → close tab, open new one
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/platforms/doubao.md
git commit -m "feat: add doubao platform experience file"
```

---

## Task 7: Claude Code Adapter

**Files:**
- Create: `ai-dialogue/adapters/claude-code.md`

- [ ] **Step 1: Create the adapter file**

```markdown
---
name: claude-code
description: Platform adapter for using ai-dialogue skill with Claude Code
---

# Claude Code Adapter

## Browser Operations

Use web-access skill's CDP capabilities for all browser interactions.

### Prerequisites
- web-access skill installed and configured
- Node.js 22+ available
- Chrome/Edge with remote debugging enabled

### Check Dependencies
```bash
node "${WEB_ACCESS_SKILL_DIR}/scripts/check-deps.mjs"
```

### Create New Tab
```bash
curl -s -X POST --data-raw 'https://www.doubao.com/chat/' http://localhost:3456/new
```
Returns: `{"targetId": "XXXX", ...}`

### Execute JavaScript
```bash
curl -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d 'document.title'
```

### Click Element
```bash
curl -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d '.send-button'
```

### Close Tab
```bash
curl -s "http://localhost:3456/close?target=TARGET_ID"
```

## Subagent Creation

Use the Agent tool for creating dialogue partners in subagent debate mode.

### Create a Debate Subagent
```javascript
Agent({
  prompt: `You are [ROLE]. Your perspective is [PERSPECTIVE]. 
           Your style is [STYLE]. 
           Constraints: [CONSTRAINTS].
           
           The topic is: [TOPIC]
           
           Respond to the following argument: [PREVIOUS_ARGUMENT]`,
  subagent_type: 'general-purpose'
})
```

## Trigger Methods

### Via Skill Tool
```javascript
Skill({ skill: 'ai-dialogue', args: '--ai doubao --framework first-principles "quantum computing future"' })
```

### Via Natural Language
Agent auto-recognizes intent from natural language:
- "Have a deep conversation with Doubao about quantum computing"
- "Debate whether AI will replace programmers"
- "Explore consciousness using first principles with ChatGPT"

## Script Invocation

All scripts use Node.js ESM:
```bash
node "${SKILL_DIR}/scripts/browser-ops.mjs" [command] [args...]
node "${SKILL_DIR}/scripts/dialogue-loop.mjs" --platform doubao --topic "topic"
node "${SKILL_DIR}/scripts/report-gen.mjs" --input dialogue-log.json --output report.md
```

## Environment Variables

- `WEB_ACCESS_SKILL_DIR` — Path to web-access skill (set by Claude Code)
- `SKILL_DIR` — Path to ai-dialogue skill directory
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/adapters/claude-code.md
git commit -m "feat: add claude-code platform adapter"
```

---

## Task 8: Browser Automation Script

**Files:**
- Create: `ai-dialogue/scripts/browser-ops.mjs`

- [ ] **Step 1: Create the browser operations script**

```javascript
#!/usr/bin/env node

/**
 * Browser operations for AI Dialogue skill.
 * Wraps CDP proxy API for interacting with web-based AI platforms.
 * 
 * Usage:
 *   node browser-ops.mjs open <url>
 *   node browser-ops.mjs eval <targetId> <expression>
 *   node browser-ops.mjs click <targetId> <selector>
 *   node browser-ops.mjs close <targetId>
 *   node browser-ops.mjs wait-stable <targetId> <selector> [timeoutMs]
 */

const CDP_PROXY_URL = process.env.CDP_PROXY_URL || 'http://localhost:3456';

async function request(path, options = {}) {
  const url = `${CDP_PROXY_URL}${path}`;
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`CDP request failed: ${response.status} ${response.statusText}`);
  }
  return response.text();
}

async function open(url) {
  const result = await request('/new', {
    method: 'POST',
    body: url,
  });
  console.log(result);
  return result;
}

async function evalJs(targetId, expression) {
  const result = await request(`/eval?target=${targetId}`, {
    method: 'POST',
    body: expression,
  });
  console.log(result);
  return result;
}

async function click(targetId, selector) {
  const result = await request(`/click?target=${targetId}`, {
    method: 'POST',
    body: selector,
  });
  console.log(result);
  return result;
}

async function close(targetId) {
  const result = await request(`/close?target=${targetId}`);
  console.log(result);
  return result;
}

async function waitStable(targetId, selector, timeoutMs = 30000) {
  const startTime = Date.now();
  let lastContent = '';
  let stableCount = 0;
  const STABLE_THRESHOLD = 3; // 3 consecutive stable reads

  while (Date.now() - startTime < timeoutMs) {
    try {
      const content = await request(`/eval?target=${targetId}`, {
        method: 'POST',
        body: `document.querySelector('${selector}')?.textContent || ''`,
      });

      const cleanContent = content.replace(/^"|"$/g, '').replace(/\\n/g, '\n');

      if (cleanContent === lastContent && cleanContent.length > 0) {
        stableCount++;
        if (stableCount >= STABLE_THRESHOLD) {
          console.log(JSON.stringify({ status: 'stable', content: cleanContent }));
          return cleanContent;
        }
      } else {
        stableCount = 0;
        lastContent = cleanContent;
      }
    } catch (err) {
      // Ignore transient errors during polling
    }

    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // Timeout - return whatever we have
  console.log(JSON.stringify({ status: 'timeout', content: lastContent }));
  return lastContent;
}

async function waitForElement(targetId, selector, timeoutMs = 10000) {
  const startTime = Date.now();
  while (Date.now() - startTime < timeoutMs) {
    const result = await request(`/eval?target=${targetId}`, {
      method: 'POST',
      body: `!!document.querySelector('${selector}')`,
    });
    if (result.trim() === 'true') {
      console.log(JSON.stringify({ status: 'found' }));
      return true;
    }
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  console.log(JSON.stringify({ status: 'timeout' }));
  return false;
}

// CLI interface
const [,, command, ...args] = process.argv;

try {
  switch (command) {
    case 'open':
      await open(args[0]);
      break;
    case 'eval':
      await evalJs(args[0], args.slice(1).join(' '));
      break;
    case 'click':
      await click(args[0], args[1]);
      break;
    case 'close':
      await close(args[0]);
      break;
    case 'wait-stable':
      await waitStable(args[0], args[1], parseInt(args[2]) || 30000);
      break;
    case 'wait-element':
      await waitForElement(args[0], args[1], parseInt(args[2]) || 10000);
      break;
    default:
      console.error(`Unknown command: ${command}`);
      console.error('Usage: node browser-ops.mjs <open|eval|click|close|wait-stable|wait-element> [args...]`);
      process.exit(1);
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
```

- [ ] **Step 2: Test the script help output**

```bash
node ai-dialogue/scripts/browser-ops.mjs
```

Expected: Shows usage info and exits with code 1.

- [ ] **Step 3: Commit**

```bash
git add ai-dialogue/scripts/browser-ops.mjs
git commit -m "feat: add browser automation script for CDP operations"
```

---

## Task 9: Dialogue Loop Script

**Files:**
- Create: `ai-dialogue/scripts/dialogue-loop.mjs`

- [ ] **Step 1: Create the dialogue loop script**

```javascript
#!/usr/bin/env node

/**
 * Dialogue loop manager for AI Dialogue skill.
 * Manages the send-wait-receive cycle with web-based AI platforms.
 * 
 * Usage:
 *   node dialogue-loop.mjs init --platform doubao
 *   node dialogue-loop.mjs send --target <targetId> --message "text" --platform doubao
 *   node dialogue-loop.mjs close --target <targetId>
 * 
 * Environment:
 *   CDP_PROXY_URL — CDP proxy endpoint (default: http://localhost:3456)
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CDP_PROXY_URL = process.env.CDP_PROXY_URL || 'http://localhost:3456';

// Platform configurations
const PLATFORMS = {
  doubao: {
    url: 'https://www.doubao.com/chat/',
    inputSelector: 'textarea[placeholder]',
    sendButtonSelector: '[data-testid="send_button"], button[class*="send"]',
    replySelector: '[class*="message-content"], [class*="assistant"]',
    streamingIndicator: '[data-testid="stop_button"], button[class*="stop"]',
    waitBeforeSend: 500,
    waitAfterSend: 1000,
    pollInterval: 500,
    stableThreshold: 3,
    maxWaitMs: 60000,
  },
  chatgpt: {
    url: 'https://chat.openai.com/',
    inputSelector: '#prompt-textarea, textarea[placeholder]',
    sendButtonSelector: 'button[data-testid="send-button"]',
    replySelector: '[data-message-author-role="assistant"]',
    streamingIndicator: 'button[aria-label="Stop generating"]',
    waitBeforeSend: 500,
    waitAfterSend: 1000,
    pollInterval: 500,
    stableThreshold: 3,
    maxWaitMs: 60000,
  },
};

async function cdpRequest(path, options = {}) {
  const response = await fetch(`${CDP_PROXY_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`CDP request failed: ${response.status}`);
  }
  return response.text();
}

async function initSession(platform) {
  const config = PLATFORMS[platform];
  if (!config) {
    throw new Error(`Unknown platform: ${platform}. Available: ${Object.keys(PLATFORMS).join(', ')}`);
  }

  const result = await cdpRequest('/new', {
    method: 'POST',
    body: config.url,
  });

  const parsed = JSON.parse(result);
  console.log(JSON.stringify({
    status: 'initialized',
    targetId: parsed.targetId,
    platform,
  }));
  return parsed.targetId;
}

async function sendMessage(targetId, message, platform) {
  const config = PLATFORMS[platform];
  if (!config) {
    throw new Error(`Unknown platform: ${platform}`);
  }

  // Step 1: Wait for input element
  await cdpRequest(`/eval?target=${targetId}`, {
    method: 'POST',
    body: `
      new Promise((resolve) => {
        const check = () => {
          const el = document.querySelector('${config.inputSelector}');
          if (el) resolve(true);
          else setTimeout(check, 300);
        };
        check();
        setTimeout(() => resolve(false), 10000);
      })
    `,
  });

  // Step 2: Input message
  await cdpRequest(`/eval?target=${targetId}`, {
    method: 'POST',
    body: `
      (() => {
        const el = document.querySelector('${config.inputSelector}');
        if (!el) throw new Error('Input element not found');
        if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLTextAreaElement.prototype, 'value'
          ).set;
          nativeInputValueSetter.call(el, ${JSON.stringify(message)});
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        } else {
          el.textContent = ${JSON.stringify(message)};
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }
        return true;
      })()
    `,
  });

  // Step 3: Wait before sending
  await new Promise(r => setTimeout(r, config.waitBeforeSend));

  // Step 4: Click send
  await cdpRequest(`/eval?target=${targetId}`, {
    method: 'POST',
    body: `
      (() => {
        const selectors = '${config.sendButtonSelector}'.split(',').map(s => s.trim());
        for (const sel of selectors) {
          const btn = document.querySelector(sel);
          if (btn) { btn.click(); return true; }
        }
        // Fallback: press Enter
        const input = document.querySelector('${config.inputSelector}');
        if (input) {
          input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }));
          return true;
        }
        throw new Error('Send button not found');
      })()
    `,
  });

  // Step 5: Wait for reply
  await new Promise(r => setTimeout(r, config.waitAfterSend));

  const reply = await waitForReply(targetId, config);

  console.log(JSON.stringify({
    status: 'reply',
    content: reply,
  }));
  return reply;
}

async function waitForReply(targetId, config) {
  const startTime = Date.now();
  let lastContent = '';
  let stableCount = 0;

  while (Date.now() - startTime < config.maxWaitMs) {
    // Check if still streaming
    const isStreaming = await cdpRequest(`/eval?target=${targetId}`, {
      method: 'POST',
      body: `
        (() => {
          const selectors = '${config.streamingIndicator}'.split(',').map(s => s.trim());
          return selectors.some(sel => !!document.querySelector(sel));
        })()
      `,
    });

    if (isStreaming.trim() === 'true') {
      await new Promise(r => setTimeout(r, config.pollInterval));
      continue;
    }

    // Get reply content
    const content = await cdpRequest(`/eval?target=${targetId}`, {
      method: 'POST',
      body: `
        (() => {
          const selectors = '${config.replySelector}'.split(',').map(s => s.trim());
          for (const sel of selectors) {
            const elements = document.querySelectorAll(sel);
            if (elements.length > 0) {
              return elements[elements.length - 1]?.textContent?.trim() || '';
            }
          }
          return '';
        })()
      `,
    });

    const cleanContent = content.replace(/^"|"$/g, '').replace(/\\n/g, '\n');

    if (cleanContent === lastContent && cleanContent.length > 0) {
      stableCount++;
      if (stableCount >= config.stableThreshold) {
        return cleanContent;
      }
    } else {
      stableCount = 0;
      lastContent = cleanContent;
    }

    await new Promise(r => setTimeout(r, config.pollInterval));
  }

  return lastContent;
}

async function closeSession(targetId) {
  await cdpRequest(`/close?target=${targetId}`);
  console.log(JSON.stringify({ status: 'closed', targetId }));
}

// CLI interface
const [,, command, ...args] = process.argv;

function getArg(name) {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : null;
}

try {
  switch (command) {
    case 'init': {
      const platform = getArg('platform') || 'doubao';
      await initSession(platform);
      break;
    }
    case 'send': {
      const targetId = getArg('target');
      const message = getArg('message');
      const platform = getArg('platform') || 'doubao';
      if (!targetId || !message) {
        console.error('Usage: send --target <id> --message <text> --platform <name>');
        process.exit(1);
      }
      await sendMessage(targetId, message, platform);
      break;
    }
    case 'close': {
      const targetId = getArg('target');
      if (!targetId) {
        console.error('Usage: close --target <id>');
        process.exit(1);
      }
      await closeSession(targetId);
      break;
    }
    default:
      console.error(`Unknown command: ${command}`);
      console.error('Usage: node dialogue-loop.mjs <init|send|close> [--platform name] [--target id] [--message text]');
      process.exit(1);
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
```

- [ ] **Step 2: Test the script help output**

```bash
node ai-dialogue/scripts/dialogue-loop.mjs
```

Expected: Shows usage info and exits with code 1.

- [ ] **Step 3: Commit**

```bash
git add ai-dialogue/scripts/dialogue-loop.mjs
git commit -m "feat: add dialogue loop management script"
```

---

## Task 10: Report Generation Script

**Files:**
- Create: `ai-dialogue/scripts/report-gen.mjs`

- [ ] **Step 1: Create the report generation script**

```javascript
#!/usr/bin/env node

/**
 * Report generator for AI Dialogue skill.
 * Generates structured exploration reports from dialogue logs.
 * 
 * Usage:
 *   node report-gen.mjs --input dialogue-log.json --output report.md
 *   echo '{"topic":"...", "rounds":[...]}' | node report-gen.mjs --output report.md
 * 
 * Input format (JSON):
 * {
 *   "topic": "string",
 *   "mode": "external-ai" | "subagent-debate" | "multi-ai",
 *   "platform": "doubao" | "chatgpt" | ...,
 *   "frameworks": ["first-principles", "socratic", ...],
 *   "identity": { "role": "...", "perspective": "...", "style": "..." },
 *   "startTime": "ISO timestamp",
 *   "endTime": "ISO timestamp",
 *   "rounds": [
 *     { "speaker": "agent" | "external-ai" | "subagent-a" | "subagent-b", "content": "string" }
 *   ],
 *   "findings": ["string"],
 *   "insights": ["string"],
 *   "verified": ["string"],
 *   "rejected": ["string"],
 *   "unexplored": ["string"]
 * }
 */

import { readFileSync, writeFileSync } from 'fs';

function parseArgs() {
  const args = process.argv.slice(2);
  const result = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--input' && i + 1 < args.length) result.input = args[++i];
    if (args[i] === '--output' && i + 1 < args.length) result.output = args[++i];
  }
  return result;
}

function readInput(inputPath) {
  if (inputPath) {
    return JSON.parse(readFileSync(inputPath, 'utf-8'));
  }
  // Read from stdin
  let data = '';
  const fd = readFileSync('/dev/stdin', 'utf-8');
  return JSON.parse(fd);
}

function formatDuration(startTime, endTime) {
  if (!startTime || !endTime) return 'N/A';
  const ms = new Date(endTime) - new Date(startTime);
  const minutes = Math.floor(ms / 60000);
  if (minutes < 1) return '<1 minute';
  if (minutes === 1) return '1 minute';
  return `~${minutes} minutes`;
}

function generateReport(data) {
  const lines = [];

  lines.push(`# Exploration Report: ${data.topic || 'Untitled'}`);
  lines.push('');

  // Basic Information
  lines.push('## Basic Information');
  const modeLabels = {
    'external-ai': `Agent ↔ ${data.platform || 'External AI'}`,
    'subagent-debate': 'Subagent Debate (Pro vs Con)',
    'multi-ai': 'Multi-AI Discussion',
  };
  lines.push(`- **Dialogue Mode:** ${modeLabels[data.mode] || data.mode}`);
  lines.push(`- **Exploration Framework:** ${(data.frameworks || []).join(' + ') || 'Auto-selected'}`);
  lines.push(`- **Dialogue Rounds:** ${(data.rounds || []).length} rounds`);
  lines.push(`- **Duration:** ${formatDuration(data.startTime, data.endTime)}`);
  if (data.identity) {
    lines.push(`- **Identity:** ${data.identity.role || 'Default'} (${data.identity.perspective || 'default perspective'})`);
  }
  lines.push('');

  // Core Findings
  if (data.findings && data.findings.length > 0) {
    lines.push('## Core Findings');
    data.findings.forEach((f, i) => lines.push(`${i + 1}. ${f}`));
    lines.push('');
  }

  // Key Insights
  if (data.insights && data.insights.length > 0) {
    lines.push('## Key Insights');
    data.insights.forEach(i => lines.push(`- ${i}`));
    lines.push('');
  }

  // Verified Hypotheses
  if (data.verified && data.verified.length > 0) {
    lines.push('## Verified Hypotheses');
    data.verified.forEach(v => lines.push(`- ${v}`));
    lines.push('');
  }

  // Rejected Hypotheses
  if (data.rejected && data.rejected.length > 0) {
    lines.push('## Rejected Hypotheses');
    data.rejected.forEach(r => lines.push(`- ${r}`));
    lines.push('');
  }

  // Unexplored Directions
  if (data.unexplored && data.unexplored.length > 0) {
    lines.push('## Unexplored Directions');
    data.unexplored.forEach(u => lines.push(`- ${u}`));
    lines.push('');
  }

  // Dialogue Summary
  if (data.rounds && data.rounds.length > 0) {
    lines.push('## Dialogue Summary');
    lines.push('');
    data.rounds.forEach((round, i) => {
      const speakerLabels = {
        'agent': 'Agent',
        'external-ai': data.platform || 'External AI',
        'subagent-a': 'Subagent A (Pro)',
        'subagent-b': 'Subagent B (Con)',
      };
      const speaker = speakerLabels[round.speaker] || round.speaker;
      const content = round.content.length > 200
        ? round.content.substring(0, 200) + '...'
        : round.content;
      lines.push(`**Round ${i + 1} — ${speaker}:**`);
      lines.push(`> ${content.replace(/\n/g, '\n> ')}`);
      lines.push('');
    });
  }

  return lines.join('\n');
}

try {
  const { input, output } = parseArgs();
  const data = readInput(input);
  const report = generateReport(data);

  if (output) {
    writeFileSync(output, report, 'utf-8');
    console.log(`Report written to ${output}`);
  } else {
    console.log(report);
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
```

- [ ] **Step 2: Test with sample input**

```bash
echo '{"topic":"Test Topic","mode":"subagent-debate","frameworks":["first-principles"],"startTime":"2026-05-24T10:00:00Z","endTime":"2026-05-24T10:30:00Z","rounds":[{"speaker":"subagent-a","content":"This is a test argument."},{"speaker":"subagent-b","content":"This is a counter argument."}],"findings":["Finding 1"],"insights":["Insight 1"]}' | node ai-dialogue/scripts/report-gen.mjs
```

Expected: Prints a formatted markdown report to stdout.

- [ ] **Step 3: Commit**

```bash
git add ai-dialogue/scripts/report-gen.mjs
git commit -m "feat: add report generation script"
```

---

## Task 11: Main SKILL.md

**Files:**
- Create: `ai-dialogue/SKILL.md`

- [ ] **Step 1: Create the main skill file**

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add ai-dialogue/SKILL.md
git commit -m "feat: add main SKILL.md orchestration file"
```

---

## Task 12: Integration Test — Subagent Debate Mode

**Files:**
- Test: Run a subagent debate to verify the skill works end-to-end

- [ ] **Step 1: Verify all files exist**

```bash
find ai-dialogue -type f | sort
```

Expected output:
```
ai-dialogue/SKILL.md
ai-dialogue/adapters/claude-code.md
ai-dialogue/frameworks/5why.md
ai-dialogue/frameworks/devils-advocate.md
ai-dialogue/frameworks/first-principles.md
ai-dialogue/frameworks/socratic.md
ai-dialogue/platforms/doubao.md
ai-dialogue/scripts/browser-ops.mjs
ai-dialogue/scripts/dialogue-loop.mjs
ai-dialogue/scripts/report-gen.mjs
```

- [ ] **Step 2: Test report generation with sample data**

```bash
echo '{"topic":"Is AI consciousness possible?","mode":"subagent-debate","frameworks":["first-principles","socratic"],"startTime":"2026-05-24T10:00:00Z","endTime":"2026-05-24T10:15:00Z","rounds":[{"speaker":"subagent-a","content":"Consciousness requires subjective experience. AI processes information but does not have qualia — the felt quality of experience. Therefore, current AI is not conscious."},{"speaker":"subagent-b","content":"You assume consciousness requires qualia, but this is an unfounded assumption. If we define consciousness as information integration (IIT), then sufficiently complex AI systems could be conscious. The key is the structure of information processing, not the substrate."}],"findings":["Consciousness definition is the key disagreement","Qualia vs information integration are competing frameworks"],"insights":["The hard problem of consciousness applies equally to AI and humans","Substrate independence is a necessary condition for AI consciousness"],"verified":["Information processing alone is insufficient for consciousness under qualia framework"],"rejected":["AI cannot be conscious because it lacks biological substrate — this is substrate chauvinism"],"unexplored":["What would constitute empirical evidence of AI consciousness?","How does the global workspace theory apply?"]}' | node ai-dialogue/scripts/report-gen.mjs --output ai-dialogue/test-report.md
```

- [ ] **Step 3: Verify report was generated**

```bash
cat ai-dialogue/test-report.md
```

Expected: A well-formatted markdown report with all sections populated.

- [ ] **Step 4: Run a live subagent debate (3 rounds)**

Use the Agent tool to create two subagents debating "Is free will an illusion?":
- Subagent A: Defends compatibilism
- Subagent B: Defends hard determinism
- Main agent moderates, uses Socratic framework
- Run 3 rounds only (test scope)

Document the output to verify:
- Subagents maintain their roles
- Dialogue quality is high
- Context is maintained across rounds

- [ ] **Step 5: Clean up test files**

```bash
rm ai-dialogue/test-report.md
```

- [ ] **Step 6: Final commit**

```bash
git add -A
git commit -m "chore: complete ai-dialogue skill implementation"
```

---

## Self-Review Checklist

- [x] **Spec coverage:** All spec sections have corresponding tasks
  - Architecture → Task 1 (scaffolding)
  - Dialogue Modes → Tasks 9, 11 (dialogue loop, SKILL.md)
  - Identity System → Task 11 (SKILL.md)
  - Exploration Frameworks → Tasks 2-5
  - Browser Automation → Tasks 8-9
  - Context Management → Task 11 (SKILL.md)
  - Intelligent Ending → Task 11 (SKILL.md)
  - Report Generation → Task 10
  - Error Handling → Tasks 8-9, 11
  - Cross-Platform → Task 7
  - Trigger Methods → Task 11

- [x] **Placeholder scan:** No TBD, TODO, or "implement later" found

- [x] **Type consistency:** 
  - Platform names consistent: `doubao`, `chatgpt`
  - Command names consistent: `open`, `eval`, `click`, `close`, `send`, `init`
  - File paths consistent across all references

- [x] **No missing pieces:**
  - All 4 frameworks complete
  - All scripts have CLI interface
  - SKILL.md references all files correctly
  - Platform experience file has concrete selectors
