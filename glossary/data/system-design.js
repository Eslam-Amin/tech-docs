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
    }
  ]
};
