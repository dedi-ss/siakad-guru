
'use client';

import { 
    getAuth, 
    GoogleAuthProvider, 
    GithubAuthProvider,
    signInWithPopup,
    onAuthStateChanged as onFirebaseAuthStateChanged,
} from "firebase/auth";
import { app } from "./firebase";

export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const handleSocialLogin = async (provider: GoogleAuthProvider | GithubAuthProvider) => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        console.log("Social login successful:", user);

        if (user && user.email) {
             if (typeof window !== 'undefined') {
                localStorage.setItem('loggedInUser', user.email);
                // Replace next/navigation redirect with a standard client-side redirect.
                // This is more reliable for client-side authentication flows.
                window.location.href = '/dashboard/student';
            }
        } else {
            throw new Error("User data not found after login.");
        }

    } catch (error: any) {
        console.error("Social login error:", error.message);
        throw new Error("Failed to sign in. Please try again.");
    }
};

export const signInWithGoogle = () => handleSocialLogin(googleProvider);
export const signInWithGithub = () => handleSocialLogin(githubProvider);

export function onAuthStateChanged(callback: (user: any) => void) {
    return onFirebaseAuthStateChanged(auth, callback);
}
