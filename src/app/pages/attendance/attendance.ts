import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LocalDbService } from '../../services/local-db.service';
import { Attendance } from '../../models/attendance.model';

@Component({
  selector: 'app-attendance',
  imports: [CommonModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.scss'
})
export class AttendanceComponent {
  students:Array<any> = [];

  constructor(private localDb: LocalDbService) {
    this.students = this.localDb.getStudents();
  }

  markPresent(student: any) {
    const attendance: Attendance = {
      id: this.generateId(),
      studentId: student.id,
      date: new Date().toISOString().split('T')[0],
      signInTime: new Date().toISOString(),
    };
    this.localDb.addAttendance(attendance);
  }

  markAbsent(student: any) {
    const attendance: Attendance = {
      id: this.generateId(),
      studentId: student.id,
      date: new Date().toISOString().split('T')[0],
      absence: true,
    };
    this.localDb.addAttendance(attendance);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
