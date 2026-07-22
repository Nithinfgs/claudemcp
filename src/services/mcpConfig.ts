import { McpServer } from '../types/mcp';

export function getMockConfigServers(): McpServer[] {
  return [
    {
      id: 'srv_sqlite',
      name: 'sqlite-server',
      command: 'npx',
      args: ['-y', '@modelcontextprotocol/server-sqlite', '--db', 'local.db'],
      env: {},
      status: 'active'
    },
    {
      id: 'srv_github',
      name: 'github-server',
      command: 'npx',
      args: ['-y', '@modelcontextprotocol/server-github'],
      env: { GITHUB_PERSONAL_ACCESS_TOKEN: 'ghp_*****' },
      status: 'inactive'
    }
  ];
}

export function compileClaudeDesktopJson(servers: McpServer[]): string {
  const mcpServers: Record<string, any> = {};
  servers.forEach((srv) => {
    if (srv.status === 'active') {
      mcpServers[srv.name] = {
        command: srv.command,
        args: srv.args,
        env: srv.env
      };
    }
  });

  return JSON.stringify({ mcpServers }, null, 2);
}
