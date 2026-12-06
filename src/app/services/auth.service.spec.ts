import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { API_URL } from '../shared/constants';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('logs in with a Basic Auth header and stores the token and role', () => {
    service.login('khan', 'secret123').subscribe();
    const req = httpMock.expectOne(API_URL + '/auth/login');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Basic ' + btoa('khan:secret123'));
    req.flush({ token: 'abc', role: 'admin' });
    expect(service.getToken()).toBe('abc');
    expect(service.getUsername()).toBe('khan');
    expect(service.isLoggedIn()).toBeTrue();
    expect(service.isAdmin()).toBeTrue();
  });

  it('sends registration details as form data with POST', () => {
    service.register('newuser', 'new@example.com', 'password123').subscribe();
    const req = httpMock.expectOne(API_URL + '/auth/register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.get('username')).toBe('newuser');
    expect(req.request.body.get('email')).toBe('new@example.com');
    req.flush({ message: 'Account created' }, { status: 201, statusText: 'Created' });
  });

  it('treats a normal user as logged in but not admin', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('role', 'user');
    expect(service.isLoggedIn()).toBeTrue();
    expect(service.isAdmin()).toBeFalse();
  });

  it('clears the session and goes home on logout', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('role', 'admin');
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    service.logout();
    httpMock.expectOne(API_URL + '/auth/logout').flush({ message: 'Logout successful' });
    expect(service.isLoggedIn()).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});