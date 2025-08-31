export interface User {
  id: string;
  username: string;
  password: string;
  role?: string; // e.g., 'admin', 'student', etc.
}
