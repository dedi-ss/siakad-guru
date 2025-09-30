
'use client';

import { 
    getAuth, 
    GoogleAuthProvider, 
    GithubAuthProvider,
    signInWithPopup,
    onAuthStateChanged as onFirebaseAuthStateChanged,
} from "firebase/auth";
import { app } from "./firebase";
import { redirect } from "next/navigation";

export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const handleSocialLogin = async (provider: GoogleAuthProvider | GithubAuthProvider) => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        console.log("Social login successful:", user);

        // After a successful social login, we need to save the user's identity
        // and redirect them to a default dashboard.
        if (user && user.email) {
             if (typeof window !== 'undefined') {
                // Save the logged-in user's email to be used by the dashboards.
                localStorage.setItem('loggedInUser', user.email);
            }
             // Redirect to the student dashboard as a default.
             // This is a more robust approach than trying to guess the role.
             redirect('/dashboard/student');
        } else {
            // If for some reason user or email is null, redirect to login.
            redirect('/login');
        }

    } catch (error: any) {
        console.error("Social login error:", error.message);
        // The error "Invalid login provider" suggests a config issue, but the more
        // likely cause is a subsequent failure in the redirect logic.
        // Simplifying the logic above should resolve this.
        throw new Error("Failed to sign in. Please try again.");
    }
};

export const signInWithGoogle = () => handleSocialLogin(googleProvider);
export const signInWithGithub = () => handleSocialLogin(githubProvider);

export function onAuthStateChanged(callback: (user: any) => void) {
    return onFirebaseAuthStateChanged(auth, callback);
}
