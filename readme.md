# Discord Server Muter

A Chrome extension to quickly mute or unmute all your Discord servers with a single click - including servers inside folders!

## 💡 Why I Built This

I want most of my Discord servers to stay muted while still receiving notifications from a few important servers.

The problem is that disabling Discord notifications entirely also hides the notifications I actually want. Muting every server one by one is possible, but it is tedious and time-consuming—especially when servers are organized inside folders.

This extension solves that problem with a simple workflow: mute all Discord servers at once, then turn notifications back on only for the servers that matter to you.

## ✨ Features

- 🔇 **Mute all Discord servers** at once (sets to "Until I turn it back on")
- 🔊 **Unmute all Discord servers** instantly
- 📁 **Smart folder handling** - automatically expands folders, processes servers, then collapses them back
- 🎨 **Discord-themed interface** - matches Discord's design
- ⚡ **Sequential processing** - avoids rate limiting by processing servers one at a time
- 🔒 **Privacy-focused** - all processing happens locally in your browser
- 📊 **Console logging** - detailed progress updates (press F12 to view)

## 🚀 Installation

### From the Chrome Web Store (Recommended)

Install the published extension directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/discord-server-muter/jbpgiehndgipogchoihhgcnjncjfkhjg?hl=en-GB).

### From Source

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/nanobro/discord-muter.git
   ```
   Or download as ZIP and extract

2. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in the top right)
   - Click **Load unpacked**
   - Select the `discord-muter` folder
   - The extension icon should appear in your toolbar

3. **Pin the extension** (optional but recommended)
   - Click the puzzle piece icon in Chrome toolbar
   - Find "Discord Server Muter" and click the pin icon

## 📖 Usage

1. **Open Discord** in your web browser at [discord.com](https://discord.com)
2. **Click the extension icon** in your Chrome toolbar
3. Choose an action:
   - **🔇 Mute All Servers** - Mutes all servers (including those in folders)
   - **🔊 Unmute All Servers** - Unmutes all servers

### What happens when you click?

1. Extension finds all folders in your server list
2. Expands any collapsed folders (remembers which ones were collapsed)
3. Processes each server sequentially:
   - Right-clicks the server icon
   - Selects "Mute Server" → "Until I turn it back on"
   - Waits 600ms before processing the next server
4. Collapses folders back to their original state
5. Done!

## 🔍 How It Works

The extension automates Discord's UI by:
- Detecting folders using `aria-expanded` attributes
- Simulating right-click context menus on server icons
- Clicking the appropriate mute/unmute options
- Processing servers sequentially to avoid Discord's rate limits (HTTP 429)

**Technical details:**
- Uses Chrome Extension Manifest V3
- Injects JavaScript into Discord pages via `chrome.scripting.executeScript`
- Targets Discord DOM elements with `[data-list-item-id^="guildsnav___"]` selectors
- 600ms delay between servers to prevent rate limiting
- 250ms delay for menu interactions

## ⚙️ Configuration

No configuration needed! The extension works out of the box with sensible defaults:
- **Folder expansion delay:** 200ms per folder
- **Server processing delay:** 600ms per server
- **Menu interaction delay:** 250ms
- **Rate limit buffer:** 1000ms after processing

## 🐛 Troubleshooting

### Extension not working
- ✅ Make sure you're on **discord.com** (not the desktop app)
- ✅ Refresh the Discord page and try again
- ✅ Check that the extension is enabled in `chrome://extensions/`

### Some servers not muted
- ✅ Check the console (F12) for detailed logs
- ✅ Servers already muted will be skipped
- ✅ Discord rate limits may delay processing - just wait and try again

### Extension icon not showing
- ✅ Click the puzzle piece icon and pin "Discord Server Muter"
- ✅ Make sure the extension is loaded in `chrome://extensions/`

### Rate limit errors (429)
- ✅ This is normal for large server lists (150+ servers)
- ✅ Discord queues the requests automatically
- ✅ Wait a few seconds, then refresh to see results

## ⚠️ Known Limitations

- **Web version only** - Does not work with Discord desktop app
- **Processing time** - Large server lists (100+ servers) take 1-2 minutes
- **Rate limiting** - Discord may temporarily rate limit API requests for very large lists
- **Settings preserved** - Does not modify "Hide Muted Channels" or "Show All Channels" settings

## 🛡️ Privacy & Security

This extension is completely safe and privacy-focused:

✅ **No data collection** - Zero telemetry or analytics
✅ **No external requests** - All processing happens locally
✅ **No credentials** - Never accesses your Discord token or password
✅ **Open source** - Full source code available for review
✅ **Minimal permissions** - Only requests `activeTab` and `scripting`
✅ **Discord.com only** - Cannot access any other websites

**Permissions explained:**
- `activeTab` - Needed to check if you're on discord.com
- `scripting` - Needed to inject the mute/unmute scripts
- `host_permissions: discord.com/*` - Restricts extension to Discord only

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 nanobro

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report bugs** - Open an issue with detailed reproduction steps
2. **Suggest features** - Open an issue describing your idea
3. **Submit PRs** - Fork the repo, make changes, and submit a pull request

### Development Setup

```bash
# Clone the repository
git clone https://github.com/nanobro/discord-muter.git
cd discord-muter

# Make your changes to the source files
# - popup.js (main logic)
# - popup.html (UI)
# - manifest.json (extension config)
# - content.js (content script)

# Test by loading unpacked extension in chrome://extensions/
# Enable Developer Mode → Load Unpacked → Select folder
```

## 📞 Support

Having issues? Here's how to get help:

1. **Check the console** - Press F12 on Discord and look for detailed logs
2. **Search issues** - Someone might have had the same problem
3. **Open an issue** - Provide browser version, Discord account size, and console logs

## 👤 Author

**nanobro**
- Discord: nanobro
- Built with ❤️ for the Discord community

## 🙏 Acknowledgments

- Built for the Discord community
- Icons included in the extension
- Uses Chrome Extension Manifest V3

## ⚖️ Disclaimer

This is an unofficial tool and is not affiliated with Discord Inc. Use at your own risk. The extension automates UI interactions that users can perform manually - it does not modify Discord's API or violate Terms of Service.

---

**Made with ❤️ by nanobro for people with too many Discord servers**