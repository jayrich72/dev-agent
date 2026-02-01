# Quick Start Guide

## Installation & Setup (5 minutes)

### 1. Install Dependencies
```bash
cd dev-agent
npm install
npm run build
```

### 2. Test the Agent
```bash
# Test voice output (should hear "Got it, working on that now")
node dist/index.js --help
```

### 3. Create Command File
```bash
touch ~/.wispr-commands.txt
```

### 4. Start the Agent
```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════════╗
║                                               ║
║   🎙️  Voice-Controlled Dev Agent            ║
║                                               ║
║   Powered by Claude Code + Wispr Flow        ║
║                                               ║
╚═══════════════════════════════════════════════╝

🎙️  Dev Agent starting...
📁 Watching: /Users/you/.wispr-commands.txt
💡 Tip: Write commands to this file using Wispr Flow

✅ Agent is ready and listening for commands!
```

## Testing Without Wispr Flow

### Manual Test

In a second terminal, append a command:
```bash
echo "List files in the current directory" >> ~/.wispr-commands.txt
```

You should hear:
1. "Got it, working on that now"
2. See Claude Code execute the command
3. "Task complete. Check your editor."

### Test with Different Voices

```bash
# List available voices
npm start -- --list-voices

# Try different voices
npm start -- --voice Alex
npm start -- --voice Daniel
npm start -- --voice Samantha
```

## Setting Up Wispr Flow

### 1. Download Wispr Flow
Visit [wisprflow.com](https://wisprflow.com) and install the app.

### 2. Configure Output Mode

1. Open Wispr Flow preferences
2. Under "Output":
   - Mode: "Append to File"
   - File: `~/.wispr-commands.txt`
   - Check "Add newline after each command"

### 3. Set Hotkey

Choose a hotkey (e.g., `Cmd + Shift + Space`)

### 4. Test Voice Commands

1. Ensure the dev-agent is running (`npm start`)
2. Press your Wispr Flow hotkey
3. Say: "Create a new file called test.txt"
4. Release the hotkey
5. Listen for audio feedback and watch the agent work!

## Common Commands to Try

- "Create a new React component called Button"
- "Fix TypeScript errors in the current directory"
- "Add error handling to the API client"
- "Write unit tests for the UserService"
- "Add a README to this project"
- "Refactor this code to use async await"

## Troubleshooting

### No audio feedback
```bash
# Test macOS say command
say "This is a test"

# If that doesn't work, check system audio settings
```

### Commands not executing
```bash
# Check if Claude Code CLI is installed
which claude

# Test Claude Code manually
claude "List files"
```

### File watching not working
```bash
# Verify file exists
ls -la ~/.wispr-commands.txt

# Check permissions
chmod 644 ~/.wispr-commands.txt

# Test manually
echo "Test command" >> ~/.wispr-commands.txt
```

## Next Steps

1. **Customize voice**: Try different voices with `--voice` flag
2. **Review logs**: Check `logs/tasks.log` for execution history
3. **Adjust speech rate**: Use `--rate` flag (slower: 150, faster: 250)
4. **Create workflows**: Save common commands in text files for quick access

## Pro Tips

- Keep commands natural and conversational
- Be specific but concise
- Review the logs to see execution times
- Use Ctrl+C to stop the agent cleanly
- Run the agent in a dedicated terminal window
- Consider adding an alias: `alias devagent='cd ~/path/to/dev-agent && npm start'`

Enjoy your hands-free development experience! 🎙️✨
