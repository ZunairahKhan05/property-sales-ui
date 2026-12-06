import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { WebService } from './web.service';
import { API_URL } from '../shared/constants';

describe('WebService', () => {
  let service: WebService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(WebService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('sends filters as query parameters and skips empty ones', () => {
    service.getProperties({ district: 'CAMDEN', property_type: '', pn: 2, ps: 9 }).subscribe();
    const req = httpMock.expectOne((r) => r.url === API_URL + '/properties');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('district')).toBe('CAMDEN');
    expect(req.request.params.has('property_type')).toBeFalse();
    expect(req.request.params.get('pn')).toBe('2');
    req.flush({ page: 2, page_size: 9, total: 0, results: [] });
  });

  it('adds a property with POST and form data', () => {
    service.addProperty({ paon: '12', postcode: 'NW1 7AB' }).subscribe();
    const req = httpMock.expectOne(API_URL + '/properties');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.get('postcode')).toBe('NW1 7AB');
    req.flush({ url: API_URL + '/properties/abc' }, { status: 201, statusText: 'Created' });
  });

  it('updates a property with PUT', () => {
    service.updateProperty('abc', { bedrooms: 3 }).subscribe();
    const req = httpMock.expectOne(API_URL + '/properties/abc');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.get('bedrooms')).toBe('3');
    req.flush({ url: API_URL + '/properties/abc' });
  });

  it('deletes a sale using both ids', () => {
    service.deleteSale('p1', 's1').subscribe();
    const req = httpMock.expectOne(API_URL + '/properties/p1/sales/s1');
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Sale deleted' });
  });

  it('updates a review with PUT', () => {
    service.updateReview('p1', 'r1', { rating: 4, comment: 'Good' }).subscribe();
    const req = httpMock.expectOne(API_URL + '/properties/p1/reviews/r1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.get('rating')).toBe('4');
    req.flush({ message: 'Review updated' });
  });

  it('passes analytics filters to the average price endpoint', () => {
    service.getAveragePrice({ district: 'CAMDEN', property_type: '' }).subscribe();
    const req = httpMock.expectOne((r) => r.url === API_URL + '/analytics/average-price');
    expect(req.request.params.get('district')).toBe('CAMDEN');
    expect(req.request.params.has('property_type')).toBeFalse();
    req.flush([]);
  });
});