# Tech Docs — Progressive Engineering Glossary

A self-contained, zero-backend interactive HTML learning reference covering **500 essential engineering concepts** across **5 core technology tracks** (100 progressive terms per track).

**Live Site (GitHub Pages):** https://eslam-amin.github.io/tech-docs/

## Technology Tracks

| Track | Page | Terms | Focus |
| --- | --- | --- | --- |
| **Golang** | `glossary/golang.html` | 100 | Type system, interfaces, concurrency primitives, runtime scheduler, and distributed Go services |
| **Design Patterns in Node.js** | `glossary/nodejs-patterns.html` | 100 | Module composition, EventEmitter, streams/backpressure, V8/libuv internals, and resilient services |
| **System Design** | `glossary/system-design.html` | 100 | Networking, caching, storage engines, reliability patterns, consensus, and multi-region scale |
| **Docker** | `glossary/docker.html` | 100 | Images, layering, multi-stage builds, Linux namespaces/cgroups, OCI runtime, and supply-chain security |
| **Git** | `glossary/git.html` | 100 | Working tree, branching/rebasing, release hygiene, object-database internals, and monorepo scale |

## Progressive Learning Architecture

Every track is strictly sequenced into **5 tiers of 20 terms each**:

1. **Tier 01 — Foundations (`#001–#020`)**: Core primitives, syntax, and everyday commands.
2. **Tier 02 — Core Mechanics (`#021–#040`)**: Execution models, data flow, and underlying mechanics.
3. **Tier 03 — Production Patterns (`#041–#060`)**: Battle-tested idioms, reliability patterns, and operational hygiene.
4. **Tier 04 — Internals & Edge Cases (`#061–#080`)**: Runtime/kernel internals, memory layouts, and subtle failure modes.
5. **Tier 05 — Scale & Distributed Trade-offs (`#081–#100`)**: Multi-node consistency, backpressure, fleet deployments, and governance.

Each tier card includes an explicit **Prerequisites -> Next Step -> Cross-Track Connection** bridge, and every term card includes:
- `#001–#100` index and difficulty badge
- Practical senior-engineer definition
- Concrete code, CLI, or architecture example
- `Watch out for:` common pitfall callout

## Repository Structure

```text
tech-docs/
├── README.md
└── glossary/
    ├── index.html                 # Overview dashboard & cross-track progress
    ├── golang.html                # Track 01: Golang (100 terms)
    ├── nodejs-patterns.html       # Track 02: Design Patterns in Node.js (100 terms)
    ├── system-design.html         # Track 03: System Design (100 terms)
    ├── docker.html                # Track 04: Docker (100 terms)
    ├── git.html                   # Track 05: Git (100 terms)
    ├── assets/
    │   ├── styles.css             # Responsive layout, dark/light themes, print/PDF styles
    │   └── app.js                 # Vanilla JS search, filtering, and localStorage progress
    └── data/
        ├── golang.js
        ├── nodejs-patterns.js
        ├── system-design.js
        ├── docker.js
        └── git.js
```

## Features & Study Tools

- **Zero-Backend Portability**: Works directly over `file://` (no bundler, no framework, no CORS issues) as well as any static HTTP server.
- **Instant Search & Tier Filtering**: Filter terms by keyword, `#index`, code snippet, or pitfall, and narrow by difficulty tier.
- **Persistent Progress Tracking**: "Understood" checkboxes and theme preference are saved locally in `localStorage`, with per-track and global completion bars plus JSON export on the overview page.
- **Keyboard & Print Friendly**: Press `/` to focus search, `Esc` to clear, use the "Jump to tier" anchor bar, or print directly to PDF via built-in `@media print` styles.

## Running Locally

### Option 1: Open directly in your browser
Open `glossary/index.html` directly from your file manager (double-click or drag into a browser tab).

### Option 2: Serve with a local static HTTP server
```bash
cd glossary
npx serve .
# or
python -m http.server 8080
```
Then navigate to `http://localhost:8080/index.html`.
