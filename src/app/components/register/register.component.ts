import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.errorMessage = '';
    if (!/^[A-Za-z0-9_]{3,30}$/.test(this.username)) {
      this.errorMessage = 'Username must be 3 to 30 characters: letters, numbers and underscores.';
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(this.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }
    if (this.password.length < 8) {
      this.errorMessage = 'Password must be at least 8 characters.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'The two passwords do not match.';
      return;
    }
    this.loading = true;
    this.auth.register(this.username, this.email, this.password).subscribe({
      next: () => this.router.navigate(['/login'], { queryParams: { registered: 'true' } }),
      error: (error) => {
        this.errorMessage = error.error?.error ?? 'Registration failed. Is the API running?';
        this.loading = false;
      }
    });
  }
}