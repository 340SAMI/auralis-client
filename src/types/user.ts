export interface UserPreferences {
  interests: string[];
  budgetRange: "budget" | "moderate" | "luxury";
  preferredPace: "slow" | "moderate" | "fast";
}

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: "user" | "admin";
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  user: User;
  session: {
    id: string;
    token: string;
    expiresAt: string;
    createdAt: string;
    updatedAt: string;
    userId: string;
  };
}
