import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let auth: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    auth = jasmine.createSpyObj('AuthService', ['login']);
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideRouter([]), { provide: AuthService, useValue: auth }]
    }).compileComponents();
    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    component = TestBed.createComponent(LoginComponent).componentInstance;
  });

  it('asks for both fields before calling the API', () => {
    component.login();
    expect(component.errorMessage).toContain('Please enter');
    expect(auth.login).not.toHaveBeenCalled();
  });

  it('shows the API error for a wrong password', () => {
    auth.login.and.returnValue(throwError(() => ({ error: { error: 'Invalid username or password' } })));
    component.username = 'khan';
    component.password = 'wrong';
    component.login();
    expect(component.errorMessage).toBe('Invalid username or password');
  });

  it('opens the properties page after a successful login', () => {
    auth.login.and.returnValue(of({ token: 'abc', role: 'admin' }));
    component.username = 'khan';
    component.password = 'secret123';
    component.login();
    expect(router.navigate).toHaveBeenCalledWith(['/properties']);
  });
});