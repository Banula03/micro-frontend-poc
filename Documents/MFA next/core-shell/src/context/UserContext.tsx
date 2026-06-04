"use client";
import React, { createContext, useContext, useState } from 'react';

interface User {
  name: string;
  role: string;
  avatar: string;
  email: string;
}

interface UserContextType {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState({
    name: "Alex Johnson",
    role: "System Administrator",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    email: "alex.johnson@example.com"
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
