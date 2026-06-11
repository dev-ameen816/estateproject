# Configuration Checklist

## ✅ Step 1: Update Firebase Config in ALL HTML Files

You need to replace the placeholder Firebase config in these files with your actual Firebase configuration:

1. **login.html** - Line 45-52
2. **signup.html** - Line 54-61
3. **index.html** - Line ~90-97
4. **listings.html** - Line ~70-77
5. **buy-sell.html** - Line ~140-147
6. **property-details.html** - Line ~45-52
7. **settings.html** - (if it has Firebase config)
8. **admin.html** - (if it has Firebase config)

**Find this section in each file:**
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

**Replace with your actual config from Firebase Console.**

## ✅ Step 2: Firebase Console Setup

1. **Enable Authentication:**
   - Go to Firebase Console → Authentication
   - Click "Get started"
   - Go to "Sign-in method" tab
   - Enable "Email/Password"
   - Click "Save"

2. **Enable Firestore Database:**
   - Go to Firebase Console → Firestore Database
   - Click "Create database"
   - Select "Start in test mode" (for development)
   - Choose location and click "Enable"

3. **Firestore Security Rules (Important for Signup):**
   - Go to Firestore Database → Rules
   - Make sure you have rules that allow writes:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null;
       }
       match /properties/{propertyId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```

## ✅ Step 3: Test Your Setup

1. Open `signup.html` in your browser
2. Try to create an account
3. Check browser console (F12) for any errors
4. If you see errors, check:
   - Firebase config is correct
   - Authentication is enabled
   - Firestore is enabled
   - Firestore rules allow writes

