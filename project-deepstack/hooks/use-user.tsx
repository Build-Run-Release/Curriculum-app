'use client';

import { createContext, useContext, useState, ReactNode, JSX } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

export function UserProvider({ children }: { children: ReactNode }): JSX.Element {
  const [user, setUser] = useState<User | null>({
    id: 'demo-user',
    name: 'Demo User',
    email: 'demo@deepstack.app'
  });

  return (
    <UserContext.Provider value={{ user, loading: false, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
