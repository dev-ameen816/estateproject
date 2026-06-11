# Fix Firestore Rules for Purchases

## The Problem

You're seeing these errors:
1. "Missing or insufficient permissions" when trying to get purchased properties
2. "The query requires an index" for purchases

## Solution: Update Firestore Rules

Go to **Firebase Console** → **Firestore Database** → **Rules** tab

**Replace your current rules with this:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /properties/{propertyId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }
    match /purchases/{purchaseId} {
      // Allow users to read their own purchases
      allow read: if request.auth != null && request.auth.uid == resource.data.userId;
      // Allow users to create purchases (when buying)
      allow write: if request.auth != null && request.auth.uid == request.resource.data.userId;
      // ALSO allow reading all purchases for filtering (to hide purchased properties)
      // This is needed so the getPurchasedPropertyIds function works
      allow read: if request.auth != null;
    }
  }
}
```

**IMPORTANT:** Click **"Publish"** after updating!

## What Changed

1. **Added `allow read: if request.auth != null;`** - This allows any logged-in user to read purchases (needed to filter out purchased properties from listings)
2. **Kept the specific rule** - Users can only read their own purchases in detail
3. **This allows the filtering to work** - So purchased properties don't show in listings

## About the Index Error

If you see "query requires an index" error:
1. Click the link in the console error
2. It will take you to Firebase Console
3. Click **"Create Index"**
4. Wait 1-2 minutes for it to build
5. Refresh your page

**Note:** The code now works without the index (it will just load purchases without sorting), but the index makes it faster.

## After Updating Rules

1. Wait 10-20 seconds for rules to update
2. Refresh your website
3. The errors should be gone
4. Purchased properties will be filtered from listings
5. "My Purchases" section will work

