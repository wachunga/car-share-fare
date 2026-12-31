import { PackageConfig } from './types';

const payPerRide: Omit<PackageConfig, 'name'> = {
  service: 'Mobi',
  url: 'https://www.mobibikes.ca/en/offers-subscription',
  lastUpdated: '2026-12-31',
  currency: 'CAD',
  maxPassengers: 1,
  // Maximum rental time: https://www.mobibikes.ca/en/terms-and-conditions (section 2.5)
  isAvailable: (minutes, passengers, { inMobiZone }) =>
    inMobiZone === true && passengers === 1 && minutes > 0 && minutes <= 16 * 60,
};

const packages: PackageConfig[] = [
  {
    ...payPerRide,
    name: 'Classic',
    fees: { trip: 1_25 },
    time: [{ per: 1, cost: 29 }],
  },
  {
    ...payPerRide,
    name: 'Ebike',
    fees: { trip: 2_00 },
    time: [{ per: 1, cost: 39 }],
  },
];

export default packages;
