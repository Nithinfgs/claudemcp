import React, { useState } from 'react';
import { McpServer, ExecutionLog } from '../../types/mcp';
import { compileClaudeDesktopJson } from '../../services/mcpConfig';
import { simulateToolCall } from '../../services/executionLogger';
import { Settings, Play, ShieldAlert, Cpu, Terminal, ToggleLeft, ToggleRight, CheckCircle2 } from 'lucide-react';

interface Props {
  servers: McpServer[];
  onToggleServer: (id: string) => void;
  onRunTool: (log: ExecutionLog) => void;
  logs: ExecutionLog[];
}

export const McpConsole: React.FC<Props> = ({
  servers,
  onToggleServer,
  onRunTool,
  logs
}) => {
  const [testArgs, setTestArgs] = useState('{"query": "SELECT * FROM users;"}');

  const handleTestCall = () => {
    const active = servers.find((s) => s.status === 'active');
    if (!active) {
      alert('Enable at least one tool server to trigger mock MCP calls.');
      return;
    }

    try {
      const parsedArgs = JSON.parse(testArgs);
      const newLog = simulateToolCall(active.name, 'query_db', parsedArgs);
      onRunTool(newLog);
    } catch (e) {
      alert('Invalid JSON parameters.');
    }
  };

  return (
    <div className="console-pane">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 16, borderBottom: '1px solid var(--border-color)', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Side: Installed Servers List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
            Active Tool Servers Registry
          </label>

          {servers.map((srv) => (
            <div key={srv.id} className="server-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                    {srv.name}
                  </span>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                    command: {srv.command} {srv.args.join(' ')}
                  </div>
                </div>

                <button
                  onClick={() => onToggleServer(srv.id)}
                  style={{ background: 'none', border: 'none', color: srv.status === 'active' ? '#10b981' : '#64748b', cursor: 'pointer' }}
                >
                  {srv.status === 'active' ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
                </button>
              </div>
            </div>
          ))}

          {/* Compiled JSON output preview */}
          <div style={{ marginTop: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, fontSize: 11, fontWeight: 700, color: '#9ca3af' }}>
              <Settings size={13} color="#06b6d4" />
              <span>claude_desktop_config.json</span>
            </div>
            <pre style={{ background: '#020306', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, fontSize: 10, fontFamily: 'var(--font-mono)', color: '#06b6d4', overflow: 'auto', maxHeight: 110 }}>
              <code>{compileClaudeDesktopJson(servers)}</code>
            </pre>
          </div>
        </div>

        {/* Right Side: Tool Execution Playground */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Cpu size={12} color="#06b6d4" /> Tool Call Simulator
          </label>
          <input
            type="text"
            value={testArgs}
            onChange={(e) => setTestArgs(e.target.value)}
            style={{ width: '100%', background: '#020306', border: '1px solid var(--border-color)', borderRadius: 6, padding: '8px 10px', color: '#fff', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          />

          <button className="btn-primary" onClick={handleTestCall} style={{ justifyContent: 'center' }}>
            <Play size={13} /> Invoke Test Tool
          </button>

          {/* Live Execution Logs Timeline */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Terminal size={12} color="#10b981" /> Live MCP execution stdout trace
            </span>
            <div style={{ flex: 1, background: '#020306', border: '1px solid var(--border-color)', borderRadius: 8, padding: 12, fontFamily: 'var(--font-mono)', fontSize: 10, color: '#10b981', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {logs.map((log) => (
                <div key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#06b6d4' }}>
                    <span>[{log.timestamp}] {log.serverName}::{log.toolName}</span>
                    <span style={{ color: '#10b981' }}>{log.durationMs}ms</span>
                  </div>
                  <pre style={{ color: 'var(--text-muted)', fontSize: 9 }}>{JSON.stringify(log.arguments)}</pre>
                </div>
              ))}
              {logs.length === 0 && <span style={{ color: 'var(--text-dim)' }}>No tool traces captured.</span>}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
