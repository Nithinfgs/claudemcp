import React, { useState } from 'react';
import { DiscoveredTool } from '../types/mcp';
import { X, Plus, Terminal } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  tool: DiscoveredTool | null;
  onInstall: (name: string, cmd: string, args: string[]) => void;
}

export const InstallModal: React.FC<Props> = ({ isOpen, onClose, tool, onInstall }) => {
  const [serverName, setServerName] = useState(tool?.name || '');
  const [command, setCommand] = useState(tool?.defaultCommand || 'npx');
  const [argsInput, setArgsInput] = useState(tool?.defaultArgs.join(' ') || '');

  React.useEffect(() => {
    if (tool) {
      setServerName(tool.name);
      setCommand(tool.defaultCommand);
      setArgsInput(tool.defaultArgs.join(' '));
    }
  }, [tool]);

  if (!isOpen || !tool) return null;

  const handleInstall = () => {
    if (!serverName.trim()) return;
    const splitArgs = argsInput.split(' ').filter(Boolean);
    onInstall(serverName, command, splitArgs);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Plus size={22} color="#06b6d4" />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700 }}>
              Install MCP Server
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Server Registration Identifier
            </label>
            <input
              type="text"
              value={serverName}
              onChange={(e) => setServerName(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13 }}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Execution Command
            </label>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13, fontFamily: 'var(--font-mono)' }}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Arguments (space separated)
            </label>
            <input
              type="text"
              value={argsInput}
              onChange={(e) => setArgsInput(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13, fontFamily: 'var(--font-mono)' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleInstall}>Confirm Installation</button>
        </div>
      </div>
    </div>
  );
};
