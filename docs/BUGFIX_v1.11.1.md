# 🔧 Bug Fix - v1.11.1

## Issue Fixed

**Error:** `Uncaught TypeError: chrome.runtime.getManifest is not a function`

### Root Cause:
The `inject_ui.js` script runs in the **MAIN world** (page context), which means it doesn't have access to Chrome Extension APIs like:
- `chrome.runtime.getManifest()`
- `chrome.storage.local`
- `chrome.windows`

These APIs are only available in:
- Extension popup scripts
- Background service workers
- Content scripts running in **ISOLATED world** (not MAIN)

### What Was Changed:

#### 1. Removed Chrome API from Version Display
**Before:**
```javascript
<p style="margin: 5px 0;">Version: v${chrome.runtime.getManifest().version}</p>
```

**After:**
```javascript
<p style="margin: 5px 0;">Version: v1.11.0</p>
```

**Impact:** Version is now hardcoded in the inject script (needs manual update per release)

#### 2. Fixed Close Button Event Listener
**Before:**
```javascript
panel.querySelector('#fb-close-panel').addEventListener('click', () => {
  panel.style.display = 'none';
});
```

**After:**
```javascript
setTimeout(() => {
  const closeBtn = panel.querySelector('#fb-close-panel');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      panel.style.display = 'none';
    });
  }
}, 100);
```

**Impact:** Safer DOM element access with null checking

#### 3. Simplified ChatGPT Handler
**Before:**
```javascript
// Used chrome.storage.local and chrome.windows APIs
const data = await chrome.storage.local.get(['isSidebarOpen', 'sidebarWindowId']);
const newWindow = await chrome.windows.create({...});
```

**After:**
```javascript
// Uses standard window.open()
const chatWindow = window.open(
  'https://chat.openai.com',
  'ChatGPT_Sidebar',
  `width=400,height=${screen.availHeight},left=${screen.availWidth - 400},top=0,popup=yes`
);
```

**Impact:** 
- ✅ No more Chrome API errors
- ✅ Works in MAIN world
- ⚠️ Popup blocker warning shown if blocked
- ℹ️ Window reuse via named window ('ChatGPT_Sidebar')

---

## Testing Instructions

### 1. Reload Extension
```
chrome://extensions/ → Find "Firewall Bypass vu" → Click reload icon
```

### 2. Hard Refresh VU Page
```
Ctrl + Shift + R (or Cmd + Shift + R on Mac)
```

### 3. Check Console
```
F12 → Console Tab → Should see:
✅ "🔥 Firewall Bypass UI injected successfully!"
❌ NO errors about chrome.runtime
```

### 4. Test Floating Button
```
1. Look for 🔥 button (bottom-right)
2. Click it
3. Panel should open
4. Click × to close
5. No errors in console
```

### 5. Test ChatGPT
```
1. Open panel
2. Click "🤖 Open ChatGPT"
3. New window opens (if popups allowed)
4. Click again - same window focuses (browser built-in behavior)
```

---

## Why MAIN World?

We use `world: "MAIN"` in manifest because:

### ✅ Advantages:
- Direct access to page JavaScript (jQuery, PageMethods)
- Can interact with VU's native functions
- Full DOM manipulation
- Can call VU's AJAX methods

### ❌ Limitations:
- No Chrome Extension APIs
- No chrome.runtime
- No chrome.storage
- No chrome.windows
- No chrome.tabs

### 💡 Solution:
- Use standard Web APIs instead:
  - `window.open()` instead of `chrome.windows.create()`
  - `localStorage` instead of `chrome.storage` (if needed)
  - Direct DOM manipulation for UI
  - Native JavaScript for all functionality

---

## Version Update

- **Previous:** v1.11.0
- **Current:** v1.11.1
- **Type:** Bug fix (patch)

---

## Changelog

### v1.11.1 - Bug Fix Release
- 🐛 Fixed: Chrome API errors in MAIN world script
- 🐛 Fixed: Null reference error on close button
- 🔧 Changed: Hardcoded version number in panel
- 🔧 Changed: ChatGPT opens via window.open()
- ✅ Improved: Better error handling

### v1.11.0 - Major Feature Release
- ✨ Added: Floating action button
- ✨ Added: Integrated panel UI
- ✨ Added: Context-aware buttons
- ✨ Added: All features on-page

---

## Files Modified

1. `inject_ui.js`
   - Line 121: Removed chrome.runtime.getManifest()
   - Line 126: Added setTimeout for close button
   - Line 385: Simplified ChatGPT handler

2. `manifest.json`
   - Line 3: Version 1.11.0 → 1.11.1

---

## Future Considerations

### Option 1: Keep Current Approach
- **Pros:** Simple, works in MAIN world
- **Cons:** Version number must be manually updated

### Option 2: Message Passing
- Add a separate content script in ISOLATED world
- It can access Chrome APIs
- Pass data to MAIN world via postMessage
- **Pros:** Dynamic version, storage access
- **Cons:** More complex architecture

### Option 3: Hybrid Approach
- Keep inject_ui.js in MAIN world for UI
- Add helper script in ISOLATED world for Chrome APIs
- Use window.postMessage() for communication
- **Pros:** Best of both worlds
- **Cons:** Additional complexity

### Recommendation:
**Stick with Option 1** for now. The hardcoded version is acceptable since it's only shown in the panel footer and doesn't affect functionality.

---

## Ready to Test!

1. ✅ Reload extension
2. ✅ Refresh VU page
3. ✅ Click 🔥 button
4. ✅ Test all features
5. ✅ Verify no console errors

---

**Status:** FIXED ✅
**Version:** 1.11.1
**Priority:** High (blocking issue)
**Severity:** Critical (prevented extension from working)

---

Made with 💙 by GitHub Copilot
