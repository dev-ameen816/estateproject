// Login functionality
import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('login-error');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
        // Redirect based on user type
        if (email === 'admin@estatehub.com') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    } catch (error) {
        // Determine user-friendly error message
        let errorMsg = 'Invalid email or password. Please try again.';
        
        if (error.code === 'auth/user-not-found') {
            errorMsg = 'No account found with this email address. Please sign up first.';
        } else if (error.code === 'auth/wrong-password') {
            errorMsg = 'Incorrect password. Please try again.';
        } else if (error.code === 'auth/invalid-email') {
            errorMsg = 'Invalid email address. Please check and try again.';
        } else if (error.code === 'auth/invalid-credential') {
            errorMsg = 'Invalid email or password. Please check your credentials and try again.';
        }
        
        // Show alert popup
        alert(errorMsg);
        
        // Also display error message in the error div
        errorMessage.textContent = errorMsg;
        errorMessage.classList.add('show');
        setTimeout(() => {
            errorMessage.classList.remove('show');
        }, 5000);
    }
});

