export const API_URL = 'http://127.0.0.1:5001/api/v1.0';

export const DISTRICTS = [
  'BARKING AND DAGENHAM', 'BARNET', 'BEXLEY', 'BRENT', 'BROMLEY', 'CAMDEN',
  'CITY OF LONDON', 'CITY OF WESTMINSTER', 'CROYDON', 'EALING', 'ENFIELD',
  'GREENWICH', 'HACKNEY', 'HAMMERSMITH AND FULHAM', 'HARINGEY', 'HARROW',
  'HAVERING', 'HILLINGDON', 'HOUNSLOW', 'ISLINGTON', 'KENSINGTON AND CHELSEA',
  'KINGSTON UPON THAMES', 'LAMBETH', 'LEWISHAM', 'MERTON', 'NEWHAM', 'REDBRIDGE',
  'RICHMOND UPON THAMES', 'SOUTHWARK', 'SUTTON', 'TOWER HAMLETS', 'WALTHAM FOREST',
  'WANDSWORTH'
];

export const PROPERTY_TYPES = ['detached', 'semi-detached', 'terraced', 'flat', 'other'];

export const TENURES = ['freehold', 'leasehold'];

export const SORT_OPTIONS = [
  { value: '', label: 'Default order' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'newest', label: 'Newest sale first' },
  { value: 'oldest', label: 'Oldest sale first' }
];