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
    {
      "index": 1,
      "id": "nodejs-patterns-001",
      "term": "The Reactor Pattern & Single-Threaded Event Loop Mental Model",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Imagine a single highly efficient restaurant waiter serving twenty tables at once. Instead of standing frozen in the kitchen waiting for a steak to finish grilling, the waiter hands the ticket to the kitchen and immediately takes orders from other tables. When a dish is ready, the kitchen rings a bell, and the waiter delivers it. In Node.js, your JavaScript code is that single waiter, the operating system is the kitchen doing slow I/O work in parallel, and the Event Loop is the bell system that hands completed results back to your code one at a time.",
      "underTheHood": "The Reactor pattern decouples I/O readiness detection from application logic using an Event Demultiplexer provided by libuv (epoll on Linux, kqueue on macOS, IOCP on Windows). When JavaScript initiates an async operation like reading a socket, Node.js registers the file descriptor and an associated completion handler with libuv, then immediately returns control to the V8 call stack. The OS kernel monitors thousands of descriptors concurrently without spawning a thread per connection; whenever one or more descriptors become readable or writable, the demultiplexer pushes corresponding events into libuv's phase queues. The single-threaded Event Loop then drains those queues sequentially, invoking each JavaScript callback on the main V8 thread until no active handles or requests remain.",
      "exampleLabel": "Node.js",
      "example": "import { createServer } from 'node:http';\n\n// Register a handler with the Reactor; the loop invokes it per request\nconst server = createServer((req, res) => {\n  console.log(`Received ${req.method} ${req.url}`);\n  // Offload timer to libuv so other requests run concurrently\n  setTimeout(() => {\n    res.writeHead(200, { 'content-type': 'text/plain' });\n    res.end('Handled asynchronously by the event loop\\n');\n  }, 50);\n});\n\n// Bind TCP socket via OS demultiplexer without blocking the stack\nserver.listen(3000, () => {\n  console.log('Reactor listening on http://localhost:3000');\n});",
      "productionUseCase": "High-concurrency API gateways, BFF (Backend-for-Frontend) layers, and real-time WebSocket servers routinely hold 50,000+ idle or I/O-bound connections per Node.js process with a fraction of the RAM required by thread-per-request runtimes. Because connections share one JS thread, memory overhead stays low and context-switching costs remain minimal while waiting on databases, Redis, and upstream microservices.",
      "pitfalls": [
        "Assuming 'single-threaded' means Node.js cannot run anything in parallel: the OS kernel and libuv's C++ thread pool execute network, DNS, and filesystem I/O concurrently while only your JS callbacks run on one thread.",
        "Running heavy synchronous CPU loops (like image resizing or large JSON parsing) directly on the main thread stalls the entire Reactor, freezing every other connected client until the computation finishes.",
        "Confusing concurrency (interleaving many I/O tasks on one thread) with parallelism (executing JS instructions simultaneously across multiple CPU cores, which requires Worker Threads or multiple processes)."
      ],
      "whenToUse": "Use the single-threaded Reactor architecture for I/O-intensive workloads such as HTTP APIs, reverse proxies, chat servers, streaming aggregators, and microservice orchestrators that spend most of their time waiting on network or disk responses.",
      "whenNotToUse": "Avoid running CPU-bound workloads like video transcoding, cryptographic key derivation loops, or heavy scientific computing directly on the main event loop; offload them to Worker Threads, native addons, or a multi-threaded runtime like Go.",
      "relatedTerms": [
        {
          "label": "Non-Blocking I/O vs. Synchronous Blocking Calls",
          "href": "#nodejs-patterns-002",
          "relation": "Next"
        },
        {
          "label": "libuv Event Loop Phases (Timers, Poll, Check, Close)",
          "href": "#nodejs-patterns-061",
          "relation": "Related"
        },
        {
          "label": "Network Poller (netpoller & Non-Blocking OS Multiplexing)",
          "href": "golang.html#golang-064",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 2,
      "id": "nodejs-patterns-002",
      "term": "Non-Blocking I/O vs. Synchronous Blocking Calls",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Synchronous blocking I/O is like calling customer support and refusing to hang up or do anything else while you sit on hold for ten minutes. Non-blocking I/O is like choosing the callback option: you leave your number, get other work done, and pick up when the agent rings you back. Because Node.js serves all users from one JavaScript thread, choosing a blocking call pauses every user's request at once.",
      "underTheHood": "Node.js exposes paired synchronous (`readFileSync`, `pbkdf2Sync`) and asynchronous (`readFile`, `pbkdf2`) APIs across `node:fs`, `node:crypto`, and `node:zlib`. A synchronous call crosses the V8-to-C++ binding and executes a blocking OS syscall directly on the main thread, preventing the libuv event loop from advancing to the poll phase or firing timers until the kernel returns. In contrast, non-blocking network sockets are opened with `O_NONBLOCK` and monitored by epoll/kqueue/IOCP, while blocking OS primitives like POSIX file I/O and `getaddrinfo` are dispatched by libuv onto its background worker thread pool (default 4 threads) so the main V8 thread remains free.",
      "exampleLabel": "Node.js",
      "example": "import { readFile } from 'node:fs/promises';\n\nasync function loadConfigAndServe() {\n  // Non-blocking: yields control back to the event loop during disk I/O\n  const raw = await readFile('./config.json', 'utf8');\n  return JSON.parse(raw);\n}\n\n// Start async read while main thread continues scheduling work\nloadConfigAndServe()\n  .then((cfg) => console.log('Loaded port:', cfg.port))\n  .catch((err) => console.error('Read failed:', err.message));\n\n// Executes immediately before disk I/O completes\nconsole.log('Event loop stays responsive for incoming requests');",
      "productionUseCase": "In a multi-tenant Express or Fastify API serving file downloads and JWT verification, replacing `fs.readFileSync` and `crypto.pbkdf2Sync` with their async counterparts prevents p99 latency spikes from cascading across unrelated health-check and checkout endpoints under concurrent load.",
      "pitfalls": [
        "Leaving a single `fs.existsSync` or `fs.readFileSync` inside an HTTP route handler silently serializes all concurrent requests behind disk latency, which worsens dramatically on networked filesystems like NFS or EBS.",
        "Assuming all async Node.js APIs are zero-overhead: operations backed by the libuv thread pool (`fs`, `crypto`, `zlib`, `dns.lookup`) share a 4-thread pool by default and can still queue behind each other if saturated.",
        "Blocking on startup vs. request time: developers sometimes over-engineer CLI scripts with async boilerplate when synchronous calls before `server.listen()` are simpler and completely safe."
      ],
      "whenToUse": "Always use non-blocking async I/O inside request handlers, queue consumers, timers, and any code executed after a server begins accepting traffic so the event loop stays responsive.",
      "whenNotToUse": "Synchronous `*Sync` APIs are acceptable during one-time process startup (before listening for traffic), in short-lived single-user CLI tools, or inside build scripts where concurrency is unnecessary.",
      "relatedTerms": [
        {
          "label": "The Reactor Pattern & Single-Threaded Event Loop Mental Model",
          "href": "#nodejs-patterns-001",
          "relation": "Prerequisite"
        },
        {
          "label": "Event Loop Blocking Anti-Pattern (ReDoS, Sync Crypto & Large JSON)",
          "href": "#nodejs-patterns-063",
          "relation": "Related"
        },
        {
          "label": "libuv Thread Pool Mechanics & UV_THREADPOOL_SIZE Tuning",
          "href": "#nodejs-patterns-065",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 3,
      "id": "nodejs-patterns-003",
      "term": "Continuation-Passing Style (CPS) & Error-First Callbacks",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Normally, a function computes an answer and hands it back with `return`. In Continuation-Passing Style (CPS), you instead hand the function a 'next step' function (a callback) and tell it: 'call this when you are done.' Node.js standardized this convention so every async callback expects the error as its very first argument (`(err, result) => ...`), forcing you to check whether something went wrong before touching the result.",
      "underTheHood": "In asynchronous CPS, the initiating function registers a continuation closure with libuv or a timer and returns `undefined` immediately, unwinding the current V8 call stack. Because the callback executes in a later event-loop turn with a completely fresh stack frame, a `try/catch` block around the initiating call cannot intercept exceptions thrown inside the callback. Passing `err` as the first parameter (`null` or `undefined` on success, an `Error` instance on failure) propagates operational errors explicitly across stack boundaries without crashing the process.",
      "exampleLabel": "Node.js",
      "example": "import { readFile } from 'node:fs';\n\nfunction readJsonFile(filePath, callback) {\n  // Async CPS: pass an error-first continuation to fs.readFile\n  readFile(filePath, 'utf8', (err, data) => {\n    if (err) return callback(err); // Propagate I/O error early\n    try {\n      const parsed = JSON.parse(data);\n      callback(null, parsed); // Convention: null first arg on success\n    } catch (parseErr) {\n      callback(parseErr); // Forward sync parse error via callback\n    }\n  });\n}\n\nreadJsonFile('./package.json', (err, pkg) => {\n  if (err) return console.error('Failed:', err.message);\n  console.log('Package name:', pkg.name);\n});",
      "productionUseCase": "Legacy Node.js core APIs (`node:fs`, `node:dns`, `node:zlib`), streaming hooks (`_transform(chunk, enc, cb)`), and older database drivers still rely on error-first callbacks at the lowest layer for zero-Promise-allocation hot paths.",
      "pitfalls": [
        "Forgetting `return` before `callback(err)` causes execution to fall through and invoke `callback(null, result)` a second time, leading to 'ERR_HTTP_HEADERS_SENT' or corrupted state.",
        "Wrapping `callback(null, parsed)` inside the same `try/catch` as `JSON.parse` accidentally catches exceptions thrown by the caller's callback and invokes `callback(err)` twice.",
        "Passing non-Error primitives (like strings or booleans) as the first argument breaks stack traces and `err instanceof Error` checks in upstream logging middleware."
      ],
      "whenToUse": "Use error-first callbacks when implementing Node.js stream internals (`_read`, `_write`, `_transform`), maintaining legacy callback-based libraries, or writing ultra-hot low-level paths where Promise allocation overhead is measurably significant.",
      "whenNotToUse": "Avoid writing new application-level async APIs with raw callbacks; prefer `async/await` and Promises (or wrap legacy callback APIs with `util.promisify`) for cleaner composition and automatic error propagation.",
      "relatedTerms": [
        {
          "label": "Non-Blocking I/O vs. Synchronous Blocking Calls",
          "href": "#nodejs-patterns-002",
          "relation": "Prerequisite"
        },
        {
          "label": "Callback Hell (Pyramid of Doom) Anti-Pattern & Remediation",
          "href": "#nodejs-patterns-004",
          "relation": "Next"
        },
        {
          "label": "The error Interface & Explicit Error Handling",
          "href": "golang.html#golang-009",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 4,
      "id": "nodejs-patterns-004",
      "term": "Callback Hell (Pyramid of Doom) Anti-Pattern & Remediation",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Callback Hell happens when you nest async callbacks inside other callbacks inside yet more callbacks, pushing your code further and further to the right like a sideways pyramid. Reading the business logic becomes painful because error handling is duplicated at every level and variable names from outer scopes collide with inner ones. You remediate it by returning early, extracting named functions, or migrating to Promises and `async/await`.",
      "underTheHood": "Deeply nested closures force V8 to allocate a chain of heap-backed `Context` objects so inner callbacks can retain outer lexical variables long after outer functions return, which can inadvertently retain large buffers in memory. Structurally, every nested callback breaks standard control flow (`try/catch`, `for` loops, early `return`), making sequential and parallel orchestration brittle and prone to forgotten error branches or double-invoked callbacks.",
      "exampleLabel": "Node.js",
      "example": "import { readFile, writeFile } from 'node:fs/promises';\n\n// Remediated with async/await + early returns (flat control flow)\nasync function normalizeUserFile(inputPath, outputPath) {\n  const raw = await readFile(inputPath, 'utf8');\n  const user = JSON.parse(raw);\n  if (!user.email) {\n    throw new Error('Missing required user.email field');\n  }\n  // Single linear flow instead of 3+ nested error-first callbacks\n  const normalized = { ...user, email: user.email.trim().toLowerCase() };\n  await writeFile(outputPath, JSON.stringify(normalized, null, 2));\n  return normalized;\n}\n\nnormalizeUserFile('./in.json', './out.json').catch(console.error);",
      "productionUseCase": "During multi-step checkout or onboarding workflows (validate payload, query database, charge payment gateway, write audit log, send email), flattening nested callbacks into modular `async` functions cuts bug rates from swallowed errors and makes stack traces readable in production APMs.",
      "pitfalls": [
        "Shadowing the `err` variable across nested callbacks (`(err, a) => { fn((err, b) => ...) }`) causes subtle bugs where an inner error check accidentally inspects or masks an outer error.",
        "Re-creating Callback Hell with `.then()` chains by nesting `.then()` inside `.then()` instead of returning the inner Promise to keep the chain flat.",
        "Ignoring cleanup logic in deeply nested error branches, which leaks open file descriptors or database connections whenever an intermediate step fails."
      ],
      "whenToUse": "Apply callback remediation (early returns, named helper extraction, `util.promisify`, and `async/await`) whenever an async workflow exceeds two levels of nesting or requires coordinating multiple sequential/parallel I/O steps.",
      "whenNotToUse": "Do not refactor simple one-line event listeners (`socket.on('close', cleanup)`) or single-level stream hooks into Promises if they naturally fire multiple times or belong to a low-level callback interface.",
      "relatedTerms": [
        {
          "label": "Continuation-Passing Style (CPS) & Error-First Callbacks",
          "href": "#nodejs-patterns-003",
          "relation": "Prerequisite"
        },
        {
          "label": "Promises, Microtask Resolution & Promisification (util.promisify)",
          "href": "#nodejs-patterns-010",
          "relation": "Next"
        },
        {
          "label": "Async/Await Syntax & Error Propagation Mechanics",
          "href": "#nodejs-patterns-011",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 5,
      "id": "nodejs-patterns-005",
      "term": "The Unpredictable Zalgo Anti-Pattern (Sync/Async Mixing)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Imagine a package delivery service that sometimes teleports the box into your hands before you even finish hanging up the phone, and other times delivers it tomorrow. If you planned to clear the table right after hanging up, you would drop the teleported box on the floor. In Node.js, 'unleashing Zalgo' means writing a function that invokes its callback synchronously in some branches (like a cache hit) and asynchronously in others (like a cache miss), breaking callers' assumptions about execution order.",
      "underTheHood": "When a function invokes a callback synchronously, the callback runs on the current V8 call stack before the caller's subsequent statements execute—for example, before event listeners are attached or local state variables are initialized. When the same function takes an async path, the callback runs in a future microtask or event-loop phase after the caller finishes its synchronous setup. To guarantee consistent asynchronous delivery, cached paths must defer execution with `process.nextTick`, `queueMicrotask`, or simply return a `Promise` (whose `.then()` handlers are guaranteed by the ECMAScript spec to execute asynchronously in the microtask queue).",
      "exampleLabel": "Node.js",
      "example": "import { readFile } from 'node:fs';\n\nconst cache = new Map();\n\n// Safe: ALWAYS invokes callback asynchronously (never unleashes Zalgo)\nexport function readCachedFile(path, callback) {\n  if (cache.has(path)) {\n    // Defer cache hit to nextTick so caller finishes sync setup first\n    return process.nextTick(() => callback(null, cache.get(path)));\n  }\n  readFile(path, 'utf8', (err, data) => {\n    if (err) return callback(err);\n    cache.set(path, data);\n    callback(null, data);\n  });\n}",
      "productionUseCase": "In caching wrappers around configuration stores, feature-flag clients, or EventEmitter-based readers, callers often register `.on('data', ...)` listeners immediately after calling the reader; deferring cache hits prevents missed events when a value is already warm in memory.",
      "pitfalls": [
        "Emitting an EventEmitter event synchronously inside a constructor or factory before returning the emitter makes it impossible for callers to attach listeners in time, silently dropping the event.",
        "Using recursive `process.nextTick` inside a tight loop to defer many cached items can starve the I/O poll phase; prefer `queueMicrotask` sparingly or `setImmediate` when deferring large batches.",
        "Throwing synchronously inside a function that otherwise returns a Promise forces callers to handle both synchronous `try/catch` and `.catch()` unless the function is marked `async`."
      ],
      "whenToUse": "Enforce strict sync-or-async consistency in every callback-taking or EventEmitter-returning API, especially when adding an in-memory cache or fast-path validation in front of an asynchronous I/O operation.",
      "whenNotToUse": "If an API is designed to be purely synchronous (such as a pure data parser or `Map.get`), keep it 100% synchronous; do not artificially wrap purely synchronous utilities in `process.nextTick` or Promises.",
      "relatedTerms": [
        {
          "label": "Continuation-Passing Style (CPS) & Error-First Callbacks",
          "href": "#nodejs-patterns-003",
          "relation": "Prerequisite"
        },
        {
          "label": "process.nextTick vs. setImmediate vs. setTimeout(fn, 0)",
          "href": "#nodejs-patterns-016",
          "relation": "Related"
        },
        {
          "label": "Observer Pattern with EventEmitter",
          "href": "#nodejs-patterns-031",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 6,
      "id": "nodejs-patterns-006",
      "term": "CommonJS Module System, Wrapper Function & Module Cache",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Think of CommonJS (`require` and `module.exports`) as a private workshop for each JavaScript file. Before running your file, Node.js wraps your code in an invisible function so your local variables do not leak into other files, and hands you `exports`, `require`, and `module`. The first time you `require()` a file, Node.js runs it and stores the resulting `module.exports` in a shelf called `require.cache`; every later `require()` hands back that exact same object without re-running the file.",
      "underTheHood": "When `require(id)` resolves a file path via Node's resolution algorithm, it checks `require.cache[resolvedPath]` first. On a cache miss, Node.js synchronously reads the file from disk, wraps its source in `(function(exports, require, module, __filename, __dirname) { ... })`, compiles it with V8, and executes it immediately—making CommonJS evaluation synchronous and dynamic. Notice that `exports` starts as a shorthand reference to `module.exports`; reassigning `exports = fn` breaks the reference, whereas reassigning `module.exports = fn` replaces what callers receive. Circular dependencies work by returning the partially populated `module.exports` object created before the module finishes executing.",
      "exampleLabel": "Node.js",
      "example": "// counter.cjs — CommonJS module cached by resolved file path\nlet count = 0; // Private to this module's wrapper function scope\n\nfunction increment() {\n  count += 1;\n  return count;\n}\n\n// Always assign to module.exports (never reassign bare `exports`)\nmodule.exports = {\n  increment,\n  getCount: () => count,\n};\n\n// In any other file: require('./counter.cjs') returns the same cached instance",
      "productionUseCase": "Countless enterprise Node.js services, CLI tools, and older npm packages use CommonJS module caching to share initialized database pools, logger instances, and configuration objects across files without re-executing setup code on every import.",
      "pitfalls": [
        "Reassigning `exports = myFunction` instead of `module.exports = myFunction` leaves `module.exports` as an empty `{}` object, causing mysterious `TypeError: myModule is not a function` errors.",
        "Assuming `require.cache` guarantees a true process-wide singleton: if two dependencies install different versions of a package or symlinks resolve to distinct paths, Node.js caches two separate instances.",
        "Calling `require()` dynamically inside an HTTP request handler triggers synchronous disk reads (`fs.readFileSync`) on cache misses, blocking the event loop."
      ],
      "whenToUse": "Use CommonJS when maintaining legacy Node.js codebases, authoring plugins for CJS-only ecosystems, or needing synchronous conditional loading during startup where ESM migration is not yet complete.",
      "whenNotToUse": "Avoid choosing CommonJS for greenfield Node.js 20+ projects or universal JavaScript libraries; prefer ESM for static analysis, tree-shaking, top-level await, and browser/edge compatibility.",
      "relatedTerms": [
        {
          "label": "ECMAScript Modules (ESM), Live Bindings & Static Analysis",
          "href": "#nodejs-patterns-007",
          "relation": "Next"
        },
        {
          "label": "Singleton Pattern & Module-Cache Identity Caveats",
          "href": "#nodejs-patterns-021",
          "relation": "Related"
        },
        {
          "label": "Package Exports Map, Conditional Exports & Dual CJS/ESM Publishing",
          "href": "#nodejs-patterns-008",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 7,
      "id": "nodejs-patterns-007",
      "term": "ECMAScript Modules (ESM), Live Bindings & Static Analysis",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Unlike CommonJS, which hands you a photocopy of exported values at runtime, ECMAScript Modules (`import` and `export`) give you a live read-only window into the exporting file's variables. Because `import` and `export` statements must sit at the top level with fixed string paths, Node.js and bundlers can map out your entire dependency graph before a single line of code runs.",
      "underTheHood": "ESM loads in three asynchronous phases: Construction (parsing files and building the Module Record graph), Instantiation (allocating memory slots and wiring read-only live bindings between exports and imports without running code), and Evaluation (executing module bodies in post-order depth-first sequence). Because bindings point to the same underlying environment record, mutating an exported `let` variable inside the defining module is immediately visible to all importers, though importers cannot reassign the binding directly. ESM runs strictly in `'use strict'` mode, omits `__dirname`/`__filename` in favor of `import.meta.dirname` and `import.meta.url`, and requires explicit file extensions on relative imports.",
      "exampleLabel": "Node.js",
      "example": "// state.mjs — ESM exports a live read-only binding\nexport let activeConnections = 0;\n\nexport function trackConnection(delta) {\n  activeConnections += delta;\n}\n\n// app.mjs — Importer observes live updates automatically\nimport { activeConnections, trackConnection } from './state.mjs';\n\nconsole.log('Before:', activeConnections); // 0\ntrackConnection(1);\nconsole.log('After:', activeConnections);  // 1 (live binding reflects change)",
      "productionUseCase": "Modern Node.js 20/22 backend services and shared monorepo packages adopt ESM (`\"type\": \"module\"`) to enable static dead-code elimination, top-level await for async bootstrap, cleaner TypeScript alignment, and seamless code sharing with frontend bundlers.",
      "pitfalls": [
        "Omitting file extensions (`import { db } from './db'` instead of `'./db.js'`) causes `ERR_MODULE_NOT_FOUND` in native Node.js ESM because directory index auto-resolution is disabled by default.",
        "Attempting to mutate an imported binding directly (`activeConnections = 5`) throws a `TypeError: Assignment to constant variable`, even when the exporter declared it with `let`.",
        "Assuming `__dirname` or `require` exist in `.mjs` or `\"type\": \"module\"` files throws `ReferenceError`; use `import.meta.dirname` (Node 20.11+) or `createRequire(import.meta.url)` instead."
      ],
      "whenToUse": "Use ESM as the default module format for all new Node.js 20+ applications, shared full-stack libraries, and codebases that benefit from static analysis, tree-shaking, or top-level await.",
      "whenNotToUse": "Avoid abruptly switching a large legacy CommonJS codebase to ESM without verifying third-party CJS mocking tools (`jest.mock`, `proxyquire`) and native addon compatibility, as ESM modules are immutable and harder to monkey-patch.",
      "relatedTerms": [
        {
          "label": "CommonJS Module System, Wrapper Function & Module Cache",
          "href": "#nodejs-patterns-006",
          "relation": "Prerequisite"
        },
        {
          "label": "Package Exports Map, Conditional Exports & Dual CJS/ESM Publishing",
          "href": "#nodejs-patterns-008",
          "relation": "Next"
        },
        {
          "label": "Top-Level Await & Async Module Graph Initialization",
          "href": "#nodejs-patterns-017",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 8,
      "id": "nodejs-patterns-008",
      "term": "Package Exports Map, Conditional Exports & Dual CJS/ESM Publishing",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "The `exports` field in `package.json` acts like a security gate and directory sign for your package. Instead of letting consumers reach into any internal file inside your `src/` or `dist/` folder, you explicitly list which entry points are public and tell Node.js which file to serve depending on whether the caller used `import` (ESM) or `require` (CommonJS).",
      "underTheHood": "When Node.js resolves a bare package specifier (`import 'my-pkg/utils'`), it inspects the package's `exports` map before falling back to legacy `main`. Subpaths not listed in `exports` are strictly blocked with `ERR_PACKAGE_PATH_NOT_EXPORTED`, enforcing encapsulation at the runtime resolver level. Conditional export keys (`\"types\"`, `\"import\"`, `\"require\"`, `\"node\"`, `\"default\"`) are evaluated top-to-bottom, with the first matching condition winning; mixing CJS and ESM entry points in one package risks the 'Dual Package Hazard' where both formats load simultaneously and create two separate copies of module-level state.",
      "exampleLabel": "Node.js",
      "example": "// package.json — Encapsulated dual CJS/ESM exports map\nconst packageJson = {\n  name: '@acme/logger',\n  version: '2.0.0',\n  type: 'module',\n  exports: {\n    '.': {\n      types: './dist/index.d.ts',   // TypeScript reads `types` first\n      import: './dist/esm/index.js',\n      require: './dist/cjs/index.cjs',\n    },\n    './testing': './dist/esm/testing.js', // Explicit public subpath\n  },\n};\nconsole.log(JSON.stringify(packageJson.exports, null, 2));",
      "productionUseCase": "Internal platform SDKs (logging, auth, telemetry) shared across both legacy CommonJS microservices and newer ESM services use `exports` maps to hide private implementation files while delivering native CJS and ESM builds from a single npm package.",
      "pitfalls": [
        "Triggering the Dual Package Hazard: if a CJS dependency does `require('pkg')` and an ESM file does `import 'pkg'`, Node loads both entry points, duplicating singletons and breaking `instanceof` checks unless state lives in a single CJS core wrapped by a thin ESM facade.",
        "Placing `\"default\"` or `\"import\"` before `\"types\"` in conditional exports breaks TypeScript resolution with `moduleResolution: \"node16\"` or `\"nodenext\"` because conditions match in order.",
        "Forgetting to export `./package.json` when downstream tooling (like bundlers or plugin loaders) needs to inspect your package's version metadata."
      ],
      "whenToUse": "Use `package.json` `exports` in every published npm library and internal monorepo package to enforce strict public API boundaries and support both ESM and CJS consumers cleanly.",
      "whenNotToUse": "Avoid dual CJS/ESM publishing for private standalone backend applications that are never imported by other packages, or when all consumers are on Node.js 22+ where `require(esm)` can load synchronous ESM directly.",
      "relatedTerms": [
        {
          "label": "ECMAScript Modules (ESM), Live Bindings & Static Analysis",
          "href": "#nodejs-patterns-007",
          "relation": "Prerequisite"
        },
        {
          "label": "Revealing Module & Single-Function Export Patterns",
          "href": "#nodejs-patterns-009",
          "relation": "Next"
        },
        {
          "label": "Modular Monolith Folder & Boundary Architecture in Node.js",
          "href": "#nodejs-patterns-060",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 9,
      "id": "nodejs-patterns-009",
      "term": "Revealing Module & Single-Function Export Patterns",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A good module behaves like a vending machine: you see the buttons on the front (the exported API), while the gears, wiring, and coin storage stay safely hidden inside the cabinet. The Revealing Module pattern keeps helper functions and internal state private inside the file scope and exports only a deliberately small public surface—often just a single focused function or factory.",
      "underTheHood": "Both CommonJS (via its wrapper function) and ESM (via its per-module lexical environment record) give every file an isolated scope where unexported bindings are completely unreachable from outside. Exporting a single cohesive function or a small frozen facade object enforces information hiding through JavaScript closures rather than relying on naming conventions like `_privateMethod`, while also enabling V8 to optimize monomorphic function calls and letting bundlers tree-shake unused named exports cleanly.",
      "exampleLabel": "Node.js",
      "example": "// rate-limiter.mjs — Private state hidden in module closure\nconst DEFAULT_WINDOW_MS = 60_000;\n\nfunction nowMs() {\n  return Date.now();\n}\n\n// Single-responsibility factory export; internals stay unexported\nexport function createTokenBucket({ capacity, windowMs = DEFAULT_WINDOW_MS }) {\n  let tokens = capacity;\n  let lastRefill = nowMs();\n\n  return function tryConsume() {\n    if (nowMs() - lastRefill >= windowMs) { tokens = capacity; lastRefill = nowMs(); }\n    if (tokens <= 0) return false;\n    tokens -= 1;\n    return true;\n  };\n}",
      "productionUseCase": "Security-sensitive modules such as JWT signers, API key validators, and database query builders use the Revealing Module pattern to keep signing secrets, raw SQL templates, and internal retry state completely inaccessible to callers.",
      "pitfalls": [
        "Over-exporting internal helpers 'just in case' or solely for unit tests couples callers to implementation details and turns minor refactors into breaking changes.",
        "Exporting a mutable module-level object instead of a factory function creates hidden global state that leaks between parallel unit tests and multi-tenant requests.",
        "Using `export default` for anonymous arrow functions hurts stack trace readability and inconsistent import naming across a large team; prefer named function exports."
      ],
      "whenToUse": "Use the Revealing Module and single-function export patterns whenever designing cohesive utilities, middleware factories, or domain services that need a minimal, hard-to-misuse public contract.",
      "whenNotToUse": "Do not force a rich domain toolkit (like a math library or validation schema suite) into a single monolithic function export when multiple tree-shakeable named exports are clearer for consumers.",
      "relatedTerms": [
        {
          "label": "Package Exports Map, Conditional Exports & Dual CJS/ESM Publishing",
          "href": "#nodejs-patterns-008",
          "relation": "Prerequisite"
        },
        {
          "label": "Factory Function Pattern (Encapsulation Without new)",
          "href": "#nodejs-patterns-022",
          "relation": "Next"
        },
        {
          "label": "Revealing Constructor Pattern (Promise-Style Encapsulation)",
          "href": "#nodejs-patterns-025",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 10,
      "id": "nodejs-patterns-010",
      "term": "Promises, Microtask Resolution & Promisification (util.promisify)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A Promise is like a pager you get at a busy restaurant: right away, you hold a real object representing a future meal, even though the food is not ready yet. It starts `pending` and eventually settles once—either `fulfilled` with a value or `rejected` with an error—and never changes again. `util.promisify` is an automatic adapter that converts older Node.js error-first callback functions into Promise-returning functions.",
      "underTheHood": "A Promise is an immutable state machine (`pending` -> `fulfilled` or `rejected`) managed by V8. Whenever a Promise settles, its `.then()`, `.catch()`, and `.finally()` reactions are enqueued onto V8's Microtask Queue, which drains completely immediately after the current JavaScript call stack empties and before libuv advances to the next Event Loop phase (timers, poll, check). `util.promisify(fn)` wraps standard `(..., (err, value) => {})` functions, respecting the `util.promisify.custom` symbol for core functions that return multiple callback arguments like `child_process.exec`.",
      "exampleLabel": "Node.js",
      "example": "import { promisify } from 'node:util';\nimport { pbkdf2 } from 'node:crypto';\n\n// Convert Node's callback-based pbkdf2 into a Promise-returning function\nconst pbkdf2Async = promisify(pbkdf2);\n\npbkdf2Async('s3cr3t-password', 'random-salt', 100_000, 32, 'sha256')\n  .then((derivedKey) => {\n    // Runs in the V8 microtask queue once libuv thread pool finishes\n    console.log('Key hex:', derivedKey.toString('hex').slice(0, 16));\n  })\n  .catch((err) => {\n    console.error('Key derivation failed:', err.message);\n  });",
      "productionUseCase": "Backend services integrating with older callback-based SDKs (such as legacy SOAP clients, `node:dns` methods, or custom C++ addons) wrap them once at startup with `util.promisify` so business logic can compose them uniformly with `async/await` and `Promise.all`.",
      "pitfalls": [
        "Leaving a rejected Promise without a `.catch()` handler triggers an `unhandledRejection` event, which crashes Node.js 15+ by default instead of silently logging a warning.",
        "Passing a method that depends on `this` directly to `promisify(obj.method)` loses its receiver context; always bind it first with `promisify(obj.method.bind(obj))`.",
        "Creating an unnecessary `new Promise((resolve, reject) => ...)` wrapper around a function that already returns a Promise (the Promise Constructor Anti-Pattern) can swallow synchronous errors and obscure stack traces."
      ],
      "whenToUse": "Use Promises for every single-value asynchronous operation, and use `util.promisify` to adapt legacy error-first callback functions cleanly into modern async workflows.",
      "whenNotToUse": "Do not use Promises for recurring multi-event streams (like WebSocket messages or large file chunks) because a Promise can only resolve once; use EventEmitter, Streams, or Async Iterators instead.",
      "relatedTerms": [
        {
          "label": "Callback Hell (Pyramid of Doom) Anti-Pattern & Remediation",
          "href": "#nodejs-patterns-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Async/Await Syntax & Error Propagation Mechanics",
          "href": "#nodejs-patterns-011",
          "relation": "Next"
        },
        {
          "label": "Unhandled Promise Rejections & Crash-Only Recovery Policy",
          "href": "#nodejs-patterns-078",
          "relation": "Related"
        }
      ]
    }
  ]
};
