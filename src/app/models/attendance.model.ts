export interface Attendance {
  id: string;
  studentId: string;
  date: string; // ISO date string
  // Only one of the following should be present per record:
  signInTime?: string; // ISO time string
  signOutTime?: string; // ISO time string
  absence?: boolean; // true if absent
  leave?: {
    reason: string;
    from: string; // ISO date string
    to: string; // ISO date string
  };
}
