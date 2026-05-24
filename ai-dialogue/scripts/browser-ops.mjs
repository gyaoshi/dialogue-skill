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
      console.error('Usage: node browser-ops.mjs <open|eval|click|close|wait-stable|wait-element> [args...]');
      process.exit(1);
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
