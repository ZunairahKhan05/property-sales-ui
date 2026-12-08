import { PropertyImagePipe } from './property-image.pipe';

describe('PropertyImagePipe', () => {
  const pipe = new PropertyImagePipe();

  it('uses the flat photo for flats', () => {
    expect(pipe.transform('Flat/Maisonette')).toBe('images/flat.jpg');
  });

  it('tells semi-detached apart from detached', () => {
    expect(pipe.transform('Semi-Detached')).toBe('images/semi-detached.jpg');
    expect(pipe.transform('Detached')).toBe('images/detached.jpg');
  });

  it('uses the street photo when the type is missing', () => {
    expect(pipe.transform(undefined)).toBe('images/other.jpg');
  });
});