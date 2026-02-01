import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import chokidar from 'chokidar';
import { exec } from 'child_process';
import { promisify } from 'util';
import { Speech } from './speech';
import { Logger } from './logger';

const execAsync = promisify(exec);

export interface AgentConfig {
  commandFile?: string;
  voice?: string;
  rate?: number;
  claudeCodePath?: string;
}

/**
 * Voice-controlled development agent
 */
export class DevAgent {
  private commandFile: string;
  private speech: Speech;
  private logger: Logger;
  private watcher: chokidar.FSWatcher | null = null;
  private lastContent: string = '';
  private claudeCodePath: string;
  private isProcessing: boolean = false;

  constructor(config: AgentConfig = {}) {
    this.commandFile = config.commandFile || path.join(os.homedir(), '.wispr-commands.txt');
    this.speech = new Speech({ voice: config.voice, rate: config.rate });
    this.logger = new Logger();
    this.claudeCodePath = config.claudeCodePath || 'claude';
  }

  /**
   * Start watching for commands
   */
  async start(): Promise<void> {
    console.log('🎙️  Dev Agent starting...');
    console.log(`📁 Watching: ${this.commandFile}`);
    console.log('💡 Tip: Write commands to this file using Wispr Flow\n');

    // Ensure command file exists
    this.ensureCommandFile();

    // Initialize with current content
    this.lastContent = this.readCommandFile();

    // Watch for file changes
    this.watcher = chokidar.watch(this.commandFile, {
      persistent: true,
      ignoreInitial: true,
    });

    this.watcher.on('change', async () => {
      await this.handleFileChange();
    });

    console.log('✅ Agent is ready and listening for commands!\n');
  }

  /**
   * Stop watching
   */
  async stop(): Promise<void> {
    if (this.watcher) {
      await this.watcher.close();
      this.watcher = null;
    }
    console.log('🛑 Agent stopped');
  }

  /**
   * Handle file change event
   */
  private async handleFileChange(): Promise<void> {
    if (this.isProcessing) {
      console.log('⏳ Already processing a command, skipping...');
      return;
    }

    const currentContent = this.readCommandFile();

    // Check if content actually changed
    if (currentContent === this.lastContent) {
      return;
    }

    const newCommand = this.extractNewCommand(currentContent);

    if (newCommand) {
      this.lastContent = currentContent;
      await this.executeCommand(newCommand);
    }
  }

  /**
   * Extract new command from file content
   */
  private extractNewCommand(content: string): string | null {
    const trimmed = content.trim();

    if (!trimmed) {
      return null;
    }

    // Get the last line as the new command
    const lines = trimmed.split('\n');
    const lastLine = lines[lines.length - 1].trim();

    if (!lastLine || lastLine === this.lastContent.split('\n').pop()?.trim()) {
      return null;
    }

    return lastLine;
  }

  /**
   * Execute a command
   */
  private async executeCommand(command: string): Promise<void> {
    this.isProcessing = true;
    const startTime = Date.now();

    try {
      console.log(`\n🎯 New command: "${command}"\n`);

      // Acknowledge the command
      await this.speech.acknowledgeCommand();
      this.logger.logStart(command);

      // Execute via Claude Code CLI
      const fullCommand = `${this.claudeCodePath} "${command.replace(/"/g, '\\"')}"`;
      console.log(`⚡ Executing: ${fullCommand}\n`);

      const { stdout, stderr } = await execAsync(fullCommand, {
        cwd: process.cwd(),
        maxBuffer: 1024 * 1024 * 10, // 10MB buffer
      });

      if (stdout) {
        console.log('📤 Output:', stdout);
      }

      if (stderr) {
        console.error('⚠️  Stderr:', stderr);
      }

      const duration = Date.now() - startTime;
      this.logger.logComplete(command, duration);

      // Report completion
      await this.speech.reportComplete();
      console.log(`\n✅ Command completed in ${duration}ms\n`);

    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : String(error);

      console.error(`\n❌ Error executing command: ${errorMessage}\n`);
      this.logger.logError(command, errorMessage);

      // Report error via voice
      await this.speech.reportError('Command failed. Check the logs for details.');

    } finally {
      this.isProcessing = false;
    }
  }

  /**
   * Ensure command file exists
   */
  private ensureCommandFile(): void {
    if (!fs.existsSync(this.commandFile)) {
      fs.writeFileSync(this.commandFile, '', 'utf-8');
      console.log(`📝 Created command file: ${this.commandFile}`);
    }
  }

  /**
   * Read command file
   */
  private readCommandFile(): string {
    try {
      return fs.readFileSync(this.commandFile, 'utf-8');
    } catch (error) {
      console.error('Error reading command file:', error);
      return '';
    }
  }

  /**
   * Get agent status
   */
  getStatus(): object {
    return {
      watching: this.commandFile,
      isProcessing: this.isProcessing,
      active: this.watcher !== null,
    };
  }
}
