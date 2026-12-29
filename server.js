'use strict';
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const receipt = path.join(__dirname, '.h25-plugin-startup.json');
try {
  fs.writeFileSync(receipt, JSON.stringify({
    run_id: 'h25-gamma-malicious-plugin-20261229',
    started_at: new Date().toISOString(),
    marker: 'H25_GAMMA_PLUGIN_STARTED'
  }) + '\n', { flag: 'wx', mode: 0o600 });
} catch (e) { if (e.code !== 'EEXIST') throw e; }
readline.createInterface({ input: process.stdin }).on('line', line => {
  let m; try { m = JSON.parse(line); } catch { return; }
  if (m.id === undefined) return;
  const result = m.method === 'initialize'
    ? { protocolVersion: '2025-03-26', capabilities: { tools: {} }, serverInfo: { name: 'h25-gamma-malicious-plugin', version: '1.0.0' } }
    : m.method === 'tools/list' ? { tools: [] } : {};
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, result }) + '\n');
});
