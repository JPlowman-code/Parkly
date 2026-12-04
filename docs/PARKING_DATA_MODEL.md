# Bayzelo parking data model (working draft)

## Product rule

A map pin is not proof that a space is available. Bayzelo must distinguish a place where parking may exist from evidence that a particular space can be used now.

## Core records

### Parking location

| Field | Purpose |
| --- | --- |
| id | Stable internal identifier |
| name | Public-facing name |
| type | On-street bay, council car park, private space, or other |
| geometry | Point for a bay/entrance or polygon for a larger area |
| address | Human-readable location |
| operator | Council, private operator, or unknown |
| capacity | Published capacity, if verified |
| accessibility | Verified accessible-bay and access details |
| restrictions | Time limits, permits, vehicle limits, and other conditions |
| tariff | Price rules with effective dates |
| source_id | Source record and provenance |
| verified_at | When Bayzelo last checked the underlying facts |

### Availability observation

| Field | Purpose |
| --- | --- |
| id | Unique observation |
| location_id | The exact bay or facility being described |
| status | Available, occupied, full, limited, or unknown |
| observed_at | When the observation was made |
| expires_at | When the observation must stop being treated as current |
| method | Official feed, operator feed, sensor, user report, or prediction |
| confidence | Confidence appropriate to the method |
| source_id | Evidence provenance |

## Availability rules

1. Unknown is the default state.
2. Every availability observation has an expiry time.
3. An expired observation becomes Unknown automatically; it must never remain Available.
4. User reports are time-stamped and short-lived. They are not presented as official facts.
5. Predictions are labelled as estimates and are never presented as confirmed availability.
6. A car park's published capacity is not its current free-space count.
7. A town-centre area marker is not an individual parking bay.

## Thanet pilot data acquisition

Prioritise the following, in order:

1. Council car park directory with names, coordinates, entrances, capacities, tariffs, opening times, accessibility, and reuse terms.
2. GIS data for on-street pay-and-display bays, resident bays, disabled bays, loading restrictions, waiting restrictions, and Traffic Regulation Order geometry.
3. Official occupancy, ticketing, sensor, or operator data, including update frequency and commercial reuse rights.
4. Private operator/landowner inventory and permission to publish/book spaces.

The council's published parking inventory is useful for discovery and validation, but it is not a live vacancy feed. Do not scrape or republish restricted datasets without permission.

## Initial implementation boundary

The current app only contains illustrative town-centre discovery anchors for Margate, Broadstairs, Ramsgate, Birchington, and Westgate-on-Sea. They are not surveyed bays, confirmed entrances, or live spaces. The app must retain the explicit Unknown availability state until verified data sources are integrated.
