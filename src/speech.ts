import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export interface SpeechOptions {
  voice?: string;
  rate?: number;
}

/**
 * Speech synthesis wrapper for macOS `say` command
 */
export class Speech {
  private voice: string;
  private rate: number;

  constructor(options: SpeechOptions = {}) {
    this.voice = options.voice || 'Samantha';
    this.rate = options.rate || 200;
  }

  /**
   * Speak text using macOS say command
   */
  async speak(text: string): Promise<void> {
    try {
      const command = `say -v "${this.voice}" -r ${this.rate} "${text.replace(/"/g, '\\"')}"`;
      await execAsync(command);
    } catch (error) {
      console.error('Speech error:', error);
      throw error;
    }
  }

  /**
   * Acknowledge a new command
   */
  async acknowledgeCommand(): Promise<void> {
    await this.speak('Got it, working on that now');
  }

  /**
   * Report task completion
   */
  async reportComplete(): Promise<void> {
    await this.speak('Task complete. Check your editor.');
  }

  /**
   * Report an error
   */
  async reportError(error: string): Promise<void> {
    await this.speak(`Error: ${error}`);
  }

  /**
   * Get list of available voices on macOS
   */
  static async getAvailableVoices(): Promise<string[]> {
    try {
      const { stdout } = await execAsync('say -v "?"');
      const voices = stdout
        .split('\n')
        .filter(line => line.trim())
        .map(line => line.split(/\s+/)[0]);
      return voices;
    } catch (error) {
      console.error('Error getting voices:', error);
      return [];
    }
  }
}
