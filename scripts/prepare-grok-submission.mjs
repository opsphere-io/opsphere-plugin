#!/usr/bin/env node
// Generate review materials only. This script never contacts or submits to a marketplace.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const json = relative => JSON.parse(read(relative));
const body = text => text.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
const description = text => text.match(/^description: (.+)$/m)?.[1] ?? '';
const files = dir => fs.readdirSync(path.join(root, dir)).filter(name => !name.startsWith('.')).sort();
const components = [];
for (const [dir, type] of [['rules', 'rule'], ['commands', 'command'], ['agents', 'agent']]) {
  for (const file of files(dir).filter(name => /\.(md|mdc)$/.test(name))) {
    const text = read(`${dir}/${file}`);
    components.push({ type, name: file.replace(/\.(md|mdc)$/, ''), description: description(text), sourcePath: `${dir}/${file}`, content: body(text) });
  }
}
for (const name of files('skills')) {
  const text = read(`skills/${name}/SKILL.md`);
  const referenceDir = path.join(root, 'skills', name, 'references');
  const references = fs.existsSync(referenceDir) ? files(`skills/${name}/references`).map(file => ({ sourcePath: `skills/${name}/references/${file}`, content: read(`skills/${name}/references/${file}`) })) : [];
  components.push({ type: 'skill', name, description: description(text), sourcePath: `skills/${name}/SKILL.md`, content: body(text), references });
}
components.push({ type: 'mcp', name: 'opsphere', description: 'Remote Opsphere MCP with browser OAuth', content: JSON.stringify(json('mcp.json').mcpServers.opsphere, null, 2) });
const componentFiles = new Map();
const componentIndex = components.map(component => {
  const relative = `components/${component.type}/${component.name}.json`;
  componentFiles.set(relative, `${JSON.stringify(component, null, 2)}\n`);
  return { type: component.type, name: component.name, sourcePath: component.sourcePath ?? 'mcp.json', contentFile: relative };
});
const draft = {
  status: 'draft-not-submitted',
  publisher: { firstName: 'José Julián', lastName: 'Ariza Valderrama', email: 'contact@opsphere.io', organization: 'Opsphere', requestedHandle: 'opsphere' },
  plugin: { name: 'Opsphere', version: json('.cursor-plugin/plugin.json').version, repository: 'https://github.com/opsphere-io/opsphere-plugin', website: 'https://opsphere.io', logoUrl: 'https://raw.githubusercontent.com/opsphere-io/opsphere-plugin/main/plugins/opsphere/assets/logo-icon.svg', description: 'Investigate incidents, failed CI pipelines, deployments and endpoint health in Grok Build and Grok Bot through the Opsphere remote MCP gateway. Browser OAuth, workspace-scoped access and guided operational workflows.' },
  directory: { url: 'https://grok-build.directory/plugins/opsphere', importedRepository: 'https://github.com/impactotecnologico/mcp-ops-plugin', sourceLocked: true, action: 'Update existing components after approval. Request a source migration from directory maintainers; the editor does not allow changing the imported repository. Do not unpublish, delete or create a duplicate to bypass that restriction.', components: componentIndex },
  official: { url: 'https://grok.com/marketplace/submit-a-plugin', requestedSurfaces: ['Cursor (Grok Build editor)', 'Grok Bot'], localAndAppTestConfirmation: false, howToTest: 'Use the exact approved public revision. Editor: import the repository marketplace and install opsphere from plugins/opsphere/. Terminal: validate and install opsphere-grok/. Bot: add the remote HTTPS MCP connector and authenticate. Run onboarding, inspect usage, then DNS/HTTP/TLS on an agreed public host. Verify workspace and denial cases using the linked acceptance matrices. Do not collect provider credentials in chat.', blockers: ['Real-client OAuth/refresh/workspace acceptance is not recorded yet.', 'Bot skill/package import acceptance must be verified.', 'The candidate revision must be reviewed and published before a remote install can be tested.', 'Publisher terms and final submission require the publication authorization.'] },
  xaiCatalogEntry: { name: 'opsphere', description: 'Opsphere operational investigations with remote MCP and guided Grok skills.', category: 'monitoring', source: { source: 'url', url: 'https://github.com/opsphere-io/opsphere-plugin.git', path: 'opsphere-grok', sha: null }, homepage: 'https://opsphere.io', keywords: ['opsphere', 'opsphere mcp', 'opsphere gateway'], domains: ['opsphere.io'] },
  logoReview: { suppliedUrl: 'https://opsphere.io/logo.png', httpStatus: 200, width: 232, height: 256, meetsSquareRequirement: false, selectedAsset: 'assets/logo-icon.svg', selectedWidth: 180, selectedHeight: 180, backgroundPlate: true, action: 'Use the existing square Opsphere brand SVG. Preserve the supplied PNG unchanged. The pinned release snapshot uses the exact commit URL for the selected asset.' },
  xaiPinStatus: 'Pending final reviewed, publicly reachable commit. null is an explicit blocker, not a valid catalog pin.',
};
const output = `${JSON.stringify(draft, null, 2)}\n`;
const destination = path.join(root, 'docs/grok/submission-draft.json');
for (const [relative, content] of componentFiles) {
  const file = path.join(root, 'docs/grok', relative);
  if (process.argv.includes('--check')) assert.equal(fs.readFileSync(file, 'utf8'), content, `Component review drift: ${relative}`);
  else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content); }
}
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(destination, 'utf8'), output, 'Grok submission material drift');
else { fs.mkdirSync(path.dirname(destination), { recursive: true }); fs.writeFileSync(destination, output); }
console.log(`Grok publication review material ${process.argv.includes('--check') ? 'verified' : 'prepared'}; nothing submitted`);
