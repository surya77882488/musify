import React, { createContext, useState, useEffect } from 'react';
// import { _Auth } from '../Backend/Firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import toast from 'react-hot-toast';
import { _Auth } from '../backend/firebase';

export let MyGarage = createContext();

const AuthContex = ({ children }) => {
    let [authuser, setAuthUser] = useState("");

    // Logout Function
    async function logout() {
        await signOut(_Auth);
        setAuthUser(null);
        toast.success("Logged out successfully!");
        window.location.assign("/");
    }

    // Set up auth state listener using useEffect
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(_Auth, (userInfo) => {
            if (userInfo?.emailVerified) {
                setAuthUser(userInfo);
            } else {
                setAuthUser(null);
            }
        });

        // Cleanup on unmount
        return () => unsubscribe();
    }, []); // Empty dependency array ensures this runs only once

    return (
        <MyGarage.Provider value={{ authuser, logout }}>
            {children}
        </MyGarage.Provider>
    );
};

export default AuthContex;
