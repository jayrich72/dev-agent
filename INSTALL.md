# Installation Guide

## Local Installation (Recommended for Testing)

### 1. Install and Build

```bash
cd dev-agent
npm install
npm run build
```

### 2. Run Locally

```bash
# From the dev-agent directory
npm start

# Or run the compiled code directly
node dist/index.js
```

## Global Installation (For System-Wide Access)

### Option 1: Using npm link (Recommended)

This creates a symlink so changes are immediately reflected:

```bash
cd dev-agent
npm install
npm run build
npm link
```

Now you can run `dev-agent` from anywhere:

```bash
dev-agent --help
dev-agent --voice Alex
dev-agent  # Start with defaults
```

### Option 2: Direct npm install

Install as a global package:

```bash
cd dev-agent
npm install
npm run build
npm install -g .
```

### Option 3: Using npx

Run without installing:

```bash
cd dev-agent
npm install
npm run build
npx . --help
```

## Uninstalling

### If installed with npm link:

```bash
npm unlink -g dev-agent
```

### If installed globally:

```bash
npm uninstall -g dev-agent
```

## Setting Up Wispr Flow

### 1. Download Wispr Flow

Visit [wisprflow.com](https://wisprflow.com) and download the macOS app.

### 2. Configure Wispr Flow

1. Open Wispr Flow preferences (menubar icon → Preferences)
2. Go to "Output" settings
3. Select "Append to File" mode
4. Set the file path to: `~/.wispr-commands.txt`
5. Enable "Add newline after each command"
6. Optionally, enable "Clear file on app start" if you want a fresh slate each time

### 3. Set a Hotkey

1. Go to "Hotkey" settings
2. Choose a comfortable key combination (e.g., `Cmd + Shift + Space`)
3. Test the hotkey - you should see the Wispr Flow recording indicator

### 4. Test the Integration

**Terminal 1:**
```bash
dev-agent
```

**Wispr Flow:**
1. Press your hotkey
2. Say: "Create a new file called hello.txt with the text Hello World"
3. Release the hotkey

You should hear:
- "Got it, working on that now"
- (Claude Code executes the command)
- "Task complete. Check your editor."

## Creating a Shell Alias

For even quicker access, add an alias to your shell config:

### For Bash (~/.bashrc or ~/.bash_profile):

```bash
alias devagent='cd /Users/jasonrichard/Documents/jw051825bu/dev-agent && npm start'
```

### For Zsh (~/.zshrc):

```bash
alias devagent='cd /Users/jasonrichard/Documents/jw051825bu/dev-agent && npm start'
```

### For Fish (~/.config/fish/config.fish):

```fish
alias devagent='cd /Users/jasonrichard/Documents/jw051825bu/dev-agent && npm start'
```

After adding the alias, reload your shell:

```bash
source ~/.zshrc  # or ~/.bashrc, ~/.bash_profile, etc.
```

Now you can start the agent with just:

```bash
devagent
```

## Running as a Background Service (Advanced)

### Using launchd (macOS)

Create a plist file at `~/Library/LaunchAgents/com.dev-agent.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.dev-agent</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/local/bin/node</string>
        <string>/Users/jasonrichard/Documents/jw051825bu/dev-agent/dist/index.js</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>StandardOutPath</key>
    <string>/tmp/dev-agent.log</string>
    <key>StandardErrorPath</key>
    <string>/tmp/dev-agent.error.log</string>
</dict>
</plist>
```

Load the service:

```bash
launchctl load ~/Library/LaunchAgents/com.dev-agent.plist
```

Stop the service:

```bash
launchctl unload ~/Library/LaunchAgents/com.dev-agent.plist
```

### Using screen or tmux

For a simpler background solution:

**Screen:**
```bash
screen -S dev-agent
cd dev-agent && npm start
# Press Ctrl+A, then D to detach

# Reattach later with:
screen -r dev-agent
```

**tmux:**
```bash
tmux new -s dev-agent
cd dev-agent && npm start
# Press Ctrl+B, then D to detach

# Reattach later with:
tmux attach -t dev-agent
```

## Verifying Installation

### Check the build:

```bash
cd dev-agent
npm run test  # Runs test-agent.sh
```

### Test voice output:

```bash
dev-agent --list-voices
```

You should see a list of available macOS voices.

### Test manually:

**Terminal 1:**
```bash
dev-agent --file /tmp/test-commands.txt
```

**Terminal 2:**
```bash
echo "List all files" >> /tmp/test-commands.txt
```

You should hear the voice feedback and see command execution.

## Troubleshooting

### "command not found: dev-agent"

If using npm link, ensure npm global bin is in your PATH:

```bash
echo $PATH
npm config get prefix
```

Add npm's bin directory to your PATH in ~/.zshrc or ~/.bashrc:

```bash
export PATH="$PATH:$(npm config get prefix)/bin"
```

### Permission denied

Make sure the index.js is executable:

```bash
chmod +x dist/index.js
```

### TypeScript errors

Rebuild the project:

```bash
npm run build
```

### Voice not working

Test macOS say command:

```bash
say "This is a test"
```

Check system audio settings and volume.

## Updates and Development

To update the agent after making changes:

```bash
cd dev-agent
npm run build

# If globally linked, changes are automatic
# If globally installed, reinstall:
npm install -g .
```

## Next Steps

1. Start the agent: `dev-agent` or `npm start`
2. Test with manual commands: `echo "test" >> ~/.wispr-commands.txt`
3. Set up Wispr Flow for voice input
4. Customize voice and settings
5. Enjoy hands-free coding!

See **QUICKSTART.md** for usage examples and **README.md** for comprehensive documentation.
