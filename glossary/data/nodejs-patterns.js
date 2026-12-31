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
    {
      index: 1,
      id: 'nodejs-patterns-001',
      term: 'Reactor Pattern',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Node.js delegates non-blocking I/O operations to an OS event demultiplexer (epoll, kqueue, IOCP) via libuv and queues completed events for single-threaded handler execution. This allows one process to multiplex thousands of concurrent sockets without spawning a thread per connection.',
      exampleLabel: 'Node.js',
      example: 'import { createServer } from \'node:http\';\nconst server = createServer((req, res) => {\n  res.end(\'handled on event loop\');\n});\nserver.listen(3000);',
      pitfall: 'Running synchronous CPU-heavy loops inside a request handler blocks the single Reactor thread and stalls every other in-flight connection.'
    },
    {
      index: 2,
      id: 'nodejs-patterns-002',
      term: 'Continuation-Passing Style (CPS)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A programming style where a function passes its result to a callback argument rather than returning it directly to the caller. CPS can be either synchronous or asynchronous, so callers must know which execution timing a function guarantees.',
      exampleLabel: 'Node.js',
      example: 'function addAsync(a, b, cb) {\n  setTimeout(() => cb(a + b), 10);\n}\naddAsync(2, 3, (sum) => console.log(sum));',
      pitfall: 'Assuming every function that accepts a callback executes asynchronously; Array.prototype.map uses synchronous CPS and runs immediately.'
    },
    {
      index: 3,
      id: 'nodejs-patterns-003',
      term: 'Error-First Callback Convention',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The standard Node.js callback signature where the first parameter is reserved for an Error object (or null/undefined on success) and subsequent parameters carry result payloads. Following this convention enables seamless interoperability with utilities like util.promisify.',
      exampleLabel: 'Node.js',
      example: 'import { readFile } from \'node:fs\';\nreadFile(\'config.json\', \'utf8\', (err, data) => {\n  if (err) return handleError(err);\n  console.log(JSON.parse(data));\n});',
      pitfall: 'Forgetting to return after invoking the error branch, causing the success path to execute with undefined data and throw a secondary crash.'
    },
    {
      index: 4,
      id: 'nodejs-patterns-004',
      term: 'Unpredictable Zalgo Function',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'An anti-pattern where an API invokes its callback synchronously on some code paths (such as a cache hit) and asynchronously on others (such as a disk read). This breaks caller assumptions about execution order and can cause listeners registered after the call to miss events.',
      exampleLabel: 'Node.js',
      example: 'function readCached(key, cb) {\n  if (cache.has(key)) {\n    return process.nextTick(() => cb(null, cache.get(key)));\n  }\n  fetchFromDisk(key, cb);\n}',
      pitfall: 'Optimizing hot paths with an immediate synchronous callback return instead of deferring with process.nextTick or returning a resolved Promise.'
    },
    {
      index: 5,
      id: 'nodejs-patterns-005',
      term: 'Revealing Module Pattern',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'An encapsulation pattern that uses a closure or module scope to keep internal state and helper functions private while exposing only a curated public API object. In Node.js, each file acts as its own module scope, making this pattern the default way to hide implementation details.',
      exampleLabel: 'Node.js',
      example: 'const secretSalt = \'k9x\';\nfunction hash(val) { return `${secretSalt}:${val}`; }\nexport const auth = { verify: (v, h) => hash(v) === h };',
      pitfall: 'Exporting mutable internal arrays or maps directly, which lets external callers mutate module state and bypass invariants.'
    },
    {
      index: 6,
      id: 'nodejs-patterns-006',
      term: 'CommonJS Module Wrapper & Cache',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'CommonJS loads modules synchronously by wrapping each file in a function providing exports, require, module, __filename, and __dirname, then caching the resolved module.exports by absolute file path in require.cache. Subsequent require calls return the cached reference without re-evaluating the file.',
      exampleLabel: 'Node.js',
      example: 'const resolved = require.resolve(\'./config\');\ndelete require.cache[resolved];\nconst freshConfig = require(\'./config\');',
      pitfall: 'Relying on require.cache for singleton state across symlinks or duplicate nested versions in node_modules, where different resolved paths create separate instances.'
    },
    {
      index: 7,
      id: 'nodejs-patterns-007',
      term: 'Substack Pattern (Single Function Export)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A CommonJS design idiom where a module assigns a single primary function directly to module.exports, optionally attaching secondary helper methods as properties on that function. It enforces the Single Responsibility Principle and keeps module surfaces minimal.',
      exampleLabel: 'Node.js',
      example: 'module.exports = function log(msg) {\n  console.log(`[INFO] ${msg}`);\n};\nmodule.exports.verbose = (msg) => console.log(`[DEBUG] ${msg}`);',
      pitfall: 'Overloading the exported function with dozens of loosely related properties until it becomes an unmaintainable grab-bag namespace.'
    },
    {
      index: 8,
      id: 'nodejs-patterns-008',
      term: 'ESM Live Bindings',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'ECMAScript Modules export read-only live references to variables in the exporting module rather than copying values at import time. When the exporting module mutates a let export, every importer immediately observes the updated value.',
      exampleLabel: 'Node.js',
      example: '// counter.mjs\nexport let count = 0;\nexport const inc = () => { count += 1; };\n// app.mjs\nimport { count, inc } from \'./counter.mjs\';\ninc(); // count is now 1',
      pitfall: 'Destructuring or reassigning an imported value into a local variable breaks the live link, while attempting to reassign an import directly throws a TypeError.'
    },
    {
      index: 9,
      id: 'nodejs-patterns-009',
      term: 'Package Exports Map',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The exports field in package.json defines the explicit public entry points of a package and conditionally resolves ESM, CommonJS, or TypeScript types. Any internal subpath not listed in exports is blocked by Node.js with ERR_PACKAGE_PATH_NOT_EXPORTED.',
      exampleLabel: 'Node.js',
      example: '// package.json\n"exports": {\n  ".": { "import": "./dist/index.mjs", "require": "./dist/index.cjs" },\n  "./utils": "./dist/utils.mjs"\n}',
      pitfall: 'Adding an exports field without including "./package.json" can break build tools or plugins that programmatically read your package metadata.'
    },
    {
      index: 10,
      id: 'nodejs-patterns-010',
      term: 'Monkey Patching',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Dynamically modifying or replacing properties on an existing object, prototype, or loaded module at runtime to alter behavior or inject instrumentation. APM agents and test stubs often use it when dependency injection is unavailable.',
      exampleLabel: 'Node.js',
      example: 'const origLog = console.log;\nconsole.log = (...args) => {\n  origLog(new Date().toISOString(), ...args);\n};',
      pitfall: 'Monkey patching ESM namespace objects fails because their exports are read-only, and patching global prototypes causes brittle cross-library conflicts.'
    },
    {
      index: 11,
      id: 'nodejs-patterns-011',
      term: 'Promisification',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Converting legacy error-first callback APIs into Promise-returning functions so they compose cleanly with async/await and structured error handling. Node provides util.promisify for standard callbacks and fs/promises for built-in filesystem operations.',
      exampleLabel: 'Node.js',
      example: 'import { promisify } from \'node:util\';\nimport { execFile } from \'node:child_process\';\nconst execFileAsync = promisify(execFile);\nconst { stdout } = await execFileAsync(\'node\', [\'-v\']);',
      pitfall: 'Promisifying a method without binding its receiver (this) loses instance context and throws when the underlying method accesses this.'
    },
    {
      index: 12,
      id: 'nodejs-patterns-012',
      term: 'Sequential Async Iteration',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Executing asynchronous tasks strictly one after another so each step completes before the next begins, preserving ordering and bounding resource usage. A for...of loop with await is the clearest and safest way to express sequential async work.',
      exampleLabel: 'Node.js',
      example: 'for (const job of jobs) {\n  await processJob(job);\n}',
      pitfall: 'Using Array.prototype.forEach with an async callback does not await each iteration; it fires all promises concurrently and ignores rejections.'
    },
    {
      index: 13,
      id: 'nodejs-patterns-013',
      term: 'Limited Concurrency Pool',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A control-flow pattern that caps the number of simultaneously active async tasks (e.g., 8 concurrent HTTP fetches) to protect downstream services, file descriptors, and memory. Worker loops pull from a shared task iterator until all items finish.',
      exampleLabel: 'Node.js',
      example: 'async function runPool(items, limit, worker) {\n  const iter = items.values();\n  const runners = Array.from({ length: limit }, async () => {\n    for (const item of iter) await worker(item);\n  });\n  await Promise.all(runners);\n}',
      pitfall: 'Using unbounded Promise.all over thousands of items triggers socket exhaustion, EMFILE errors, or rate-limit bans from upstream APIs.'
    },
    {
      index: 14,
      id: 'nodejs-patterns-014',
      term: 'Promise.allSettled Aggregation',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A concurrency combinator that waits for every promise in a batch to either fulfill or reject, returning an array of status objects without short-circuiting on the first failure. It is ideal for fan-out notifications, partial-success APIs, and cleanup routines.',
      exampleLabel: 'Node.js',
      example: 'const results = await Promise.allSettled(urls.map(fetch));\nconst failed = results.filter((r) => r.status === \'rejected\');\nconsole.log(`${failed.length} requests failed`);',
      pitfall: 'Forgetting to inspect rejected entries silently swallows critical failures and hides partial outages in metrics.'
    },
    {
      index: 15,
      id: 'nodejs-patterns-015',
      term: 'AbortController Cancellation',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The standard Web and Node.js cooperative cancellation mechanism that passes an AbortSignal into fetch, timers, streams, and custom async workflows. Calling controller.abort() or using AbortSignal.timeout() lets operations tear down sockets and release memory promptly.',
      exampleLabel: 'Node.js',
      example: 'const res = await fetch(\'https://api.example.com/data\', {\n  signal: AbortSignal.timeout(3000)\n});',
      pitfall: 'Ignoring the signal inside custom long-running loops or failing to remove abort event listeners from long-lived signals, causing memory leaks.'
    },
    {
      index: 16,
      id: 'nodejs-patterns-016',
      term: 'Async Initialization Queue',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A state-machine pattern for components like database clients that need asynchronous handshakes before executing commands. Early calls are buffered in an internal queue and replayed automatically once initialization completes.',
      exampleLabel: 'Node.js',
      example: 'class Client {\n  ready = false; queue = [];\n  query(sql) {\n    if (!this.ready) return new Promise((res) => this.queue.push(() => res(this.query(sql))));\n    return this.exec(sql);\n  }\n}',
      pitfall: 'Leaving the queue unbounded without a startup timeout causes requests to pile up indefinitely and exhaust heap memory if the dependency never comes online.'
    },
    {
      index: 17,
      id: 'nodejs-patterns-017',
      term: 'Deferred Execution (process.nextTick vs setImmediate)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'process.nextTick schedules a callback immediately after the current operation before the event loop advances to I/O, while setImmediate schedules execution in the check phase after I/O polling. Use nextTick sparingly for API consistency and setImmediate for yielding to I/O.',
      exampleLabel: 'Node.js',
      example: 'process.nextTick(() => console.log(\'1: before I/O\'));\nsetImmediate(() => console.log(\'2: after I/O poll\'));',
      pitfall: 'Recursively calling process.nextTick starves the event loop completely, preventing timers and incoming network I/O from ever running.'
    },
    {
      index: 18,
      id: 'nodejs-patterns-018',
      term: 'Top-Level Await',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'An ESM feature allowing modules to await asynchronous setup—such as loading secrets or establishing a connection—directly at module scope. Importers automatically wait for the dependency module graph to settle before executing.',
      exampleLabel: 'Node.js',
      example: '// db.mjs\nimport { connect } from \'./driver.mjs\';\nexport const db = await connect(process.env.DB_URL);',
      pitfall: 'Using top-level await in shared library modules makes them un-requirable via synchronous CommonJS require() and can introduce subtle circular-dependency deadlocks.'
    },
    {
      index: 19,
      id: 'nodejs-patterns-019',
      term: 'Dynamic import() Lazy Loading',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Calling import(specifier) at runtime returns a Promise that resolves to a module namespace on demand, working in both ESM and CommonJS files. It trims cold-start latency by deferring heavy optional dependencies until a specific code path needs them.',
      exampleLabel: 'Node.js',
      example: 'async function renderPdf(html) {\n  const { generate } = await import(\'./pdf-engine.mjs\');\n  return generate(html);\n}',
      pitfall: 'Passing unsanitized user input into dynamic import() opens an arbitrary code execution vector and prevents static bundlers from tree-shaking.'
    },
    {
      index: 20,
      id: 'nodejs-patterns-020',
      term: 'Dual CJS/ESM Package Pattern',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Publishing a library that serves both require() and import consumers via conditional exports in package.json. To avoid the Dual Package Hazard—where CJS and ESM load two separate copies of stateful modules—keep shared state in a single underlying module.',
      exampleLabel: 'Node.js',
      example: '// package.json\n"exports": {\n  ".": {\n    "import": "./esm/wrapper.mjs",\n    "require": "./cjs/index.cjs"\n  }\n}',
      pitfall: 'Letting CJS and ESM entry points instantiate separate class constructors breaks instanceof checks and duplicates connection pools in the same process.'
    }
  ]
};
