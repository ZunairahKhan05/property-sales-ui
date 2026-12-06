import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter([]), provideHttpClient()]
    }).compileComponents();
  });

  afterEach(() => localStorage.clear());

  it('shows Log in and Register to a guest', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Log in');
    expect(text).toContain('Register');
    expect(text).not.toContain('Add property');
  });

  it('shows the admin links and username to an admin', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('role', 'admin');
    localStorage.setItem('username', 'khan');
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Add property');
    expect(text).toContain('Signed in as khan (admin)');
  });
});