# Raycast Integration Guide

## Setup Complete ✅

### Script Location
```
~/Documents/Raycast Scripts/send-clipboard-to-dev-agent.sh
```

### Raycast Configuration
1. **Extension**: Script Commands (built-in)
2. **Script Directory Added**: `/Users/jasonrichard/Documents/Raycast Scripts`
3. **Command Name**: "Send Clipboard to Dev Agent"

## How to Use

### Method 1: Via Raycast Search
1. Copy text to clipboard (`Cmd + C`)
2. Open Raycast (`Cmd + Space`)
3. Type: "Send Clipboard to Dev Agent"
4. Press Enter
5. Text is sent to dev-agent

### Method 2: Direct Script Execution (Terminal)
```bash
~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh
```

## The Script

Located at: `~/Documents/Raycast Scripts/send-clipboard-to-dev-agent.sh`

```bash
#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title Send Clipboard to Dev Agent
# @raycast.mode silent

# Optional parameters:
# @raycast.icon 📋
# @raycast.packageName Dev Agent

# Documentation:
# @raycast.description Send clipboard contents to the voice-controlled dev agent
# @raycast.author Jason Richard
# @raycast.authorURL https://github.com/jasonthedesigner

# Get clipboard contents
COMMAND=$(pbpaste)

# Check if clipboard is empty
if [ -z "$COMMAND" ]; then
    echo "❌ Clipboard is empty"
    exit 1
fi

# Append command to the dev-agent's watched file
echo "$COMMAND" >> ~/.wispr-commands.txt

# Provide feedback
echo "✅ Command sent to dev-agent: $COMMAND"
```

## What It Does

1. **Reads clipboard**: Gets current clipboard contents with `pbpaste`
2. **Validates**: Checks if clipboard is empty
3. **Writes to file**: Appends content to `~/.wispr-commands.txt`
4. **Provides feedback**: Shows confirmation in Raycast

## Full Workflow with Wispr Flow

1. **Start dev-agent**:
   ```bash
   cd /Users/jasonrichard/Documents/dev-agent
   npm start
   ```

2. **Dictate with Wispr Flow**:
   - Press `Fn` (or your Wispr hotkey)
   - Say: "Create a new React component called UserProfile"
   - Wispr Flow transcribes it

3. **Copy transcribed text**:
   - `Cmd + A` (select all)
   - `Cmd + C` (copy)

4. **Send to dev-agent**:
   - `Cmd + Space` (open Raycast)
   - Type: "Send Clipboard" (or full command name)
   - Press Enter

5. **Listen**:
   - "Got it, working on that now"
   - [Claude Code executes]
   - "Task complete. Check your editor."

## Troubleshooting

### Script not appearing in Raycast

**Solution 1: Reload scripts**
```bash
# Open Raycast and type:
Reload Script Directories
```

**Solution 2: Check script directory**
1. Open Raycast
2. Type: "Script Commands" → Preferences
3. Verify `/Users/jasonrichard/Documents/Raycast Scripts` is listed
4. If not, add it manually

**Solution 3: Verify script exists**
```bash
ls -la ~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh
```

### Script runs but nothing happens

**Check dev-agent is running**:
```bash
# Should see the agent running
ps aux | grep "dev-agent"
```

**Check command file**:
```bash
# Should see your command appended
tail ~/.wispr-commands.txt
```

**Check dev-agent logs**:
```bash
tail -f /Users/jasonrichard/Documents/dev-agent/logs/tasks.log
```

### Clipboard is empty error

**Cause**: Nothing copied to clipboard before running script

**Solution**: Copy text first with `Cmd + C`

## Alternative: Manual Command Input

There's also a script that prompts for input instead of using clipboard:

```
~/Documents/Raycast Scripts/send-to-dev-agent.sh
```

**Usage**:
1. Open Raycast
2. Type: "Send to Dev Agent"
3. Enter command in prompt
4. Press Enter

## Limitations

### ❌ No Custom Hotkey
- Raycast Script Commands don't support custom hotkeys
- Must open Raycast and search for command
- Or use Alfred/BetterTouchTool for hotkey trigger

### ❌ Not Fully Automated
- Still requires manual copy step
- Still requires opening Raycast
- Not true hands-free operation

### ✅ What Works
- Reduces typing by eliminating manual `echo` commands
- Centralized via Raycast launcher
- Clean feedback messages
- Reliable clipboard reading

## Advanced: Trigger from Terminal

You can also call the script directly from terminal:

```bash
# Copy something first, then:
~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh

# Or with an alias in ~/.zshrc:
alias devsend='~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh'

# Then just:
devsend
```

## Integration with Other Tools

### BetterTouchTool
If you have BetterTouchTool, you can create a custom keyboard shortcut:

1. Open BetterTouchTool
2. Add new keyboard shortcut (e.g., `Cmd + Shift + D`)
3. Action: "Execute Terminal Command"
4. Command: `~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh`

### Alfred
If you prefer Alfred over Raycast:

1. Create new Workflow
2. Add "Hotkey" trigger
3. Add "Run Script" action
4. Script: `bash ~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh`

### Keyboard Maestro
Create a macro that:

1. Triggers on hotkey (e.g., `Cmd + Shift + D`)
2. Executes shell script: `~/Documents/Raycast\ Scripts/send-clipboard-to-dev-agent.sh`

## Future Improvements

### If Wispr Flow Pro
- Could potentially skip Raycast entirely
- Wispr Flow Command Mode might write directly to file
- Workflow becomes: Dictate → Done

### If Building Custom Tool
- Menu bar app with global hotkey
- Clipboard monitoring (auto-detect new dictations)
- Direct integration with Wispr Flow API (if available)

---

**Current Status**: ✅ Working but requires manual trigger
**Best Use Case**: Reduces friction compared to terminal commands
**Recommendation**: Good interim solution until better voice tools emerge
