# Thanet parking data discovery — Sprint 001

## Confirmed official sources reviewed

Reviewed 4 December 2026. This is a source-discovery note, not permission to republish council data.

### Thanet District Council parking statistics
https://www.thanet.gov.uk/info-pages/parking-statistics/

The page currently reports:
- 2,046 streets in the district and approximately 400 miles of highway (52 miles yellow-lined).
- 883 on-street pay-and-display bays.
- 8 residents' parking schemes with shared limited parking providing 778 spaces.
- 24 surface car parks providing 1,930 spaces.
- 2 multi-storey car parks providing 800 spaces.

It also lists street-level counts for a number of on-street pay-and-display locations, for example:
- Broadstairs: High Street 61, Victoria Parade 27 (including 3 Blue Badge bays), Lawn Road 38.
- Margate: Hawley Square 64, Northdown Road 83, Cecil Square 31 (including 2 Blue Badge spaces).
- Ramsgate: Wellington Crescent 44, Harbour Parade 31, Nelson Crescent 29.
- Birchington: Station Road 30, Paddock Road 14, Station Approach Road 10.

These are published capacity/inventory figures. They do not indicate whether any particular bay is vacant now.

### On-street parking charges
https://www.thanet.gov.uk/info-pages/on-street-parking-charges/

The page lists street locations, bay counts and tariff information. It states charges generally apply 9am–6pm unless otherwise noted, with payment via pay-and-display or RingGo. Tariffs and conditions must be rechecked before showing them in-app.

### Car parks and charges
https://www.thanet.gov.uk/info-pages/car-parks/
https://www.thanet.gov.uk/info-pages/car-park-charges/

The council pages list car parks, capacities, charges and some free-parking conditions. These can support a verified car-park directory after each listing is checked and normalised.

### Traffic Regulation Orders map
https://thanet.traffweb.app/traffweb/1/TrafficOrders

The council's Traffic Orders map is a useful source for parking restrictions and regulated locations. We have not established a permitted bulk export/API or reuse licence. Do not scrape or ingest its contents until access format and terms are confirmed.

## Important product implications

1. Start with a parking directory and restrictions, not live availability claims.
2. Separate each fact's source, retrieval date, effective date, and reuse permission.
3. Treat council inventory counts as capacity metadata, not bay coordinates.
4. A street-level count does not identify the physical geometry or exact location of each bay.
5. Expired or missing vacancy observations must display as **Unknown**.
6. Request a data specification and reuse permission from Thanet District Council before production ingestion.

## Suggested council data request

Ask Thanet District Council for:
- A current machine-readable list of council-operated car parks, entrances, coordinates, capacities, accessible bays, tariffs, opening hours and restrictions.
- A machine-readable GIS dataset of on-street pay-and-display bays, residents' bays, limited-waiting bays, loading restrictions, disabled bays and TRO geometries.
- Any occupancy, ticketing, sensor, ANPR or car-park count data available, including update frequency and whether public API access exists.
- The licence/terms for reuse in a commercial consumer app, including attribution and update obligations.
- The correct contact for a pilot partnership and potential live availability feed.

## Next technical step

Once a permitted dataset and its schema are obtained, import it into staging tables first, validate geometry and duplicates, preserve provenance, and only then publish verified locations into the Bayzelo map.
