// Per-launch underscore wire names for clients that reject dotted names
// (e.g. Antigravity on Windows), without changing the actor.
const test = require('node:test');
const assert = require('node:assert/strict');
const { underscoreWireTools, resolveUnderscoreWireName } = require('../src/mcp-server');
const { parseArgs } = require('../bin/toolsenabled-host');

const tools = [
  { name: 'system.status', inputSchema: { type: 'object' } },
  { name: 'agent_comms.local_roster', inputSchema: { type: 'object' } },
];

test('local actor keeps dotted names by default', () => {
  assert.deepEqual(underscoreWireTools(tools, 'local').map(t => t.name),
    ['system.status', 'agent_comms.local_roster']);
});

test('--underscore-tool-names advertises underscore names for the local actor', () => {
  assert.deepEqual(underscoreWireTools(tools, 'local', { underscoreToolNames: true }).map(t => t.name),
    ['system_status', 'agent_comms_local_roster']);
  assert.equal(resolveUnderscoreWireName('system_status', tools), 'system.status');
  assert.throws(() => resolveUnderscoreWireName('system.status', tools), /not advertised/);
});

test('parseArgs accepts --underscore-tool-names only for serve', () => {
  assert.equal(parseArgs(['serve', '--underscore-tool-names', '--actor', 'local']).underscoreToolNames, true);
  assert.throws(() => parseArgs(['status', '--underscore-tool-names']), /applies only to serve/);
});
