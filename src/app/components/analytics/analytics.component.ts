import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { WebService } from '../../services/web.service';
import { DISTRICTS, PROPERTY_TYPES } from '../../shared/constants';

@Component({
  selector: 'app-analytics',
  imports: [FormsModule, CurrencyPipe, DatePipe, DecimalPipe, TitleCasePipe],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.css'
})
export class AnalyticsComponent implements OnInit {
  districts = DISTRICTS;
  propertyTypes = PROPERTY_TYPES;
  filters = { district: '', property_type: '' };

  averages: any[] = [];
  trend: any[] = [];
  showAll = false;
  loading = false;
  errorMessage = '';

  constructor(private webService: WebService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.errorMessage = '';
    this.webService.getAveragePrice(this.filters).subscribe({
      next: (response) => this.averages = response,
      error: (error) => this.errorMessage = error.error?.error ?? 'Could not load analytics.'
    });
    this.webService.getPriceTrend(this.filters).subscribe({
      next: (response) => {
        this.trend = response;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.error ?? 'Could not load analytics.';
        this.loading = false;
      }
    });
  }

  visibleAverages(): any[] {
    return this.showAll ? this.averages : this.averages.slice(0, 15);
  }

  maxOf(rows: any[]): number {
    return Math.max(1, ...rows.map((row) => row.average_price));
  }

  barWidth(value: number, rows: any[]): string {
    return Math.round((value / this.maxOf(rows)) * 100) + '%';
  }
}