import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { authInterceptor } from './auth.interceptor';
import { API_URL } from '../shared/constants';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('adds the token to protected requests', () => {
    localStorage.setItem('token', 'abc');
    http.get(API_URL + '/analytics/price-trend').subscribe();
    const req = httpMock.expectOne(API_URL + '/analytics/price-trend');
    expect(req.request.headers.get('x-access-token')).toBe('abc');
    req.flush([]);
  });

  it('does not add the token to the login request', () => {
    localStorage.setItem('token', 'abc');
    http.get(API_URL + '/auth/login').subscribe();
    const req = httpMock.expectOne(API_URL + '/auth/login');
    expect(req.request.headers.has('x-access-token')).toBeFalse();
    req.flush({});
  });

  it('clears the session and redirects to login when the token has expired', () => {
    localStorage.setItem('token', 'abc');
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    http.get(API_URL + '/analytics/average-price').subscribe({ error: () => {} });
    httpMock.expectOne(API_URL + '/analytics/average-price')
      .flush({ error: 'Token has expired' }, { status: 401, statusText: 'Unauthorized' });
    expect(localStorage.getItem('token')).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/login'], { queryParams: { expired: 'true' } });
  });
});