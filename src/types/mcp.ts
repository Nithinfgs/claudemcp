export interface McpServer {
  id: string;
  name: string;
  command: string;
  args: string[];
  env: Record<string, string>;
  status: 'active' | 'inactive';
}

export interface DiscoveredTool {
  name: string;
  description: string;
  defaultCommand: string;
  defaultArgs: string[];
}

export interface ExecutionLog {
  id: string;
  timestamp: string;
  serverName: string;
  toolName: string;
  arguments: Record<string, any>;
  status: 'success' | 'failed';
  durationMs: number;
}
