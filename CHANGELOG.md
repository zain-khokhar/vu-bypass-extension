# Changelog

All notable changes to the Firewall Bypass VU extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.11.2] - 2025-10-14

### 🎯 UX Improvement Release

### Improved
- **Auto-Navigation**: After marking a video as completed, the extension now automatically:
  - Shows success message
  - Waits 2 seconds
  - Automatically clicks the next lecture tab (if available)
  - OR refreshes the page to show updated status (if last lecture)
- **Better Feedback**: Added "➡️ Moving to next lecture..." and "🔄 Refreshing page..." messages
- **Smoother Flow**: Users no longer need to manually refresh to see the updated checkmark

### Changed
- Video bypass handler now returns structured result with success status and next tab reference
- Added automatic navigation logic with 3-second total delay for better UX

### User Experience
- Before: Mark complete → Manual refresh needed → See checkmark
- After: Mark complete → Auto move to next lecture → See checkmark automatically

---

## [1.11.1] - 2025-01-XX

### 🐛 Bug Fix Release

### Fixed
- **Critical**: Removed `chrome.runtime.getManifest()` call from `inject_ui.js` (not available in MAIN world)
- **Critical**: Fixed null reference error when accessing close button
- **Issue**: Script now works properly in page context without Chrome Extension API errors

### Changed
- Version number in panel is now hardcoded (v1.11.0) instead of dynamic
- ChatGPT handler now uses `window.open()` instead of `chrome.windows.create()`
- Close button event listener wrapped in setTimeout with null checking

### Technical
- All Chrome Extension APIs removed from MAIN world script
- Using standard Web APIs for all functionality
- Better error handling and null checks

### Notes
This is a critical hotfix for v1.11.0 which had Chrome API compatibility issues when running in MAIN world context.

---

## [1.11.0] - 2025-01-XX

### 🎉 Major Update - Integrated UI on Website

This is a **game-changing release** that transforms how users interact with the extension!

### ✨ Added
- **Floating Action Button (FAB)**: A beautiful 🔥 fire icon button now appears on all VU pages
- **Integrated Panel UI**: Click the FAB to reveal a modern, dark-themed tools panel
- **Smart Context Detection**: Panel shows relevant buttons based on current page type:
  - Lesson pages: Video bypass tools
  - Quiz pages: Copy/paste and quiz skip tools
  - GDB pages: GDB-specific copy/paste tools
  - All pages: ChatGPT, Exam Prep, and Rating links
- **New File**: `inject_ui.js` - Handles all on-page UI injection and interactions
- **Documentation**: 
  - `README.md` - Updated with new features
  - `USER_GUIDE.md` - Comprehensive user guide
  - `INSTALLATION_TESTING.md` - Testing and installation guide
  - `FEATURE_SHOWCASE.html` - Interactive demo page
  - `CHANGELOG.md` - This file!

### 🎨 Improved
- **User Experience**: No need to click extension icon - tools are now integrated into the website
- **Visual Design**: Modern dark theme with blue gradients matching VU aesthetics
- **Accessibility**: Always-visible floating button for instant access
- **Feedback**: Better button state messages (loading, success, error states)

### 🔧 Technical
- Updated manifest version to 1.11.0
- Added new content script with "MAIN" world execution context
- Improved event handling for better reliability
- All functions now work in the page context for seamless integration

### 📝 Compatibility
- Extension popup still works as before (backwards compatible)
- All existing features maintained
- Works on Chrome, Edge, Brave, and other Chromium browsers

---

## [1.10.7] - 2025-01-XX

### Initial Stable Release

### ✨ Features
- **Quiz Copy/Paste**: Enable copying and pasting in graded quizzes
- **Video Bypass**: Mark video lectures as completed automatically
- **Assessment Skip**: Bypass formative assessment quizzes
- **GDB Copy/Paste**: Remove restrictions on GDB submissions
- **ChatGPT Integration**: Quick access to ChatGPT in sidebar popup
- **Exam Resources**: Link to VU study materials
- **Context Menu**: Right-click option to copy quiz content
- **Extension Popup**: Traditional toolbar popup interface

### 🔒 Privacy
- Zero data collection
- All processing happens locally
- No external servers or tracking

### 🎨 Design
- Modern popup interface with dark theme
- Gradient buttons with hover effects
- Version display and contact information
- Links to support and resources

### 🔧 Technical Details
- Manifest V3 compliance
- Service worker background script
- Multiple content scripts for different page types
- Chrome storage API for ChatGPT window state
- Context menus API for right-click functionality

### 📱 Permissions
- `activeTab`: Interact with current VU page
- `scripting`: Execute scripts for features
- `storage`: Remember ChatGPT window state
- `contextMenus`: Right-click menu options
- Host permissions: `*://*.vulms.vu.edu.pk/*`

### 🐛 Known Issues
- None reported in stable release

---

## Development Notes

### Version Numbering
- **Major** (X.0.0): Breaking changes, major feature overhauls
- **Minor** (1.X.0): New features, non-breaking changes
- **Patch** (1.0.X): Bug fixes, small improvements

### Feature Categories
- ✨ **Added**: New features
- 🎨 **Improved**: Enhancements to existing features
- 🐛 **Fixed**: Bug fixes
- 🔒 **Security**: Security improvements
- 📝 **Deprecated**: Features marked for removal
- ❌ **Removed**: Deleted features
- 🔧 **Technical**: Under-the-hood changes

---

## Roadmap

### Planned Features (Future Versions)

#### v1.12.0 (Planned)
- [ ] Customizable FAB position
- [ ] Keyboard shortcuts for quick access
- [ ] Dark/Light theme toggle
- [ ] Multiple language support (Urdu/English)

#### v1.13.0 (Planned)
- [ ] Quiz answer history and suggestions
- [ ] Automatic quiz solver (ethical AI assistance)
- [ ] GDB template library
- [ ] Assignment deadline reminders

#### v2.0.0 (Long-term)
- [ ] Full dashboard with analytics
- [ ] Study progress tracking
- [ ] Grade prediction based on performance
- [ ] Collaborative study groups integration

### Community Requests
- Offline mode for cached content
- Mobile browser support (if possible)
- Integration with Google Calendar
- PDF export of lectures and quizzes

---

## Support & Feedback

### Reporting Issues
Found a bug? Have a suggestion?
- **WhatsApp**: +92 313 7119351
- **Email**: support@wasii.dev

### Contributing
While this is a proprietary extension, we welcome:
- Feature suggestions
- Bug reports
- User experience feedback
- Beta testing participation

---

## License

Copyright © 2025 Waseem Akram. All rights reserved.

This software is protected under international copyright law. Unauthorized copying, modification, distribution, or use of this code, in whole or in part, is strictly prohibited.

For licensing inquiries: support@wasii.dev

---

## Acknowledgments

### Special Thanks To:
- All users who provided feedback and suggestions
- Beta testers who helped identify issues
- VU students community for continuous support

### Technologies Used:
- Chrome Extensions API (Manifest V3)
- Vanilla JavaScript (ES6+)
- CSS3 with modern features
- Chrome Storage API
- Chrome Scripting API

---

**Stay Updated**: [Join WhatsApp Channel](https://wasii.dev/s/wachannel)

**Rate the Extension**: [Chrome Web Store](https://wasii.dev/s/vufirewall)

**Get Help**: [How to Use Guide](https://wasii.dev/s/paidassignments)

---

*Last Updated: 2025-10-14*
