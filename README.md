# Bayzelo

A smarter way to find parking across the UK.

## Pilot
Thanet, Kent — starting with Margate, Broadstairs, Ramsgate, Birchington and Westgate-on-Sea.

## Sprint 001 prototype
An iPhone-first Expo + React Native + TypeScript prototype with:
- Map centred on Thanet
- Town-centre area pins and category filters
- Parking discovery detail panel
- Apple Maps directions on iOS (Google Maps on Android)

**Data honesty:** current pins are illustrative town-centre discovery anchors. They are not surveyed parking bays, car-park entrances, live availability, or confirmed prices. Availability is unknown throughout this prototype.

## Run locally
1. Install Node.js LTS.
2. Run `npm install`.
3. Run `npx expo start`.
4. Scan the QR code using Expo Go, or create a development build for native testing.

## Official Thanet data to investigate
- [Parking statistics and inventory](https://www.thanet.gov.uk/info-pages/parking-statistics/)
- [Car parks and charges](https://www.thanet.gov.uk/info-pages/car-parks/)
- [On-street parking charges and bay counts](https://www.thanet.gov.uk/info-pages/on-street-parking-charges/)
- [Traffic Regulation Orders map](https://thanet.traffweb.app/traffweb/1/TrafficOrders)
- [Parking and roads hub](https://www.thanet.gov.uk/services/parking-and-roads/)

These sources provide parking inventory, restrictions and tariff information, not a live feed of vacant individual bays. Confirm reuse terms, formats and permissions before importing.

See [docs/SPRINT_001_PLAN.md](docs/SPRINT_001_PLAN.md) for product scope and technical plan.
