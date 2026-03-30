export interface User {
  id: string;
  email: string;
  username: string;
  name: string;
  avatar?: string;
  bio?: string;
  color?: string;
}

export interface Path {
  id: string;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  difficulty: string;
  estimatedHours: number;
}

export interface Challenge {
  id: string;
  pathId: string;
  title: string;
  description: string;
  content: {
    starterCode?: string;
    solution?: string;
    tests?: string;
  };
  difficulty: string;
  tags: string[];
  maxBundleSize?: number;
  maxExecutionTime?: number;
  securityLevel?: string;
}

export interface Submission {
  id: string;
  userId: string;
  challengeId: string;
  code: string;
  bundleSize: number;
  execTime: number;
  passed: boolean;
  score: number;
  feedback?: string;
  securityIssues: string[];
  createdAt: Date;
}

export interface Badge {
  id: string;
  challengeId: string;
  name: string;
  description: string;
  icon: string;
  type: string;
}

export interface Donation {
  id: string;
  userId?: string;
  amount: number;
  currency: string;
  purpose: string;
  isAnonymous: boolean;
  message?: string;
  createdAt: Date;
}

export interface ScholarshipToken {
  id: string;
  donorId: string;
  recipientId?: string;
  message?: string;
  value: number;
  status: string;
  createdAt: Date;
  awardedAt?: Date;
  expiresAt: Date;
}
