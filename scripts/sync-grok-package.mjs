#!/usr/bin/env node
// Maintainer-only generator. No install hooks or local runtime are shipped.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'opsphere-grok', 'skills');
const workflows = ['endpoint-health', 'incident-investigation', 'ci-investigation', 'postmortem-writer', 'qa-test-investigation', 'qa-release-readiness', 'evidence-backed-verdict', 'run-macro-workflows'];
const overlays = ['opsphere-onboarding', 'reconnect', 'configure-integration', 'open-work-context', 'plan-and-usage'];
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const guard = '\n\n## Grok host boundary\n\nUse only tools exposed by this session. `tools/list` means the host-provided catalog, not a tool to invent. Do not require general MCP resources or MCP prompts. Read bundled reference files directly when needed. Run investigations in this conversation; named workflows are skills, not permission to spawn an agent. Do not ask for credentials in chat. Configure providers in Opsphere Admin, with AWS in Cloud Catalog. Do not change infrastructure or store memory without the user authorization required by the workflow. An explicit instruction not to use Opsphere stops all Opsphere calls.\n';

function filesUnder(dir, prefix = '') {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter(entry => entry.name !== '.DS_Store').flatMap(entry => {
    const relative = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? filesUnder(path.join(dir, entry.name), relative) : [relative];
  }).sort();
}

const generated = new Map();
for (const name of workflows) {
  const source = read(`skills/${name}/SKILL.md`);
  const frontmatter = source.match(/^---\n[\s\S]*?\n---\n/);
  assert.ok(frontmatter, `Missing frontmatter: ${name}`);
  // Keep the full canonical workflow in the package, without a second hand-maintained copy.
  const workflow = source.slice(frontmatter[0].length)
    .replaceAll('Cursor', 'Grok Build')
    .replaceAll('Claude Code', 'Grok Build')
    .replace(/@agent-opsphere:([a-z-]+)/g, '`$1` skill')
    .replace(/@([a-z]+(?:-[a-z]+)+)/g, '$1 skill')
    .replace(/\bsubagent\b/g, 'skill')
    .replace(/\bparent agent\b/g, 'user');
  generated.set(`${name}/SKILL.md`, frontmatter[0] + guard + '\nRead [the investigation workflow](references/workflow.md) before executing this skill.\n');
  generated.set(`${name}/references/workflow.md`, workflow);
  for (const file of filesUnder(path.join(root, 'skills', name, 'references'))) {
    assert.notEqual(file, 'workflow.md', `Reserved generated reference path: ${name}`);
    generated.set(`${name}/references/${file}`, read(`skills/${name}/references/${file}`));
  }
}
for (const name of overlays) generated.set(`${name}/SKILL.md`, read(`scripts/grok-package/${name}.md`));

if (process.argv.includes('--check')) {
  assert.deepEqual(filesUnder(target), [...generated.keys()].sort(), 'Grok package file inventory drift');
  for (const [file, content] of generated) assert.equal(fs.readFileSync(path.join(target, file), 'utf8'), content, `Grok package drift: ${file}`);
  console.log(`grok-package: in sync (${workflows.length + overlays.length} skills)`);
} else {
  fs.mkdirSync(target, { recursive: true });
  for (const file of filesUnder(target)) if (!generated.has(file)) fs.unlinkSync(path.join(target, file));
  for (const [file, content] of generated) {
    fs.mkdirSync(path.dirname(path.join(target, file)), { recursive: true });
    fs.writeFileSync(path.join(target, file), content);
  }
  console.log(`Generated Grok package (${workflows.length + overlays.length} skills)`);
}
