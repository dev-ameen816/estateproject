// Authentication utilities
import { auth } from './firebase-config.js';
import { 
    onAuthStateChanged, 
    signOut 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

// Check authentication state and update UI
export function checkAuthState() {
    onAuthStateChanged(auth, (user) => {
        const authLinks = document.getElementById('auth-links');
        const userLinks = document.getElementById('user-links');
        const adminLink = document.getElementById('admin-link');
        
        if (user) {
            // User is signed in
            if (authLinks) authLinks.style.display = 'none';
            if (userLinks) userLinks.style.display = 'flex';
            
            // Check if user is admin (you can customize this logic)
            if (user.email === 'adiamohameen011@gmail.com' && adminLink) {
                adminLink.style.display = 'block';
            }
        } else {
            // User is signed out
            if (authLinks) authLinks.style.display = 'flex';
            if (userLinks) userLinks.style.display = 'none';
            if (adminLink) adminLink.style.display = 'none';
        }
    });
}

// Logout function
export function logout() {
    signOut(auth).then(() => {
        window.location.href = 'index.html';
    }).catch((error) => {
        console.error('Logout error:', error);
    });
}

// Initialize auth state check on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthState();
    
    // Add logout button listeners
    const logoutButtons = document.querySelectorAll('#logout-btn, #admin-logout-btn, #settings-logout-btn');
    logoutButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', logout);
        }
    });
});

