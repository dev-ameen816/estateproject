# Firebase Storage Setup Guide

## Enable Firebase Storage

To use file uploads for property images, you need to enable Firebase Storage:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click on **"Storage"** in the left menu
4. Click **"Get started"**
5. Choose **"Start in test mode"** (for development)
6. Select a location and click **"Done"**

## Storage Security Rules

After enabling Storage, update the security rules:

1. Go to **Storage** → **Rules** tab
2. Update the rules to allow authenticated users to upload:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /properties/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

## Important Notes

- Images are uploaded to Firebase Storage
- Each image gets a unique URL that's saved to Firestore
- Make sure Storage is enabled before testing file uploads
- Test mode allows reads/writes for 30 days, then you'll need production rules

