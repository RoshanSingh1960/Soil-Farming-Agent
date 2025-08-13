import { auth } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-auth.js";
import { handleSignOut } from './auth.js'; // Import sign-out function

document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Bar Functionality ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const homeLink = document.getElementById('homeLink'); 
    const logoutButton = document.getElementById('logoutButton');
    const loginNavLink = document.getElementById('loginNavLink'); 

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active'); // Toggle a class to show/hide the menu
        });
    }

    if (homeLink) {
        homeLink.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior
            window.location.href = 'index.html'; // Navigate to homepage
        });
    }

    if (logoutButton) {
        logoutButton.addEventListener('click', async () => {
            try {
                await handleSignOut();
                alert("You have been logged out.");
                // Redirection handled by onAuthStateChanged listener
            } catch (error) {
                console.error("Logout error:", error);
                alert("Logout failed. Please try again.");
            }
        });
    }

    //Authentication State Listener for Redirection and UI Updates
    onAuthStateChanged(auth, (user) => {
        const currentPath = window.location.pathname;

        if (user) {
            // User is signed in
            console.log("User is signed in:", user.email);

            // Update UI: show logout, hide login/signup
            if (logoutButton) logoutButton.style.display = 'block';
            if (loginNavLink) loginNavLink.style.display = 'none';

            // Redirect authenticated users away from login/signup pages
            if (currentPath.includes('login.html') || currentPath.includes('signup.html')) {
                window.location.href = 'index.html'; // Or a general dashboard
            }

        } else {
            // User is signed out
            console.log("User is signed out.");

            // Update UI: show login/signup, hide logout
            if (logoutButton) logoutButton.style.display = 'none';
            if (loginNavLink) loginNavLink.style.display = 'block';

            // Redirect unauthenticated users to login, unless on index.html
            if (!currentPath.includes('login.html') && !currentPath.includes('signup.html') && !currentPath.includes('index.html')) {
                window.location.href = 'login.html';
            }
        }
    });
});