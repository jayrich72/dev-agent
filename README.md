# 🎙️ Voice-Controlled Dev Agent

A local voice-controlled development agent that integrates Wispr Flow with Claude Code. Execute development tasks hands-free using voice commands with real-time audio feedback.

## Features

- 🎤 **Voice Command Input**: Use Wispr Flow to dictate commands
- 🔊 **Audio Feedback**: macOS `say` command provides task acknowledgment and completion notifications
- 📝 **Task Logging**: All commands are logged with timestamps and execution times
- ⚡ **Claude Code Integration**: Executes commands via Claude Code CLI
- 🛡️ **Error Handling**: Graceful error handling with voice feedback
- 🔧 **Configurable**: Customize voice, speech rate, and file locations

## Prerequisites

- macOS (for `say` command)
- Node.js 18+ and npm
- Claude Code CLI installed and in PATH
- Wispr Flow (optional, for voice input)

## Installation

1. Install dependencies:

```bash
cd dev-agent
npm install
```

2. Build the TypeScript project:

```bash
npm run build
```

3. (Optional) Link globally for easy access:

```bash
npm link
```

## Usage

### Basic Usage

Start the agent with default settings:

```bash
npm start
```

Or if linked globally:

```bash
dev-agent
```

### Command Line Options

```bash
dev-agent [options]

Options:
  -v, --voice <name>          Set the voice for speech synthesis (default: Samantha)
  -r, --rate <number>         Set the speech rate (default: 200)
  -f, --file <path>           Set the command file path (default: ~/.wispr-commands.txt)
  -c, --claude-path <path>    Set the Claude Code CLI path (default: claude)
  --list-voices               List available macOS voices
  -h, --help                  Show this help message
```

### Examples

List available voices:
```bash
dev-agent --list-voices
```

Use a different voice:
```bash
dev-agent --voice Alex
```

Custom command file:
```bash
dev-agent --file ~/my-commands.txt
```

Slower speech rate:
```bash
dev-agent --rate 180
```

## Wispr Flow Integration

### Setup

1. Install Wispr Flow from [wisprflow.com](https://wisprflow.com)

2. Configure Wispr Flow to write commands to `~/.wispr-commands.txt`:
   - Open Wispr Flow settings
   - Set output mode to "Append to File"
   - Set file path to `~/.wispr-commands.txt`
   - Enable "New Line After Each Command"

3. Start the Dev Agent:
```bash
npm start
```

4. Use Wispr Flow to dictate commands:
   - Press your Wispr Flow hotkey
   - Say your command: "Create a new React component called UserProfile"
   - The agent will acknowledge and execute via Claude Code

### Example Workflow

1. Press Wispr Flow hotkey
2. Say: "Fix the TypeScript errors in the payment module"
3. Agent responds: "Got it, working on that now"
4. Agent executes: `claude "Fix the TypeScript errors in the payment module"`
5. Agent responds: "Task complete. Check your editor."

## Command File Format

The agent watches `~/.wispr-commands.txt` (or custom path) for new commands. Each line should contain one command.

Example file content:
```
Create a new API endpoint for user authentication
Add error handling to the data fetcher
Write unit tests for the PaymentService class
```

The agent processes the last (most recent) command when the file changes.

## Task Logging

All tasks are logged to `logs/tasks.log` with:
- Timestamp (ISO 8601)
- Command text
- Status (started/completed/error)
- Duration (for completed tasks)
- Error messages (for failed tasks)

Example log entry:
```
[2026-02-01T16:30:45.123Z] STARTED: Create a new React component called UserProfile
[2026-02-01T16:30:52.456Z] COMPLETED: Create a new React component called UserProfile (7333ms)
```

## Development

### Project Structure

```
dev-agent/
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── src/
│   ├── index.ts         # Main entry point with CLI argument parsing
│   ├── agent.ts         # Core agent logic and file watching
│   ├── speech.ts        # macOS say command wrapper
│   └── logger.ts        # Task logging utilities
├── dist/                # Compiled JavaScript (generated)
├── logs/
│   └── tasks.log        # Task execution log
└── README.md
```

### Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled agent
- `npm run dev` - Build and run in one command
- `npm run watch` - Watch mode for development

### Building from Source

```bash
# Clone or navigate to the project
cd dev-agent

# Install dependencies
npm install

# Build
npm run build

# Run
npm start
```

## Troubleshooting

### Agent not detecting commands

1. Verify the command file exists:
```bash
ls -la ~/.wispr-commands.txt
```

2. Check file permissions:
```bash
chmod 644 ~/.wispr-commands.txt
```

3. Test manually by appending to the file:
```bash
echo "Test command" >> ~/.wispr-commands.txt
```

### No audio feedback

1. Test macOS `say` command:
```bash
say "Hello, this is a test"
```

2. Check system audio settings and volume

3. List available voices:
```bash
dev-agent --list-voices
```

### Claude Code not found

1. Verify Claude Code CLI is installed:
```bash
which claude
```

2. If in a different location, use the `--claude-path` option:
```bash
dev-agent --claude-path /path/to/claude
```

### Commands not executing

1. Check the logs:
```bash
tail -f dev-agent/logs/tasks.log
```

2. Verify Claude Code CLI works standalone:
```bash
claude "List files in the current directory"
```

3. Check for errors in the agent console output

## Voice Options

Popular macOS voices for development:
- **Samantha** (default) - Clear, natural female voice
- **Alex** - Natural male voice
- **Daniel** - British male voice
- **Karen** - Australian female voice
- **Moira** - Irish female voice

List all available voices:
```bash
dev-agent --list-voices
```

## Security Notes

- The agent executes commands via Claude Code CLI with full system access
- Only use trusted command sources (e.g., your own Wispr Flow input)
- Review the command file permissions to ensure only you can write to it
- Consider adding the command file to `.gitignore` if it contains sensitive information

## Tips

1. **Keep commands concise**: Voice-to-text works best with clear, concise commands
2. **Use natural language**: Claude Code understands natural language well
3. **Review logs**: Check `logs/tasks.log` for execution history
4. **Customize voice**: Find a voice that's clear and pleasant for extended use
5. **Multiple terminals**: Run the agent in one terminal, work in another

## Example Commands

Here are some example commands that work well:

- "Create a new React component called UserProfile"
- "Fix all TypeScript errors in the current directory"
- "Add error handling to the API client"
- "Write unit tests for the AuthService class"
- "Refactor the payment processing function"
- "Add JSDoc comments to all exported functions"
- "Update the README with installation instructions"
- "Create a new API endpoint for user registration"

## License

MIT

## Contributing

This is a personal development tool. Feel free to fork and customize for your needs.

## Support

For issues or questions, check:
1. The troubleshooting section above
2. Claude Code documentation
3. Wispr Flow documentation
