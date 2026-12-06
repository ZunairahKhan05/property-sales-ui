import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { WebService } from '../../services/web.service';
import { DISTRICTS, PROPERTY_TYPES, TENURES } from '../../shared/constants';

@Component({
  selector: 'app-property-form',
  imports: [FormsModule, RouterLink, TitleCasePipe],
  templateUrl: './property-form.component.html',
  styleUrl: './property-form.component.css'
})
export class PropertyFormComponent implements OnInit {
  districts = DISTRICTS;
  propertyTypes = PROPERTY_TYPES;
  tenures = TENURES;

  id: string | null = null;
  form: any = {
    paon: '', saon: '', street: '', locality: '', town: 'LONDON', district: '', postcode: '',
    property_type: '', tenure: '', bedrooms: '', bathrooms: '', floor_area_sqm: '', features: ''
  };
  errorMessage = '';
  saving = false;

  constructor(private webService: WebService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.webService.getProperty(this.id).subscribe({
        next: (p) => {
          this.form = {
            paon: p.address.paon, saon: p.address.saon, street: p.address.street,
            locality: p.address.locality, town: p.address.town, district: p.address.district,
            postcode: p.address.postcode, property_type: p.property_type, tenure: p.tenure,
            bedrooms: p.details.bedrooms, bathrooms: p.details.bathrooms,
            floor_area_sqm: p.details.floor_area_sqm, features: p.details.features.join(',')
          };
        },
        error: (error) => this.errorMessage = error.error?.error ?? 'Could not load this property.'
      });
    }
  }

  save() {
    this.errorMessage = '';
    this.saving = true;
    const request = this.id
      ? this.webService.updateProperty(this.id, this.form)
      : this.webService.addProperty(this.form);
    request.subscribe({
      next: (response) => {
        const savedId = this.id ?? response.url.split('/').pop();
        this.router.navigate(['/properties', savedId]);
      },
      error: (error) => {
        this.errorMessage = error.error?.error ?? 'Could not save the property.';
        this.saving = false;
      }
    });
  }
}