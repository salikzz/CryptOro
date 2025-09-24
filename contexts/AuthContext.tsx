import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { User, Transaction } from '../types';

// Hashing function (simulated for browser environment)
async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

const INITIAL_USERS: User[] = [
  {
    id: 'user1',
    email: 'user1@cryptoro.com',
    passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8', // 'password123'
    balance: 10.53,
    transactions: [
      { id: 'tx1', fromId: 'user2', fromEmail: 'user2@cryptoro.com', toId: 'user1', toEmail: 'user1@cryptoro.com', amount: 2.5, timestamp: new Date(Date.now() - 86400000) },
      { id: 'tx2', fromId: 'user1', fromEmail: 'user1@cryptoro.com', toId: 'user3', toEmail: 'user3@cryptoro.com', amount: 1.0, timestamp: new Date(Date.now() - 172800000) },
    ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()),
    bonusClaimed: false,
  },
  {
    id: 'user2',
    email: 'user2@cryptoro.com',
    passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8', // 'password123'
    balance: 5.0,
    transactions: [],
    bonusClaimed: true,
  },
  {
    id: 'user3',
    email: 'user3@cryptoro.com',
    passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8', // 'password123'
    balance: 20.0,
    transactions: [],
    bonusClaimed: false,
  }
];
const MOCK_BONUS_CODE = 'exito2025';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  handleTransaction: (recipientEmail: string, amount: number, password: string) => Promise<void>;
  claimBonus: (code: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem('cryptoro_users');
      if (storedUsers) {
        // Important: Convert date strings back to Date objects
        const parsedUsers = JSON.parse(storedUsers).map((u: any) => ({
          ...u,
          transactions: u.transactions.map((tx: any) => ({
            ...tx,
            timestamp: new Date(tx.timestamp),
          })),
        }));
        setUsers(parsedUsers);
      } else {
        setUsers(INITIAL_USERS);
      }
    } catch (error) {
      console.error("Failed to load users from storage:", error);
      setUsers(INITIAL_USERS);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveUsers = (updatedUsers: User[]) => {
    setUsers(updatedUsers);
    localStorage.setItem('cryptoro_users', JSON.stringify(updatedUsers));
  };

  const login = async (email: string, password: string) => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      const passwordHash = await sha256(password);
      if (passwordHash === foundUser.passwordHash) {
        setUser(foundUser);
        return;
      }
    }
    throw new Error('invalidCredentialsError');
  };

  const register = async (email: string, password: string) => {
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      throw new Error('userExistsError');
    }
    
    const passwordHash = await sha256(password);
    const newUser: User = {
      id: `user${Date.now()}`,
      email: email.toLowerCase(),
      passwordHash,
      balance: 0,
      transactions: [],
      bonusClaimed: false,
    };
    
    saveUsers([...users, newUser]);
    setUser(newUser);
  };
  
  const logout = () => {
    setUser(null);
  };

  const handleTransaction = async (recipientEmail: string, amount: number, password: string) => {
    if (!user) throw new Error('Not logged in');
    
    const passwordHash = await sha256(password);
    if (passwordHash !== user.passwordHash) {
      throw new Error('incorrectPasswordError');
    }
    
    if (user.balance < amount) throw new Error('insufficientBalance');
    
    const recipient = users.find(u => u.email.toLowerCase() === recipientEmail.toLowerCase());
    if (!recipient || recipient.id === user.id) throw new Error('invalidRecipient');
    
    const newTransaction: Transaction = {
      id: `tx${Date.now()}`,
      fromId: user.id,
      fromEmail: user.email,
      toId: recipient.id,
      toEmail: recipient.email,
      amount,
      timestamp: new Date(),
    };

    const updatedUsers = users.map(u => {
      if (u.id === user.id) {
        const updatedSender = {
          ...u,
          balance: u.balance - amount,
          transactions: [newTransaction, ...u.transactions],
        };
        setUser(updatedSender); // Update current user state immediately
        return updatedSender;
      }
      if (u.id === recipient.id) {
        return {
          ...u,
          balance: u.balance + amount,
          transactions: [newTransaction, ...u.transactions],
        };
      }
      return u;
    });

    saveUsers(updatedUsers);
  };
  
  const claimBonus = async (code: string) => {
     if (!user) throw new Error('Not logged in');
     if (user.bonusClaimed) throw new Error('bonusClaimedDesc');
     
     if (code.toLowerCase() === MOCK_BONUS_CODE.toLowerCase()) {
        const bonusAmount = 5.0;
        const updatedUsers = users.map(u => {
          if (u.id === user.id) {
            const updatedUser = {
              ...u,
              balance: u.balance + bonusAmount,
              bonusClaimed: true,
            };
            setUser(updatedUser); // Update state for current user
            return updatedUser;
          }
          return u;
        });
        saveUsers(updatedUsers);
     } else {
       throw new Error('notificationBonusError');
     }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, handleTransaction, claimBonus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};