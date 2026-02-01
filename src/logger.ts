import * as fs from 'fs';
import * as path from 'path';

export interface TaskLog {
  timestamp: string;
  command: string;
  status: 'started' | 'completed' | 'error';
  error?: string;
  duration?: number;
}

/**
 * Logger for task tracking and history
 */
export class Logger {
  private logFile: string;

  constructor(logDir: string = path.join(__dirname, '..', 'logs')) {
    // Ensure log directory exists
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    this.logFile = path.join(logDir, 'tasks.log');
  }

  /**
   * Log a task event
   */
  log(entry: TaskLog): void {
    const logEntry = JSON.stringify(entry);
    const formattedEntry = `[${entry.timestamp}] ${entry.status.toUpperCase()}: ${entry.command}${
      entry.error ? ` - Error: ${entry.error}` : ''
    }${entry.duration ? ` (${entry.duration}ms)` : ''}\n`;

    // Append to log file
    fs.appendFileSync(this.logFile, formattedEntry, 'utf-8');

    // Also log to console
    console.log(formattedEntry.trim());
  }

  /**
   * Log task start
   */
  logStart(command: string): void {
    this.log({
      timestamp: new Date().toISOString(),
      command,
      status: 'started',
    });
  }

  /**
   * Log task completion
   */
  logComplete(command: string, duration: number): void {
    this.log({
      timestamp: new Date().toISOString(),
      command,
      status: 'completed',
      duration,
    });
  }

  /**
   * Log task error
   */
  logError(command: string, error: string): void {
    this.log({
      timestamp: new Date().toISOString(),
      command,
      status: 'error',
      error,
    });
  }

  /**
   * Get recent task history
   */
  getHistory(limit: number = 10): string[] {
    try {
      if (!fs.existsSync(this.logFile)) {
        return [];
      }

      const content = fs.readFileSync(this.logFile, 'utf-8');
      const lines = content.trim().split('\n');
      return lines.slice(-limit);
    } catch (error) {
      console.error('Error reading log history:', error);
      return [];
    }
  }

  /**
   * Clear log file
   */
  clear(): void {
    if (fs.existsSync(this.logFile)) {
      fs.writeFileSync(this.logFile, '', 'utf-8');
      console.log('Log file cleared');
    }
  }
}
