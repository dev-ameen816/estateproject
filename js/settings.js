// Settings page functionality
import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { collection, query, where, getDocs, updateDoc, doc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

let currentUser = null;

// Check authentication
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = 'login.html';
    } else {
        currentUser = user;
        loadUserProfile();
    }
});

// Load user profile
async function loadUserProfile() {
    try {
        const q = query(collection(db, 'users'), where('uid', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            document.getElementById('profile-name').value = userData.name || '';
        }
        
        document.getElementById('profile-email').value = currentUser.email;
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Update profile
const profileForm = document.getElementById('profile-form');
profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('profile-name').value;
    
    try {
        const q = query(collection(db, 'users'), where('uid', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
            const userDocRef = doc(db, 'users', querySnapshot.docs[0].id);
            await updateDoc(userDocRef, { name: name });
            showMessage('Profile updated successfully!', 'success');
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        showMessage('Error updating profile. Please try again.', 'error');
    }
});

// Change password
const passwordForm = document.getElementById('password-form');
passwordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-new-password').value;
    
    if (newPassword !== confirmPassword) {
        showMessage('New passwords do not match', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    try {
        const credential = EmailAuthProvider.credential(currentUser.email, currentPassword);
        await reauthenticateWithCredential(currentUser, credential);
        await updatePassword(currentUser, newPassword);
        showMessage('Password changed successfully!', 'success');
        passwordForm.reset();
    } catch (error) {
        console.error('Error changing password:', error);
        showMessage(error.message, 'error');
    }
});

// Save preferences
const preferencesForm = document.getElementById('preferences-form');
preferencesForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const notifications = document.getElementById('notifications').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    try {
        const q = query(collection(db, 'users'), where('uid', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
            const userDocRef = doc(db, 'users', querySnapshot.docs[0].id);
            await updateDoc(userDocRef, {
                notifications: notifications,
                newsletter: newsletter
            });
            showMessage('Preferences saved successfully!', 'success');
        }
    } catch (error) {
        console.error('Error saving preferences:', error);
        showMessage('Error saving preferences. Please try again.', 'error');
    }
});

// Show message
function showMessage(message, type) {
    const messageDiv = document.getElementById('settings-message');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type} show`;
    
    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 5000);
}

