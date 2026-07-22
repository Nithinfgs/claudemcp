import React from 'react';
import { DiscoveredTool } from '../../types/mcp';
import { getDiscoveredTools } from '../../services/discoveryEngine';
import { Sparkles, HardDrive, Plus, Terminal } from 'lucide-react';

interface Props {
  onInstallTool: (tool: DiscoveredTool) => void;
}

export const ServerList: React.FC<Props> = ({ onInstallTool }) => {
  const discovered = getDiscoveredTools();

  return (
    <div className="discovery-pane">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <Sparkles size={18} color="#06b6d4" />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700 }}>
          MCP Tools Auto-Discovery
        </h3>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8, display: 'block' }}>
          Discovered Local Modules
        </label>

        {discovered.map((tool) => (
          <div key={tool.name} className="discovered-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                {tool.name}
              </span>
              <button
                className="btn-primary"
                onClick={() => onInstallTool(tool)}
                style={{ padding: '4px 10px', fontSize: 11 }}
              >
                <Plus size={12} /> Install Tool
              </button>
            </div>

            <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>
              {tool.description}
            </p>
          </div>
        ))}
      </div>

      {/* CLI environment specs */}
      <div style={{ background: '#020306', border: '1px solid var(--border-color)', borderRadius: 10, padding: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          <HardDrive size={14} color="#10b981" /> Host Environment Status
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          • Signaling Channel: <span style={{ color: '#06b6d4' }}>Standard I/O (stdio)</span><br />
          • Config Path: <span style={{ color: '#10b981' }}>~/Library/Application Support/Claude</span><br />
          • CLI Parser: <span style={{ color: '#6366f1' }}>Node v20.x active</span>
        </div>
      </div>
    </div>
  );
};
