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
