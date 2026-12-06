import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  errorMessage = '';
  infoMessage = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    const query = this.route.snapshot.queryParamMap;
    if (query.get('expired')) {
      this.infoMessage = 'Your session has expired. Please log in again.';
    }
    if (query.get('registered')) {
      this.infoMessage = 'Account created. You can now log in.';
    }
  }

  login() {
    this.errorMessage = '';
    if (!this.username.trim() || !this.password) {
      this.errorMessage = 'Please enter your username and password.';
      return;
    }
    this.loading = true;
    this.auth.login(this.username.trim(), this.password).subscribe({
      next: () => this.router.navigate(['/properties']),
      error: (error) => {
        this.errorMessage = error.error?.error ?? 'Login failed. Is the API running?';
        this.loading = false;
      }
    });
  }
}