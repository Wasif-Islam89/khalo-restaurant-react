/**
 * Karachi delivery neighborhoods and default saved addresses
 * Ported from location-dropdown.js and profile.js
 */

export const KARACHI_AREAS = [
  { name: 'Clifton', sub: 'Blocks 1 to 9', time: '20–30 mins' },
  { name: 'DHA', sub: 'Phases 1 to 8', time: '25–35 mins' },
  { name: 'Gulshan-e-Iqbal', sub: 'Blocks 1 to 19', time: '20–30 mins' },
  { name: 'PECHS', sub: 'PECHS & Tariq Road', time: '20–30 mins' },
  { name: 'Bahadurabad', sub: 'Bahadurabad & Sharfabad', time: '15–25 mins' },
  { name: 'Gulistan-e-Johar', sub: 'Blocks 1 to 20', time: '30–40 mins' },
  { name: 'North Nazimabad', sub: 'Blocks A to W', time: '30–40 mins' },
  { name: 'Saddar', sub: 'Saddar & Burns Road', time: '25–35 mins' },
  { name: 'Malir Cantt', sub: 'Cantt & Airport Road', time: '35–45 mins' },
  { name: 'Federal B Area', sub: 'Blocks 1 to 22', time: '25–35 mins' },
  { name: 'North Karachi', sub: 'Sectors 1 to 11', time: '35–45 mins' },
  { name: 'Korangi & Creek', sub: 'Creek & Industrial Area', time: '30–40 mins' },
];

export const DEFAULT_ADDRESSES = [
  {
    id: 'addr-home',
    label: 'Home',
    recipient: 'Wasif — +92 300 1234567',
    street: 'Apartment 4B, Ocean Heights, Block 4, Clifton, Karachi South',
    hub: 'KhaLo Clifton Hub (15-20 min)',
    isDefault: true,
  },
  {
    id: 'addr-work',
    label: 'Work',
    recipient: 'Wasif (Work Desk)',
    street: 'Floor 6, Tech Tower, Bukhari Commercial, DHA Phase 6, Karachi',
    hub: 'KhaLo DHA Hub (20 min)',
    isDefault: false,
  },
  {
    id: 'addr-family',
    label: 'Family',
    recipient: 'Gulshan Residence',
    street: 'House R-142, Block 13D, Gulshan-e-Iqbal, Karachi East',
    hub: 'KhaLo Gulshan Hub (25 min)',
    isDefault: false,
  },
];
