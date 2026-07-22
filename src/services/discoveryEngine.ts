import { DiscoveredTool } from '../types/mcp';

export function getDiscoveredTools(): DiscoveredTool[] {
  return [
    {
      name: 'filesystem-server',
      description: 'Provides local file read/write permissions directly to Claude.',
      defaultCommand: 'npx',
      defaultArgs: ['-y', '@modelcontextprotocol/server-filesystem', '/Users/nithinselvaraj']
    },
    {
      name: 'postgres-server',
      description: 'Allow Claude to query and introspect local PostgreSQL schemas.',
      defaultCommand: 'npx',
      defaultArgs: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://localhost:5432/dev']
    },
    {
      name: 'slack-server',
      description: 'Send alerts and query channels from Claude Desktop.',
      defaultCommand: 'npx',
      defaultArgs: ['-y', '@modelcontextprotocol/server-slack']
    }
  ];
}
