import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'propertyIcon' })
export class PropertyIconPipe implements PipeTransform {
  transform(propertyType: string | null | undefined): string {
    const type = (propertyType ?? '').toLowerCase();
    if (type === 'f' || type.includes('flat') || type.includes('maisonette')) {
      return 'bi-building';
    }
    if (type === 't' || type.includes('terrace')) {
      return 'bi-houses';
    }
    if (type === 'd' || type === 's' || type.includes('detached')) {
      return 'bi-house-door';
    }
    return 'bi-house';
  }
}