import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRouteSnapshot, CanActivateFn, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { adminGuard, authGuard } from './auth.guard';

describe('route guards', () => {
  let router: Router;

  const run = (guard: CanActivateFn) =>
    TestBed.runInInjectionContext(() => guard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient()]
    });
    router = TestBed.inject(Router);
  });

  afterEach(() => localStorage.clear());

  it('sends a guest to the login page', () => {
    const result = run(authGuard) as UrlTree;
    expect(router.serializeUrl(result)).toBe('/login');
  });

  it('lets a logged-in user see analytics', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('role', 'user');
    expect(run(authGuard)).toBeTrue();
  });

  it('sends a normal user away from admin pages', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('role', 'user');
    const result = run(adminGuard) as UrlTree;
    expect(router.serializeUrl(result)).toBe('/properties');
  });

  it('lets an admin open admin pages', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('role', 'admin');
    expect(run(adminGuard)).toBeTrue();
  });
});