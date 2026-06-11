# Debugging Guide - Properties Not Showing

## Quick Check Steps

### 1. Check Browser Console (F12)
1. Open your website
2. Press **F12** to open Developer Tools
3. Click on **Console** tab
4. Look for any red error messages
5. Look for log messages that start with "Loading properties..." or "Property found:"

### 2. Check Firestore Database
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **ameen-ddd68**
3. Click on **Firestore Database** in left menu
4. Check if there's a collection called **"properties"**
5. Click on **"properties"** collection
6. **Do you see any documents?**
   - ✅ **YES** - Properties exist, but queries are failing (see Step 3)
   - ❌ **NO** - Properties aren't being saved (see Step 4)

### 3. If Properties Exist in Firestore But Don't Show

**Problem:** Firestore security rules might be blocking reads

**Solution:**
1. Go to Firebase Console → Firestore Database → **Rules** tab
2. Make sure your rules look like this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /properties/{propertyId} {
      allow read: if true;  // This allows anyone to read
      allow write: if request.auth != null;  // Only logged-in users can write
    }
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"** button
4. Refresh your website

### 4. If Properties DON'T Exist in Firestore

**Problem:** Properties aren't being saved to Firestore (only images to Storage)

**Check:**
1. Open browser console (F12)
2. Try uploading a property
3. Look for these messages:
   - "Starting property upload..."
   - "Image uploaded successfully"
   - "Saving to Firestore collection: properties"
   - "Property saved successfully!"

**If you see an error:**
- **"permission-denied"** → Check Firestore rules (Step 3)
- **"network-error"** → Check internet connection
- **Other error** → Check the error message

**Solution:**
1. Make sure you're **logged in** when uploading
2. Check Firestore rules allow writes (Step 3)
3. Try uploading again and check console for errors

### 5. Check Firestore Index

If you see error about "index":
1. Click on the error link in browser console
2. It will take you to Firebase Console
3. Click **"Create Index"**
4. Wait 1-2 minutes for index to build
5. Refresh your website

**Note:** The code now works without indexes, but indexes make it faster.

## Common Issues & Solutions

### Issue: "No properties found" but properties exist in Firestore

**Cause:** Firestore rules blocking reads

**Fix:** Update Firestore rules (see Step 3)

---

### Issue: Properties upload but don't appear

**Cause:** Query might be failing silently

**Fix:** 
1. Check browser console for errors
2. Make sure `createdAt` field exists in Firestore documents
3. Try refreshing the page

---

### Issue: "Permission denied" error

**Cause:** Firestore security rules

**Fix:** 
1. Go to Firestore Database → Rules
2. Make sure `allow read: if true;` for properties
3. Click Publish

---

### Issue: Images upload but properties don't save

**Cause:** Firestore write permission or error in save

**Fix:**
1. Check browser console for error messages
2. Make sure you're logged in
3. Check Firestore rules allow writes
4. Try uploading again

## Testing Checklist

After fixing issues:

1. ✅ Open browser console (F12)
2. ✅ Go to "Buy & Sell" page
3. ✅ Fill out property form
4. ✅ Upload image
5. ✅ Submit form
6. ✅ Check console for "Property saved successfully!"
7. ✅ Go to Firestore Console → Check "properties" collection
8. ✅ Go to Listings page → Properties should appear

## Still Not Working?

1. **Check all error messages** in browser console
2. **Verify Firestore rules** are published
3. **Check you're logged in** when uploading
4. **Verify Storage rules** allow reads
5. **Try uploading a new property** and watch console

## Need More Help?

Share these details:
1. Screenshot of browser console (F12)
2. Screenshot of Firestore Database showing properties collection
3. Any error messages you see
4. What happens when you try to upload a property

