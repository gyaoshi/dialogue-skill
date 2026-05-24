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
