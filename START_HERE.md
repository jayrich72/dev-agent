# 🎙️ Voice-Controlled Dev Agent

**Location**: `/Users/jasonrichard/Documents/dev-agent`

## What Is This?

A TypeScript-based development agent that:
- ✅ Watches a file for new commands
- ✅ Executes commands via Claude Code CLI
- ✅ Provides voice feedback using macOS text-to-speech
- ✅ Logs all tasks with timestamps
- ⚠️ Semi-automated (not fully hands-free due to Wispr Flow Free limitations)

## Quick Start

```bash
cd /Users/jasonrichard/Documents/dev-agent
npm start
```

Then in another terminal:
```bash
echo "Your command here" >> ~/.wispr-commands.txt
```

## Documentation

📖 **Read these files in order:**

1. **[START_HERE.md](START_HERE.md)** ← You are here
2. **[CURRENT_SETUP.md](CURRENT_SETUP.md)** - How everything is configured now
3. **[RAYCAST_INTEGRATION.md](RAYCAST_INTEGRATION.md)** - How to use with Raycast
4. **[QUICKSTART.md](QUICKSTART.md)** - 5-minute getting started guide
5. **[README.md](README.md)** - Complete reference documentation

**Additional Resources:**
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Technical architecture
- **[INSTALL.md](INSTALL.md)** - Installation options
- **[PROJECT_STRUCTURE.txt](PROJECT_STRUCTURE.txt)** - Visual file structure
- **[example-commands.txt](example-commands.txt)** - Sample commands

## Current Workflow

### With Wispr Flow + Raycast

1. **Start agent**: `cd /Users/jasonrichard/Documents/dev-agent && npm start`
2. **Dictate**: Press Wispr Flow hotkey (`Fn`), say command
3. **Copy**: `Cmd + A`, then `Cmd + C`
4. **Send**: Open Raycast, type "Send Clipboard to Dev Agent"
5. **Listen**: Voice feedback confirms execution

### Manual Testing

```bash
# Terminal 1
cd /Users/jasonrichard/Documents/dev-agent
npm start

# Terminal 2
echo "List all files in the current directory" >> ~/.wispr-commands.txt
```

## Key Files

```
dev-agent/
├── src/                    # TypeScript source
│   ├── index.ts           # CLI entry point
│   ├── agent.ts           # Core logic
│   ├── speech.ts          # Voice feedback
│   └── logger.ts          # Task logging
├── dist/                  # Compiled JS
├── logs/tasks.log         # Execution log
└── [docs...]             # All the .md files
```

## Raycast Integration

**Script**: `~/Documents/Raycast Scripts/send-clipboard-to-dev-agent.sh`

**Usage**: 
- Copy text
- Open Raycast
- Type: "Send Clipboard to Dev Agent"

See **[RAYCAST_INTEGRATION.md](RAYCAST_INTEGRATION.md)** for details.

## Why Not Fully Automated?

**TL;DR**: Wispr Flow Free only does transcription, not automation.

- ✅ **What works**: Voice → Text (Wispr Flow), Text → Execution (Dev Agent)
- ❌ **What's manual**: Copying text and triggering Raycast
- 💰 **Potential fix**: Wispr Flow Pro's Command Mode (untested)

See **[CURRENT_SETUP.md](CURRENT_SETUP.md)** for full explanation.

## Example Commands

Once running, try commands like:
- "Create a new React component called Button"
- "Fix TypeScript errors in the current directory"
- "Add error handling to the API client"
- "Write unit tests for the UserService"

## Configuration

```bash
# Different voice
npm start -- --voice Alex

# Faster speech
npm start -- --rate 250

# Custom command file
npm start -- --file ~/my-commands.txt

# List available voices
npm start -- --list-voices
```

## Troubleshooting

### No voice feedback
```bash
say "Test"  # Should hear audio
```

### Commands not executing
```bash
which claude  # Should show Claude Code CLI path
```

### Raycast script not found
Open Raycast → "Reload Script Directories"

## Project Status

- **Built**: February 1, 2026
- **Status**: ✅ Functional, ⚠️ Semi-automated
- **Recommendation**: Good proof of concept; revisit when better voice tools emerge

## Next Steps

If you return to this project:

1. **Try Wispr Flow Pro** - Test Command Mode automation
2. **Build Apple Shortcut** - "Hey Siri, send to dev agent"
3. **Wait for better tools** - Voice coding is emerging
4. **Use as-is** - Current workflow reduces some friction

## Quick Reference

```bash
# Start
cd /Users/jasonrichard/Documents/dev-agent && npm start

# Test
echo "Test command" >> ~/.wispr-commands.txt

# View logs
tail -f logs/tasks.log

# Stop
Ctrl + C
```

---

**Built with**: TypeScript, Node.js, chokidar, macOS `say`, Claude Code CLI

**Created by**: Claude Code (Anthropic) + Jason Richard

**License**: MIT
