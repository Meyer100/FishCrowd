import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import UserService from '../services/UserService';
import { LoginReponse } from '../models/Models';

interface UserContextType {
  user: LoginReponse | null;
  isUserLoading: boolean;
  setUser: (user: LoginReponse | null) => void;
  reloadUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<LoginReponse | null>(null);
  const [isUserLoading, setIsUserLoading] = useState(true);
  
  
  const loadUser = async () => {
    try {
      const storedUser = await SecureStore.getItemAsync('userData');
      console.log(storedUser);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.warn('Failed to load user from storage', err);
    } finally {
      setIsUserLoading(false);
    }
  };

  /* Everytime the user state changes it either saves or removes */
  useEffect(() => {
    if (!isUserLoading) { // Don't run until we know if a user is stored
      (async () => {
        try {
          if (user) {
            await SecureStore.setItemAsync('userData', JSON.stringify(user));
          } else {
            await SecureStore.deleteItemAsync('userData');
          }
        } catch (err) {
          console.warn('Failed to persist user', err);
        }
      })();
    }
  }, [user, isUserLoading]);

  useEffect(() => {
    loadUser();
  }, []);
  

  return (
    <UserContext.Provider value={{ user, isUserLoading, setUser, reloadUser: loadUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};
