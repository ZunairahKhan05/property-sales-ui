import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { PropertiesComponent } from './properties.component';
import { WebService } from '../../services/web.service';

describe('PropertiesComponent', () => {
  let fixture: ComponentFixture<PropertiesComponent>;
  let component: PropertiesComponent;
  let webService: jasmine.SpyObj<WebService>;

  beforeEach(async () => {
    webService = jasmine.createSpyObj('WebService', ['getProperties']);
    webService.getProperties.and.returnValue(of({ page: 1, page_size: 9, total: 20, results: [] }));

    await TestBed.configureTestingModule({
      imports: [PropertiesComponent],
      providers: [provideRouter([]), { provide: WebService, useValue: webService }]
    }).compileComponents();

    fixture = TestBed.createComponent(PropertiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads the first page when it opens', () => {
    expect(webService.getProperties).toHaveBeenCalledWith(jasmine.objectContaining({ pn: 1, ps: 9 }));
  });

  it('works out the last page from the total', () => {
    expect(component.lastPage()).toBe(3);
  });

  it('requests page 2 when Next is clicked', () => {
    component.nextPage();
    expect(webService.getProperties.calls.mostRecent().args[0].pn).toBe(2);
  });

  it('does not go before page 1', () => {
    component.previousPage();
    expect(webService.getProperties).toHaveBeenCalledTimes(1);
  });

  it('shows the error message the API sends back', () => {
    webService.getProperties.and.returnValue(
      throwError(() => ({ error: { error: 'min_price cannot be greater than max_price' } })));
    component.search();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('min_price cannot be greater than max_price');
  });

    it('puts the search into the address bar', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    component.filters.district = 'CAMDEN';
    component.search();
    expect(router.navigate).toHaveBeenCalledWith([], jasmine.objectContaining({ queryParams: { district: 'CAMDEN' } }));
  });
});