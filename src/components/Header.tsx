import React from 'react';
import { ShieldCheck, Github } from 'lucide-react';

interface Props {
  activeToolsCount: number;
}

export const Header: React.FC<Props> = ({ activeToolsCount }) => {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">🔌</div>
        <div>
          <span className="brand-title">ClaudeMCP</span>
        </div>
        <span className="brand-badge">MCP-Bridge 1.0</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#06b6d4', background: 'rgba(6, 182, 212, 0.12)', padding: '4px 10px', borderRadius: 12, border: '1px solid rgba(6, 182, 212, 0.3)', fontWeight: 600 }}>
          <ShieldCheck size={14} />
          <span>Active MCP Servers: {activeToolsCount}</span>
        </div>

        <a
          href="https://github.com/Nithinfgs/claudemcp"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ textDecoration: 'none' }}
        >
          <Github size={14} /> GitHub
        </a>
      </div>
    </header>
  );
};
