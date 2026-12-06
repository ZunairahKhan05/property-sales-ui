import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_URL } from '../shared/constants';

@Injectable({
  providedIn: 'root'
})
export class WebService {

  constructor(private http: HttpClient) {}

  private toParams(data: any): HttpParams {
    let params = new HttpParams();
    for (const key of Object.keys(data)) {
      const value = data[key];
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    }
    return params;
  }

  getProperties(filters: any) {
    return this.http.get<any>(API_URL + '/properties', { params: this.toParams(filters) });
  }

  getProperty(id: string) {
    return this.http.get<any>(API_URL + '/properties/' + id);
  }

  addProperty(property: any) {
    return this.http.post<any>(API_URL + '/properties', this.toParams(property));
  }

  updateProperty(id: string, property: any) {
    return this.http.put<any>(API_URL + '/properties/' + id, this.toParams(property));
  }

  deleteProperty(id: string) {
    return this.http.delete<any>(API_URL + '/properties/' + id);
  }

  getSales(id: string) {
    return this.http.get<any>(API_URL + '/properties/' + id + '/sales');
  }

  addSale(id: string, sale: any) {
    return this.http.post<any>(API_URL + '/properties/' + id + '/sales', this.toParams(sale));
  }

  updateSale(id: string, saleId: string, sale: any) {
    return this.http.put<any>(API_URL + '/properties/' + id + '/sales/' + saleId, this.toParams(sale));
  }

  deleteSale(id: string, saleId: string) {
    return this.http.delete<any>(API_URL + '/properties/' + id + '/sales/' + saleId);
  }

  getReviews(id: string) {
    return this.http.get<any>(API_URL + '/properties/' + id + '/reviews');
  }

  addReview(id: string, review: any) {
    return this.http.post<any>(API_URL + '/properties/' + id + '/reviews', this.toParams(review));
  }

  updateReview(id: string, reviewId: string, review: any) {
    return this.http.put<any>(API_URL + '/properties/' + id + '/reviews/' + reviewId, this.toParams(review));
  }

  deleteReview(id: string, reviewId: string) {
    return this.http.delete<any>(API_URL + '/properties/' + id + '/reviews/' + reviewId);
  }

  getAveragePrice(filters: any) {
    return this.http.get<any>(API_URL + '/analytics/average-price', { params: this.toParams(filters) });
  }

  getPriceTrend(filters: any) {
    return this.http.get<any>(API_URL + '/analytics/price-trend', { params: this.toParams(filters) });
  }
}