import { auth } from './firebase-config.js';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/9.6.0/firebase-auth.js";

//Authentication Functions

export const handleSignUp = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
};

export const handleSignIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

export const handleSignOut = () => {
    return signOut(auth);
};

// Event Listeners for Login and Sign-up Forms
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = loginForm.email.value;
            const password = loginForm.password.value;
            try {
                await handleSignIn(email, password);
                alert("Login successful!");
                // Redirection will be handled by script.js's onAuthStateChanged
            } catch (error) {
                const errorMessage = error.message;
                alert(`Login failed: ${errorMessage}`);
                console.error("Login error:", error);
            }
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = signupForm.email.value;
            const password = signupForm.password.value;
            const confirmPassword = signupForm.confirmPassword.value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            try {
                await handleSignUp(email, password);
                alert("Sign up successful! You can now log in.");
                window.location.href = 'login.html'; // Redirect to login page after successful signup
            } catch (error) {
                const errorMessage = error.message;
                alert(`Sign up failed: ${errorMessage}`);
                console.error("Sign up error:", error);
            }
        });
    }
});