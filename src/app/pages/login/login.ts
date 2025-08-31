import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { LocalDbService } from '../../services/local-db.service';
// Firestore import removed for static user array
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
// ...existing code...
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  // Firestore removed
  private router = inject(Router);
  private localDb = inject(LocalDbService);

  loginForm = this.fb.group({
    username: [''],
    password: [''],
  });
  errorMsg = '';

  ngOnInit() {
    //seed users for now
    localStorage.setItem(
      'users',
      JSON.stringify(
        [
          { username: 'teacher1', password: '123456',fullname:'Rabie Mohamed',id:'4d11a40e-7c84-4521-b387-a983479a9900' },
          { username: 'teacher2', password: 'pass2' ,fullname:'Tamer Abdelhalim',id:'25731f10-ee6a-4388-b4ab-240a1f343b00' },
          { username: 'teacher3', password: 'pass3' ,fullname:'Mohamed Ahmed',id:'5c708ed0-c4b2-4c72-bae4-4292e03b744b'},
        ]
      )
    );

    //want to seed 5 students for now AI please !!
  }
  onSubmit() {
    this.errorMsg = '';
    const { username, password } = this.loginForm.value;
    if (!username || !password) {
      this.errorMsg = 'Please enter username and password.';
      return;
    }
    const users = this.localDb.getUsers();
    const user = users.find((u) => u.username === username && u.password === password);
    if (user) {
      // Successful login
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userId', user.id);
      this.router.navigate(['/home']);
    } else {
      this.errorMsg = 'Invalid username or password.';
    }
  }
}
