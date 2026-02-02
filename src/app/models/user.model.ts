
export interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
  birthdate: string;
  role: 'admin' | 'user' | 'moderator';
  avatar?: string;
}

export type UserRole = 'admin' | 'user' | 'moderator';