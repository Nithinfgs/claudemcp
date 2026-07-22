#!/usr/bin/env node

/**
 * ClaudeMCP CLI (`claudemcp` / `mcp-bridge`)
 * Universal Local MCP Tool Broker
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const args = process.argv.slice(2);

console.log('\x1b[36m%s\x1b[0m', '🔌 ClaudeMCP CLI (mcp-bridge) — Universal Local MCP Tool Broker');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Usage:
  claudemcp                Launch local MCP servers management dashboard
  claudemcp --port <3018>  Launch dashboard on custom port
  claudemcp --help         Display command options

Features:
  - Scans system for installed Node and Python MCP servers
  - Generates unified configurations for Claude Desktop & Claude Code
  - Tracks inputs, parameters, and outputs of tools called by Claude
  `);
  process.exit(0);
}

let port = 3018;
const portIdx = args.indexOf('--port');
if (portIdx !== -1 && args[portIdx + 1]) {
  port = parseInt(args[portIdx + 1], 10);
}

console.log(`\x1b[32m%s\x1b[0m`, `🚀 Starting ClaudeMCP config broker on http://localhost:${port}...`);

const vite = spawn('npx', ['vite', '--port', String(port)], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true
});

vite.on('error', (err) => {
  console.error('Failed to start ClaudeMCP server:', err);
  process.exit(1);
});
