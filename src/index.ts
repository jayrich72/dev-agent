#!/usr/bin/env node

import { DevAgent } from './agent';
import { Speech } from './speech';

/**
 * Main entry point for the Dev Agent
 */
async function main() {
  console.log(`
╔═══════════════════════════════════════════════╗
║                                               ║
║   🎙️  Voice-Controlled Dev Agent            ║
║                                               ║
║   Powered by Claude Code + Wispr Flow        ║
║                                               ║
╚═══════════════════════════════════════════════╝
  `);

  // Parse command line arguments
  const args = process.argv.slice(2);
  const config: any = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case '--voice':
      case '-v':
        config.voice = args[++i];
        break;
      case '--rate':
      case '-r':
        config.rate = parseInt(args[++i], 10);
        break;
      case '--file':
      case '-f':
        config.commandFile = args[++i];
        break;
      case '--claude-path':
      case '-c':
        config.claudeCodePath = args[++i];
        break;
      case '--list-voices':
        await listVoices();
        return;
      case '--help':
      case '-h':
        showHelp();
        return;
      default:
        console.error(`Unknown argument: ${arg}`);
        showHelp();
        process.exit(1);
    }
  }

  // Create and start the agent
  const agent = new DevAgent(config);

  // Handle graceful shutdown
  process.on('SIGINT', async () => {
    console.log('\n\n🛑 Shutting down gracefully...');
    await agent.stop();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    console.log('\n\n🛑 Shutting down gracefully...');
    await agent.stop();
    process.exit(0);
  });

  // Start the agent
  try {
    await agent.start();

    // Keep the process running
    process.stdin.resume();

  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

/**
 * List available voices
 */
async function listVoices() {
  console.log('Available macOS voices:\n');
  const voices = await Speech.getAvailableVoices();
  voices.forEach((voice, index) => {
    console.log(`  ${index + 1}. ${voice}`);
  });
  console.log('\nUse --voice <name> to select a voice');
}

/**
 * Show help message
 */
function showHelp() {
  console.log(`
Usage: dev-agent [options]

Options:
  -v, --voice <name>          Set the voice for speech synthesis (default: Samantha)
  -r, --rate <number>         Set the speech rate (default: 200)
  -f, --file <path>           Set the command file path (default: ~/.wispr-commands.txt)
  -c, --claude-path <path>    Set the Claude Code CLI path (default: claude)
  --list-voices               List available macOS voices
  -h, --help                  Show this help message

Examples:
  dev-agent                              # Start with defaults
  dev-agent --voice Alex                 # Use Alex voice
  dev-agent --rate 180                   # Slower speech rate
  dev-agent --file ~/my-commands.txt     # Custom command file
  dev-agent --list-voices                # List available voices

Commands:
  Write commands to the watched file (default: ~/.wispr-commands.txt)
  The agent will execute each new command via Claude Code CLI

Press Ctrl+C to stop the agent
  `);
}

// Run the main function
main().catch((error) => {
  console.error('Unhandled error:', error);
  process.exit(1);
});
