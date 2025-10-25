# 🎥 Camera & Microphone Troubleshooting Guide

## ✅ What's Been Fixed

### Automatic Permission Request
- ✅ Camera and microphone permissions are now requested **automatically** when you join a room
- ✅ No need to click buttons first - permissions prompt appears immediately
- ✅ Better error messages with specific guidance
- ✅ Retry button to reload and try again

### Enhanced Error Handling
- ✅ Detailed error messages for different scenarios
- ✅ Visual error display with icon and retry button
- ✅ Console logging for debugging
- ✅ Graceful fallback handling

## 🔍 Common Issues & Solutions

### Issue 1: "Camera/microphone access denied"

**Cause:** Browser permissions were denied or blocked

**Solutions:**

#### Chrome/Edge:
1. Click the **camera icon** in the address bar (right side)
2. Select "Always allow" for camera and microphone
3. Click "Done"
4. Click the **Retry** button or refresh the page

#### Firefox:
1. Click the **lock icon** in the address bar
2. Click "Clear permissions and reload"
3. Refresh the page
4. Allow permissions when prompted

#### Safari:
1. Go to **Safari > Settings > Websites**
2. Select "Camera" and "Microphone"
3. Find your site and set to "Allow"
4. Refresh the page

### Issue 2: "No camera or microphone found"

**Cause:** No devices connected or detected

**Solutions:**
1. **Check physical connection** - Ensure camera/mic are plugged in
2. **Check device settings** - Verify devices work in other apps
3. **Restart browser** - Close and reopen your browser
4. **Check system settings**:
   - **Windows**: Settings > Privacy > Camera/Microphone
   - **Mac**: System Preferences > Security & Privacy > Camera/Microphone

### Issue 3: "Camera or microphone is already in use"

**Cause:** Another application is using the devices

**Solutions:**
1. **Close other apps** - Close Zoom, Teams, Skype, etc.
2. **Close other browser tabs** - Check for other video call tabs
3. **Restart browser** - Force close and reopen
4. **Restart computer** - If issue persists

### Issue 4: No permission prompt appears

**Cause:** Permissions were previously denied or browser settings

**Solutions:**

#### Reset Site Permissions:

**Chrome/Edge:**
```
1. Go to chrome://settings/content/camera
2. Find your site in "Blocked" list
3. Click trash icon to remove
4. Refresh the page
```

**Firefox:**
```
1. Go to about:preferences#privacy
2. Scroll to "Permissions"
3. Click "Settings" next to Camera/Microphone
4. Find your site and remove
5. Refresh the page
```

**Safari:**
```
1. Safari > Settings > Websites
2. Camera and Microphone sections
3. Remove your site
4. Refresh the page
```

### Issue 5: Permission works but no video/audio

**Cause:** Tracks might be disabled or stream not properly initialized

**Solutions:**
1. **Check browser console** (F12) for errors
2. **Try toggling** camera/mic buttons
3. **Refresh the page** - Click Retry button
4. **Check device selection** - Ensure correct devices are selected

## 🔧 Browser-Specific Instructions

### Google Chrome / Microsoft Edge

1. **Check permissions:**
   - Click lock/info icon in address bar
   - Verify Camera and Microphone are "Allow"

2. **Reset if needed:**
   - Settings > Privacy and security > Site Settings
   - Camera / Microphone
   - Remove blocked sites

3. **Test devices:**
   - Settings > Privacy and security > Site Settings
   - Camera / Microphone
   - Test your camera/microphone

### Mozilla Firefox

1. **Check permissions:**
   - Click lock icon > Connection secure > More information
   - Permissions tab
   - Camera and Microphone should be "Allowed"

2. **Reset if needed:**
   - about:preferences#privacy
   - Permissions section
   - Camera / Microphone Settings

### Safari

1. **Check permissions:**
   - Safari > Settings for This Website
   - Camera and Microphone should be "Allow"

2. **System permissions:**
   - System Preferences > Security & Privacy
   - Camera / Microphone tabs
   - Ensure Safari is checked

## 🖥️ System-Level Permissions

### Windows 10/11

1. **Open Settings** > Privacy > Camera
2. **Enable** "Allow apps to access your camera"
3. **Enable** "Allow desktop apps to access your camera"
4. Repeat for **Microphone** section

### macOS

1. **Open System Preferences** > Security & Privacy
2. Click **Privacy** tab
3. Select **Camera** from left sidebar
4. **Check** your browser (Chrome, Firefox, Safari)
5. Repeat for **Microphone**

### Linux

1. Check if devices are detected:
   ```bash
   ls /dev/video*
   arecord -l
   ```

2. Grant browser permissions:
   ```bash
   # For Chrome/Chromium
   chrome://settings/content/camera
   chrome://settings/content/microphone
   ```

## 🧪 Testing Your Setup

### Quick Test:
1. Open the app
2. Join a room
3. Look for permission prompt
4. Click "Allow"
5. You should see your video immediately

### Detailed Test:
1. **Check console logs** (F12 > Console):
   ```
   ✅ "Requesting camera and microphone access..."
   ✅ "Media access granted!"
   ✅ "Video enabled"
   ✅ "Audio unmuted"
   ```

2. **Verify video display**:
   - Your video should appear in the grid
   - Video should be clear and smooth

3. **Test controls**:
   - Click mic button → should mute/unmute
   - Click camera button → should show/hide video

## 🔍 Debug Mode

### Enable Detailed Logging:

Open browser console (F12) and check for these messages:

**Success:**
```
Requesting camera and microphone access...
Media access granted!
Video enabled
Audio unmuted
```

**Errors:**
```
Error accessing media devices: NotAllowedError
→ Permissions denied

Error accessing media devices: NotFoundError  
→ No devices found

Error accessing media devices: NotReadableError
→ Device in use by another app
```

## 📱 Mobile Devices

### iOS (Safari):
1. **Settings** > Safari > Camera & Microphone
2. Set to "Ask" or "Allow"
3. **Settings** > Privacy > Camera/Microphone
4. Enable for Safari

### Android (Chrome):
1. **Settings** > Apps > Chrome > Permissions
2. Enable Camera and Microphone
3. Open site and allow when prompted

## 🚨 Still Having Issues?

### Check These:

1. **Browser version** - Update to latest version
2. **HTTPS required** - WebRTC requires secure connection (localhost is OK)
3. **Firewall/Antivirus** - May block camera/mic access
4. **VPN** - Try disabling temporarily
5. **Browser extensions** - Disable ad blockers/privacy extensions

### Get Help:

1. **Check browser console** for specific errors
2. **Try different browser** to isolate issue
3. **Test on different device** to rule out hardware
4. **Check system logs** for device errors

## ✨ Expected Behavior

### When Everything Works:

1. **Join room** → Permission prompt appears immediately
2. **Click "Allow"** → Video and audio start instantly
3. **See your video** → In the main grid
4. **Controls work** → Mic and camera buttons toggle properly
5. **Other users** → Can see and hear you

### Visual Indicators:

- 🎤 **Green** = Microphone active
- 🔇 **Red** = Microphone muted
- 📹 **Video visible** = Camera on
- 👤 **Avatar** = Camera off

## 🎯 Quick Fixes Checklist

- [ ] Refresh the page
- [ ] Check browser permissions (lock icon)
- [ ] Close other apps using camera/mic
- [ ] Try different browser
- [ ] Check system permissions
- [ ] Update browser to latest version
- [ ] Disable browser extensions
- [ ] Restart browser
- [ ] Restart computer
- [ ] Check device connections

---

**Your camera and microphone should now work automatically! 🎉**

If you still see errors, check the browser console (F12) for specific error messages.
