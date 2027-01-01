window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS["golang"] = {
  "id": "golang",
  "title": "Golang",
  "shortTitle": "Go",
  "href": "golang.html",
  "tagline": "Complete beginner-to-staff engineering reference: from your first Go module and value semantics to the GMP scheduler, garbage collector internals, and high-throughput distributed services.",
  "tiers": [
    {
      "id": "tier-1",
      "number": 1,
      "level": "Foundations",
      "title": "Absolute Beginner & Language Foundations",
      "range": "#001–#020",
      "summary": "Mental models, Go toolchain basics, static typing, zero values, slices, maps, structs, pointers, and your first working Go programs.",
      "prerequisites": "No prior Go knowledge required; basic familiarity with variables, loops, and functions in any language.",
      "nextStep": "Tier 2: Core Mechanics — slice backing arrays, implicit interfaces, generics, goroutines, channels, sync primitives, and context.",
      "crossTrack": "Connects to Git (#001–#020) for module version tracking and Docker (#001–#020) for compiling standalone binaries."
    },
    {
      "id": "tier-2",
      "number": 2,
      "level": "Core Mechanics",
      "title": "Core Mechanics & Everyday Workflows",
      "range": "#021–#040",
      "summary": "The 80/20 mechanics used daily in Go codebases: memory aliasing, implicit interfaces, generics, goroutines, channels, select, sync locks, context, and race detection.",
      "prerequisites": "Tier 1 Foundations (#001–#020): structs, slices, maps, pointers, methods, and basic error values.",
      "nextStep": "Tier 3: Production Patterns — error wrapping/joining, errgroup, worker pools, HTTP/gRPC servers, SQL pooling, and table-driven testing.",
      "crossTrack": "Connects to Node.js Patterns (#021–#030) contrasting CSP channels against single-threaded event-loop streams."
    },
    {
      "id": "tier-3",
      "number": 3,
      "level": "Production Patterns",
      "title": "Intermediate Production Patterns",
      "range": "#041–#060",
      "summary": "Structuring, testing, and operating real backend services: error trees, errgroup, worker pools, hardened HTTP/gRPC servers, graceful shutdown, SQL pools, and project boundaries.",
      "prerequisites": "Tier 2 Core Mechanics (#021–#040): interfaces, goroutines, channels, mutexes, and context cancellation.",
      "nextStep": "Tier 4: Internals & Edge Cases — GMP scheduler, netpoller, escape analysis, tri-color GC, GOMEMLIMIT, sync.Pool, and pprof.",
      "crossTrack": "Connects to Docker (#041–#050) for PID 1 SIGTERM graceful shutdown and System Design (#047–#052) for timeouts and health probes."
    },
    {
      "id": "tier-4",
      "number": 4,
      "level": "Internals & Edge Cases",
      "title": "Runtime Internals, Performance & Edge Cases",
      "range": "#061–#080",
      "summary": "Under-the-hood mechanics of the Go compiler and runtime: GMP work-stealing, netpoller, stack copying, escape analysis, GC pacing, allocator spans, and live pprof/trace diagnostics.",
      "prerequisites": "Tier 3 Production Patterns (#041–#060): concurrent services, benchmarks, and production HTTP/RPC workloads.",
      "nextStep": "Tier 5: Scale & Mastery — container CFS quotas, backpressure, singleflight, circuit breakers, zero-copy I/O, and PGO.",
      "crossTrack": "Connects to Node.js Patterns (#061–#080) comparing V8/libuv memory and scheduling trade-offs against Go runtime internals."
    },
    {
      "id": "tier-5",
      "number": 5,
      "level": "Scale & Mastery",
      "title": "Distributed Scale, Resilience & Staff Mastery",
      "range": "#081–#100",
      "summary": "Operating Go at fleet scale: container CPU throttling, distroless static builds, backpressure, singleflight, tail-latency hedging, OpenTelemetry, zero-copy I/O, and PGO.",
      "prerequisites": "Tier 4 Internals (#061–#080): GMP scheduling, heap/GC behavior, profiling, and concurrency hazards.",
      "nextStep": "Apply alongside System Design Tier 5 (#081–#100) and Docker Tier 5 (#081–#100) for end-to-end distributed architecture.",
      "crossTrack": "Directly implements System Design (#045–#050, #085–#095) resilience patterns and Docker (#041–#044, #054–#055) container constraints."
    }
  ],
  "terms": [
  ]
};
