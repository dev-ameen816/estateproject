# Firestore Rules Update for Purchases

## Update Your Firestore Rules

Go to Firebase Console → Firestore Database → Rules tab and update your rules to include the purchases collection:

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
      allow read: if request.auth != null && request.auth.uid == resource.data.userId;
      allow write: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

**Important:** Click "Publish" after updating the rules!

## What This Does

- Allows users to read their own purchases
- Allows users to create purchases (when they buy a property)
- Prevents users from seeing other users' purchases
- Prevents users from creating purchases for other users

