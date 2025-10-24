# 🚀 Installation & Testing Guide

## Quick Installation

### Step 1: Prepare the Extension
```
✅ All files are ready!
✅ New inject_ui.js has been added
✅ manifest.json updated to v1.11.0
```

### Step 2: Load in Browser

#### For Chrome:
1. Open Chrome
2. Type `chrome://extensions/` in the address bar
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked**
5. Navigate to your extension folder
6. Select the folder and click **Select Folder**

#### For Edge:
1. Open Edge
2. Type `edge://extensions/` in the address bar
3. Enable **Developer mode** (toggle in left sidebar)
4. Click **Load unpacked**
5. Navigate to your extension folder
6. Select the folder and click **Select Folder**

### Step 3: Verify Installation
- Extension should appear in your extensions list
- Name: **Firewall Bypass vu**
- Version: **1.11.0**
- Status: Should show **Errors: 0**

## Testing the New Features

### Test 1: Floating Button Visibility
1. Navigate to: `https://vulms.vu.edu.pk/`
2. Login to your account
3. Look at the **bottom-right corner** of the page
4. You should see a **🔥 fire icon** button with a blue gradient

**Expected Result:**
- Circular button with fire emoji
- Smooth hover effect (scales up)
- Always visible (doesn't scroll away)

### Test 2: Panel Toggle
1. Click the floating **🔥** button
2. Panel should slide up from the bottom
3. Panel shows extension name and version
4. Click the **×** close button
5. Panel disappears

**Expected Result:**
- Panel appears/disappears smoothly
- Shows current version (v1.11.0)
- Contains multiple buttons based on page type

### Test 3: Lesson Page Features
1. Go to any course lesson page
2. Open a lesson with a video (LessonViewer.aspx)
3. Click the floating button
4. You should see:
   - ✅ Mark Lecture as Completed
   - 🤖 Open ChatGPT
   - 📚 Exam Preparation
   - ⭐ Rate Extension

5. Click **"Mark Lecture as Completed"**
6. Button text should change to "⏳ In Progress..."
7. Then change to success message

**Expected Result:**
- Video logs as watched in the system
- Button shows feedback messages
- No page reload required

### Test 4: Quiz Page Features
1. Navigate to a quiz page (FormativeAssessment or Quiz section)
2. Click the floating button
3. You should see:
   - 📋 Enable Quiz Copy/Paste
   - ⏭️ Skip Assessment Quiz
   - 🤖 Open ChatGPT
   - 📚 Exam Preparation
   - ⭐ Rate Extension

4. Click **"Enable Quiz Copy/Paste"**
5. Try copying text from the quiz
6. Try pasting into the answer field

**Expected Result:**
- Copy/paste works without restrictions
- No browser console errors
- Button shows "✅ You can now copy/paste!"

### Test 5: GDB Page Features
1. Go to: `https://vulms.vu.edu.pk/GDB/StudentMessage.aspx`
2. Click the floating button
3. You should see:
   - 📝 Enable GDB Copy & Paste
   - 🤖 Open ChatGPT
   - 📚 Exam Preparation
   - ⭐ Rate Extension

4. Click **"Enable GDB Copy & Paste"**
5. Try copying/pasting in the GDB text area

**Expected Result:**
- GDB restrictions removed
- Can copy and paste freely

### Test 6: ChatGPT Integration
1. From any VU page, click the floating button
2. Click **🤖 Open ChatGPT**
3. Button shows "⏳ Opening ChatGPT..."
4. A new popup window opens with ChatGPT

**Expected Result:**
- Window opens on right side of screen
- Width: 400px, Full height
- If clicked again, window comes to focus (doesn't open duplicate)

### Test 7: Extension Popup (Classic Method)
1. Click the extension icon in the browser toolbar
2. The original popup should still work
3. All buttons should be functional

**Expected Result:**
- Both methods work (floating button AND extension popup)
- Same functionality available in both

## Browser Console Testing

### Check for Errors:
1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Reload the VU page
4. Look for:
   - ✅ `🔥 Firewall Bypass UI injected successfully!`
   - ❌ No error messages

### Check UI Injection:
1. In Console, run:
```javascript
document.getElementById('firewall-bypass-fab')
document.getElementById('firewall-bypass-panel')
```

**Expected Result:**
- Both elements should exist (not null)
- No "element not found" errors

## Common Issues & Solutions

### Issue 1: Floating Button Not Appearing
**Possible Causes:**
- Extension not loaded properly
- Page didn't load completely
- JavaScript errors

**Solutions:**
- Reload the extension in chrome://extensions/
- Hard refresh the page (Ctrl + Shift + R)
- Check browser console for errors
- Make sure you're on a *.vu.edu.pk domain

### Issue 2: Buttons Not Working
**Possible Causes:**
- Wrong page type
- Permission issues
- Conflicting extensions

**Solutions:**
- Verify you're on the correct page (Lesson/Quiz/GDB)
- Disable other VU-related extensions
- Check if extension has proper permissions

### Issue 3: Panel Styling Issues
**Possible Causes:**
- VU website CSS conflicts
- Browser zoom level

**Solutions:**
- Reset browser zoom to 100%
- Try in Incognito mode
- Clear browser cache

### Issue 4: ChatGPT Window Issues
**Possible Causes:**
- Popup blocker enabled
- Insufficient permissions

**Solutions:**
- Allow popups for VU website
- Check extension permissions in browser settings

## Performance Checks

### Memory Usage:
1. Open Task Manager (Ctrl + Shift + Esc)
2. Find your browser process
3. Memory usage should be normal (no memory leaks)

### Load Time:
- Page should load at normal speed
- Floating button appears within 1-2 seconds
- No noticeable performance impact

## File Checklist

Make sure these files exist:
- ✅ `manifest.json` (v1.11.0)
- ✅ `inject_ui.js` (NEW!)
- ✅ `popup.js`
- ✅ `popup.html`
- ✅ `background.js`
- ✅ `content_script.js`
- ✅ `content_scripts_2.js`
- ✅ `assets/style.css`
- ✅ `icons/` folder with icons
- ✅ `README.md` (Updated)
- ✅ `USER_GUIDE.md` (NEW!)

## Deployment Checklist

Before releasing:
- [ ] Test on Chrome
- [ ] Test on Edge
- [ ] Test all button functions
- [ ] Verify no console errors
- [ ] Check mobile responsiveness (if applicable)
- [ ] Test with multiple accounts
- [ ] Verify privacy (no data collection)
- [ ] Update version number
- [ ] Update changelog in README

## Success Criteria

Extension is working perfectly if:
1. ✅ Floating button appears on all VU pages
2. ✅ Panel opens/closes smoothly
3. ✅ Context-aware buttons show correctly
4. ✅ All features work as expected
5. ✅ No JavaScript errors in console
6. ✅ No performance degradation
7. ✅ Works in both Chrome and Edge
8. ✅ Original popup still functions
9. ✅ UI looks professional and modern
10. ✅ Button feedback messages work

## Next Steps

1. **Load the extension** in your browser
2. **Test each feature** thoroughly
3. **Check for errors** in the console
4. **Test on different pages** (Lesson, Quiz, GDB)
5. **Verify user experience** is smooth
6. **Share with beta testers** for feedback

## Support During Testing

If you encounter issues:
- Check browser console (F12)
- Verify all files are present
- Make sure extension is enabled
- Try reloading the extension
- Test in Incognito mode
- Contact for support if needed

---

**Ready to test!** 🚀

The extension now provides a **seamless, integrated experience** with the floating action button appearing directly on VU website pages!
