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
