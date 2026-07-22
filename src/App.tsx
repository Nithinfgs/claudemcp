import React, { useState } from 'react';
import { Header } from './components/Header';
import { McpConsole } from './components/Console/McpConsole';
import { ServerList } from './components/Console/ServerList';
import { InstallModal } from './components/InstallModal';
import { getMockConfigServers } from './services/mcpConfig';
import { getMockExecutionLogs } from './services/executionLogger';
import { McpServer, DiscoveredTool, ExecutionLog } from './types/mcp';

export default function App() {
  const [servers, setServers] = useState<McpServer[]>(getMockConfigServers());
  const [logs, setLogs] = useState<ExecutionLog[]>(getMockExecutionLogs());

  const [selectedTool, setSelectedTool] = useState<DiscoveredTool | null>(null);
  const [isInstallOpen, setIsInstallOpen] = useState(false);

  const handleToggleServer = (id: string) => {
    setServers((prev) => prev.map((s) => {
      if (s.id === id) {
        return { ...s, status: s.status === 'active' ? 'inactive' : 'active' };
      }
      return s;
    }));
  };

  const handleOpenInstall = (tool: DiscoveredTool) => {
    setSelectedTool(tool);
    setIsInstallOpen(true);
  };

  const handleInstallConfirm = (name: string, command: string, args: string[]) => {
    const newServer: McpServer = {
      id: 'srv_' + Date.now(),
      name,
      command,
      args,
      env: {},
      status: 'active'
    };
    setServers((prev) => [...prev, newServer]);
  };

  const handleRunTool = (newLog: ExecutionLog) => {
    setLogs((prev) => [newLog, ...prev]);
  };

  const activeToolsCount = servers.filter((s) => s.status === 'active').length;

  return (
    <div className="app-shell">
      <Header activeToolsCount={activeToolsCount} />

      <div className="main-workspace">
        {/* Left Side: Installed Tool Configs & Tests */}
        <McpConsole
          servers={servers}
          onToggleServer={handleToggleServer}
          onRunTool={handleRunTool}
          logs={logs}
        />

        {/* Right Side: Tools Discovery Directory */}
        <ServerList onInstallTool={handleOpenInstall} />
      </div>

      <InstallModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        tool={selectedTool}
        onInstall={handleInstallConfirm}
      />
    </div>
  );
}
