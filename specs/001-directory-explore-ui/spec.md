# Feature Specification: Directory explore & city guide (mock data)

**Feature Branch**: `[###-directory-explore-ui]`  
**Created**: 2026-04-09  
**Status**: Draft  
**Input**: User description: "I am building the main page for UBICa the modern buisiness directory I want it to look sleek and modern, something that would stand out. should have a main country explore page, that will expose the available cities, each city will have a city guide page could swip between map oriented or informative oriented, a chat like interface where the user can search addresses, businesses, events, etc, the data is mocked for now, you dont need to pull data fom external resources"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Land on UBICA and explore cities (Priority: P1)

A visitor opens the product’s main entry experience, understands what UBICA is,
and reaches a country-level explore view that lists available cities. They
select a city and arrive at that city’s guide entry point.

**Why this priority**: Without a clear home-to-country-to-city path, the rest of
the guide (map, info layouts, search) has no context; this is the primary funnel.

**Independent Test**: Using only mocked content, a tester can go from the main
page to a specific city’s guide without using map mode or chat.

**Acceptance Scenarios**:

1. **Given** the visitor is on the main page, **When** they scan the page,
   **Then** they see a modern, distinctive presentation of UBICA as a business
   and city directory and a clear path to explore by location.
2. **Given** the visitor chooses to explore by country, **When** they view the
   country explore page, **Then** they see all cities offered for that country
   (from mocked data) with enough detail to choose one.
3. **Given** the visitor selects a city, **When** the city guide loads,
   **Then** they see city-relevant mocked content (name, summary, and entry into
   guide features).

---

### User Story 2 - City guide: map-led vs informative-led view (Priority: P2)

On a city guide page, the visitor switches between a **map-oriented** layout
(emphasis on geographic exploration) and an **informative-oriented** layout
(emphasis on lists, highlights, and readable city information). The active mode
is obvious and easy to change.

**Why this priority**: The dual mode differentiates the guide for map-first vs
browse-first visitors without requiring separate products.

**Independent Test**: From a city guide URL or state, toggle both modes and
confirm layout emphasis changes while city context stays the same.

**Acceptance Scenarios**:

1. **Given** the visitor is on a city guide page, **When** they choose the
   map-oriented mode, **Then** the map is the primary focal area and supporting
   information is secondary but still reachable.
2. **Given** the visitor is on a city guide page, **When** they choose the
   informative-oriented mode, **Then** structured information (sections, lists,
   highlights) is primary and map support is available without dominating the
   view.
3. **Given** the visitor switches modes, **When** they switch back,
   **Then** the city context and mocked listings remain consistent (no
   contradictory data between modes).

---

### User Story 3 - Chat-like discovery search (Priority: P3)

The visitor uses a conversational, chat-style interface to look up **addresses**,
**businesses**, **events**, and related guide content. Results are drawn from the
same mocked dataset (no live external APIs). Empty or partial matches are
handled clearly.

**Why this priority**: Natural-language-style discovery supports the “modern
directory” positioning and can be validated with static data before backend
integration.

**Independent Test**: Submit several mocked queries (business name, event type,
address fragment) and verify displayed results match the mock catalog rules.

**Acceptance Scenarios**:

1. **Given** the chat interface is open, **When** the visitor asks for a type of
   result (e.g. a business, an event, an address area), **Then** the system
   returns relevant mocked items or a clear “no matches” state.
2. **Given** the visitor refines or follows up in the same thread, **When** they
   send another message, **Then** responses remain consistent with prior context
   within the session.
3. **Given** a query matches multiple categories, **When** results are shown,
   **Then** the visitor can tell which kind of entity each result represents.

---

### Edge Cases

- Country explore page has **no cities** in mock data: show an empty state that
  explains content will appear later (no broken layout).
- Chat query matches **nothing**: friendly message and suggested example
  prompts from mock data.
- Visitor switches city guide mode **rapidly**: UI remains stable; no duplicate
  or conflicting primary panels.
- **Very long** city or business names in mocks: layouts do not break critical
  actions (select city, toggle mode, send chat message).

## Requirements *(mandatory)*

### UBICA alignment *(when the feature touches public web, guide, map, chat, or domains)*

Public URLs introduced for the main page, country explore, and city guide MUST
remain **crawlable** with sensible **page titles and descriptions**, stable
**canonical** behavior where duplicate paths could exist, and a documented
**sitemap/robots** impact for this feature. Map and chat are part of the
**directory/city guide** experience; mocked data still represents future
tenant-scoped content, so designs MUST NOT imply cross-city or cross-business
data leakage in copy or results grouping once real data exists.

### Functional Requirements

- **FR-001**: The product MUST present a **main landing experience** for UBICA
  that communicates a modern directory/city-guide value proposition and leads
  visitors toward geographic exploration.
- **FR-002**: The product MUST provide a **country explore page** that lists all
  **available cities** for that country using **mocked data only** (no external
  data fetches).
- **FR-003**: Each **city** in the mock set MUST have a **city guide page**
  reachable from the country explore flow.
- **FR-004**: Each city guide MUST allow the visitor to **switch** between a
  **map-oriented** presentation and an **informative-oriented** presentation,
  with a clear visible control (e.g. toggle, tabs, or equivalent).
- **FR-005**: The product MUST provide a **chat-like interface** usable from
  the relevant guide context where visitors can search or ask for **addresses**,
  **businesses**, **events**, and similar entities supported by the mock catalog.
- **FR-006**: All **search and browse results** in this feature MUST come from
  **in-product mock data**; external APIs and live geocoding services are out of
  scope for this specification.
- **FR-007**: The visual design MUST feel **sleek, modern, and distinctive**
  compared to a generic template directory, while remaining readable and
  accessible for primary tasks (navigate, toggle view, use chat).
- **FR-008**: The experience MUST be usable on **common mobile and desktop
  viewport widths** without losing core flows (select city, toggle guide mode,
  send a chat message).

### Key Entities *(include if feature involves data)*

- **Country (mock)**: Display name; collection of cities shown on country
  explore.
- **City (mock)**: Name; short description or tagline; link to city guide;
  optional stats or highlights for informative mode.
- **Guide item (mock)**: Placemarks or list entries for businesses, events, or
  address regions; type discriminator; human-readable label; ties to map and/or
  lists per view mode.
- **Chat message**: Visitor text and system reply records in the session;
  references matched mock entities when applicable.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least **90%** of test participants in a moderated session
  complete **main → country → chosen city guide** in under **2 minutes** on
  first visit without guidance.
- **SC-002**: At least **95%** of attempted **map/informative toggles** on a city
  guide succeed on first try (visible control, predictable outcome).
- **SC-003**: For a fixed set of **10 scripted chat queries** against the mock
  catalog, **100%** return either a correct mocked match or an explicit
  no-results message (no silent failures or irrelevant placeholders).
- **SC-004**: **Subjective**: In a design review, at least **4 of 5** stakeholders
  rate the main and country pages as **“clearly modern / stands out”** versus a
  generic directory benchmark (binary or Likert scale agreed before review).

## Assumptions

- **One primary mocked country** is sufficient for this feature slice; more
  countries can reuse the same patterns later.
- **Mock data** is curated in-product (fixtures or static files); accuracy of
  real-world geography is not required.
- **Authentication** is not required for browse, city guide, or chat in this
  slice.
- **Language**: primary UI copy is one language (e.g. English or Spanish);
  localization is out of scope unless already product-wide.
- **SEO** expectations follow the project constitution for public pages; exact
  metadata strings may be finalized during implementation planning.
