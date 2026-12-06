import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RegisterComponent } from './register.component';
import { AuthService } from '../../services/auth.service';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let auth: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    auth = jasmine.createSpyObj('AuthService', ['register']);
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [provideRouter([]), { provide: AuthService, useValue: auth }]
    }).compileComponents();
    component = TestBed.createComponent(RegisterComponent).componentInstance;
  });

  it('rejects a username with spaces', () => {
    component.username = 'bad name';
    component.register();
    expect(component.errorMessage).toContain('Username');
    expect(auth.register).not.toHaveBeenCalled();
  });

  it('rejects a password shorter than 8 characters', () => {
    component.username = 'newuser';
    component.email = 'new@example.com';
    component.password = 'short';
    component.confirmPassword = 'short';
    component.register();
    expect(component.errorMessage).toContain('at least 8');
  });

  it('rejects passwords that do not match', () => {
    component.username = 'newuser';
    component.email = 'new@example.com';
    component.password = 'password123';
    component.confirmPassword = 'password124';
    component.register();
    expect(component.errorMessage).toContain('do not match');
    expect(auth.register).not.toHaveBeenCalled();
  });
});