# Firebase Setup Instructions

## Step 1: Get Your Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click on your project (or create a new one)
3. Click the **gear icon** (⚙️) next to "Project Overview"
4. Select **"Project settings"**
5. Scroll down to **"Your apps"** section
6. If you don't have a web app, click **"</>"** (Add app) and select **Web**
7. Copy the configuration object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

## Step 2: Enable Authentication

1. In Firebase Console, go to **"Authentication"** in the left menu
2. Click **"Get started"** if you haven't enabled it
3. Go to **"Sign-in method"** tab
4. Click on **"Email/Password"**
5. Enable it and click **"Save"**

## Step 3: Enable Firestore Database

1. In Firebase Console, go to **"Firestore Database"** in the left menu
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose a location and click **"Enable"**

## Step 4: Update Your HTML Files

You need to replace the placeholder Firebase config in **ALL** these files:
- `login.html`
- `signup.html`
- `index.html`
- `listings.html`
- `buy-sell.html`
- `property-details.html`
- `settings.html` (if it has Firebase)
- `admin.html` (if it has Firebase)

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

**Replace it with your actual Firebase config values.**

## Quick Copy Template

Once you have your Firebase config, copy and paste it into all HTML files where you see the placeholder config.

