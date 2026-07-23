import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { DEMO_PRESET_USERS } from '../data/nigerianData';
import { onAuthStateChanged, signOut as fbSignOut } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthContextType {
  currentUser: UserProfile | null;
  isAuthenticated: boolean;
  loginAsPresetUser: (uid: string) => void;
  updateUserRole: (role: UserRole) => void;
  updateUserProfile: (updated: Partial<UserProfile>) => void;
  logout: () => void;
  presetUsers: UserProfile[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(DEMO_PRESET_USERS[0]); // Default to Quantity Surveyor for immediate demo richness

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        // If logged in via firebase
        setCurrentUser((prev) => {
          if (prev && prev.uid === fbUser.uid) return prev;
          return {
            uid: fbUser.uid,
            email: fbUser.email || 'user@buildintel.ng',
            fullName: fbUser.displayName || 'Engr. Professional',
            role: 'Quantity Surveyor',
            state: 'Lagos',
            lga: 'Ikeja',
            verificationStatus: 'Gold Verified',
            createdAt: new Date().toISOString()
          };
        });
      }
    });
    return () => unsubscribe();
  }, []);

  const loginAsPresetUser = (uid: string) => {
    const found = DEMO_PRESET_USERS.find((u) => u.uid === uid);
    if (found) {
      setCurrentUser(found);
    }
  };

  const updateUserRole = (role: UserRole) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, role });
    }
  };

  const updateUserProfile = (updated: Partial<UserProfile>) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, ...updated });
    }
  };

  const logout = () => {
    fbSignOut(auth).catch(() => {});
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        loginAsPresetUser,
        updateUserRole,
        updateUserProfile,
        logout,
        presetUsers: DEMO_PRESET_USERS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
