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
 *   "platform": "doubao" | "chatgpt", ...,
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
  // Read from stdin (cross-platform)
  return new Promise((resolve, reject) => {
    let data = '';
    process.stdin.setEncoding('utf-8');
    process.stdin.on('data', chunk => { data += chunk; });
    process.stdin.on('end', () => {
      try { resolve(JSON.parse(data)); }
      catch (e) { reject(e); }
    });
    process.stdin.on('error', reject);
  });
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

async function main() {
  try {
    const { input, output } = parseArgs();
    const data = await readInput(input);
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
}

main();
