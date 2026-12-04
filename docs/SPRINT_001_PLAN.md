# Bayzelo — Sprint 001 Development Plan

**Working name:** Bayzelo
**Pilot:** Thanet, Kent, United Kingdom  
**Initial platform:** iPhone  
**Later platform:** Android  
**Product direction:** Premium, modern, minimalist parking discovery  
**Budget principle:** Keep initial infrastructure and operating costs low.

## Why Thanet is the pilot

Thanet is the chosen first pilot because it offers a useful mix of parking environments across Margate, Broadstairs, Ramsgate, Birchington, Westgate-on-Sea and surrounding areas: town centres, residential streets, seafronts, visitor destinations, public car parks and private parking opportunities.

Thanet District Council publishes a parking-statistics page with a useful starting inventory: approximately 883 on-street pay-and-display bays, 778 spaces in residents' parking schemes, 1,930 spaces across 24 surface car parks, and 800 spaces across two multi-storey car parks. The district also has a council Traffic Orders map showing parking places and restrictions. These are inventory and regulatory sources, not live vacant-bay feeds.

Sources to investigate and validate before importing data:
- Thanet Council parking statistics: https://www.thanet.gov.uk/info-pages/parking-statistics/
- Thanet Council car parks and free/time-limited parking: https://www.thanet.gov.uk/info-pages/car-parks/
- Thanet Traffic Orders map: https://thanet.traffweb.app/traffweb/1/TrafficOrders
- Thanet Council parking and roads hub: https://www.thanet.gov.uk/services/parking-and-roads/

Canterbury remains a potential future comparison/expansion market, but it is not the initial pilot.

## Sprint 001 goal

Establish a clear, buildable product foundation and a first iPhone-friendly prototype. This sprint is about validating the experience and data model, not claiming live bay availability before reliable data sources exist.

## Product scope

Bayzelo aims to help drivers discover and navigate to parking options across on-street parking bays, public car parks, private car parks, and private driveways or other bookable private spaces.

The long-term ambition is bay-level availability where trustworthy data exists. Availability must be labelled by source and confidence; do not present an unverified space as definitely free.

## Availability without sensors everywhere

Do not assume every bay needs a physical sensor. Support multiple evidence types:
1. Official live feeds and integrations from councils, operators, and parking providers where available.
2. Booking inventory for private spaces and participating car parks.
3. User-reported events such as a driver leaving a space, with timestamps, expiry, reputation, and confidence controls.
4. Prediction based on historical patterns, clearly labelled as an estimate rather than live confirmation.
5. Static parking rules and locations as a useful baseline even when live availability is unknown.

Never imply that a static map pin proves a bay is currently vacant.

## MVP experience

1. Open a map centred on Thanet, with a pilot focus on Margate, Broadstairs and Ramsgate.
2. See parking locations and individual bays where the underlying data supports that level of detail.
3. Filter by on-street, public car park, private car park, and private space.
4. Open a result to see restrictions, price information, source, last-updated time, and confidence/availability status.
5. Select a destination and hand off navigation to Apple Maps.
6. Provide a simple way to report a space becoming free or occupied.

## Sprint 001 deliverables

- Product brief and scope (this document)
- Initial technical architecture
- Thanet parking inventory and data-source discovery checklist
- Data-source and availability strategy
- iPhone-first clickable prototype
- Privacy, safety, and data-quality considerations
- Backlog for the next sprint

## Suggested low-cost technical direction

- **Client:** React Native with Expo, so the first app can target iOS and later Android.
- **Language:** TypeScript.
- **Map:** Start with a map provider whose pricing and UK coverage are acceptable; isolate map code behind a small adapter so the provider can be changed.
- **Backend:** Supabase (Postgres + PostGIS, authentication, and APIs) for a low-cost early backend.
- **Data model:** Store parking places, individual bays, restrictions, pricing, availability observations, sources, and user reports separately.
- **Navigation:** Deep-link to Apple Maps on iOS; add platform-aware routing later.
- **Repository hygiene:** Keep secrets out of Git. Use environment variables and an example env file containing placeholders only.

These are proposed defaults, not irreversible decisions. Confirm current provider pricing, terms, coverage, and licensing before production use.

## Initial data model (conceptual)

- `parking_locations`: car parks, streets, private sites, entrances and geographic areas.
- `parking_bays`: individual mapped bays, only where reliable geometry or identifiers exist.
- `parking_rules`: restrictions, operating hours, permit rules, vehicle limits.
- `parking_prices`: tariffs, currencies, time bands, and source.
- `availability_observations`: status, observed time, expiry, source, confidence, and evidence type.
- `parking_sources`: provider, licence/terms reference, update cadence, attribution requirements.
- `user_reports`: reported status, timestamp, moderation state, and coarse anti-abuse metadata.

Availability should be time-bound. Expired observations become unknown, not available.

## Data and trust rules

- Record provenance for every imported or reported fact.
- Respect provider licences, attribution, rate limits, and terms.
- Do not scrape or republish restricted data without permission.
- Keep user location permission optional and explain why it is requested.
- Minimise personal data and define retention before collecting reports.
- Show uncertainty honestly: **Live**, **Recently reported**, **Predicted**, or **Availability unknown**.
- Do not encourage drivers to interact with the app while moving.

## Sprint 001 task sequence

1. Confirm repository and development workflow.
2. Keep the product brief and repository README aligned to Thanet.
3. Review Thanet Council's published parking inventory, car park list, and Traffic Orders map; establish what can lawfully be reused and in what format.
4. Scaffold the Expo + TypeScript app.
5. Add a premium Bayzelo design system and basic navigation.
6. Build a Thanet map screen with clearly labelled sample data (not real availability).
7. Build a parking detail screen showing source, last update, restrictions, and status.
8. Add an Apple Maps handoff for a selected coordinate.
9. Document setup, environment variables, and how to run the prototype.
10. Review the prototype on an iPhone and gather feedback before connecting real data.

## Definition of done

- A new developer can follow the README to run the app.
- The app launches on iOS.
- The map and detail screens work with clearly marked sample data.
- Selecting a sample destination opens Apple Maps.
- No API keys or secrets are committed.
- No sample or predicted status is misrepresented as verified live availability.

## Out of scope for this sprint

- Nationwide live bay-level availability.
- Physical sensor deployment.
- Payments, enforcement, or parking permits.
- Guaranteed real-time availability.
- Production launch or claims of comprehensive coverage.