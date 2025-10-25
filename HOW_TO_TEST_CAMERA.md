# 🎥 How to Test Your Camera & Microphone

## Quick Test Page

I've created a dedicated test page to help diagnose your camera/microphone issue.

### Access the Test Page:

**Option 1: Direct Access (Recommended)**
```
http://localhost:5173/camera-test.html
```

**Option 2: If server is running**
1. Make sure your dev server is running:
   ```bash
   cd client
   npm run dev
   ```
2. Open browser and go to: `http://localhost:5173/camera-test.html`

### What the Test Page Does:

1. ✅ **Checks browser support** - Verifies getUserMedia is available
2. ✅ **Checks secure context** - Ensures HTTPS or localhost
3. ✅ **Lists all devices** - Shows cameras and microphones
4. ✅ **Requests permissions** - Triggers the permission prompt
5. ✅ **Shows your video** - Displays camera feed if successful
6. ✅ **Detailed error messages** - Explains exactly what went wrong

### Expected Results:

#### ✅ Success:
- Permission prompt appears
- You click "Allow"
- Your video appears
- Green success message shows
- Device names are listed

#### ❌ Common Errors:

**1. NotAllowedError (Permission Denied)**
```
Solution:
1. Click lock icon in address bar
2. Set Camera and Microphone to "Allow"
3. Refresh page
```

**2. NotFoundError (No Devices)**
```
Solution:
1. Check if camera/mic are connected
2. Test in system settings
3. Check Device Manager (Windows) or System Preferences (Mac)
```

**3. NotReadableError (Device in Use)**
```
Solution:
1. Close Zoom, Teams, Skype, OBS
2. Close other browser tabs with video
3. Restart browser
```

**4. Not Secure Context**
```
Solution:
Use localhost instead of IP address:
❌ http://192.168.1.100:5173
✅ http://localhost:5173
```

## Step-by-Step Troubleshooting

### Step 1: Run the Test Page
```bash
# Make sure server is running
cd client
npm run dev

# Open in browser
http://localhost:5173/camera-test.html
```

### Step 2: Click "Start Test"
- Watch for permission prompt
- Click "Allow" when prompted

### Step 3: Check Results

**If it works:**
- ✅ Your camera/mic are fine!
- ✅ The issue is in the main app
- → Tell me and I'll fix the app code

**If it fails:**
- ❌ Note the exact error name
- ❌ Check the error message
- → Follow the solution provided

### Step 4: Share Results

Tell me:
1. **Did the test page work?** (Yes/No)
2. **What error did you see?** (Copy exact message)
3. **What browser are you using?** (Chrome 120, Firefox 121, etc.)
4. **What URL are you using?** (localhost:5173 or something else?)

## Browser-Specific Instructions

### Chrome/Edge:
1. Open test page
2. Look for camera icon in address bar
3. Click it and select "Always allow"
4. Refresh page

### Firefox:
1. Open test page
2. Look for camera icon in address bar
3. Click "Allow" when prompted
4. Check "Remember this decision"

### Safari:
1. Open test page
2. Safari > Settings for This Website
3. Camera: Allow
4. Microphone: Allow
5. Refresh page

## Alternative: Browser Console Test

If test page doesn't load, try this in browser console (F12):

```javascript
// Test 1: Check support
console.log('getUserMedia:', !!navigator.mediaDevices?.getUserMedia);
console.log('Secure:', window.isSecureContext);

// Test 2: List devices
navigator.mediaDevices.enumerateDevices()
  .then(devices => {
    console.log('Devices:', devices);
    console.log('Cameras:', devices.filter(d => d.kind === 'videoinput').length);
    console.log('Mics:', devices.filter(d => d.kind === 'audioinput').length);
  });

// Test 3: Request access
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => {
    console.log('✅ SUCCESS!', stream);
    stream.getTracks().forEach(t => t.stop());
  })
  .catch(err => {
    console.error('❌ ERROR:', err.name, err.message);
  });
```

## What to Do Next

### If Test Page Works:
→ The issue is in the main app code
→ I'll fix the app to match the working test page
→ Tell me: "Test page works!"

### If Test Page Fails:
→ The issue is with browser/system permissions
→ Follow the error-specific solution
→ Tell me the exact error name

### If No Permission Prompt:
→ Permissions were previously denied
→ Reset site permissions (see PERMISSION_FIX_STEPS.md)
→ Try incognito mode

## Quick Fixes to Try

1. **Use localhost:**
   ```
   ✅ http://localhost:5173/camera-test.html
   ❌ http://192.168.x.x:5173/camera-test.html
   ```

2. **Reset permissions:**
   - Chrome: chrome://settings/content/camera
   - Firefox: about:preferences#privacy
   - Clear site permissions and try again

3. **Try incognito mode:**
   - Ctrl+Shift+N (Chrome/Edge)
   - Ctrl+Shift+P (Firefox)
   - Fresh start, no extensions

4. **Check system permissions:**
   - Windows: Settings > Privacy > Camera/Microphone
   - Mac: System Preferences > Security & Privacy
   - Ensure browser has access

## Need More Help?

After running the test page, tell me:

1. ✅ or ❌ Did it work?
2. 📝 What error message did you see?
3. 🌐 What browser and version?
4. 💻 What operating system?
5. 🔗 What URL are you using?

I'll help you fix it! 🚀
