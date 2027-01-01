window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS["system-design"] = {
  "id": "system-design",
  "title": "System Design",
  "shortTitle": "Systems",
  "href": "system-design.html",
  "tagline": "Complete beginner-to-principal distributed architecture reference: requirements framing, networking, API design, database storage internals, caching pathologies, Kafka/RabbitMQ messaging, consensus, observability, and multi-region scale.",
  "tiers": [
    {
      "id": "tier-1",
      "number": 1,
      "level": "Foundations",
      "title": "Requirements Framing, Estimation & Networking Foundations",
      "range": "#001–#020",
      "summary": "How to frame any system design problem from scratch: functional/non-functional requirements, back-of-the-envelope capacity math, latency/availability SLAs, DNS, TCP vs. UDP, TLS, HTTP/1.1–3, WebSockets, SSE, gRPC, proxies, and CDNs.",
      "prerequisites": "Basic understanding of how a web browser or mobile app sends requests to a backend server.",
      "nextStep": "Tier 2: Core Mechanics — Load balancers, REST/GraphQL API design, pagination, rate limiting, SQL/NoSQL indexing, EXPLAIN plans, replication, sharding, and caching strategies.",
      "crossTrack": "Connects to Golang (#047–#050, #060) and Node.js (#076) HTTP transport, keep-alive, and RPC mechanics."
    },
    {
      "id": "tier-2",
      "number": 2,
      "level": "Core Mechanics",
      "title": "Load Balancing, API Design, Databases & Caching",
      "range": "#021–#040",
      "summary": "The core components of every production backend: L4/L7 load balancing, consistent hashing, REST/GraphQL pagination & versioning, rate-limiting algorithms, ACID, indexing, EXPLAIN plans, sharding, and cache strategies/failure modes.",
      "prerequisites": "Tier 1 Foundations (#001–#020): network protocols, latency percentiles, throughput math, and reverse proxies.",
      "nextStep": "Tier 3: Production Patterns — Kafka vs. RabbitMQ/BullMQ, delivery guarantees, Outbox, Sagas, backpressure, circuit breakers, observability (logs/metrics/OpenTelemetry), and API security.",
      "crossTrack": "Connects to Node.js (#053–#055, #091, #096) and Golang (#051, #084–#085) data access, rate limiting, and stampede control."
    },
    {
      "id": "tier-3",
      "number": 3,
      "level": "Production Patterns",
      "title": "Messaging, Resilience, Observability & Security Architecture",
      "range": "#041–#060",
      "summary": "Designing reliable multi-service architectures: Kafka vs. RabbitMQ/BullMQ, delivery guarantees, idempotency, DLQs, Outbox, CDC, Sagas, CQRS, circuit breakers, backpressure, OpenTelemetry observability, OAuth2/JWT security, and zero-downtime deploys.",
      "prerequisites": "Tier 2 Core Mechanics (#021–#040): databases, caches, load balancers, and synchronous API design.",
      "nextStep": "Tier 4: Internals & Edge Cases — B-Tree vs. LSM-Tree storage engines, WAL, MVCC isolation anomalies, replication topologies, split-brain, and metastable failures.",
      "crossTrack": "Connects to Docker (#047–#048) health probes & graceful shutdown and Git (#055–#056) canary/rollback release pipelines."
    },
    {
      "id": "tier-4",
      "number": 4,
      "level": "Internals & Edge Cases",
      "title": "Storage Engines, Concurrency Control, Replication & Failure Modes",
      "range": "#061–#080",
      "summary": "Under-the-hood mechanics of stateful systems and complex outages: WAL, B-Tree vs. LSM-Tree compaction, Bloom filters, MVCC & SQL isolation levels, 2PL vs. OCC, leader/leaderless replication, quorums, split-brain, retry storms, and hot-key skew.",
      "prerequisites": "Tier 3 Production Patterns (#041–#060): distributed services, transactions, caches, and async event pipelines.",
      "nextStep": "Tier 5: Scale & Mastery — CAP/PACELC, Raft consensus, distributed locks, clock skew & Snowflake IDs, cell architecture, and multi-region active-active.",
      "crossTrack": "Explains why Golang (#051) and Node.js (#055) database transactions encounter serialization failures, deadlocks, and replica lag."
    },
    {
      "id": "tier-5",
      "number": 5,
      "level": "Scale & Mastery",
      "title": "Distributed Consensus, Global Scale & Principal Trade-offs",
      "range": "#081–#100",
      "summary": "Planet-scale distributed systems engineering: CAP & PACELC, linearizability, Raft/Paxos consensus, distributed locks & fencing tokens, 2PC, CRDTs, Snowflake IDs, clock skew/TrueTime, cell isolation, and multi-region active-active resilience.",
      "prerequisites": "Tier 4 Internals (#061–#080): storage engines, isolation levels, replication quorums, and failure modes.",
      "nextStep": "Synthesize across Golang, Node.js, Docker, and Git tracks to lead end-to-end architecture reviews.",
      "crossTrack": "Connects to Golang (#086–#089), Node.js (#093–#096), and Docker (#094–#100) fleet orchestration and blast-radius isolation."
    }
  ],
  "terms": [
    {
      "index": 1,
      "id": "system-design-001",
      "term": "Functional vs. Non-Functional Requirements Framing",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Every system design begins by separating what the system must do (functional requirements) from how well it must perform under real-world pressure (non-functional requirements). Functional requirements define user-facing capabilities and API contracts, such as creating a short URL or sending a chat message. Non-functional requirements define the engineering constraints that shape the architecture, including latency targets, availability nines, consistency guarantees, durability, and regulatory boundaries.",
      "underTheHood": "Functional requirements map directly to domain entities, state transitions, and API endpoints, whereas non-functional requirements govern topology, storage engine selection, replication strategy, and failure-domain boundaries. For example, requiring strict read-after-write consistency eliminates asynchronous read replicas for critical paths, while requiring sub-50 ms global p99 latency forces edge caching or multi-region active-active deployment. Framing both sets explicitly up front prevents premature optimization and anchors every downstream architectural trade-off to measurable acceptance criteria rather than vague adjectives like 'fast' or 'scalable'.",
      "exampleLabel": "Architecture",
      "example": "# System Requirements Specification: URL Shortener\n\n# 1. Functional Requirements (User-Visible Capabilities)\n- POST /v1/urls -> accepts longUrl, optional customAlias, optional ttl -> returns 201 + shortCode\n- GET  /{shortCode} -> resolves mapping -> returns 302 Found (or 301 Permanent) to longUrl\n- Background expiration -> expired links return 410 Gone instead of redirecting\n\n# 2. Non-Functional Requirements (Architectural Constraints)\n- Scale:        100M DAU, 100:1 read-to-write ratio (~11.5k read QPS, ~115 write QPS)\n- Latency:      Redirect p99 <= 25 ms globally; creation p99 <= 150 ms\n- Availability: 99.99% on redirect path (reads); 99.9% acceptable on creation path (writes)\n- Consistency:  Eventual consistency (<= 2s) acceptable for analytics; strong uniqueness on shortCode\n- Durability:   Zero lost active mappings (RPO = 0 via synchronous quorum writes)",
      "productionUseCase": "Before writing a single RFC diagram for a new payment ledger or notification platform, staff engineers document explicit functional scope alongside quantified non-functional SLOs. This alignment lets product and infrastructure teams agree early on whether a feature needs expensive multi-region synchronous consensus or can launch on a simpler single-region primary with async backups.",
      "pitfalls": [
        "Writing vague non-functional goals such as 'highly available' or 'low latency' without numeric targets makes it impossible to choose between synchronous replication, caching, or multi-region failover.",
        "Designing for unstated functional features (e.g., real-time analytics dashboards or full-text search) bloats the initial architecture and introduces unnecessary distributed data pipelines.",
        "Ignoring implicit constraints like data residency (GDPR), PII encryption, or read-to-write ratios leads to costly database re-architecture right before launch."
      ],
      "whenToUse": "Always perform explicit functional and non-functional requirements framing at the start of every new service design, major refactor, RFC review, or architecture interview before choosing any database or framework.",
      "whenNotToUse": "Do not spend days authoring a heavy multi-page requirements matrix for disposable prototypes, one-off internal scripts, or trivial CRUD endpoints where existing platform defaults already cover scale and reliability.",
      "relatedTerms": [
        {
          "label": "Back-of-the-Envelope Capacity & Storage Estimation",
          "href": "#system-design-002",
          "relation": "Next"
        },
        {
          "label": "SLIs, SLOs, SLAs & Error Budgets",
          "href": "#system-design-006",
          "relation": "Related"
        },
        {
          "label": "Availability (\"Nines\") & Serial vs. Parallel Reliability Math",
          "href": "#system-design-005",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 2,
      "id": "system-design-002",
      "term": "Back-of-the-Envelope Capacity & Storage Estimation",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Back-of-the-envelope estimation is the practice of using rough powers-of-ten math to convert product metrics (like daily active users and actions per user) into concrete infrastructure numbers: queries per second (QPS), peak QPS, storage growth per year, memory for hot caches, and network bandwidth. The goal is not five-decimal precision, but order-of-magnitude clarity that reveals whether a single PostgreSQL node will suffice or whether sharding and CDNs are mandatory.",
      "underTheHood": "Estimations rely on standardized round conversions: 1 day is roughly 86,400 seconds (approximated as 10^5 seconds for quick division), 1 year is ~365 days, 1 KB is 10^3 bytes, 1 MB is 10^6 bytes, 1 GB is 10^9 bytes, and 1 TB is 10^12 bytes. Average QPS is computed as (daily events / 86,400), and peak QPS is typically modeled at 2x to 5x average to absorb diurnal spikes and flash traffic. Storage estimates must multiply raw payload size by replication factor (usually 3x), index overhead (1.3x to 2x), and retention duration, while cache sizing applies the 80/20 rule (caching the hottest 20% of daily traffic).",
      "exampleLabel": "Formula",
      "example": "# Worked Capacity Math: Social Media Photo Feed\nDAU               = 50,000,000 (5e7 users)\nUploads / user    = 0.2 photos/day -> 10,000,000 (1e7) writes/day\nReads / user      = 20 feed views/day -> 1,000,000,000 (1e9) reads/day\n\n# 1. Throughput (1 day ~= 86,400 s ~= 1e5 s for quick math)\nAvg Write QPS     = 1e7 / 86,400  ~= 116 writes/sec   (Peak 3x ~= 350 QPS)\nAvg Read QPS      = 1e9 / 86,400  ~= 11,574 reads/sec (Peak 3x ~= 35,000 QPS)\n\n# 2. Storage (Avg photo = 500 KB; metadata row = 500 B; 5-year retention)\nDaily Object Data = 1e7 * 500 KB  = 5 TB/day -> ~1.8 PB/year -> ~9 PB / 5 yrs\nDaily Meta Data   = 1e7 * 500 B   = 5 GB/day -> ~1.8 TB/year (fits in 1 sharded DB)\n\n# 3. Egress Bandwidth (Peak reads * 500 KB)\nPeak Read Egress  = 35,000 * 0.5 MB = 17.5 GB/s (~140 Gbps -> CDN mandatory!)",
      "productionUseCase": "Infrastructure teams run capacity estimations before Black Friday sales, product launches, or cloud migrations to size database instance classes, reserve network egress bandwidth, and budget AWS S3 and Redis cluster costs accurately.",
      "pitfalls": [
        "Sizing servers for average daily QPS instead of peak QPS causes cascading timeouts during evening traffic peaks or push-notification bursts.",
        "Forgetting database replication factor, WAL logs, secondary indexes, and backup snapshots frequently underestimates actual disk usage by 3x to 5x.",
        "Confusing bits per second (Gbps) with bytes per second (GB/s) introduces an 8x error when provisioning NICs, load balancers, or CDN bandwidth."
      ],
      "whenToUse": "Use back-of-the-envelope math immediately after requirements framing to identify the primary bottleneck (CPU, RAM, disk IOPS, storage volume, or network egress) before selecting technologies.",
      "whenNotToUse": "Do not treat rough paper estimates as final production sizing once you have a running system; replace assumptions with real load-test benchmarks and production telemetry.",
      "relatedTerms": [
        {
          "label": "Functional vs. Non-Functional Requirements Framing",
          "href": "#system-design-001",
          "relation": "Prerequisite"
        },
        {
          "label": "Latency vs. Throughput & Little's Law",
          "href": "#system-design-003",
          "relation": "Next"
        },
        {
          "label": "Capacity Planning, Auto-Scaling Lag & Cost-Performance Architecture",
          "href": "#system-design-100",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 3,
      "id": "system-design-003",
      "term": "Latency vs. Throughput & Little's Law",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Latency is the time it takes a single request to travel from start to finish (measured in milliseconds), while throughput is the total volume of requests or bytes the system completes per unit of time (measured in RPS or MB/s). Think of a highway: latency is how long one car takes to cross a bridge, while throughput is how many cars cross per hour. Little's Law connects them mathematically: the average number of requests in flight equals throughput multiplied by average latency.",
      "underTheHood": "Little's Law (L = lambda * W) states that for any stable queueing system, average concurrency L equals arrival rate lambda times mean residence time W, regardless of arrival distribution or service discipline. Crucially, latency and throughput are not independent: as utilization rho approaches 100% of a server's capacity, queueing wait time grows non-linearly according to M/M/1 queueing theory (W_queue proportional to rho / (1 - rho)). Pushing a service from 70% to 95% utilization yields only a small throughput gain while multiplying tail latency by an order of magnitude due to queue buildup.",
      "exampleLabel": "Formula",
      "example": "# Little's Law: L = lambda * W\n#   L      = average concurrent in-flight requests (needed worker slots / connections)\n#   lambda = throughput (requests per second)\n#   W      = average response latency (seconds)\n\n# Scenario: Sizing a database connection pool for a backend service\nTarget Throughput (lambda) = 2,000 req/sec\nAvg DB Query Time (W)      = 15 ms = 0.015 sec\n\n# Minimum average concurrent DB queries in flight:\nL = 2,000 * 0.015 = 30 active connections\n\n# What happens if a slow query degrades W from 15 ms to 150 ms (10x)?\nL_degraded = 2,000 * 0.150 = 300 connections needed!\n# If pool max = 50 -> 250 reqs queue up -> latency explodes -> cascading timeout.",
      "productionUseCase": "Backend engineers apply Little's Law to size thread pools, HTTP worker limits, and database connection pools so that services maintain healthy concurrency headroom without exhausting memory or starving downstream databases during latency spikes.",
      "pitfalls": [
        "Assuming that doubling throughput automatically halves latency; batching writes increases throughput by amortizing disk fsyncs, yet increases per-request latency because requests wait for the batch window.",
        "Sizing connection pools using best-case average latency rather than degraded latency causes instant queue exhaustion whenever a downstream dependency slows down.",
        "Running compute clusters above 80% CPU utilization to save cloud cost pushes systems onto the vertical knee of the queueing curve, causing severe latency spikes under minor traffic jitter."
      ],
      "whenToUse": "Apply Little's Law whenever sizing worker pools, database connection limits, semaphore concurrency caps, or diagnosing why latency spiked without a matching jump in traffic.",
      "whenNotToUse": "Do not apply Little's Law to unstable, overloaded systems where arrival rate exceeds service capacity (lambda > mu), because queues grow without bound and steady-state assumptions no longer hold.",
      "relatedTerms": [
        {
          "label": "Back-of-the-Envelope Capacity & Storage Estimation",
          "href": "#system-design-002",
          "relation": "Prerequisite"
        },
        {
          "label": "Tail Latency (p95, p99, p99.9) & Fan-Out Amplification",
          "href": "#system-design-004",
          "relation": "Next"
        },
        {
          "label": "Database Connection Pool Sizing & Transaction Multiplexers (PgBouncer)",
          "href": "#system-design-069",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 4,
      "id": "system-design-004",
      "term": "Tail Latency (p95, p99, p99.9) & Fan-Out Amplification",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Average latency hides the worst user experiences because response times are heavily right-skewed: 98% of requests might finish in 10 ms while 1% stall for 2 seconds due to garbage collection, cache misses, or packet loss. Percentiles like p95, p99, and p99.9 measure the latency ceiling experienced by the slowest 5%, 1%, and 0.1% of requests. In microservice architectures where one user request fans out to dozens of backend calls in parallel, the user must wait for the slowest leaf, turning rare backend stalls into common user-facing slowness.",
      "underTheHood": "If a single backend service has a 1% probability (p99) of taking longer than 500 ms, and an aggregator fans out to N independent parallel services, the probability that at least one sub-request exceeds 500 ms is P(slow) = 1 - (0.99)^N. With N = 100 fan-out calls, 1 - 0.99^100 = 63.4% of all top-level user requests experience the leaf p99 latency! Additionally, averages of percentiles across servers are mathematically invalid; telemetry systems must aggregate raw histograms (such as HDR Histograms or Prometheus buckets) to compute fleet-wide p99 accurately.",
      "exampleLabel": "Formula",
      "example": "# Tail Latency Fan-Out Amplification Formula\n# P(user sees >= 1 slow leaf) = 1 - (1 - p)^N\n# where p = single-leaf slow probability (0.01 for p99), N = parallel fan-out calls\n\nN =   1 leaf  -> 1 - (0.99)^1   =  1.0% of user requests hit leaf p99\nN =  10 leaves -> 1 - (0.99)^10  =  9.6% of user requests hit leaf p99\nN =  50 leaves -> 1 - (0.99)^50  = 39.5% of user requests hit leaf p99\nN = 100 leaves -> 1 - (0.99)^100 = 63.4% of user requests hit leaf p99\n\n# Mitigation Strategies:\n# 1. Hedged requests: send backup read after leaf p95 elapses, cancel slower one\n# 2. Tight deadlines + partial degradation (return cached/fallback widget)\n# 3. Reduce fan-out depth via batching or denormalized read views",
      "productionUseCase": "Large e-commerce and search engines (such as Amazon and Google) set SLOs on p99 and p99.9 latency rather than mean latency because their highest-value power users have the largest carts, deepest histories, and highest fan-out counts, making them disproportionately likely to hit tail stalls.",
      "pitfalls": [
        "Averaging per-host p99 values in monitoring dashboards produces meaningless numbers; always aggregate histogram buckets across instances before calculating percentiles.",
        "Benchmarking with closed-loop load generators that wait for each response before sending the next creates coordinated omission, masking severe tail latency stalls.",
        "Sending unbudgeted hedged requests during a downstream overload amplifies traffic by 2x and accelerates a total outage."
      ],
      "whenToUse": "Track p50, p95, p99, and p99.9 latency histograms on all user-facing endpoints and internal RPCs, and apply hedged requests or partial fallbacks on read-heavy fan-out paths.",
      "whenNotToUse": "Do not use hedged requests on non-idempotent write endpoints (such as payment charges), and avoid chasing sub-millisecond p99.9 tuning on offline batch pipelines where throughput dominates.",
      "relatedTerms": [
        {
          "label": "Latency vs. Throughput & Little's Law",
          "href": "#system-design-003",
          "relation": "Prerequisite"
        },
        {
          "label": "SLIs, SLOs, SLAs & Error Budgets",
          "href": "#system-design-006",
          "relation": "Next"
        },
        {
          "label": "Hedged Requests & Tail-Latency (p99) Mitigation",
          "href": "golang.html#golang-087",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 5,
      "id": "system-design-005",
      "term": "Availability (\"Nines\") & Serial vs. Parallel Reliability Math",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Availability measures the percentage of time (or percentage of valid requests) a system successfully serves traffic, expressed in 'nines' such as 99.9% (three nines) or 99.99% (four nines). Every extra nine cuts the allowed annual downtime by 10x and dramatically raises engineering cost. When components depend on each other in a chain (series), availability shrinks; when redundant replicas can serve the same request independently (parallel), availability increases.",
      "underTheHood": "Time-based availability is defined as MTBF / (MTBF + MTTR), where MTBF is Mean Time Between Failures and MTTR is Mean Time To Recovery. For N independent components in series, composite availability is the product A_total = A_1 * A_2 * ... * A_N; five 99.9% services chained synchronously drop composite availability to 0.999^5 = 99.5% (~43.8 hours downtime/year). For N independent replicas in parallel (where any single replica can serve traffic), composite availability is A_total = 1 - (1 - A)^N; two independent 99% nodes in parallel yield 1 - (0.01)^2 = 99.99%, assuming no shared correlated failure modes.",
      "exampleLabel": "Formula",
      "example": "# Availability Nines -> Allowed Downtime Budget\n# 99%     (2 nines): 3.65 days / year  | 7.31 hours / month\n# 99.9%   (3 nines): 8.77 hours / year | 43.83 mins / month\n# 99.99%  (4 nines): 52.60 mins / year |  4.38 mins / month\n# 99.999% (5 nines):  5.26 mins / year | 26.30 secs / month\n\n# 1. Serial Dependency Chain (All 3 must succeed)\n#    API Gateway (99.9%) -> Auth (99.9%) -> Orders DB (99.9%)\nA_serial   = 0.999 * 0.999 * 0.999 = 0.9970 (99.7%, ~26.3 hrs/yr downtime!)\n\n# 2. Parallel Redundancy (Either independent AZ replica can serve)\n#    AZ-A (99.9%) || AZ-B (99.9%)\nA_parallel = 1 - (1 - 0.999) * (1 - 0.999) = 0.999999 (assuming no shared failure)",
      "productionUseCase": "Architects use serial vs. parallel reliability math to justify decoupling non-critical features (like recommendations or analytics) from the synchronous checkout path so a failure in a secondary service cannot drag down core revenue availability.",
      "pitfalls": [
        "Assuming parallel replicas fail independently when they actually share a single bad config push, DNS provider, database schema migration, or cloud region power outage.",
        "Promising 99.999% (five nines) availability when your deployment rollback or failover takes 10 minutes already violates the entire yearly budget in a single incident.",
        "Measuring only host uptime ('server responded to ping') instead of request-based goodput hides 500 errors and degraded partial outages."
      ],
      "whenToUse": "Compute serial and parallel availability whenever adding synchronous microservice hops to a critical path or deciding whether multi-AZ or multi-region redundancy is justified.",
      "whenNotToUse": "Do not over-engineer five-nines active-active multi-region architectures for internal admin tools or B2B batch workflows where three-nines availability meets user expectations at a fraction of the cost.",
      "relatedTerms": [
        {
          "label": "Functional vs. Non-Functional Requirements Framing",
          "href": "#system-design-001",
          "relation": "Prerequisite"
        },
        {
          "label": "SLIs, SLOs, SLAs & Error Budgets",
          "href": "#system-design-006",
          "relation": "Next"
        },
        {
          "label": "Single Points of Failure (SPOF) & Redundancy Models",
          "href": "#system-design-018",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 6,
      "id": "system-design-006",
      "term": "SLIs, SLOs, SLAs & Error Budgets",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "SLIs, SLOs, and SLAs turn reliability from a gut feeling into an engineering contract. An SLI (Service Level Indicator) is the exact metric you measure, such as the percentage of HTTP requests completing under 200 ms without 5xx errors. An SLO (Service Level Objective) is your internal target for that SLI (e.g., 99.9% over 30 days), and an SLA (Service Level Agreement) is the external legal contract with customers that carries financial penalties if breached. The Error Budget is simply 100% minus the SLO—the exact amount of controlled unreliability you are allowed to spend on risky releases and experiments.",
      "underTheHood": "An SLI is formulated as (good events / valid events) * 100%, excluding client-side 4xx mistakes or health-check noise. Because an SLA triggers customer credits or contract termination, engineering teams always set internal SLOs tighter than the external SLA (for example, a 99.95% SLO protecting a 99.9% SLA) to create a safety buffer. Multi-window, multi-burn-rate alerting evaluates how fast the error budget is being consumed (e.g., burning 2% of a 30-day budget in 1 hour triggers an immediate page), aligning product velocity and operational stability: when budget remains, teams ship features; when exhausted, feature launches freeze in favor of reliability work.",
      "exampleLabel": "Config",
      "example": "# SLO & Error Budget Policy (Checkout API - 30-Day Rolling Window)\nservice: checkout-api\nsli:\n  availability: count(http_status < 500) / count(valid_requests)\n  latency:      count(duration_ms <= 300) / count(valid_requests)\n\nslo:\n  availability_target: 99.95%   # Internal engineering target\n  latency_target:      99.00%   # 99% of requests under 300 ms\nsla:\n  external_contract:   99.90%   # Legal customer promise (10% credit if breached)\n\nerror_budget:\n  allowed_failure_rate: 0.05%   # 500 failed requests per 1,000,000 valid requests\n  fast_burn_page:       14.4x   # Burns 2% of 30d budget in 1h -> page on-call\n  policy_on_exhaustion: \"Freeze feature deploys; prioritize stability & tests\"",
      "productionUseCase": "SRE and backend teams use error budgets to resolve the classic conflict between shipping fast and keeping production stable: instead of arguing subjectively after an outage, burn-rate dashboards objectively dictate when to pause rollouts and invest in resilience.",
      "pitfalls": [
        "Setting the internal SLO equal to the external SLA leaves zero margin for incident response before financial penalties kick in.",
        "Alerting on raw CPU or memory utilization rather than SLI burn rate causes alert fatigue while missing silent application-level failures.",
        "Aiming for 100% SLO eliminates the error budget, freezing releases and inflating infrastructure costs unnecessarily since users' own mobile networks are less reliable than 99.99%."
      ],
      "whenToUse": "Define clear SLIs, SLOs, and burn-rate alerts for every production service that serves external customers or acts as a tier-1 internal dependency.",
      "whenNotToUse": "Do not draft legal SLAs for internal-only prototypes or early pre-PMF startups where rapid iteration matters more than contractual uptime guarantees; start with lightweight internal SLOs instead.",
      "relatedTerms": [
        {
          "label": "Availability (\"Nines\") & Serial vs. Parallel Reliability Math",
          "href": "#system-design-005",
          "relation": "Prerequisite"
        },
        {
          "label": "Observability Pillars: Structured Logs, Cardinality-Safe Metrics & OpenTelemetry Tracing",
          "href": "#system-design-055",
          "relation": "Related"
        },
        {
          "label": "Tail Latency (p95, p99, p99.9) & Fan-Out Amplification",
          "href": "#system-design-004",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 7,
      "id": "system-design-007",
      "term": "Vertical Scaling (Scale-Up) vs. Horizontal Scaling (Scale-Out)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Vertical scaling (scale-up) means upgrading a single machine to have more CPU cores, RAM, faster NVMe disks, or higher network bandwidth. Horizontal scaling (scale-out) means adding more machines to a pool and distributing traffic or data across them via load balancers or sharding. Scale-up is simple because your code remains single-node with zero distributed-systems complexity, whereas scale-out unlocks virtually unlimited capacity and fault tolerance at the cost of network coordination.",
      "underTheHood": "Vertical scaling hits hard physical and economic ceilings: cloud instance sizes max out (and top-tier machines cost disproportionately more per core), upgrades often require a brief reboot or failover window, and a single upgraded box remains a Single Point of Failure. Horizontal scaling eliminates the hardware ceiling and enables rolling zero-downtime maintenance, but introduces load balancing, stateless session externalization, distributed consistency, cross-node network hops, and partial failures. In practice, mature architectures scale vertically first until hardware efficiency or fault-isolation limits are reached, then scale horizontally across medium-sized nodes.",
      "exampleLabel": "Architecture",
      "example": "# Vertical Scaling (Scale-Up)          # Horizontal Scaling (Scale-Out)\n+-------------------------------+      +------------------+ (Load Balancer)\n|      Single Beefy Server      |      +--------+---------+--------+--------+\n|  64 vCPU | 256 GB RAM | NVMe  |               |                  |\n|  - Zero network hops          |        +------+------+    +------+------+\n|  - Simple ACID transactions   |        |  Node 1     |    |  Node 2     |\n|  - Hard ceiling + SPOF        |        |  4 vCPU     |    |  4 vCPU     |\n+-------------------------------+        +------+------+    +------+------+\n                                                |                  |\n# Hybrid Real-World Pattern:                    +--------+---------+\n#  Stateless API Tier  -> Horizontal (auto-scale 2..500 pods)\n#  Primary SQL DB      -> Vertical first (up to 64 vCPU), then read replicas / shards",
      "productionUseCase": "Early-stage startups and transactional fintech ledgers often scale their primary PostgreSQL database vertically to 64+ cores and multi-terabyte NVMe volumes to preserve simple ACID joins, while horizontally auto-scaling their stateless Go or Node.js API tier behind a load balancer.",
      "pitfalls": [
        "Prematurely sharding a database horizontally when a single vertical instance upgrade would handle the next three years of growth introduces massive operational complexity.",
        "Attempting to horizontally scale a service that stores user sessions or uploaded files on local disk causes broken requests whenever a load balancer routes a user to a different node.",
        "Ignoring shared downstream bottlenecks (such as a single unindexed SQL database) when scaling out API servers merely lets more servers overwhelm the database faster."
      ],
      "whenToUse": "Choose vertical scaling for stateful databases, strong-consistency workloads, and early-stage services below single-host limits; choose horizontal scaling for stateless compute tiers, fault tolerance, and elastic traffic spikes.",
      "whenNotToUse": "Do not rely solely on vertical scaling for mission-critical services that cannot tolerate single-node hardware failure, and do not scale out horizontally before removing local in-memory state.",
      "relatedTerms": [
        {
          "label": "Stateless vs. Stateful Service Architecture",
          "href": "#system-design-008",
          "relation": "Next"
        },
        {
          "label": "Single Points of Failure (SPOF) & Redundancy Models",
          "href": "#system-design-018",
          "relation": "Related"
        },
        {
          "label": "Multi-Process Scaling (node:cluster vs. Container Orchestrator Replicas)",
          "href": "nodejs-patterns.html#nodejs-patterns-081",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 8,
      "id": "system-design-008",
      "term": "Stateless vs. Stateful Service Architecture",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A stateless service treats every incoming request as completely self-contained, storing zero user-specific session data on the server's local memory or disk between requests; any replica can serve any request identically. A stateful service retains durable or session-critical data locally on the node (such as database pages, Kafka partition logs, or live WebSocket room state), meaning specific requests must be routed to specific nodes that hold that state.",
      "underTheHood": "Stateless architectures externalize all shared state into dedicated backing stores—such as Redis for sessions, PostgreSQL for relational records, and S3 for blobs—allowing compute instances to be treated as disposable 'cattle' that can be auto-scaled, killed, or replaced mid-deployment without data loss. Stateful services cannot be casually terminated because they require ordered shutdown, replication catch-up, persistent volume attachment, and consistent routing (such as sticky sessions or consistent hashing). Separating stateless compute from stateful data stores concentrates distributed consensus and backup complexity into a small number of specialized data tiers.",
      "exampleLabel": "Architecture",
      "example": "# Stateless Compute Tier + Externalized State Tier\nClient Request (Cookie / JWT)\n       |\n       v\n+---------------+  (Any healthy replica can serve request #1 or #2)\n| Load Balancer |\n+---+-------+---+\n    |       |\n    v       v\n+-------+ +-------+   <- Stateless API Pods (no local session/files)\n| API 1 | | API 2 |      Safe to kill, autoscale, or roll-deploy anytime\n+---+---+ +---+---+\n    |         |\n    +----+----+\n         |---> [ Redis Cluster ]  (Shared Sessions & Rate Limits)\n         |---> [ PostgreSQL    ]  (Durable ACID State)\n         +---> [ S3 Storage    ]  (User Uploads & Media)",
      "productionUseCase": "Modern web and mobile backends keep HTTP/gRPC API servers completely stateless so Kubernetes Horizontal Pod Autoscalers can spin up 50 extra pods during a traffic spike and terminate them minutes later without dropping user logins or corrupting state.",
      "pitfalls": [
        "Storing login sessions, CSRF tokens, or temporary file uploads in local RAM or /tmp breaks multi-replica deployments and forces brittle sticky sessions on the load balancer.",
        "Using sticky sessions as a crutch for accidental server state creates uneven load distribution and disconnects all pinned users whenever a single instance restarts.",
        "Treating truly stateful workloads (like databases or distributed brokers) as stateless containers without persistent volumes and graceful draining leads to data corruption."
      ],
      "whenToUse": "Design application, API, and worker tiers to be stateless by default so you get trivial horizontal scaling, simple failover, and zero-downtime rolling deployments.",
      "whenNotToUse": "Accept stateful service architecture when ultra-low-latency local state is mandatory, such as in database storage engines, in-memory game servers, stream processors, or stateful WebSocket brokers.",
      "relatedTerms": [
        {
          "label": "Vertical Scaling (Scale-Up) vs. Horizontal Scaling (Scale-Out)",
          "href": "#system-design-007",
          "relation": "Prerequisite"
        },
        {
          "label": "Stateless Services & Externalized Session Store Pattern",
          "href": "nodejs-patterns.html#nodejs-patterns-082",
          "relation": "Cross-Track"
        },
        {
          "label": "Consistent Hashing & Virtual Nodes (Ring Partitioning)",
          "href": "#system-design-023",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 9,
      "id": "system-design-009",
      "term": "DNS Resolution Hierarchy, Records & TTL Caching Trade-offs",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "The Domain Name System (DNS) is the internet's globally distributed phonebook that translates human-readable hostnames like api.example.com into routable IP addresses. Because querying a central server for every web request would melt the internet, DNS uses a hierarchical tree of servers combined with aggressive multi-layer caching controlled by each record's Time-To-Live (TTL).",
      "underTheHood": "When a client resolves a domain, it checks the browser cache, OS stub resolver cache, and local ISP/corporate recursive resolver before triggering an iterative lookup: Root servers (.) return the TLD nameserver (.com), the TLD server returns the domain's Authoritative nameserver (e.g., Route 53 or Cloudflare), and the Authoritative server returns the final record (A for IPv4, AAAA for IPv6, CNAME for canonical alias, NS for delegation, or TXT for verification). DNS queries predominantly use UDP port 53 for single-packet speed, falling back to TCP for responses over 512 bytes (or EDNS0 limits) and zone transfers. TTL governs a strict trade-off: high TTLs (e.g., 3600s) reduce lookup latency and authoritative query bills, whereas low TTLs (e.g., 30–60s) allow faster IP failover during outages.",
      "exampleLabel": "Architecture",
      "example": "# Recursive + Iterative DNS Resolution Flow for api.example.com\nClient -> [1. Browser/OS Cache] --miss--> [2. Recursive Resolver (ISP / 1.1.1.1)]\n                                                   |\n   +-----------------------------------------------+ (if uncached)\n   |---> (a) Root Server (.)          -> \"Ask .com TLD NS\"\n   |---> (b) TLD Server (.com)        -> \"Ask ns1.example.com\"\n   +---> (c) Authoritative NS         -> \"A 203.0.113.42, TTL=60s\"\n\n# Common DNS Record Types\n# A      api.example.com.    60   IN A     203.0.113.42       (IPv4 address)\n# AAAA   api.example.com.    60   IN AAAA  2001:db8::42       (IPv6 address)\n# CNAME  www.example.com.    300  IN CNAME edge.cdn.net.      (Alias; not at zone apex)\n# ALIAS  example.com.        60   IN ALIAS lb.cloud.internal. (Apex-safe synthetic A)",
      "productionUseCase": "During a blue/green region migration, SREs lower DNS TTLs from 3600 seconds down to 60 seconds at least 24 hours in advance so that when traffic is shifted to the new load balancer IP, global resolvers converge within a minute instead of stranding users on the old endpoint.",
      "pitfalls": [
        "Assuming DNS failover is instantaneous; many corporate resolvers, JVM runtimes, and mobile OSes ignore very low TTLs (e.g., 5s) and keep routing traffic to a dead IP for minutes.",
        "Placing a CNAME record at the zone apex (example.com) violates RFC 1034 and breaks MX/NS records; use provider-specific ALIAS/ANAME flattening instead.",
        "Failing to refresh DNS in long-lived HTTP/gRPC connection pools pins clients to a single backend IP even after DNS records rotate."
      ],
      "whenToUse": "Use DNS with low TTLs (30–60s) and health-checked routing for multi-region failover or GeoDNS steering, and higher TTLs (300–3600s) for stable static assets and CDN endpoints.",
      "whenNotToUse": "Do not rely on DNS alone for sub-second failover or fine-grained per-request load balancing; pair DNS with Anycast BGP or dedicated Layer 4/7 load balancers.",
      "relatedTerms": [
        {
          "label": "Global Traffic Routing: GeoDNS, Anycast BGP & Global Accelerators",
          "href": "#system-design-095",
          "relation": "Related"
        },
        {
          "label": "TCP vs. UDP, Handshakes & Persistent Connection Pooling",
          "href": "#system-design-010",
          "relation": "Next"
        },
        {
          "label": "Default Bridge vs. User-Defined Bridge Networks & Automatic Container DNS",
          "href": "docker.html#docker-028",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 10,
      "id": "system-design-010",
      "term": "TCP vs. UDP, Handshakes & Persistent Connection Pooling",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "TCP and UDP are the two foundational transport protocols that move bytes between applications over IP networks. TCP provides a reliable, ordered byte stream—guaranteeing that every packet arrives intact and in sequence, at the cost of handshake overhead and retransmission delays. UDP is a lightweight, connectionless datagram protocol that fires packets immediately with minimal headers and no delivery guarantees, making it ideal when freshness beats perfection.",
      "underTheHood": "TCP establishes state via a 3-way handshake (SYN, SYN-ACK, ACK) costing 1 full round-trip time (RTT) before application data flows, and enforces reliability via sequence numbers, cumulative ACKs, sliding-window flow control, and congestion control (such as CUBIC or BBR) which starts slowly (TCP Slow Start). Opening a fresh TCP connection per request wastes RTTs, burns CPU, and exhausts ephemeral ports (leaving sockets stuck in TIME_WAIT for 60s). Persistent connection pooling (HTTP Keep-Alive / DB pools) amortizes the handshake and slow-start ramp across thousands of requests, keeping congestion windows warm.",
      "exampleLabel": "Architecture",
      "example": "# TCP 3-Way Handshake (1 RTT overhead before data) vs. Connection Reuse\nClient                                   Server\n  | ---- SYN (seq=x) -------------------> |   # 0.5 RTT\n  | <--- SYN-ACK (seq=y, ack=x+1) ------- |   # 1.0 RTT\n  | ---- ACK (ack=y+1) + HTTP Request --> |   # Data begins (Slow Start cwnd ~10 MSS)\n  | <--- HTTP Response ------------------ |\n  | ---- Next HTTP Request (Keep-Alive)-> |   # 0 RTT setup! Warm congestion window\n\n# Transport Choice Summary:\n# TCP -> Ordered, lossless stream (HTTP/1.1, HTTP/2, gRPC, SQL, Kafka, Redis)\n# UDP -> Unordered datagrams, zero handshake (DNS, VoIP/WebRTC, live gaming, QUIC)",
      "productionUseCase": "High-throughput API gateways and microservices configure persistent HTTP Keep-Alive and database connection pools with tuned idle timeouts so that inter-service calls execute in 1–2 ms rather than paying repeated TCP/TLS handshakes and hitting Linux ephemeral port exhaustion.",
      "pitfalls": [
        "Forgetting to close or drain HTTP response bodies prevents the client transport from returning sockets to the Keep-Alive pool, causing silent socket leaks and port exhaustion.",
        "Setting client Keep-Alive idle timeouts longer than the server or load balancer's idle timeout creates race conditions where clients send requests on half-closed sockets and receive 'connection reset by peer'.",
        "Using TCP for real-time audio/video or fast-paced multiplayer games causes unacceptable lag spikes because one dropped packet stalls all newer frames (TCP head-of-line blocking)."
      ],
      "whenToUse": "Use TCP with persistent connection pooling for APIs, databases, and file transfers requiring lossless ordered delivery; use UDP for latency-sensitive real-time media, DNS, telemetry metrics, or custom transports like QUIC.",
      "whenNotToUse": "Do not open raw unpooled TCP connections per request in high-QPS services, and do not build reliability from scratch on raw UDP unless you genuinely need QUIC-like custom congestion and stream control.",
      "relatedTerms": [
        {
          "label": "TLS Handshake, Termination & Mutual TLS (mTLS)",
          "href": "#system-design-011",
          "relation": "Next"
        },
        {
          "label": "HTTP Keep-Alive, Socket Starvation & undici Connection Pooling",
          "href": "nodejs-patterns.html#nodejs-patterns-076",
          "relation": "Cross-Track"
        },
        {
          "label": "High-Concurrency TCP/HTTP Keep-Alive & FD Tuning",
          "href": "golang.html#golang-095",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 11,
      "id": "system-design-011",
      "term": "TLS Handshake, Termination & Mutual TLS (mTLS)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "TLS (Transport Layer Security) wraps a raw network connection in encryption and identity verification so eavesdroppers cannot read or tamper with traffic in transit. In standard TLS, only the server proves its identity to the client using a signed digital certificate. In Mutual TLS (mTLS), both client and server present certificates to authenticate each other—a cornerstone of zero-trust microservice networks.",
      "underTheHood": "TLS combines asymmetric cryptography (for identity verification and key exchange) with fast symmetric cryptography (such as AES-GCM or ChaCha20-Poly1305) for bulk data encryption. While TLS 1.2 required 2 full RTTs after TCP to negotiate cipher suites and exchange keys, TLS 1.3 cuts this to 1 RTT by sending an ephemeral Diffie-Hellman key share (ECDHE) inside the initial ClientHello, providing Perfect Forward Secrecy (PFS) and supporting 0-RTT session resumption for repeat visitors. TLS Termination decrypts traffic at the edge load balancer to offload CPU and inspect HTTP headers, whereas mTLS (often automated by a service mesh like Envoy/Istio with SPIFFE short-lived certs) re-encrypts and authenticates every east-west hop inside the cluster.",
      "exampleLabel": "Architecture",
      "example": "# TLS 1.3 Handshake (1 RTT) + Optional mTLS Client Auth\nClient                                       Server\n  | -- ClientHello + KeyShare (ECDHE) -----> |  # Proposes TLS 1.3 + ephemeral pubkey\n  | <- ServerHello + KeyShare + {Cert} ----- |  # Server proves identity via CA chain\n  |    + {CertificateRequest (if mTLS)}      |  # mTLS: server demands client cert\n  |    + {Finished}                          |  # Handshake encrypted from here on\n  | -- {ClientCert (if mTLS)} + {Finished} ->|  # Both derive symmetric session keys\n  | == Encrypted Application Data (AES-GCM)==|  # 1 RTT total (0-RTT on resumption)\n\n# Edge Termination vs. End-to-End mTLS:\n# Browser --(TLS 1.3)--> [Edge LB: Terminates] --(mTLS)--> [API Pod] --(mTLS)--> [DB]",
      "productionUseCase": "Fintech and healthcare platforms terminate public browser TLS at an edge CDN/load balancer for DDoS filtering and WAF inspection, then immediately re-encrypt internal microservice traffic with automated mTLS certificates rotated every 24 hours.",
      "pitfalls": [
        "Allowing an expired leaf or intermediate TLS certificate in production causes instant, total outages across all clients; automate renewal via ACME/cert-manager and alert 30 days ahead.",
        "Enabling TLS 1.3 0-RTT early data on non-idempotent POST endpoints exposes the service to replay attacks because early data lacks single-use replay guarantees.",
        "Terminating TLS at the edge load balancer and sending plaintext HTTP inside a shared VPC violates zero-trust and compliance standards like PCI-DSS or HIPAA."
      ],
      "whenToUse": "Enforce TLS 1.3 on all external traffic, use TLS termination at the edge when Layer 7 routing/WAF inspection is required, and adopt mTLS for sensitive service-to-service communication in zero-trust environments.",
      "whenNotToUse": "Avoid manually managing static long-lived mTLS client certificates across dozens of microservices without an automated PKI/rotation control plane, as manual rotation inevitably causes outages.",
      "relatedTerms": [
        {
          "label": "TCP vs. UDP, Handshakes & Persistent Connection Pooling",
          "href": "#system-design-010",
          "relation": "Prerequisite"
        },
        {
          "label": "HTTP/1.1 vs. HTTP/2 Multiplexing vs. HTTP/3 (QUIC)",
          "href": "#system-design-012",
          "relation": "Next"
        },
        {
          "label": "Cryptographic Hardening, TLS Configs & Constant-Time Ops",
          "href": "golang.html#golang-098",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 12,
      "id": "system-design-012",
      "term": "HTTP/1.1 vs. HTTP/2 Multiplexing vs. HTTP/3 (QUIC)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "HTTP evolved across three major versions to eliminate network stalls and wasted round-trips. HTTP/1.1 sends plain-text requests sequentially over a TCP connection, forcing browsers to open 6 parallel connections per domain to avoid waiting. HTTP/2 introduces binary framing and multiplexing so hundreds of requests share a single TCP connection simultaneously, while HTTP/3 moves off TCP onto QUIC over UDP so a single lost packet no longer freezes every concurrent stream.",
      "underTheHood": "HTTP/1.1 suffers from application-layer Head-of-Line (HoL) blocking because a slow response blocks subsequent pipelined requests on the same socket, and verbose headers repeat verbatim on every call. HTTP/2 solves this with interleaved binary frames tagged by Stream ID and HPACK header compression, yet it still runs over one TCP stream—meaning a single dropped TCP packet stalls kernel delivery for all multiplexed HTTP/2 streams until retransmitted (transport-layer HoL blocking). HTTP/3 replaces TCP with QUIC (over UDP), integrating TLS 1.3 into a 1-RTT (or 0-RTT) handshake, providing independent per-stream packet recovery, QPACK compression, and Connection IDs that survive Wi-Fi-to-cellular IP migrations.",
      "exampleLabel": "Architecture",
      "example": "# Protocol Evolution & Head-of-Line (HoL) Blocking Comparison\nHTTP/1.1 (TCP):  [Req1]--[Resp1]--[Req2]--[Resp2]   # Sequential; 6 TCP conns/host\n                                                    # App-layer HoL blocking\n\nHTTP/2   (TCP):  [S1:Hdr][S2:Hdr][S1:Data][S2:Data] # Binary multiplexed over 1 TCP\n                 ---x (1 dropped TCP pkt stalls BOTH S1 & S2 in kernel!) ---\n\nHTTP/3  (QUIC):  UDP + Built-in TLS 1.3 (1-RTT) + Independent Streams\n                 Stream 1: [Pkt1]--X(lost, retransmits S1 only)--[Pkt2]\n                 Stream 2: [Pkt1]--[Pkt2]--[Pkt3] (Delivered immediately!)\n                 Connection ID survives mobile Wi-Fi <-> 5G IP switch",
      "productionUseCase": "Global mobile apps and media CDNs enable HTTP/3 (QUIC) at the edge to cut page-load tail latency by 15–30% on lossy cellular networks, while backend microservices standardize on HTTP/2 internally to power multiplexed gRPC channels.",
      "pitfalls": [
        "Deploying HTTP/2 behind a Layer 4 (TCP) load balancer pins all multiplexed streams from a client onto a single backend pod, causing severe load imbalance unless a Layer 7 load balancer is used.",
        "Forgetting to configure HTTP/3 fallback (via Alt-Svc headers) breaks users behind strict corporate firewalls that block outbound UDP port 443.",
        "Retaining HTTP/1.1 domain-sharding hacks (assets1.cdn, assets2.cdn) under HTTP/2 or HTTP/3 hurts performance by splitting connections and defeating HPACK/QPACK compression."
      ],
      "whenToUse": "Serve HTTP/2 and HTTP/3 at your edge CDN/load balancer for all web and mobile clients, and use HTTP/2 internally for high-concurrency RPC services.",
      "whenNotToUse": "Avoid forcing HTTP/3 inside low-loss data-center LANs where kernel-optimized TCP/HTTP/2 already achieves lower CPU overhead and simpler packet inspection.",
      "relatedTerms": [
        {
          "label": "TLS Handshake, Termination & Mutual TLS (mTLS)",
          "href": "#system-design-011",
          "relation": "Prerequisite"
        },
        {
          "label": "REST vs. GraphQL vs. gRPC Protocol Trade-offs",
          "href": "#system-design-013",
          "relation": "Next"
        },
        {
          "label": "Head-of-Line (HoL) Blocking Across Network, Queues & Storage",
          "href": "#system-design-080",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 13,
      "id": "system-design-013",
      "term": "REST vs. GraphQL vs. gRPC Protocol Trade-offs",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "REST, GraphQL, and gRPC represent three distinct philosophies for how clients and servers exchange data. REST models everything as URL-addressed resources manipulated with standard HTTP verbs, maximizing simplicity and HTTP caching. GraphQL exposes a single typed graph endpoint where the client declares the exact fields it needs, eliminating over-fetching and round-trip waterfalls. gRPC is a contract-first binary RPC framework built on Protocol Buffers and HTTP/2, optimized for blazing-fast, strongly typed service-to-service calls and streaming.",
      "underTheHood": "REST typically serializes JSON over HTTP/1.1 or HTTP/2, leveraging native CDN/browser caching via GET URLs, ETag, and Cache-Control headers, but struggles when diverse UI clients need nested data from multiple resources. GraphQL parses client query ASTs against a server schema and invokes field resolvers—which solves over-fetching for mobile/web BFFs, yet sends POST requests that bypass standard HTTP caching and can trigger N+1 database queries without batching (DataLoader) or query-depth limits. gRPC compiles `.proto` IDL files into strongly typed client/server stubs across languages, sending compact binary frames over multiplexed HTTP/2 streams with built-in deadlines and bidirectional streaming.",
      "exampleLabel": "HTTP",
      "example": "# 1. REST (Resource-oriented, cacheable GET)\nGET /v1/orders/42?include=items HTTP/1.1\nAccept: application/json   # Easy to debug with curl; fixed response shape\n\n# 2. GraphQL (Client-specified fields, single endpoint)\nPOST /graphql HTTP/1.1\n{ \"query\": \"{ order(id: 42) { status total items { sku qty } } }\" }\n\n# 3. gRPC (Protobuf contract over HTTP/2 binary frames)\nservice OrderService {\n  rpc GetOrder (GetOrderRequest) returns (OrderResponse); // Unary RPC\n  rpc WatchOrder (GetOrderRequest) returns (stream OrderEvent); // Server stream\n}",
      "productionUseCase": "A common production architecture exposes REST for public partner APIs, GraphQL at the Backend-for-Frontend (BFF) layer for iOS/Android/Web screens with varied data needs, and gRPC for internal microservice-to-microservice communication where latency and schema contracts matter most.",
      "pitfalls": [
        "Deploying GraphQL without query-depth limits, cost analysis, and DataLoader batching allows a single deeply nested query to trigger thousands of SQL queries and DoS the database.",
        "Exposing raw gRPC directly to web browsers without gRPC-Web or a REST/JSON transcoding gateway fails because browsers do not expose raw HTTP/2 trailers.",
        "Designing chatty REST APIs that require a mobile client to make 12 sequential GET requests to render one screen destroys mobile performance on high-RTT cellular links."
      ],
      "whenToUse": "Choose REST for public APIs and cacheable CRUD resources; choose GraphQL for UI-driven aggregation across heterogeneous clients; choose gRPC for low-latency polyglot microservices and streaming RPCs.",
      "whenNotToUse": "Avoid GraphQL for simple CRUD services or binary file uploads; avoid gRPC for public third-party APIs where browser/curl ergonomics and CDN GET caching are priorities.",
      "relatedTerms": [
        {
          "label": "HTTP/1.1 vs. HTTP/2 Multiplexing vs. HTTP/3 (QUIC)",
          "href": "#system-design-012",
          "relation": "Prerequisite"
        },
        {
          "label": "Data Serialization Formats (JSON vs. Protobuf vs. Avro)",
          "href": "#system-design-019",
          "relation": "Related"
        },
        {
          "label": "gRPC Services, Protocol Buffers & Streaming RPCs",
          "href": "golang.html#golang-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 14,
      "id": "system-design-014",
      "term": "Real-Time Transport: Polling vs. WebSockets vs. Server-Sent Events (SSE)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Standard HTTP is request-response: the server cannot speak until the client asks. When an application needs live updates—like chat messages, stock tickers, or LLM token streaming—engineers choose among four patterns: short polling (repeatedly asking on a timer), long polling (holding a request open until data arrives), Server-Sent Events (a one-way server-to-client HTTP stream), and WebSockets (a full-duplex, two-way persistent TCP tunnel).",
      "underTheHood": "Short polling wastes bandwidth and CPU on empty 200/304 responses, while long polling reduces wasted traffic but still re-establishes HTTP requests after every event. SSE runs over standard HTTP (`Content-Type: text/event-stream`), supports automatic browser reconnection with `Last-Event-ID` resume headers, and works seamlessly with HTTP/2 multiplexing and standard proxies—but is strictly unidirectional (server to client) and UTF-8 text only. WebSockets begin with an HTTP `101 Switching Protocols` Upgrade handshake and transition the underlying TCP socket into a framed, bidirectional binary/text channel, requiring stateful connection tracking, application-level heartbeats (ping/pong), and pub/sub fan-out (e.g., Redis) across multiple server replicas.",
      "exampleLabel": "HTTP",
      "example": "# 1. Server-Sent Events (SSE) - Unidirectional server push over HTTP\nHTTP/1.1 200 OK\nContent-Type: text/event-stream\nCache-Control: no-cache\n\nid: 1042\nevent: token\ndata: {\"delta\": \"Hello\"}\n\n# 2. WebSocket Upgrade Handshake - Full-duplex bidirectional channel\nGET /ws/chat HTTP/1.1\nUpgrade: websocket\nConnection: Upgrade\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\n# Server replies: HTTP/1.1 101 Switching Protocols -> persistent 2-way frames",
      "productionUseCase": "AI chat interfaces use SSE to stream generated tokens from server to browser with simple HTTP infrastructure and auto-reconnect, whereas collaborative whiteboards, multiplayer games, and live trading terminals use WebSockets for low-latency bidirectional binary frames.",
      "pitfalls": [
        "Using SSE over HTTP/1.1 without HTTP/2 hits the browser's 6-connection-per-domain limit if a user opens multiple tabs, freezing all other requests to the same origin.",
        "Deploying WebSockets across multiple backend pods without a shared pub/sub broker (like Redis Pub/Sub or NATS) leaves User A on Pod 1 unable to deliver messages to User B on Pod 2.",
        "Forgetting idle heartbeat pings on WebSockets or SSE allows intermediate NAT gateways and corporate proxies to silently drop idle connections after 60 seconds."
      ],
      "whenToUse": "Use SSE for server-to-client live feeds, notifications, and LLM streaming; use WebSockets when clients must send frequent low-latency messages back to the server (chat, gaming, collaborative editing); use polling for infrequent, low-scale status checks.",
      "whenNotToUse": "Do not adopt WebSockets when updates only flow one way from server to client, as WebSockets complicate load balancing, HTTP middleware, and proxy traversal unnecessarily.",
      "relatedTerms": [
        {
          "label": "HTTP/1.1 vs. HTTP/2 Multiplexing vs. HTTP/3 (QUIC)",
          "href": "#system-design-012",
          "relation": "Prerequisite"
        },
        {
          "label": "Stateless vs. Stateful Service Architecture",
          "href": "#system-design-008",
          "relation": "Related"
        },
        {
          "label": "API Gateway (Routing, Auth Offload & Protocol Translation)",
          "href": "#system-design-016",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 15,
      "id": "system-design-015",
      "term": "Forward Proxy vs. Reverse Proxy",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A proxy is an intermediary server that sits between clients and destination servers, forwarding requests on behalf of one side. A forward proxy sits in front of clients (protecting or controlling outbound traffic so the internet sees the proxy's IP, not the client's), whereas a reverse proxy sits in front of backend servers (protecting and fronting inbound traffic so clients only see the proxy's IP, never the internal server topology).",
      "underTheHood": "Forward proxies (such as Squid or corporate egress gateways) enforce outbound access control, content filtering, anonymity, and shared egress IP allowlisting; for HTTPS, clients issue an `HTTP CONNECT` tunnel so end-to-end encryption remains intact unless TLS inspection is configured. Reverse proxies (such as NGINX, HAProxy, or Envoy) terminate client TCP/TLS connections, inspect HTTP paths/hosts, compress responses (gzip/brotli), cache static assets, buffer slow clients (preventing Slowloris attacks from tying up backend app workers), and forward requests over persistent connection pools to internal upstream servers.",
      "exampleLabel": "Architecture",
      "example": "# Forward Proxy (Client-Side Intermediary - Controls Egress)\n[Client A] --+\n             +--> [ Forward Proxy ] ===(Internet)===> [ External Server ]\n[Client B] --+    (Hides client IPs, enforces outbound allowlist/caching)\n\n# Reverse Proxy (Server-Side Intermediary - Controls Ingress)\n                                                     +--> [ App Server 1 ]\n[Internet Clients] ===> [ Reverse Proxy (NGINX) ] ---+--> [ App Server 2 ]\n                        (TLS termination, gzip,      +--> [ App Server 3 ]\n                         slow-client buffering, hides internal IPs)",
      "productionUseCase": "Production web stacks place NGINX or Envoy as a reverse proxy in front of Node.js or Go servers to terminate TLS, absorb slow mobile connections without blocking application workers, and serve static files directly from memory.",
      "pitfalls": [
        "Failing to preserve or validate `X-Forwarded-For` and `X-Forwarded-Proto` headers behind a reverse proxy causes backend logs, rate limiters, and redirect URLs to see the proxy's internal IP instead of the real client.",
        "Trusting client-supplied `X-Forwarded-For` headers without stripping untrusted values at the outermost reverse proxy lets attackers spoof their IP and bypass IP-based rate limits.",
        "Running a single unredundant reverse proxy node turns your ingress layer into a Single Point of Failure for the entire backend fleet."
      ],
      "whenToUse": "Place a reverse proxy in front of every internet-facing application tier for TLS termination, buffering, compression, and security isolation; use a forward proxy when enterprise workloads require audited outbound internet egress or static allowlisted egress IPs.",
      "whenNotToUse": "Avoid stacking multiple redundant reverse proxy hops on the internal east-west path without clear need, as each hop adds serialization latency, timeout-alignment complexity, and debugging friction.",
      "relatedTerms": [
        {
          "label": "TLS Handshake, Termination & Mutual TLS (mTLS)",
          "href": "#system-design-011",
          "relation": "Prerequisite"
        },
        {
          "label": "API Gateway (Routing, Auth Offload & Protocol Translation)",
          "href": "#system-design-016",
          "relation": "Next"
        },
        {
          "label": "Layer 4 (Transport) vs. Layer 7 (Application) Load Balancing",
          "href": "#system-design-021",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 16,
      "id": "system-design-016",
      "term": "API Gateway (Routing, Auth Offload & Protocol Translation)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "An API Gateway is a specialized Layer 7 reverse proxy that acts as the single unified front door for a suite of backend microservices. Instead of duplicating JWT verification, rate limiting, CORS, logging, and protocol translation inside every microservice, the API Gateway handles these cross-cutting edge concerns once and routes each request to the right internal service.",
      "underTheHood": "On every inbound request, the API Gateway runs an ordered filter/plugin pipeline: TLS termination, route matching by host/path/headers, JWT signature validation (against cached JWKS public keys) or API key lookup, distributed rate limiting, request/response transformation (e.g., REST/JSON to internal gRPC transcoding), and upstream load balancing with circuit breaking. Advanced setups split a single monolithic gateway into Backend-for-Frontend (BFF) gateways tailored per client type (mobile vs. web) so teams can evolve client payloads independently without turning the central gateway into a deployment bottleneck.",
      "exampleLabel": "Config",
      "example": "# Declarative API Gateway Route Configuration (Kong / Envoy style)\nroutes:\n  - name: orders-public-api\n    match:  { path_prefix: \"/v1/orders\" }\n    plugins:\n      - jwt_auth:    { jwks_uri: \"https://auth.example.com/.well-known/jwks.json\" }\n      - rate_limit:  { key: \"jwt.sub\", limit: 100, window: \"1m\" }\n      - timeout:     { upstream_ms: 2000 }\n    upstream:\n      service: orders-grpc.internal:9090\n      protocol_translation: \"http_json_to_grpc\" # Translates REST -> internal gRPC",
      "productionUseCase": "Microservice organizations deploy Kong, AWS API Gateway, or Envoy Gateway at the edge so 40+ polyglot backend teams (Go, Node.js, Python) automatically inherit uniform OAuth2 authentication, per-tenant throttling, and OpenTelemetry trace-ID injection.",
      "pitfalls": [
        "Embedding complex business logic, database queries, or multi-step orchestration inside the API Gateway turns it into a brittle, hard-to-test distributed monolith.",
        "Allowing every team to push unvalidated regex routes or blocking plugins to a shared gateway creates a single global blast radius where one bad config takes down every API.",
        "Skipping internal authorization because the gateway checked the JWT leaves microservices vulnerable to lateral movement if an internal caller is compromised."
      ],
      "whenToUse": "Adopt an API Gateway when managing multiple backend services that share edge authentication, rate limiting, routing, observability, or external-to-internal protocol translation.",
      "whenNotToUse": "Skip a heavy API Gateway for a single monolithic web app or a tiny internal tool where a simple reverse proxy or load balancer already meets routing and TLS needs.",
      "relatedTerms": [
        {
          "label": "Forward Proxy vs. Reverse Proxy",
          "href": "#system-design-015",
          "relation": "Prerequisite"
        },
        {
          "label": "Rate Limiting Algorithms (Token Bucket, Leaky Bucket, Fixed & Sliding Window)",
          "href": "#system-design-027",
          "relation": "Related"
        },
        {
          "label": "API Security: OAuth 2.0 / OIDC, JWT Trade-offs, RBAC & DDoS Mitigation",
          "href": "#system-design-058",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 17,
      "id": "system-design-017",
      "term": "Content Delivery Networks (CDN: Push vs. Pull & Edge Caching)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A Content Delivery Network (CDN) is a globally distributed network of edge caching servers placed in hundreds of Points of Presence (PoPs) physically close to end users. Instead of forcing a user in Tokyo to wait for a round-trip to an origin server in Virginia to download an image, script, or video segment, the CDN serves the cached content from a local PoP in milliseconds while shielding the origin from massive traffic spikes.",
      "underTheHood": "Clients are routed to the nearest healthy PoP via Anycast BGP or GeoDNS. In a Pull CDN (the default for web assets), the first request for an uncached URL triggers an origin fetch, which the edge caches according to HTTP headers (`Cache-Control: public, max-age=31536000, immutable`, `s-maxage`, `stale-while-revalidate`, and `Vary`); tiered caching adds regional shield PoPs to prevent cache misses across 200 edge nodes from stampeding the origin. In a Push CDN, the origin proactively uploads large, predictable files (such as OS updates or release binaries) to edge storage before traffic arrives. Cache invalidation is handled either by content-hashed filenames (e.g., `app.8f3a1c.js`, preferred) or explicit purge APIs.",
      "exampleLabel": "HTTP",
      "example": "# Immutable Content-Hashed Static Asset (Cache Forever at Edge & Browser)\nHTTP/2 200 OK\nCache-Control: public, max-age=31536000, immutable\nETag: \"8f3a1c9b\"\n\n# Dynamic HTML / Public API Response (Short Edge Cache + Background Refresh)\nHTTP/2 200 OK\nCache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300\nVary: Accept-Encoding\n\n# Origin Shield Topology:\n# Users (Global) -> [200+ Edge PoPs] -> [2 Regional Shield PoPs] -> [Origin S3/API]",
      "productionUseCase": "Video streaming platforms, news sites, and SaaS web apps offload 90–99% of static asset and media egress to Cloudflare, Fastly, or CloudFront, cutting origin bandwidth bills by an order of magnitude and absorbing volumetric DDoS attacks at the network edge.",
      "pitfalls": [
        "Caching a response containing user-specific `Set-Cookie` or personalized HTML with `Cache-Control: public` leaks private customer data across users.",
        "Deploying unversioned filenames like `/static/app.js` with long TTLs forces slow, race-prone global cache purges whenever you ship a hotfix.",
        "Setting `Vary: User-Agent` or including arbitrary query strings in the CDN cache key fragments the cache into millions of unique entries and collapses the cache hit ratio."
      ],
      "whenToUse": "Use a Pull CDN for static web assets, images, video chunks, and cacheable public API responses; use a Push CDN for large, low-churn files (software installers, datasets) that must be warm globally before launch.",
      "whenNotToUse": "Do not cache highly personalized, rapidly mutating, or sensitive authenticated API payloads at shared CDN edges unless strict per-user isolation or edge compute authorization is enforced.",
      "relatedTerms": [
        {
          "label": "DNS Resolution Hierarchy, Records & TTL Caching Trade-offs",
          "href": "#system-design-009",
          "relation": "Prerequisite"
        },
        {
          "label": "Object Storage (S3) vs. Block Storage vs. Network File Systems",
          "href": "#system-design-020",
          "relation": "Related"
        },
        {
          "label": "Global Traffic Routing: GeoDNS, Anycast BGP & Global Accelerators",
          "href": "#system-design-095",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 18,
      "id": "system-design-018",
      "term": "Single Points of Failure (SPOF) & Redundancy Models",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A Single Point of Failure (SPOF) is any single component—hardware, software, network link, database primary, DNS provider, or even a manual deployment step—whose failure brings down the entire system. Eliminating SPOFs requires redundancy: running backup components in Active-Passive (standby takes over on failure) or Active-Active (all replicas serve traffic simultaneously) topologies across isolated fault domains.",
      "underTheHood": "Redundancy is measured as N+1 (one spare beyond peak load), 2N (full mirrored capacity), or multi-AZ/multi-region isolation. In Active-Passive (warm or cold standby), a health checker detects primary failure and promotes the standby via floating IP, DNS update, or consensus election—yielding simpler consistency at the cost of failover time (RTO) and idle hardware. In Active-Active, every replica serves live traffic concurrently, giving instant failover and better hardware utilization, but requiring stateless design or conflict-free/replicated data synchronization. True SPOF elimination requires auditing every layer of the stack so an Active-Active compute tier does not secretly depend on a single NAT gateway, single Redis node, or single availability zone.",
      "exampleLabel": "Architecture",
      "example": "# Eliminating SPOFs Across Every Layer (Multi-AZ Active-Active + Active-Passive DB)\n                 [ Global DNS / Anycast Edge ]\n                 +-------------+-------------+\n                 |                           |\n         [ AZ-1 Load Balancer ]      [ AZ-2 Load Balancer ]\n                 |                           |\n         [ API Pods (Active) ]       [ API Pods (Active) ]   <- Active-Active (N+1)\n                 |                           |\n         +-------+---------------------------+-------+\n         |                                           |\n   [ DB Primary (AZ-1) ] ==Sync Repl==> [ DB Standby (AZ-2) ] <- Active-Passive\n   # Auto-failover promotes AZ-2 standby if AZ-1 loses power/network",
      "productionUseCase": "During architecture reviews, principal engineers perform a 'kill-any-box' walkthrough across the system diagram—tracing what happens if a load balancer, availability zone, primary database, or third-party auth provider fails—to uncover hidden SPOFs before launch.",
      "pitfalls": [
        "Maintaining a passive standby database or failover script that is never tested in drills almost always fails during a real outage due to config drift or stale backups.",
        "Provisioning an Active-Active cluster at 90% utilization per zone leaves zero headroom to absorb the surviving zone's traffic when one zone goes dark (failover overload).",
        "Eliminating server SPOFs while leaving a single shared NAT gateway, single Redis master, or single TLS certificate secret still leaves the whole platform vulnerable."
      ],
      "whenToUse": "Eliminate SPOFs across all critical-path layers (ingress, compute, cache, database, network) for any production service targeting 99.9% availability or higher.",
      "whenNotToUse": "Avoid expensive multi-region Active-Active redundancy for internal batch jobs or non-critical dev environments where automated single-AZ backup restoration satisfies recovery objectives.",
      "relatedTerms": [
        {
          "label": "Availability (\"Nines\") & Serial vs. Parallel Reliability Math",
          "href": "#system-design-005",
          "relation": "Prerequisite"
        },
        {
          "label": "Multi-Region Topologies: Active-Passive vs. Active-Active",
          "href": "#system-design-094",
          "relation": "Related"
        },
        {
          "label": "Cell-Based Architecture & Fault-Domain Blast Radius Containment",
          "href": "#system-design-092",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 19,
      "id": "system-design-019",
      "term": "Data Serialization Formats (JSON vs. Protobuf vs. Avro)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Serialization converts in-memory data structures (structs, objects, arrays) into a stream of bytes for network transmission or disk storage, and deserialization reconstructs them on the receiving side. Text formats like JSON prioritize human readability and universal tooling, while binary schema-driven formats like Protocol Buffers (Protobuf) and Apache Avro trade readability for dramatically smaller payloads, faster CPU parsing, and strict schema evolution rules.",
      "underTheHood": "JSON repeats field names as UTF-8 strings in every message and lacks native distinctions for integers vs. floats or binary bytes (requiring Base64), making it bulky and CPU-heavy to parse at high QPS. Protobuf compiles a `.proto` schema into generated code and encodes messages as compact tag-length-value (TLV) streams using numeric field tags (1, 2, 3) and variable-length integers (varints); fields can be safely added or deprecated without breaking older clients as long as tag numbers are never reused. Apache Avro omits even field tags from individual records—writing only raw values in schema order—and pairs messages with a Schema Registry ID (ideal for high-volume Kafka streams and analytical data lakes).",
      "exampleLabel": "Config",
      "example": "// Same OrderEvent Payload Across Three Formats\n// 1. JSON (~74 bytes, self-describing UTF-8 text)\n{\"order_id\": 982341, \"user_id\": 42, \"amount_cents\": 1999, \"currency\": \"USD\"}\n\n// 2. Protobuf Schema (~18 bytes on wire; numeric tags + varints)\nmessage OrderEvent {\n  int64  order_id     = 1; // Tag 1 -> never reuse this number if deleted!\n  int64  user_id      = 2;\n  int32  amount_cents = 3;\n  string currency     = 4;\n}\n\n// 3. Apache Avro (~14 bytes + 5-byte Schema Registry header; zero per-record tags)\n// Ideal for Kafka topics & Parquet/Iceberg pipelines with strict schema evolution",
      "productionUseCase": "High-throughput microservice fleets use Protobuf over gRPC to cut network bandwidth and JSON-parsing CPU by 50–80%, while data engineering teams pair Kafka with Avro and a Schema Registry to guarantee backward-compatible event streams across hundreds of downstream analytics consumers.",
      "pitfalls": [
        "Reusing a deleted Protobuf field number for a different data type silently corrupts deserialized messages for older services still in production.",
        "Using JSON for 64-bit integer IDs (like Snowflake IDs) sent to JavaScript browsers silently truncates numbers beyond 2^53 - 1 unless serialized as strings.",
        "Choosing a binary format like Protobuf or Avro for public developer APIs without JSON transcoding degrades developer ergonomics and debugging speed."
      ],
      "whenToUse": "Use JSON for public web APIs and config files; use Protobuf for strongly typed internal RPCs (gRPC) and mobile payloads; use Avro for high-volume event streaming (Kafka) and analytical storage with a Schema Registry.",
      "whenNotToUse": "Do not introduce Protobuf or Avro tooling overhead into low-QPS internal CRUD services where JSON serialization accounts for less than 1% of CPU and bandwidth.",
      "relatedTerms": [
        {
          "label": "REST vs. GraphQL vs. gRPC Protocol Trade-offs",
          "href": "#system-design-013",
          "relation": "Prerequisite"
        },
        {
          "label": "API Versioning & Backward/Forward Schema Compatibility",
          "href": "#system-design-026",
          "relation": "Related"
        },
        {
          "label": "Struct Tags & JSON Marshaling (encoding/json)",
          "href": "golang.html#golang-015",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 20,
      "id": "system-design-020",
      "term": "Object Storage (S3) vs. Block Storage vs. Network File Systems",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Cloud storage comes in three fundamental abstractions, each matching a different access pattern. Block storage (like AWS EBS) acts like a raw virtual hard drive attached to one server for ultra-fast, low-latency random reads and writes—ideal for databases. Network File Systems (like NFS or AWS EFS) expose a shared hierarchical folder tree that multiple servers can mount simultaneously. Object storage (like AWS S3 or GCS) stores immutable blobs addressed by a key over HTTP, offering virtually infinite capacity and extreme durability at the lowest cost.",
      "underTheHood": "Block storage splits data into fixed-size blocks (e.g., 4 KB) accessed directly by the OS kernel over NVMe/iSCSI, delivering sub-millisecond latency and high IOPS for in-place byte updates (like B-Tree database pages), but typically attaches to only a single compute instance at a time. Network File Systems implement POSIX file locking and directory metadata over RPC, enabling multi-node shared reads/writes at higher latency and cost than local block disks. Object storage eliminates POSIX directory locking and in-place mutations—updating a single byte requires re-uploading the entire object—which allows the storage system to erasure-code and replicate objects across multiple Availability Zones for 99.999999999% (11 nines) durability and massive parallel throughput via HTTP REST APIs.",
      "exampleLabel": "Architecture",
      "example": "# Cloud Storage Abstraction Comparison\n+----------------+--------------------+---------------------+----------------------+\n| Dimension      | Block (EBS / Disk) | File (NFS / EFS)    | Object (S3 / GCS)    |\n+----------------+--------------------+---------------------+----------------------+\n| Access API     | OS Block Device    | POSIX Paths (/mnt)  | HTTP REST (GET/PUT)  |\n| Latency        | Sub-millisecond    | Low milliseconds    | Tens of milliseconds |\n| In-Place Edit  | Yes (random 4KB)   | Yes (POSIX locks)   | No (immutable blob)  |\n| Multi-Attach   | Usually 1 VM       | Many VMs concurrently| Unlimited HTTP clients|\n| Best Workload  | SQL/NoSQL DBs, WAL | Shared CMS, ML jobs | Media, backups, lakes|\n+----------------+--------------------+---------------------+----------------------+",
      "productionUseCase": "A media platform runs PostgreSQL on provisioned-IOPS EBS block volumes for transactional metadata, stores petabytes of user-uploaded videos and database backups in S3 object storage fronted by a CDN, and avoids NFS on the hot request path.",
      "pitfalls": [
        "Storing user-uploaded images, PDFs, or videos as BLOB columns inside a relational database on expensive block storage bloats backups, ruins buffer-pool hit rates, and scales poorly.",
        "Attempting to run a high-write relational database (like PostgreSQL or SQLite) on top of a network file system (NFS/EFS) causes severe fsync latency and file-locking corruption risks.",
        "Treating S3 object storage like a low-latency POSIX filesystem via FUSE mounts triggers hidden HTTP LIST/PUT rate limits and unpredictable tail latency."
      ],
      "whenToUse": "Use block storage for databases, message brokers, and OS boot disks; use object storage for immutable media, static assets, backups, and data lakes; use network file systems only when legacy apps or shared ML workspaces strictly require multi-node POSIX directories.",
      "whenNotToUse": "Do not use object storage for sub-millisecond random in-place updates, and do not use block storage as a cheap long-term archive for petabytes of cold media files.",
      "relatedTerms": [
        {
          "label": "Content Delivery Networks (CDN: Push vs. Pull & Edge Caching)",
          "href": "#system-design-017",
          "relation": "Related"
        },
        {
          "label": "Write-Ahead Log (WAL) & Crash Recovery Mechanics",
          "href": "#system-design-061",
          "relation": "Related"
        },
        {
          "label": "Named Volumes (Docker-Managed Persistent Storage)",
          "href": "docker.html#docker-024",
          "relation": "Cross-Track"
        }
      ]
    }
  ]
};
