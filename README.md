# EstateHub - Real Estate Website

A modern real estate website built with HTML, CSS, and JavaScript, powered by Firebase for backend services.

## Features

- **User Authentication**: Sign up and login functionality
- **Property Listings**: Browse and search properties
- **Buy & Sell**: List properties for sale or browse available properties
- **Admin Panel**: Manage properties and users
- **Settings Page**: Update profile and preferences
- **Responsive Design**: Works on all devices

## Project Structure

```
estate project/
├── index.html              # Home page
├── login.html              # Login page
├── signup.html             # Sign up page
├── admin.html              # Admin panel
├── settings.html           # User settings
├── buy-sell.html           # Buy & Sell page
├── listings.html           # Property listings
├── property-details.html   # Property details page
├── about.html              # About page
├── css/
│   ├── main.css           # Main styles
│   ├── components.css     # Component styles
│   └── admin.css          # Admin panel styles
├── js/
│   ├── firebase-config.js # Firebase configuration
│   ├── auth.js            # Authentication utilities
│   ├── login.js           # Login functionality
│   ├── signup.js          # Sign up functionality
│   ├── main.js            # Home page functionality
│   ├── admin.js           # Admin panel functionality
│   ├── settings.js        # Settings page functionality
│   ├── buy-sell.js        # Buy & Sell functionality
│   ├── listings.js        # Listings page functionality
│   └── property-details.js # Property details functionality
└── README.md              # This file
```

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable **Authentication**:
   - Go to Authentication > Sign-in method
   - Enable **Email/Password** provider
4. Enable **Firestore Database**:
   - Go to Firestore Database
   - Create database in test mode (for development)
5. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Copy the Firebase configuration object

### 2. Configure Firebase

1. Open `js/firebase-config.js`
2. Replace the placeholder values with your Firebase configuration:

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

### 3. Set Up Admin User

1. Sign up a new user through the signup page
2. Note the email address you used
3. In `js/auth.js` and `js/admin.js`, update the admin email check:
   - Change `'admin@estatehub.com'` to your admin email address
   - Or modify the logic to check for admin role in Firestore

### 4. Firestore Security Rules (Optional but Recommended)

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /properties/{propertyId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Deployment to Firebase

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login to Firebase

```bash
firebase login
```

### 3. Initialize Firebase in Your Project

```bash
firebase init
```

Select:
- **Hosting** (use spacebar to select, enter to confirm)
- Select your Firebase project
- Set public directory as `.` (current directory)
- Configure as single-page app: **No**
- Set up automatic builds: **No**

### 4. Deploy

```bash
firebase deploy
```

Your site will be available at: `https://YOUR_PROJECT_ID.web.app`

## Usage

1. **Home Page**: Browse featured properties and search
2. **Sign Up**: Create a new account
3. **Login**: Access your account
4. **Browse Properties**: View all available properties
5. **Buy & Sell**: List your property or browse for purchase
6. **Admin Panel**: Manage properties and view analytics (admin only)
7. **Settings**: Update your profile and preferences

## Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling (External CSS files)
- **JavaScript (ES6 Modules)**: Functionality
- **Firebase Authentication**: User management
- **Firebase Firestore**: Database
- **Firebase Hosting**: Deployment

## Notes

- All CSS is in external files (no inline styles)
- Code is clean and well-organized
- Responsive design for mobile and desktop
- Easy to understand and modify

## License

This project is for educational purposes.

