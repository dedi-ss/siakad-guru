
'use client';

import { 
    getAuth, 
    GoogleAuthProvider, 
    GithubAuthProvider,
    signInWithPopup,
    onAuthStateChanged as onFirebaseAuthStateChanged,
} from "firebase/auth";
import { app } from "./firebase";
import { users } from "@/lib/users"; // We'll use this to determine the redirect path
import { redirect } from "next/navigation";

export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const handleSocialLogin = async (provider: GoogleAuthProvider | GithubAuthProvider) => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        console.log("Social login successful:", user);

        // Simulate role-based redirection. 
        // In a real app, you would look up the user's role in your database.
        // For this prototype, we'll just redirect to the student dashboard as a default.
        const mockUser = users.find(u => u.role === 'student');
        if (mockUser && user.email) {
             if (typeof window !== 'undefined') {
                localStorage.setItem('loggedInUser', user.email);
            }
             // Simple redirect for prototype
             redirect('/dashboard/student');
        } else {
            redirect('/login');
        }

    } catch (error: any) {
        console.error("Social login error:", error.message);
        // You could show a toast message to the user here.
        throw new Error("Failed to sign in. Please try again.");
    }
};

export const signInWithGoogle = () => handleSocialLogin(googleProvider);
export const signInWithGithub = () => handleSocialLogin(githubProvider);

export function onAuthStateChanged(callback: (user: any) => void) {
    return onFirebaseAuthStateChanged(auth, callback);
}
