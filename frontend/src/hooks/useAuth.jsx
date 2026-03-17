import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../services/firebase';
import { onAuthStateChanged, signInAnonymously, signOut } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        // Automatically sign in anonymously for this demo app
        // so we don't block the user behind an empty login wall immediately
        if(!user) {
             signInAnonymously(auth).catch((error) => {
                 console.log("Mock Auth/Firebase setup not configured fully. Bypassing auth check.", error.message);
                 setUser({ uid: 'mock-user-123', isAnonymous: true });
                 setLoading(false);
             });
        }

        return unsubscribe;
    }, []);

    const logout = () => {
         // mock logout logic if actual firebase app isn't configured
         if(user?.uid === 'mock-user-123') setUser(null);
         else return signOut(auth);
    };

    const value = { user, logout };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
