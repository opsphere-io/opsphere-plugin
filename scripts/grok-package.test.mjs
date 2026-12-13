import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));

test('Grok native marketplace selects an isolated package and a single remote HTTP MCP', () => {
  const marketplace = json('.grok-plugin/marketplace.json');
  assert.equal(marketplace.plugins[0].source, './opsphere-grok');
  assert.equal(json('opsphere-grok/.grok-plugin/plugin.json').name, 'opsphere');
  const mcp = json('opsphere-grok/.mcp.json');
  assert.deepEqual(mcp, json('opsphere-grok/mcp.json'));
  assert.deepEqual(mcp, { mcpServers: { opsphere: { type: 'http', url: 'https://mcp-cursor.opsphere.io/mcp' } } });
  for (const dir of ['hooks', 'agents', 'commands', 'scripts']) assert.equal(fs.existsSync(path.join(root, 'opsphere-grok', dir)), false);
});

test('Grok workflows bundle their references and preserve the shared memory policy', () => {
  const skills = fs.readdirSync(path.join(root, 'opsphere-grok/skills'));
  assert.equal(skills.length, 13);
  for (const skill of skills) {
    const text = read(`opsphere-grok/skills/${skill}/SKILL.md`);
    assert.match(text, new RegExp(`^name: ${skill}$`, 'm'));
    for (const match of text.matchAll(/\]\((references\/[^)]+)\)/g)) assert.ok(fs.existsSync(path.join(root, 'opsphere-grok/skills', skill, match[1])));
  }
  assert.ok(read('opsphere-grok/skills/incident-investigation/references/workflow.md').includes(read('scripts/memory-policy.canonical.md').trim()));
});

test('Bot onboarding and setup work without generic MCP resources, prompts or chat credentials', () => {
  const onboarding = read('opsphere-grok/skills/opsphere-onboarding/SKILL.md');
  assert.match(onboarding, /Do not invent a `tools\/list` tool/);
  assert.match(onboarding, /or require general MCP resources or prompts/);
  const setup = read('opsphere-grok/skills/configure-integration/SKILL.md');
  assert.match(setup, /Admin → Cloud Catalog/);
  assert.match(setup, /Do not receive a secret just to forward/);
  assert.match(setup, /requires explicit confirmation/);
  assert.doesNotMatch(setup, /ops_configure_integration\(/);
});

test('publication material remains a draft with an explicit missing public SHA gate', () => {
  execFileSync(process.execPath, ['scripts/prepare-grok-submission.mjs', '--check'], { cwd: root });
  const draft = json('docs/grok/submission-draft.json');
  assert.equal(draft.status, 'draft-not-submitted');
  assert.equal(draft.official.localAndAppTestConfirmation, false);
  assert.equal(draft.xaiCatalogEntry.source.sha, null);
  assert.equal(draft.directory.sourceLocked, true);
  assert.equal(draft.logoReview.selectedAsset, 'assets/logo-icon.svg');
  const logo = read(draft.logoReview.selectedAsset);
  assert.match(logo, /width="180" height="180"/);
  assert.match(logo, /<rect[^>]+fill="#[0-9A-Fa-f]+"/);
  assert.equal(draft.plugin.logoUrl.endsWith('/assets/logo-icon.svg'), true);
  assert.deepEqual(draft.xaiCatalogEntry.keywords, ['opsphere', 'opsphere mcp', 'opsphere gateway']);
  for (const component of draft.directory.components) {
    const content = json(`docs/grok/${component.contentFile}`);
    assert.equal(content.name, component.name);
    assert.equal(content.type, component.type);
    assert.ok(content.content);
  }
  const count = type => draft.directory.components.filter(component => component.type === type).length;
  assert.deepEqual(['rule', 'mcp', 'skill', 'command', 'agent'].map(count), [2, 1, 18, 9, 6]);
});
