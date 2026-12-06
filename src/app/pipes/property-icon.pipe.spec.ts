import { PropertyIconPipe } from './property-icon.pipe';

describe('PropertyIconPipe', () => {
  const pipe = new PropertyIconPipe();

  it('shows a building for flats', () => {
    expect(pipe.transform('Flat/Maisonette')).toBe('bi-building');
  });

  it('shows a row of houses for terraced homes', () => {
    expect(pipe.transform('Terraced')).toBe('bi-houses');
  });

  it('shows a plain house when the type is missing', () => {
    expect(pipe.transform(null)).toBe('bi-house');
  });
});