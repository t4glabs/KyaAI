const { spawn } = require('child_process');

const CLAUDE_BIN = process.env.CLAUDE_BIN || 'claude';
const TIMEOUT_MS = 240_000;
// Pinned so the machine's interactive Claude settings (e.g. xhigh effort)
// don't silently slow every draft down — formatting doesn't need deep thinking.
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || 'opus';
const DEFAULT_EFFORT = process.env.CLAUDE_EFFORT || 'medium';

/**
 * Runs `claude -p` non-interactively with the given prompt piped in via stdin,
 * and returns the raw stdout text. Uses the subscription CLI, not the metered API.
 */
function runClaude(fullPrompt, timeoutMs = TIMEOUT_MS, { effort = DEFAULT_EFFORT, tools = [] } = {}) {
  return new Promise((resolve, reject) => {
    const args = ['-p', '--output-format', 'text', '--model', CLAUDE_MODEL, '--effort', effort];
    // Only the tools a call explicitly asks for exist at all: the process
    // runs in this repo (next to .env), and a draft's input is untrusted text
    // from the web, so no call gets file or shell access. Listed tools are
    // also pre-approved, since -p can't ask.
    args.push('--tools', tools.join(','));
    if (tools.length) args.push('--allowedTools', tools.join(','));
    const child = spawn(CLAUDE_BIN, args, {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill('SIGKILL');
      reject(new Error(`claude -p timed out after ${timeoutMs}ms`));
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8');
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
    });

    child.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        // Some failures (e.g. hitting the subscription's weekly usage limit)
        // print their actual explanation to stdout, not stderr, with stderr
        // left empty — include both so the real reason surfaces instead of
        // a bare "exited with code 1".
        const detail = [stderr.trim(), stdout.trim()].filter(Boolean).join(' | ');
        reject(new Error(`claude -p exited with code ${code}: ${detail.slice(0, 2000)}`));
        return;
      }
      resolve(stdout);
    });

    child.stdin.write(fullPrompt);
    child.stdin.end();
  });
}

/**
 * Extracts the first ```json ... ``` and ```markdown ... ``` fenced blocks
 * from Claude's response text.
 */
function extractFences(text) {
  const jsonMatch = text.match(/```json\s*([\s\S]*?)```/);
  const markdownMatch = text.match(/```markdown\s*([\s\S]*?)```/);

  if (!jsonMatch) {
    throw new Error('No ```json fence found in Claude output');
  }
  if (!markdownMatch) {
    throw new Error('No ```markdown fence found in Claude output');
  }

  let metadata;
  try {
    metadata = JSON.parse(jsonMatch[1].trim());
  } catch (err) {
    throw new Error(`Could not parse JSON fence: ${err.message}`);
  }

  const description = markdownMatch[1].trim();

  return { metadata, description };
}

/**
 * Extracts and parses a single ```json ... ``` fence — for prompts that
 * only produce analysis/scoring output, not a paired markdown body (unlike
 * extractFences, used by the job/company formatting pipeline).
 */
function extractJsonFence(text) {
  const jsonMatch = text.match(/```json\s*([\s\S]*?)```/);
  if (!jsonMatch) {
    throw new Error('No ```json fence found in Claude output');
  }
  try {
    return JSON.parse(jsonMatch[1].trim());
  } catch (err) {
    throw new Error(`Could not parse JSON fence: ${err.message}`);
  }
}

/**
 * Runs the full format pipeline: system prompt + source text -> parsed
 * { metadata, description } object. `context` is extra live guidance placed
 * after the system prompt (see draftContext.js); `tools` is passed through
 * to runClaude.
 */
async function formatWithClaude(systemPrompt, sourceText, { context = '', tools = [] } = {}) {
  const contextPart = context ? `\n\n${context}` : '';
  const fullPrompt = `${systemPrompt}${contextPart}\n\n---\n\nHere is the source content to format:\n\n${sourceText}`;
  const rawOutput = await runClaude(fullPrompt, TIMEOUT_MS, { tools });
  return { ...extractFences(rawOutput), rawOutput };
}

module.exports = { runClaude, extractFences, extractJsonFence, formatWithClaude };
