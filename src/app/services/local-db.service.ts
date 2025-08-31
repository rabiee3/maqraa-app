import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';
import { Attendance } from '../models/attendance.model';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class LocalDbService {
  private STUDENTS_KEY = 'students';
  private ATTENDANCE_KEY = 'attendance';
  private USERS_KEY = 'users';
  private SYNC_QUEUE_KEY = 'syncQueue';
  // User CRUD
  getUsers(): User[] {
    return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
  }

  saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  addUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  }

  getStudents(): Student[] {
    return JSON.parse(localStorage.getItem(this.STUDENTS_KEY) || '[]');
  }

  saveStudents(students: Student[]): void {
    localStorage.setItem(this.STUDENTS_KEY, JSON.stringify(students));
  }

  getAttendance(): Attendance[] {
    return JSON.parse(localStorage.getItem(this.ATTENDANCE_KEY) || '[]');
  }

  saveAttendance(records: Attendance[]): void {
    localStorage.setItem(this.ATTENDANCE_KEY, JSON.stringify(records));
  }

  addAttendance(record: Attendance): void {
    const records = this.getAttendance();
    records.push(record);
    this.saveAttendance(records);
    this.addToSyncQueue(record);
  }

  addToSyncQueue(record: Attendance): void {
    const queue = JSON.parse(localStorage.getItem(this.SYNC_QUEUE_KEY) || '[]');
    queue.push(record);
    localStorage.setItem(this.SYNC_QUEUE_KEY, JSON.stringify(queue));
  }

  getSyncQueue(): Attendance[] {
    return JSON.parse(localStorage.getItem(this.SYNC_QUEUE_KEY) || '[]');
  }

  clearSyncQueue(): void {
    localStorage.setItem(this.SYNC_QUEUE_KEY, '[]');
  }
}
