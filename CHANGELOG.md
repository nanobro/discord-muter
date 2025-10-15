# Changelog

All notable changes to Discord Server Muter will be documented in this file.

**Author:** nanobro

## [1.0.0] - 2025-10-16

### Added
- 🎉 Initial release
- Mute all Discord servers with one click
- Unmute all Discord servers with one click
- Smart folder handling:
  - Automatically expands collapsed folders
  - Processes servers inside folders
  - Collapses folders back to original state
- Sequential processing to avoid rate limiting
- Detailed console logging for debugging (F12)
- Discord-themed UI matching Discord's design
- Privacy-focused: all processing happens locally

### Technical Details
- Uses Chrome Extension Manifest V3
- Detects folders via `aria-expanded` attributes
- 600ms delay between server processing
- 250ms delay for menu interactions
- Targets Discord DOM elements with `[data-list-item-id^="guildsnav___"]`

### Known Issues
- Discord may rate limit (HTTP 429) for very large server lists (150+ servers)
- Processing time increases with server count (~600ms per server)
- Only works on web version (discord.com), not desktop app

### Security
- No data collection
- No external requests
- Minimal permissions (activeTab, scripting)
- Only runs on discord.com
