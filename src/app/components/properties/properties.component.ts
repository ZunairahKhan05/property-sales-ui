import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, TitleCasePipe, DecimalPipe } from '@angular/common';
import { WebService } from '../../services/web.service';
import { DISTRICTS, PROPERTY_TYPES, SORT_OPTIONS, TENURES } from '../../shared/constants';
import { PropertyIconPipe } from '../../pipes/property-icon.pipe';
import { PropertyImagePipe } from '../../pipes/property-image.pipe';

@Component({
  selector: 'app-properties',
  imports: [FormsModule, RouterLink, CurrencyPipe, DatePipe, TitleCasePipe, PropertyIconPipe, PropertyImagePipe, DecimalPipe],
  templateUrl: './properties.component.html',
  styleUrl: './properties.component.css'
})
export class PropertiesComponent implements OnInit {
  districts = DISTRICTS;
  propertyTypes = PROPERTY_TYPES;
  tenures = TENURES;
  sortOptions = SORT_OPTIONS;
  pageSizes = [9, 18, 36];

  filters: any = this.emptyFilters();
  properties: any[] = [];
  page = 1;
  pageSize = 9;
  total = 0;
  loading = false;
  errorMessage = '';

  constructor(private webService: WebService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const query = this.route.snapshot.queryParamMap;
    for (const key of Object.keys(this.filters)) {
      this.filters[key] = query.get(key) ?? '';
    }
    this.page = Number(query.get('pn')) || 1;
    const size = Number(query.get('ps'));
    this.pageSize = this.pageSizes.includes(size) ? size : 9;
    this.loadProperties();
  }

  emptyFilters() {
    return {
      district: '', postcode: '', property_type: '', tenure: '',
      bedrooms: '', min_price: '', max_price: '', sort: ''
    };
  }

  updateUrl() {
    const queryParams: any = {};
    for (const [key, value] of Object.entries(this.filters)) {
      if (value !== '' && value !== null && value !== undefined) {
        queryParams[key] = value;
      }
    }
    if (this.page > 1) {
      queryParams.pn = this.page;
    }
    if (this.pageSize !== 9) {
      queryParams.ps = this.pageSize;
    }
    this.router.navigate([], { relativeTo: this.route, queryParams, replaceUrl: true });
  }

  loadProperties() {
    this.loading = true;
    this.errorMessage = '';
    this.updateUrl();
    this.webService.getProperties({ ...this.filters, pn: this.page, ps: this.pageSize }).subscribe({
      next: (response) => {
        this.properties = response.results;
        this.total = response.total;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.error ?? 'Could not load properties. Is the API running?';
        this.properties = [];
        this.total = 0;
        this.loading = false;
      }
    });
  }

  search() {
    this.page = 1;
    this.loadProperties();
  }

  reset() {
    this.filters = this.emptyFilters();
    this.search();
  }

  lastPage(): number {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  previousPage() {
    if (this.page > 1) {
      this.page = this.page - 1;
      this.loadProperties();
    }
  }

  nextPage() {
    if (this.page < this.lastPage()) {
      this.page = this.page + 1;
      this.loadProperties();
    }
  }

  changePageSize() {
    this.page = 1;
    this.loadProperties();
  }
}