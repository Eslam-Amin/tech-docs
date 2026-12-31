window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS['nodejs-patterns'] = {
  id: 'nodejs-patterns',
  title: 'Design Patterns in Node.js',
  shortTitle: 'Node.js',
  href: 'nodejs-patterns.html',
  tagline: 'Async architecture, module composition, streaming backpressure, and resilient service patterns on the V8/libuv runtime.',
  tiers: [
    {
      id: 'tier-1',
      number: 1,
      level: 'Foundations',
      title: 'Module, Callback & Async Foundations',
      range: '#001–#020',
      summary: 'Master the Reactor architecture, CommonJS and ESM module semantics, predictable async contracts, and structured concurrency primitives that underpin every Node.js codebase.',
      prerequisites: 'Basic JavaScript (closures, prototypes, Promises, async/await) and familiarity with running scripts via the Node CLI.',
      nextStep: 'Move to Tier 2 to compose event emitters, backpressure-aware streams, and structural wrappers on top of these async primitives.',
      crossTrack: 'Connects to Git (lockfile and package boundary hygiene in dual-module repos) and Golang (comparing Node.js single-threaded Reactor I/O against Go goroutines and channels).'
    },
    {
      id: 'tier-2',
      number: 2,
      level: 'Core Mechanics',
      title: 'Event-Driven, Stream & Structural Patterns',
      range: '#021–#040',
      summary: 'Build memory-efficient data pipelines using EventEmitter, Node and Web Streams, backpressure flow control, and idiomatic structural wrappers like Proxy, Decorator, and Adapter.',
      prerequisites: 'Solid grasp of Tier 1 async control flow, Promises, and module export conventions.',
      nextStep: 'Advance to Tier 3 to organize services using creational, behavioral, and production-grade application architecture patterns.',
      crossTrack: 'Connects to System Design (stream backpressure mirrors end-to-end network flow control and bounded queues) and Golang (Node Transform pipelines parallel Go io.Reader/io.Writer composition).'
    },
    {
      id: 'tier-3',
      number: 3,
      level: 'Production Patterns',
      title: 'Behavioral, Creational & Service Architecture Patterns',
      range: '#041–#060',
      summary: 'Structure maintainable, testable production services using factories, dependency injection, middleware pipelines, request coalescing, stampede-safe caching, and clean shutdown hooks.',
      prerequisites: 'Comfort with Tier 2 streams, events, and object composition patterns.',
      nextStep: 'Proceed to Tier 4 to understand the libuv event loop, V8 memory layout, and subtle concurrency traps that surface under real production load.',
      crossTrack: 'Connects to System Design (request coalescing, read-through caching, and graceful shutdown) and Docker (handling SIGTERM cleanly during container rollouts).'
    },
    {
      id: 'tier-4',
      number: 4,
      level: 'Internals & Edge Cases',
      title: 'Event Loop, V8 Memory & Concurrency Edge Cases',
      range: '#061–#080',
      summary: 'Diagnose and prevent event loop starvation, libuv thread-pool bottlenecks, V8 heap leaks, off-heap Buffer pressure, and connection pool exhaustion in high-throughput services.',
      prerequisites: 'Hands-on experience operating Tier 3 Node.js services and reading stack traces or profiling outputs.',
      nextStep: 'Finish with Tier 5 to scale beyond a single process using clustering, distributed messaging, and fault-tolerance patterns.',
      crossTrack: 'Connects to Docker (aligning NODE_OPTIONS --max-old-space-size with container cgroup memory limits) and Golang (contrasting V8 generational GC and libuv thread pools with Go runtime scheduling).'
    },
    {
      id: 'tier-5',
      number: 5,
      level: 'Scale & Distributed Trade-offs',
      title: 'Distributed Messaging, Resilience & Multi-Process Scale',
      range: '#081–#100',
      summary: 'Scale Node.js horizontally across CPU cores and hosts with multi-process clustering, broker-backed pub/sub, outbox delivery, circuit breakers, load shedding, and distributed tracing.',
      prerequisites: 'Strong mastery of Tier 4 runtime behavior, event loop lag metrics, and failure modes.',
      nextStep: 'Apply these patterns alongside System Design and Docker tracks to architect end-to-end resilient microservice platforms.',
      crossTrack: 'Connects to System Design (outbox, sagas, rate limiting, circuit breakers, and load shedding) and Docker (orchestrating stateless replicas with liveness/readiness probes and zero-downtime rollouts).'
    }
  ],
  terms: [
  ]
};
