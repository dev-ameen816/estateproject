# Fix Firestore Permission Error

## Error You're Seeing
"FirebaseError: Missing or insufficient permissions" when viewing property details

## Solution: Update Firestore Rules

Go to **Firebase Console** → **Firestore Database** → **Rules** tab

Replace your current rules with this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /properties/{propertyId} {
      allow read: if true;  // ← This allows anyone to read properties
      allow write: if request.auth != null;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }
    match /purchases/{purchaseId} {
      allow read: if request.auth != null && request.auth.uid == resource.data.userId;
      allow write: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## Important Steps:

1. **Copy the rules above**
2. **Paste into Firestore Rules editor**
3. **Click "Publish" button** (very important!)
4. **Wait 10-20 seconds** for rules to update
5. **Refresh your website** and try again

## Why This Happens

The error occurs because Firestore security rules are blocking access to property documents. The rules above allow:
- ✅ Anyone to read properties (so property details page works)
- ✅ Only logged-in users to write properties
- ✅ Users to see their own purchases only

After updating the rules, the property details page should work!

