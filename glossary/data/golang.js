window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS['golang'] = {
  id: 'golang',
  title: 'Golang',
  shortTitle: 'Go',
  href: 'golang.html',
  tagline: 'Statically typed, compiled concurrency from language primitives to runtime scheduling and distributed services.',
  tiers: [
    {
      id: 'tier-1',
      number: 1,
      level: 'Foundations',
      title: 'Language Foundations & Type System',
      range: '#001–#020',
      summary: 'Master Go syntax, module layout, value-oriented types, slices, maps, explicit error returns, and built-in tooling.',
      prerequisites: 'Basic programming experience in any statically or dynamically typed language.',
      nextStep: 'Move to Tier 2 to understand pointer semantics, implicit interfaces, and goroutine-based concurrency.',
      crossTrack: 'Connects to Git via go.mod semantic versioning and release tagging, and contrasts with Node.js dynamic typing and exception-based control flow.'
    },
    {
      id: 'tier-2',
      number: 2,
      level: 'Core Mechanics',
      title: 'Memory Semantics, Interfaces & Concurrency Primitives',
      range: '#021–#040',
      summary: 'Understand how slices share memory, how interfaces decouple behavior, and how goroutines, channels, sync primitives, and context coordinate concurrent work.',
      prerequisites: 'Tier 1 foundations including structs, methods, slices, and explicit error handling.',
      nextStep: 'Apply these primitives in Tier 3 to build resilient HTTP services, worker pools, and production test suites.',
      crossTrack: 'Connects to System Design via context cancellation propagation and channel-based backpressure, and contrasts with the Node.js single-threaded event loop.'
    },
    {
      id: 'tier-3',
      number: 3,
      level: 'Production Patterns',
      title: 'Idiomatic Production Services & Reliability',
      range: '#041–#060',
      summary: 'Build maintainable production services with structured errors, graceful shutdown, hardened net/http servers, slog, connection pooling, and MVS dependency hygiene.',
      prerequisites: 'Tier 2 concurrency primitives, interfaces, and context propagation.',
      nextStep: 'Dive into Tier 4 to learn how the Go runtime scheduler, allocator, garbage collector, and compiler execute your code.',
      crossTrack: 'Connects to Git through Minimal Version Selection (MVS) and reproducible builds, and to System Design via timeouts, connection pooling, and graceful draining.'
    },
    {
      id: 'tier-4',
      number: 4,
      level: 'Internals & Edge Cases',
      title: 'Runtime Scheduler, GC & Compiler Internals',
      range: '#061–#080',
      summary: 'Demystify the GMP scheduler, escape analysis, tri-color garbage collection, memory allocator tiers, and profiling tools like pprof and go tool trace.',
      prerequisites: 'Production Go experience from Tier 3 and familiarity with profiling or memory debugging.',
      nextStep: 'Advance to Tier 5 to tune Go services for containers, tail latency, zero-allocation paths, and distributed scale.',
      crossTrack: 'Connects to Node.js Patterns by contrasting Go preemptive M:N scheduling and stack growth against V8 heap generational GC and libuv I/O.'
    },
    {
      id: 'tier-5',
      number: 5,
      level: 'Scale & Distributed Trade-offs',
      title: 'High-Throughput & Distributed Go Architecture',
      range: '#081–#100',
      summary: 'Architect high-throughput distributed Go services with container-aware CPU limits, static distroless binaries, singleflight, PGO, lock-free sharding, and adaptive load shedding.',
      prerequisites: 'Deep understanding of Tier 4 runtime internals, GC tuning, and profiling workflows.',
      nextStep: 'Pair these patterns with System Design architecture reviews and Docker multi-stage build pipelines.',
      crossTrack: 'Connects directly to Docker via static CGO_ENABLED=0 distroless containers and cgroup-aware GOMAXPROCS, and to System Design via rate limiting, circuit breakers, and hedged requests.'
    }
  ],
  terms: [
  ]
};
