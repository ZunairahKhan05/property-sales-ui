import { Component } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DISTRICTS, PROPERTY_TYPES } from '../../shared/constants';
import { PropertyImagePipe } from '../../pipes/property-image.pipe';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, TitleCasePipe, PropertyImagePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  districts = DISTRICTS;
  propertyTypes = PROPERTY_TYPES;
  district = '';
  propertyType = '';

  constructor(private router: Router, public auth: AuthService) {}

  search() {
    this.router.navigate(['/properties'], {
      queryParams: {
        district: this.district || null,
        property_type: this.propertyType || null
      }
    });
  }
}