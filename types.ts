// Create content for types.ts to define the User and Transaction types used throughout the application.
export interface Transaction {
  id: string;
  fromId: string;
  fromEmail: string;
  toId: string;
  toEmail: string;
  amount: number;
  timestamp: Date;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  balance: number;
  transactions: Transaction[];
  bonusClaimed: boolean;
}