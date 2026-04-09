<!--
Sync Impact Report
- Version change: 1.2.1 → 1.3.0
- Added: VIII. Mobile-friendly public experience (NON-NEGOTIABLE)
- Modified: charter; II (Next.js bullet); V MVP; bounded contexts Directory;
  Quality bar; Governance PR review; deployment I–VIII
- Templates: plan-template.md ✅ Constitution Check (mobile gate)
- spec/plan/tasks for 001-directory-explore-ui ✅ aligned in same change set
- Follow-up TODOs: none
-->

# UBICA Constitution

UBICA is a **city guide and business directory** built around a **map** and
**location**: people discover **businesses**, **products**, **services**,
**events**, and **promotions** near a place, with **strong search**, a
**spatial** data model, and **SEO** so public pages are discoverable in search
engines. The product MUST be **friendly to mobile devices** (small screens and
touch) for visitor-facing experiences. Multi-tenant business sites and chat
remain in scope; directory and discovery are equally constitutional.

## Core Principles

### I. Multi-tenant isolation (NON-NEGOTIABLE)

The platform is multi-tenant by business. Every durable read and write, and every
authorization decision that touches tenant data, MUST resolve an explicit
tenant context (`business_id` or equivalent) and MUST NOT leak data across
tenants. APIs, jobs, and queries MUST enforce this boundary; “global” queries
that mix businesses are forbidden for tenant-owned content.

**Rationale**: City-guide listings, per-business sites, chatbot knowledge, and
domains all require a hard tenant wall; one bug compromises trust in the whole
guide.

### II. Canonical stack boundaries

UBICA MUST align to this architecture unless a plan documents a justified
exception:

- **Web (Next.js)**: public directory and **map-first city guide**, business
  detail, search UX, auto-generated business sites, owner dashboard, chat
  widget; host- and path-based routing; **responsive, touch-usable UI** for
  public and owner flows (see Principle VIII).
- **API (NestJS)**: authentication, businesses, catalog/discovery, website
  config, domains, chat sessions, analytics, admin; all business rules that
  need a trusted backend.
- **Data**: PostgreSQL with **PostGIS** and **pgvector** as system of record;
  object storage for media with metadata in Postgres.
- **Worker**: asynchronous indexing, embeddings, and related AI pipeline steps.

**Rationale**: Keeps responsibilities clear and matches the intended growth path
(web + API + DB + AI without ad-hoc services).

### III. Site identity resolution

Before loading theme, public content, or chat configuration for a “site”
experience, the system MUST resolve identity from **Host** and/or **path slug**
to a single `business_id` (directory URL, managed subdomain, or verified custom
domain). Domain and subdomain features MUST include verification and SSL state
as part of the product model when exposed to users.

**Rationale**: This is the core routing problem for directory + per-business
sites + custom domains.

### IV. Chatbot & knowledge scoping

Chat retrieval, chunk storage, and embedding search MUST filter by
`business_id` only—never a global corpus for tenant answers. When business
public content changes, the knowledge pipeline MUST be able to refresh
consolidated documents, chunk, embed, and roll forward an active version for
that business.

**Rationale**: Contextual chat per business is a differentiator; cross-tenant
retrieval is a security and quality failure.

### V. MVP scope and simplicity

**V1 (MVP) MUST deliver**: public **map-centric directory** and business
profiles, **location-aware discovery** (e.g. viewport / radius / “near me” using
PostGIS), **search** that combines text relevance with geo context,
**SEO fundamentals** for indexable public pages (see Principle VII), contextual
chatbot, simple template-based auto-generated site, automatic subdomain, basic
owner panel, and a small set of templates (e.g. two to three). Public flows
MUST meet **Principle VIII** (mobile-friendly). Prefer SSR/ISR with explicit
cache and invalidation over full static HTML per tenant in V1.

**Product catalog in the guide** MUST model at least **businesses** and their
**products** and **services** as discoverable from the map and search;
**events** and **promotions** MUST be first-class in the architecture (schema
and APIs) even if some surfaces ship immediately after the narrowest MVP—plans
MUST not paint them as afterthoughts.

**Defer by default** (unless a specification explicitly pulls them in): custom
domains, billing, **niche SEO programs** (e.g. large-scale hreflang matrices,
aggressive programmatic landing beyond agreed templates), deep integrations,
reservations/leads automation—per the staged product roadmap. **Core SEO** (VII)
is not deferred.

**Rationale**: Ship a coherent slice that proves tenant isolation, spatial
discovery, search quality, indexable public experiences, sites, and chat; avoid
building a general website builder first.

### VI. Map-first discovery and spatial search (NON-NEGOTIABLE for the guide)

The **map** and **user location / map viewport** are primary inputs to
discovery—not an optional overlay. Persisted geography MUST use PostGIS (or
equivalent documented in Complexity Tracking); spatial queries (bounds,
distance, “nearby” ordering) MUST be correct, indexed, and bounded for
performance.

**Search** (text, filters, facets, and where used **semantic** retrieval for
the guide) MUST be designed for **good results**: clear ranking rules,
relevance to query and place, and explicit handling of ties and empty results.
Features that add listings to the guide MUST define how they participate in
**geo filtering** and **search ranking** when applicable.

**Rationale**: UBICA’s value is “what’s around me” plus trustworthy search; weak
geo or opaque search undermines the product.

### VII. Public SEO & indexability (NON-NEGOTIABLE for public web)

Public **directory**, **business detail**, **category/location** pages, and
**auto-generated business sites** MUST be built for **search-engine discovery**:
server-rendered or equivalent **crawlable HTML** for primary content, stable
**canonical URLs**, accurate **metadata** (title, description), sensible
**heading structure**, and **indexing controls** (`robots`, `sitemap` strategy)
aligned with what should be public vs private.

Duplicate or ambiguous URLs across **host** (subdomain, custom domain) vs
**directory paths** MUST be handled with **canonical** and consistent internal
linking rules. **Structured data** (e.g. `LocalBusiness` / relevant types) and
**Open Graph** SHOULD be used where they improve discovery and sharing; specs
MUST call out which public page types carry which schema.

**Rationale**: Organic search is a primary growth channel for a city guide;
client-only shells and missing metadata directly hurt the product.

### VIII. Mobile-friendly public experience (NON-NEGOTIABLE for visitor-facing web)

Surfaces used by **visitors** without assuming a desktop—**directory**, **city
guide**, **map**, **search**, **chat entry points**, and **auto-generated
business sites**—MUST be **usable on common phone viewports** and **touch**
interaction: primary content readable without forced horizontal scroll; controls
for core tasks (navigate, search, toggle views, send chat, use the map) MUST have
**adequate tap targets** and spacing; maps and overlays MUST remain operable on
touch (pan/zoom, closing panels) without breaking layout.

**Rationale**: City-guide traffic is predominantly mobile; a desktop-only
experience fails the product promise.

## System Architecture & Bounded Contexts

Work MUST remain traceable to these bounded contexts:

- **Directory & city guide**: map UX, catalog of businesses, **products**,
  **services**, **events**, **promotions**, categories, **spatial queries**,
  **search** and ranking, **public SEO** for list/detail and guide URLs,
  **mobile-friendly** layouts and touch behavior, analytics for discovery.
- **Business Profile**: entity, media, products, services, FAQs, hours,
  location for PostGIS.
- **Website Builder** (templates, branding, publish, domains, **SEO** for
  published sites).
- **Chatbot** (sessions, retrieval, prompts, bot analytics).
- **Billing** (plans, limits—may be stub in early phases).

**Monorepo convention** (target layout): `apps/web` (Next.js), `apps/api`
(NestJS), `apps/worker` (jobs), `packages/*` for shared UI, types, schemas,
config, prompts, website rendering, and chatbot core as the codebase matures.

**Deployment baseline** (recommended): Google Cloud—e.g. Cloud Run for web, API,
and worker; managed PostgreSQL with PostGIS; object storage bucket; Secret
Manager; load balancer and DNS for wildcard subdomains and custom domains. Plans
MAY adjust cloud details; they MUST still satisfy principles I–VIII.

## Quality & Compliance Bar

- Feature specs and plans MUST state **tenant scoping** and **site resolution**
  when the feature touches public sites, APIs, chat, or domains.
- Features touching the **guide** MUST state **geo model** (what has a
  geometry, CRS, indexes), **search behavior** (filters, ranking, limits), and
  how **events/promotions** relate to businesses and the map when in scope.
- Public pages in scope MUST document **SEO**: URL scheme, canonical policy,
  title/description source, `robots`/`sitemap` impact, and structured data
  where applicable; changes that alter URLs or indexing MUST note migration or
  redirects.
- Add **integration or contract tests** when introducing or changing: cross-app
  contracts, auth/ownership rules, domain mapping, chat retrieval boundaries, or
  **spatial/search contracts** that affect user-visible ordering or inclusion.
- Performance: use **cache keys** scoped by `business_id`, **map tile or bbox**,
  and/or host where applicable; **invalidate** on business, listing, event, or
  promotion updates that affect discovery or public rendering.
- Visitor-facing features MUST document **mobile verification**: target
  viewports (e.g. narrow phone width), touch targets, and map/chat behavior on
  small screens (Principle VIII).

## Governance

This constitution supersedes conflicting ad-hoc practices for UBICA. Amendments
require an update to `.specify/memory/constitution.md`, a semver bump per the
version line below, and `Last Amended` set to the amendment date (ISO
`YYYY-MM-DD`). **MAJOR**: removing or redefining a principle incompatibly.
**MINOR**: new principle or materially expanded governance. **PATCH**: wording,
typos, non-semantic clarifications.

All significant changes SHOULD be reviewed for impact on templates under
`.specify/templates/` and on in-flight specs. PR reviewers MUST verify tenant
isolation, site/chat scoping, **geo/search correctness**, **SEO** (no
regressions to indexability or canonical behavior), and **mobile-friendly UX**
(no regressions to touch usability or small-viewport layouts on public flows)
for features in scope.

**Version**: 1.3.0 | **Ratified**: 2026-04-09 | **Last Amended**: 2026-04-09
