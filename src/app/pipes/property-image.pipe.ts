import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'propertyImage' })
export class PropertyImagePipe implements PipeTransform {
  transform(propertyType: string | null | undefined): string {
    const type = (propertyType ?? '').toLowerCase();
    if (type === 'f' || type.includes('flat') || type.includes('maisonette')) {
      return 'images/flat.jpg';
    }
    if (type === 't' || type.includes('terrace')) {
      return 'images/terraced.jpg';
    }
    if (type === 's' || type.includes('semi')) {
      return 'images/semi-detached.jpg';
    }
    if (type === 'd' || type.includes('detached')) {
      return 'images/detached.jpg';
    }
    return 'images/other.jpg';
  }
}