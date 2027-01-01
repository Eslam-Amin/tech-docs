window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS["nodejs-patterns"] = {
  "id": "nodejs-patterns",
  "title": "Design Patterns in Node.js",
  "shortTitle": "Node.js",
  "href": "nodejs-patterns.html",
  "tagline": "Complete beginner-to-staff guide to Node.js architecture: event loop fundamentals, GoF & idiomatic JS patterns, DI/clean architecture, streaming backpressure, V8/libuv internals, and distributed resilience.",
  "tiers": [
    {
      "id": "tier-1",
      "number": 1,
      "level": "Foundations",
      "title": "Event Loop, Async Foundations & Module Basics",
      "range": "#001–#020",
      "summary": "How Node.js executes non-blocking I/O on a single JS thread: the Reactor mental model, callbacks vs. Callback Hell, Promises, async/await, CommonJS vs. ESM, and fundamental async control flow.",
      "prerequisites": "Basic JavaScript syntax (functions, objects, arrays, closures).",
      "nextStep": "Tier 2: Core Mechanics — Creational & Structural patterns (Singleton, Factory, Builder, Prototype, Adapter, Decorator, Facade, Proxy, Composite) plus EventEmitter and Streams.",
      "crossTrack": "Contrasts with Golang (#029–#033) thread-multiplexed goroutines and connects to Git (#009, #053) for package hygiene."
    },
    {
      "id": "tier-2",
      "number": 2,
      "level": "Core Mechanics",
      "title": "Creational, Structural, Observer & Stream Mechanics",
      "range": "#021–#040",
      "summary": "Everyday building blocks in Node.js codebases: Singleton, Factory, Builder, Prototype, Adapter, Decorator, Facade, Proxy, Composite, EventEmitter, and Node.js Streams with backpressure.",
      "prerequisites": "Tier 1 Foundations (#001–#020): closures, Promises, async/await, and CommonJS/ESM module loading.",
      "nextStep": "Tier 3: Production Patterns — Behavioral patterns, Middleware pipelines, Dependency Injection/IoC, Repository, Unit of Work, Service Layer, and DTO/Mappers.",
      "crossTrack": "Connects directly to System Design (#045) backpressure and Docker (#054) keeping container memory flat via streaming."
    },
    {
      "id": "tier-3",
      "number": 3,
      "level": "Production Patterns",
      "title": "Behavioral Patterns, DI & Modular Service Architecture",
      "range": "#041–#060",
      "summary": "Architecting maintainable backend applications: Strategy, State, Command, Chain of Responsibility, Iterator, Middleware Pipeline, DI & IoC Containers, Repository, Unit of Work, Service Layer, DTO/Mapper, and avoiding God Services.",
      "prerequisites": "Tier 2 Core Mechanics (#021–#040): factory/decorator composition, EventEmitter, and async streams.",
      "nextStep": "Tier 4: Internals & Edge Cases — libuv phases, microtask starvation, Event Loop Blocking anti-pattern, V8 GC, memory leaks, and Worker Threads.",
      "crossTrack": "Connects to System Design (#025, #051–#052) for transactional boundaries, health probes, and graceful shutdown."
    },
    {
      "id": "tier-4",
      "number": 4,
      "level": "Internals & Edge Cases",
      "title": "libuv, V8 Memory Internals, Worker Pools & Anti-Patterns",
      "range": "#061–#080",
      "summary": "Deep runtime mechanics and production debugging: libuv phase queues, microtask starvation, Event Loop Blocking anti-pattern, UV_THREADPOOL_SIZE, Worker Thread pools, AsyncLocalStorage, V8 GC, and memory leak forensics.",
      "prerequisites": "Tier 3 Production Patterns (#041–#060): layered HTTP/RPC Node.js services and async lifecycles.",
      "nextStep": "Tier 5: Scale & Mastery — queue consumers (BullMQ), Circuit Breaker, Retry, Bulkhead, Idempotency, Transactional Outbox, and Sagas.",
      "crossTrack": "Connects to Docker (#054–#055, #065) aligning V8 --max-old-space-size and worker counts with cgroup v2 limits."
    },
    {
      "id": "tier-5",
      "number": 5,
      "level": "Scale & Mastery",
      "title": "Distributed Resilience, Queue Workflows & Fleet Scale",
      "range": "#081–#100",
      "summary": "Scaling Node.js across processes and distributed brokers: multi-process cluster/PM2 vs. container replicas, BullMQ queue consumers, Circuit Breaker, Retry, Bulkhead, Idempotency, Outbox, Saga, and OpenTelemetry.",
      "prerequisites": "Tier 4 Internals (#061–#080): event-loop saturation, heap budgets, connection pools, and worker threads.",
      "nextStep": "Pair with System Design Tier 3 & Tier 5 (#041–#060, #081–#100) to design end-to-end distributed backends.",
      "crossTrack": "Implements System Design (#041–#055) distributed messaging and resilience patterns in concrete Node.js services."
    }
  ],
  "terms": [
  ]
};
