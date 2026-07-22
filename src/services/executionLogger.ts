import { ExecutionLog } from '../types/mcp';

export function getMockExecutionLogs(): ExecutionLog[] {
  return [
    {
      id: 'log_1',
      timestamp: '16:50:10',
      serverName: 'sqlite-server',
      toolName: 'query_db',
      arguments: { sql: 'SELECT * FROM users LIMIT 5;' },
      status: 'success',
      durationMs: 45
    },
    {
      id: 'log_2',
      timestamp: '16:51:15',
      serverName: 'sqlite-server',
      toolName: 'schema_info',
      arguments: {},
      status: 'success',
      durationMs: 12
    }
  ];
}

export function simulateToolCall(serverName: string, toolName: string, args: Record<string, any>): ExecutionLog {
  return {
    id: 'log_' + Date.now(),
    timestamp: new Date().toLocaleTimeString(),
    serverName,
    toolName,
    arguments: args,
    status: 'success',
    durationMs: Math.floor(Math.random() * 80 + 20)
  };
}
