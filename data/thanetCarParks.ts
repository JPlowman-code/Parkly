export type CouncilCarPark = {
  id: string;
  name: string;
  town: string;
  spaces: number | null;
  accessibleBays: number | null;
  headline: string;
  sourceUrl: string;
};

export const COUNCIL_CAR_PARKS: CouncilCarPark[] = [
  { id: 'albion-road-birchington', name: 'Albion Road Car Park', town: 'Birchington', spaces: 54, accessibleBays: 4, headline: 'Up to 1 hour: £1.40 · up to 15 hours: £7.00', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'alpha-road-birchington', name: 'Alpha Road Car Park', town: 'Birchington', spaces: 43, accessibleBays: 3, headline: 'Up to 1 hour: £1.40 · up to 15 hours: £7.00', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'st-mildreds-bay-westgate', name: 'St Mildreds Bay', town: 'Westgate-on-Sea', spaces: 63, accessibleBays: 5, headline: 'Seasonal charges: 1 Apr–31 Oct · free for cars 1 Nov–31 Mar', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'barnes-margate', name: 'Barnes Car Park', town: 'Margate', spaces: 137, accessibleBays: 5, headline: 'Seasonal charges: 1 Apr–31 Oct · free for cars 1 Nov–31 Mar', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'harold-road-margate', name: 'Harold Road Car Park', town: 'Margate', spaces: 63, accessibleBays: 3, headline: 'Free parking on Saturdays', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'harbour-arm-margate', name: 'Harbour Arm Car Park', town: 'Margate', spaces: 42, accessibleBays: null, headline: 'Cashless parking only · seasonal tariffs apply', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'market-street-margate', name: 'Market Street Car Park', town: 'Margate', spaces: 67, accessibleBays: 2, headline: 'Up to 1 hour: £1.90 · up to 4 hours: £7.60', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'mill-lane-margate', name: 'Mill Lane Multi-storey', town: 'Margate', spaces: 432, accessibleBays: 17, headline: 'Free Saturdays · closed 7pm–7am · 1.95m height limit', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'trinity-square-margate', name: 'Trinity Square Car Park', town: 'Margate', spaces: 92, accessibleBays: 6, headline: 'Closed 7pm–7am · 1.95m height limit', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'joss-bay-broadstairs', name: 'Joss Bay Car Park', town: 'Broadstairs', spaces: 194, accessibleBays: 4, headline: 'Seasonal charges: 1 Apr–31 Oct · free for cars 1 Nov–31 Mar', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'albion-street-broadstairs', name: 'Albion Street Car Park', town: 'Broadstairs', spaces: 81, accessibleBays: 5, headline: 'Seasonal tariff: higher summer rates apply', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'chandos-square-broadstairs', name: 'Chandos Square Car Park', town: 'Broadstairs', spaces: 31, accessibleBays: null, headline: 'Seasonal tariff: higher summer rates apply', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'crofts-place-broadstairs', name: 'Crofts Place Car Park', town: 'Broadstairs', spaces: 50, accessibleBays: 3, headline: 'Up to 1 hour: £1.90 · up to 4 hours: £7.60', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'st-peters-park-road-broadstairs', name: 'St Peters Park Road Car Park', town: 'Broadstairs', spaces: 79, accessibleBays: 7, headline: 'Free parking on Saturdays', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'vere-road-broadstairs', name: 'Vere Road Car Park', town: 'Broadstairs', spaces: 47, accessibleBays: 4, headline: 'Coach parking permitted', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'albion-place-ramsgate', name: 'Albion Place Car Park', town: 'Ramsgate', spaces: 20, accessibleBays: 2, headline: 'Up to 1 hour: £1.80 · up to 15 hours: £9.00', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'cannon-road-ramsgate', name: 'Cannon Road Car Park', town: 'Ramsgate', spaces: 230, accessibleBays: 5, headline: 'Free parking on Saturdays', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'cavendish-street-ramsgate', name: 'Cavendish Street Car Park', town: 'Ramsgate', spaces: 28, accessibleBays: 2, headline: 'Up to 1 hour: £1.90 · up to 4 hours: £7.60', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'meeting-street-ramsgate', name: 'Meeting Street Car Park', town: 'Ramsgate', spaces: 39, accessibleBays: 2, headline: 'Up to 1 hour: £1.90 · up to 4 hours: £7.60', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'marina-esplanade-ramsgate', name: 'Marina Esplanade Car Park', town: 'Ramsgate', spaces: 244, accessibleBays: 2, headline: 'Up to 1 hour: £1.40 · up to 15 hours: £7.00', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'queen-street-elms-ramsgate', name: 'Queen Street / Elms Avenue Car Park', town: 'Ramsgate', spaces: 23, accessibleBays: 2, headline: 'Up to 1 hour: £1.80 · up to 15 hours: £9.00', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'staffordshire-street-ramsgate', name: 'Staffordshire Street Car Park', town: 'Ramsgate', spaces: 200, accessibleBays: 10, headline: 'Up to 1 hour: £1.80 · up to 15 hours: £9.00', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
  { id: 'royal-harbour-ramsgate', name: 'Royal Harbour Multi-storey', town: 'Ramsgate', spaces: 394, accessibleBays: 22, headline: '1.95m height limit · ground floor available 24 hours', sourceUrl: 'https://www.thanet.gov.uk/info-pages/car-park-charges/' },
];
