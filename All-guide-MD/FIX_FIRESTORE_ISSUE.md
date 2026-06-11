# Fix: Properties Not Saving to Firestore

## Problem
- ✅ Images are uploading to Storage successfully
- ❌ Properties are NOT being saved to Firestore
- Result: No "properties" collection exists

## Solution Steps

### Step 1: Check Firestore Security Rules

1. In Firebase Console, go to **Firestore Database** → **Rules** tab
2. Make sure your rules look like this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /properties/{propertyId} {
      allow read: if true;
      allow write: if request.auth != null;  // ← Must allow writes for logged-in users
    }
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. **IMPORTANT:** Click **"Publish"** button after making changes
4. Wait a few seconds for rules to update

### Step 2: Test Property Upload with Console Open

1. **Make sure you're logged in** to your website
2. Open browser console (Press **F12**)
3. Click on **Console** tab
4. Go to **Buy & Sell** page
5. Fill out the property form:
   - Title: "Test Property"
   - Description: "Test description"
   - Price: 100000
   - Type: House
   - Location: "Test City"
   - Bedrooms: 2
   - Bathrooms: 1
   - Upload an image
6. Click **"List Property"** button
7. **Watch the console** for these messages:
   - "Starting property upload..."
   - "Image uploaded successfully"
   - "Saving to Firestore collection: properties"
   - "Property saved successfully! Document ID: [some ID]"

### Step 3: Check for Errors

If you see an error in console, it will tell us what's wrong:

- **"permission-denied"** → Firestore rules are blocking writes (fix Step 1)
- **"unauthenticated"** → You're not logged in (login first)
- **"network-error"** → Internet connection issue
- **Other error** → Share the error message

### Step 4: Verify Property Was Saved

After uploading:
1. Go back to Firebase Console → Firestore Database → **Data** tab
2. Refresh the page
3. You should now see a **"properties"** collection
4. Click on it to see your property document

## Common Issues

### Issue: "permission-denied" error
**Fix:** Update Firestore rules (Step 1) and click "Publish"

### Issue: No error but property still doesn't save
**Fix:** 
1. Make sure you're logged in
2. Check browser console for any warnings
3. Try uploading again

### Issue: "unauthenticated" error
**Fix:** 
1. Logout and login again
2. Make sure you're using the correct account
3. Try uploading again

## After Fixing

Once properties start saving:
1. ✅ Properties will appear in Firestore
2. ✅ Properties will show on your website
3. ✅ Everything will work correctly

## Need Help?

Share:
1. What error message you see in console (if any)
2. What your Firestore rules currently look like
3. Whether you're logged in when uploading

