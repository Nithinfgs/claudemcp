<div align="center">

# 🔌 ClaudeMCP (`mcp-bridge`)
### Universal Local MCP Tool Broker for Claude Desktop & Claude Code CLI
*Stop editing nested JSON config files manually just to add tools to Claude Desktop or Claude Code. Manage, test, and toggle all your local Model Context Protocol (MCP) servers inside a unified 1-click graphical manager.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB.svg)](https://reactjs.org/)
[![MCP](https://img.shields.io/badge/ModelContextProtocol-Bridge-06B6D4.svg)](https://github.com/Nithinfgs/claudemcp)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**Setting up Model Context Protocol (MCP) servers (SQLite, GitHub, Slack integration) is a tedious manual process. ClaudeMCP provides local tool auto-discovery, unified config file syncing, and live execution tool logging.**

[Quickstart](#-quickstart) · [Features](#-key-features) · [Architecture](#-architecture) · [CLI Usage](#-cli-usage)

---

</div>

## 🌟 Overview

Model Context Protocol (MCP) allows Claude to read local files, query databases, and trigger terminal commands. However, installing new servers requires finding package scopes and manually editing hidden configuration JSON structures.

**ClaudeMCP** is an open-source visual manager, config coordinator, and telemetry supervisor for local MCP servers configured with Claude Desktop and Claude Code CLI. It scans installed scripts on your system, generates configuration overrides, and displays live argument traces.

---

## ✨ Key Features

- **🔌 Tools Auto-Discovery**: Scans your local directories to suggest and setup standard tools (filesystem, sqlite, slack, postgres).
- **⚡ Unified Config Syncing**: Modifies and synchronizes your `claude_desktop_config.json` and custom project instructions in 1-click.
- **📊 Argument Telemetry Logs**: Traces inputs, JSON parameters, outputs, and latencies of tools invoked by Claude.
- **💻 CLI Executable (`mcp-bridge`)**: Command-line binary (`npx claudemcp`) to boot the local coordinator dashboard on port `3018`.

---

## 🏗️ Architecture

```mermaid
graph TD
    A["⚙️ Claude MCP Config (Desktop & Code CLI)"] --> B["🔌 ClaudeMCP Broker (claudemcp)"]
    
    B --> C1["📂 Filesystem Tools server"]
    B --> C2["🛢️ SQLite / Postgres database server"]
    B --> C3["💬 Slack API communications server"]

    C1 --> D["📊 Live Argument & execution Telemetry Logs"]
    C2 --> D
    C3 --> D
```

---

## 🚀 Quickstart

### Option 1: Run via `npx`

```bash
npx claudemcp
```

### Option 2: Clone & Run Locally

```bash
# Clone repository
git clone https://github.com/Nithinfgs/claudemcp.git
cd claudemcp

# Install dependencies
npm install

# Start visual MCP coordinator console
npm run dev
```

Open `http://localhost:3018` in your browser.

---

## 💻 CLI Usage

```bash
# Launch config broker
claudemcp

# Custom port
claudemcp --port 8080

# View help
claudemcp --help
```

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

<div align="center">
  <sub>Maintained by <a href="https://github.com/Nithinfgs">@Nithinfgs</a> and the Model Context Protocol Open Source Community.</sub>
</div>
