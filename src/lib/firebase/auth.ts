
'use client';

import { 
    getAuth, 
    GoogleAuthProvider, 
    GithubAuthProvider,
    signInWithRedirect, // Changed from signInWithPopup
    getRedirectResult, // To get the result after redirect
    onAuthStateChanged as onFirebaseAuthStateChanged,
} from "firebase/auth";
import { app } from "./firebase";

export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

// Function to handle the redirect-based social login
const handleSocialLogin = async (provider: GoogleAuthProvider | GithubAuthProvider) => {
    try {
        // This will redirect the user to the provider's login page
        await signInWithRedirect(auth, provider);
    } catch (error: any) {
        console.error("Social login redirect error:", error.message);
        throw new Error("Failed to initiate sign in. Please try again.");
    }
};

// We need a way to process the result when the user is redirected back.
// This is typically done in the page that loads after the redirect.
// For simplicity, we can check for the result on the main login page or a layout.
// The code below is prepared for that, but for now, the change to signInWithRedirect is the key fix.

getRedirectResult(auth)
  .then((result) => {
    if (result && result.user) {
      const user = result.user;
      console.log("Redirect login successful:", user);
      if (user.email) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('loggedInUser', user.email);
          // Redirect to student dashboard after successful login
          if (!window.location.pathname.startsWith('/dashboard')) {
            window.location.href = '/dashboard/student';
          }
        }
      }
    }
  }).catch((error) => {
    // Handle Errors here.
    console.error("Error getting redirect result:", error.message);
  });


export const signInWithGoogle = () => handleSocialLogin(googleProvider);
export const signInWithGithub = () => handleSocialLogin(githubProvider);

export function onAuthStateChanged(callback: (user: any) => void) {
    return onFirebaseAuthStateChanged(auth, callback);
}
