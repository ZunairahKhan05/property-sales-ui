import { ConfirmService } from '../../services/confirm.service';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { WebService } from '../../services/web.service';
import { AuthService } from '../../services/auth.service';
import { PropertyImagePipe } from '../../pipes/property-image.pipe';

@Component({
  selector: 'app-property-detail',
  imports: [FormsModule, RouterLink, CurrencyPipe, DatePipe, DecimalPipe, TitleCasePipe, PropertyImagePipe],
  templateUrl: './property-detail.component.html',
  styleUrl: './property-detail.component.css'
})
export class PropertyDetailComponent implements OnInit {
  id = '';
  property: any = null;
  loading = true;
  errorMessage = '';

  saleForm: any = this.emptySale();
  editingSaleId: string | null = null;
  saleError = '';

  reviewForm: any = this.emptyReview();
  editingReviewId: string | null = null;
  reviewError = '';

  today = new Date().toISOString().slice(0, 10);

  constructor(private webService: WebService,
              public auth: AuthService,
              private route: ActivatedRoute,
              private router: Router,
              private confirmService: ConfirmService) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    this.loadProperty();
  }

  loadProperty() {
    this.webService.getProperty(this.id).subscribe({
      next: (response) => {
        this.property = response;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.error ?? 'Could not load this property.';
        this.loading = false;
      }
    });
  }

  sortedSales(): any[] {
    return [...this.property.sales_history].sort(
      (a: any, b: any) => b.date_of_transfer.localeCompare(a.date_of_transfer));
  }

  averageRating(): number | null {
    const reviews = this.property.reviews;
    if (reviews.length === 0) {
      return null;
    }
    const total = reviews.reduce((sum: number, review: any) => sum + review.rating, 0);
    return total / reviews.length;
  }

  hasReviewed(): boolean {
    return this.property.reviews.some((review: any) => review.user === this.auth.getUsername());
  }

  canManageReview(review: any): boolean {
    return this.auth.isAdmin() || review.user === this.auth.getUsername();
  }

  async deleteProperty() {
    if (!(await this.confirmService.ask('Delete this property together with its sales and reviews?', 'Delete property', 'Delete property'))) {
      return;
    }
    this.webService.deleteProperty(this.id).subscribe({
      next: () => this.router.navigate(['/properties']),
      error: (error) => this.errorMessage = error.error?.error ?? 'Could not delete the property.'
    });
  }

  emptySale() {
    return { price: '', date_of_transfer: '', new_build: 'N' };
  }

  saveSale() {
    this.saleError = '';
    const request = this.editingSaleId
      ? this.webService.updateSale(this.id, this.editingSaleId, this.saleForm)
      : this.webService.addSale(this.id, this.saleForm);
    request.subscribe({
      next: () => {
        this.cancelSaleEdit();
        this.loadProperty();
      },
      error: (error) => this.saleError = error.error?.error ?? 'Could not save the sale.'
    });
  }

  editSale(sale: any) {
    this.editingSaleId = sale.sale_id;
    this.saleForm = {
      price: sale.price,
      date_of_transfer: sale.date_of_transfer,
      new_build: sale.new_build ? 'Y' : 'N'
    };
  }

  cancelSaleEdit() {
    this.editingSaleId = null;
    this.saleForm = this.emptySale();
    this.saleError = '';
  }

  async deleteSale(sale: any) {
  if (!(await this.confirmService.ask('Delete this sale?'))) {
    return;
  }
  this.webService.deleteSale(this.id, sale.sale_id).subscribe({
    next: () => this.loadProperty(),
    error: (error) => this.saleError = error.error?.error ?? 'Could not delete the sale.'
  });
}

  emptyReview() {
    return { rating: 5, comment: '' };
  }

  saveReview() {
    this.reviewError = '';
    const request = this.editingReviewId
      ? this.webService.updateReview(this.id, this.editingReviewId, this.reviewForm)
      : this.webService.addReview(this.id, this.reviewForm);
    request.subscribe({
      next: () => {
        this.cancelReviewEdit();
        this.loadProperty();
      },
      error: (error) => this.reviewError = error.error?.error ?? 'Could not save the review.'
    });
  }

  editReview(review: any) {
    this.editingReviewId = review.review_id;
    this.reviewForm = { rating: review.rating, comment: review.comment };
  }

  cancelReviewEdit() {
    this.editingReviewId = null;
    this.reviewForm = this.emptyReview();
    this.reviewError = '';
  }

  async deleteReview(review: any) {
    if (!(await this.confirmService.ask('Delete this review?'))) {
      return;
    }
    this.webService.deleteReview(this.id, review.review_id).subscribe({
      next: () => this.loadProperty(),
      error: (error) => this.reviewError = error.error?.error ?? 'Could not delete the review.'
    });
  }
}