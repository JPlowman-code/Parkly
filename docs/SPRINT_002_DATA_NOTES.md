# Sprint 002 — Thanet council car park directory

Reviewed 4 December 2026 against Thanet District Council's published car-park charges page.

## What is included

The first Bayzelo directory import contains 23 council-listed car parks across Birchington, Westgate-on-Sea, Margate, Broadstairs and Ramsgate. It records only facts explicitly stated on the council page:

- Published total spaces where stated.
- Published Blue Badge / disabled bay count where stated.
- A short operational or tariff note.
- The council source URL.

A missing accessible-bay count is stored as null and displayed as "not listed", not zero. Minnis Bay's published capacity is not stated in the source text reviewed, so it is not included in this first import. This is a starter subset, not a claim to cover all 24 surface car parks and two multi-storeys.

## Important limitations

- These entries are a directory, not a live occupancy feed.
- No guessed coordinates or car-park entrance pins have been added. The Map action performs a place-name search in Apple Maps / Google Maps; users should verify the destination before driving.
- Tariff notes are intentionally abbreviated. They are not a substitute for the council's full current tariff, seasonal rules, signs or payment instructions.
- A published capacity is not a current free-space count.
- The council page is public information, but commercial reuse rights and any required attribution/update terms have not been confirmed. Treat this data as a prototype pending written confirmation from Thanet District Council.
- Check the source before release and maintain a reviewed-at date / effective date for production data.

## Source

Thanet District Council — Car park charges:
https://www.thanet.gov.uk/info-pages/car-park-charges/

Related inventory overview:
https://www.thanet.gov.uk/info-pages/parking-statistics/

The council's overview reports 24 surface car parks providing 1,930 spaces and two multi-storey car parks providing 800 spaces. These district totals are not added to the individual imported records because the source page has not yet been reconciled into a complete, deduplicated inventory.

## Next steps

1. Confirm commercial reuse permission and request a machine-readable inventory with coordinates, entrances, opening hours, capacities, accessibility and tariff effective dates.
2. Validate the complete inventory against council GIS / Traffic Regulation Order data.
3. Only then publish exact map pins for verified car park entrances.
4. Investigate an official occupancy feed separately; keep availability Unknown until one is authorised and integrated.
