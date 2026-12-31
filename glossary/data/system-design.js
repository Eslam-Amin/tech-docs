window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS['system-design'] = {
  id: 'system-design',
  title: 'System Design',
  shortTitle: 'Systems',
  href: 'system-design.html',
  tagline: 'End-to-end distributed architecture from network protocols and storage engines to consensus, resilience, and global scale.',
  tiers: [
    {
      id: 'tier-1',
      number: 1,
      level: 'Foundations',
      title: 'Networking, Compute & Core Metrics',
      range: '#001–#020',
      summary: 'Master the fundamental vocabulary of distributed systems: latency distributions, availability math, transport protocols, API paradigms, and capacity estimation.',
      prerequisites: 'Basic familiarity with HTTP requests, web servers, and how a client talks to a backend over a network.',
      nextStep: 'Move to Tier 2 to layer load balancers, caches, and partitioned databases onto these networking primitives.',
      crossTrack: 'Connects directly to Golang HTTP servers and net/http connection pools, Node.js event-loop latency budgets, and Docker container port mapping.'
    },
    {
      id: 'tier-2',
      number: 2,
      level: 'Core Mechanics',
      title: 'Data Storage, Caching & Traffic Routing',
      range: '#021–#040',
      summary: 'Understand how traffic reaches the right node and how data is indexed, cached, replicated, and partitioned across relational, NoSQL, and object stores.',
      prerequisites: 'Solid grasp of Tier 1 metrics (p99 latency, throughput), stateless services, and TCP/HTTP fundamentals.',
      nextStep: 'Advance to Tier 3 to protect these stateful components with queues, backpressure, circuit breakers, and zero-downtime rollouts.',
      crossTrack: 'Pairs with Docker Compose multi-service topologies, Node.js Redis caching clients, and Golang database/sql connection pooling.'
    },
    {
      id: 'tier-3',
      number: 3,
      level: 'Production Patterns',
      title: 'Reliability, Async Messaging & API Resilience',
      range: '#041–#060',
      summary: 'Design systems that survive partial outages, traffic spikes, and continuous deployments using asynchronous brokers, idempotency, isolation, and observability.',
      prerequisites: 'Working knowledge of Tier 2 load balancing, caching, and database transactions.',
      nextStep: 'Dive into Tier 4 to understand the storage-engine internals and distributed failure modes hidden beneath these production patterns.',
      crossTrack: 'Maps directly to Go channels and context deadlines for backpressure, Node.js stream backpressure, Docker healthchecks/SIGTERM graceful shutdown, and Git-driven CI/CD canary rollouts.'
    },
    {
      id: 'tier-4',
      number: 4,
      level: 'Internals & Edge Cases',
      title: 'Storage Internals, Replication & Failure Modes',
      range: '#061–#080',
      summary: 'Inspect what happens inside storage engines and replicated clusters—WALs, LSM-trees, MVCC anomalies, quorums, split-brain, and metastable cascades.',
      prerequisites: 'Fluency with Tier 3 resilience patterns, asynchronous messaging, and ACID/BASE database models.',
      nextStep: 'Finish with Tier 5 to reason about formal consistency guarantees, consensus protocols, and multi-region global architectures.',
      crossTrack: 'Reinforces Golang concurrency primitives (fencing and lock contention), Node.js head-of-line blocking under single-threaded I/O, and Docker volume I/O amplification.'
    },
    {
      id: 'tier-5',
      number: 5,
      level: 'Scale & Distributed Trade-offs',
      title: 'Consensus, Geo-Distribution & Multi-Region Trade-offs',
      range: '#081–#100',
      summary: 'Evaluate fundamental distributed trade-offs—CAP/PACELC, Raft/Paxos consensus, CRDTs, cellular isolation, clock skew, and active-active multi-region topology.',
      prerequisites: 'Strong mastery of Tier 4 replication topologies, quorum math, and cascading failure dynamics.',
      nextStep: 'Apply all five tiers end-to-end by designing full architectures with explicit SLOs, failure-mode tables, and capacity budgets.',
      crossTrack: 'Integrates with Golang Raft/etcd implementations, Docker/Kubernetes multi-zone scheduling, and GitOps multi-region deployment pipelines.'
    }
  ],
  terms: [
    // =========================================================================
    // TIER 1: FOUNDATIONS (#001 - #020)
    // =========================================================================
    {
      index: 1,
      id: 'system-design-001',
      term: 'Latency',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The elapsed time from when a client sends a request to when it receives a response, composed of network propagation, serialization, queueing, and processing time. Unlike throughput, latency measures the speed of a single operation.',
      exampleLabel: 'Formula',
      example: 'Total Latency = DNS + TCP/TLS + Network RTT + Queue Wait + Service Compute\nExample (same region, pooled conn):\n  Network RTT (0.8 ms) + Queue (1.2 ms) + DB Query (6.5 ms) + App (1.5 ms) = 10.0 ms',
      pitfall: 'Optimizing compute time from 2 ms to 1 ms while ignoring a 40 ms cross-region network round-trip or an unindexed database call.'
    },
    {
      index: 2,
      id: 'system-design-002',
      term: 'Throughput',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The rate at which a system completes work over time, typically measured in requests per second (RPS), transactions per second (TPS), or bytes per second. High throughput can coexist with high latency when work is batched or queued.',
      exampleLabel: 'Formula',
      example: 'Throughput (RPS) = Active Workers / Avg Service Time (s)\nExample: 50 concurrent workers / 0.025 s per request = 2,000 RPS\nDaily Volume: 2,000 RPS * 86,400 s = 172.8M requests/day',
      pitfall: 'Reporting average throughput over 24 hours without sizing for peak-to-average ratios (commonly 3x to 10x during traffic bursts).'
    },
    {
      index: 3,
      id: 'system-design-003',
      term: 'Tail Latency (p95 / p99)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'High-percentile response times (such as p95, p99, or p99.9) that capture the slowest requests experienced by users. In fan-out microservice architectures, a single slow downstream call dominates overall request latency.',
      exampleLabel: 'Formula',
      example: 'Fan-out probability of hitting at least one p99 slow call across N parallel RPCs:\n  P(slow) = 1 - (0.99 ^ N)\n  N = 10 services  -> 9.6% of user requests are slow\n  N = 50 services  -> 39.5% of user requests are slow',
      pitfall: 'Monitoring only mean or median (p50) latency, which completely hides garbage-collection pauses, lock contention, and cache misses affecting your busiest users.'
    },
    {
      index: 4,
      id: 'system-design-004',
      term: 'Bandwidth vs. Throughput',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Bandwidth is the theoretical maximum data transfer capacity of a network link (e.g., 10 Gbps), whereas throughput is the actual sustained rate achieved after protocol overhead, packet loss, and congestion control. Goodput is even narrower: only application payload bytes excluding headers and retransmissions.',
      exampleLabel: 'Formula',
      example: 'Link Bandwidth : 10 Gbps (1,250 MB/s theoretical max)\nTCP Throughput : ~9.4 Gbps (after Ethernet/IP/TCP framing overhead)\nApp Goodput    : ~8.1 Gbps (after TLS records, JSON overhead, and retries)',
      pitfall: 'Assuming a 1 Gbps NIC can sustain 125 MB/s of application payload without accounting for TCP window limits, TLS framing, and noisy neighbors.'
    },
    {
      index: 5,
      id: 'system-design-005',
      term: 'Availability (Nines)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The percentage of time or requests a system successfully serves traffic, expressed as "nines" (e.g., 99.9% or 99.99%). Serial dependencies multiply availability downward, while redundant parallel components improve it.',
      exampleLabel: 'Formula',
      example: '99.9%   ("three nines") -> 8.76 hours downtime/year\n99.95%                  -> 4.38 hours downtime/year\n99.99%  ("four nines")  -> 52.6 minutes downtime/year\nSerial: A (99.9%) * B (99.9%) = 99.80% combined\nParallel: 1 - (1 - 0.99)^2    = 99.99% combined',
      pitfall: 'Promising 99.99% availability on a service that synchronously depends on a third-party API with a 99.9% SLA and no fallback.'
    },
    {
      index: 6,
      id: 'system-design-006',
      term: 'SLA, SLO, and SLI',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'An SLI (Service Level Indicator) is the measured metric (e.g., ratio of HTTP 2xx responses under 200 ms), an SLO (Service Level Objective) is the internal target for that metric, and an SLA (Service Level Agreement) is the external legal contract with financial remedies if breached. Error budgets equal 100% minus the SLO.',
      exampleLabel: 'Architecture',
      example: 'SLI: (successful_requests_under_250ms / total_valid_requests) * 100\nSLO: 99.9% over a rolling 30-day window (43.2 min error budget)\nSLA: 99.5% monthly uptime (credit issued if breached)\nPolicy: Freeze non-critical releases if > 50% error budget burns in 24h',
      pitfall: 'Setting the SLO equal to the SLA, leaving zero operational margin before contractual penalties trigger.'
    },
    {
      index: 7,
      id: 'system-design-007',
      term: 'Vertical vs. Horizontal Scaling',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Vertical scaling (scaling up) adds more CPU, RAM, or faster NVMe to a single machine, avoiding distributed coordination overhead. Horizontal scaling (scaling out) adds more machines behind a load balancer or partitioner to exceed single-node hardware ceilings and survive node failure.',
      exampleLabel: 'Architecture',
      example: 'Vertical   : 1x (8 vCPU, 32 GB)  --> 1x (64 vCPU, 256 GB)  [Simple, hard ceiling]\nHorizontal : 1x (8 vCPU, 32 GB)  --> 8x (8 vCPU, 32 GB)    [Resilient, needs LB/state mgmt]',
      pitfall: 'Prematurely sharding and distributing a workload horizontally when a single beefier vertical instance would handle 10x current traffic with zero distributed complexity.'
    },
    {
      index: 8,
      id: 'system-design-008',
      term: 'Stateless vs. Stateful Services',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Stateless services store no client session or durable data in local process memory, allowing any instance to handle any request and enabling trivial auto-scaling. Stateful services retain local durable or session state (databases, caches, WebSocket hubs) and require careful routing, replication, and draining.',
      exampleLabel: 'Architecture',
      example: 'Stateless API Tier : Client -> LB -> Any API Pod -> Shared Redis/Postgres\nStateful Data Tier : API Pod -> Shard Router -> Specific Primary Node (owns Partition K)',
      pitfall: 'Storing user sessions or uploaded temp files in local container memory/disk and then discovering random logouts after scaling past one replica.'
    },
    {
      index: 9,
      id: 'system-design-009',
      term: 'DNS Resolution & TTL',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'DNS translates human-readable domain names into IP addresses through recursive resolvers, root/TLD servers, and authoritative nameservers. The Time-To-Live (TTL) controls how long resolvers cache records, trading off lookup latency against failover speed.',
      exampleLabel: 'Architecture',
      example: 'Client -> Local Stub -> Recursive Resolver -> Root -> .com TLD -> Authoritative NS\nRecord: api.example.com  IN  A  203.0.113.10  TTL=60\nFailover Window >= Record TTL + Client/JVM/OS DNS Cache Duration',
      pitfall: 'Relying on DNS TTL=30s for instant failover while ignoring that ISP resolvers, browsers, and some runtime HTTP clients ignore low TTLs and cache IPs indefinitely.'
    },
    {
      index: 10,
      id: 'system-design-010',
      term: 'TCP Three-Way Handshake & Connection Pooling',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Establishing a new TCP connection requires a SYN, SYN-ACK, ACK exchange (1 RTT) plus TLS negotiation (1-2 RTTs) and starts with a small congestion window (slow start). Connection pooling reuses established sockets across requests to eliminate handshake latency and prevent ephemeral port exhaustion.',
      exampleLabel: 'HTTP',
      example: 'Without Pool: SYN -> SYN-ACK -> ACK -> TLS -> HTTP GET -> FIN  (~45 ms overhead)\nWith Pool   : Reuse idle keep-alive socket -> HTTP GET -> 200 OK (~1 ms overhead)\nHeader      : Connection: keep-alive',
      pitfall: 'Opening a new outbound TCP connection per incoming request under load, exhausting all ~28,000 ephemeral ports in TIME_WAIT state.'
    },
    {
      index: 11,
      id: 'system-design-011',
      term: 'TLS Termination & Mutual TLS (mTLS)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'TLS termination decrypts incoming HTTPS traffic at the edge load balancer or ingress proxy so backend nodes avoid asymmetric crypto overhead. Mutual TLS (mTLS) requires both client and server to present verified X.509 certificates, providing strong cryptographic identity for zero-trust service-to-service traffic.',
      exampleLabel: 'Architecture',
      example: 'TLS Termination: Client ==(HTTPS)==> Edge LB --(HTTP/mTLS)--> Backend Pod\nmTLS Handshake : Client presents Cert A <-> Server presents Cert B (both verified by CA)',
      pitfall: 'Letting internal mTLS certificates expire without automated rotation (e.g., SPIFFE/cert-manager), causing an instantaneous cluster-wide outage.'
    },
    {
      index: 12,
      id: 'system-design-012',
      term: 'HTTP/1.1 vs. HTTP/2 vs. HTTP/3 (QUIC)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'HTTP/1.1 processes one request at a time per TCP connection, forcing browsers to open 6+ parallel sockets. HTTP/2 multiplexes concurrent streams over a single TCP connection with header compression (HPACK), while HTTP/3 runs over UDP via QUIC to eliminate TCP-level head-of-line blocking and speed up handshakes.',
      exampleLabel: 'HTTP',
      example: 'HTTP/1.1: 6 TCP conns, text headers, app-level HoL blocking\nHTTP/2  : 1 TCP conn, binary frames, multiplexed streams (still TCP HoL on packet loss)\nHTTP/3  : UDP + QUIC, independent streams, 0-RTT/1-RTT TLS 1.3, connection migration',
      pitfall: 'Deploying HTTP/2 behind a single L4 load balancer without L7 awareness, pinning all multiplexed RPCs from a client to one backend instance.'
    },
    {
      index: 13,
      id: 'system-design-013',
      term: 'REST vs. gRPC vs. GraphQL',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'REST models resources over standard HTTP verbs and JSON, excelling at public APIs and HTTP caching. gRPC uses HTTP/2 and binary Protocol Buffers for strict contracts, low latency, and streaming between internal microservices, while GraphQL lets clients query exact nested fields to avoid over-fetching.',
      exampleLabel: 'HTTP',
      example: 'REST   : GET /v1/orders/42 -> 200 OK (JSON, cacheable via ETag/CDN)\ngRPC   : OrderService.GetOrder(OrderReq) -> OrderResp (Protobuf over HTTP/2)\nGraphQL: POST /graphql { order(id: 42) { status items { sku } } }',
      pitfall: 'Exposing GraphQL to untrusted clients without query depth limits and cost analysis, enabling a single deeply nested query to DoS the backend.'
    },
    {
      index: 14,
      id: 'system-design-014',
      term: 'WebSockets vs. Server-Sent Events (SSE)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'WebSockets upgrade an HTTP connection into a persistent, full-duplex binary/text channel ideal for chat, gaming, and collaborative editing. Server-Sent Events (SSE) stream unidirectional text updates from server to client over standard HTTP, with built-in reconnection and Last-Event-ID resumption.',
      exampleLabel: 'HTTP',
      example: 'WebSocket: GET /ws (Upgrade: websocket) -> 101 Switching Protocols [Bi-directional]\nSSE      : GET /events (Accept: text/event-stream) -> 200 OK\n           id: 1042\n           data: {"price": 194.20}',
      pitfall: 'Choosing WebSockets for one-way live dashboards or LLM token streaming when SSE works cleanly over HTTP/2, corporate proxies, and standard load balancers.'
    },
    {
      index: 15,
      id: 'system-design-015',
      term: 'Forward Proxy vs. Reverse Proxy',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A forward proxy sits in front of clients to mediate outbound internet access (filtering, caching, anonymizing egress IPs). A reverse proxy sits in front of backend servers to terminate TLS, route requests, cache responses, compress payloads, and shield origin topology from callers.',
      exampleLabel: 'Architecture',
      example: 'Forward Proxy: [Private Clients] -> Forward Proxy -> Internet (hides clients)\nReverse Proxy: Internet -> Reverse Proxy (Nginx/Envoy) -> [Backend Pool] (hides origins)',
      pitfall: 'Forgetting to configure trusted X-Forwarded-For / X-Forwarded-Proto headers on a reverse proxy, breaking client IP rate limiting and HTTPS redirect logic.'
    },
    {
      index: 16,
      id: 'system-design-016',
      term: 'API Gateway',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A specialized L7 reverse proxy acting as the single entry point for external API consumers, centralizing authentication, rate limiting, request routing, protocol translation, and telemetry. It keeps cross-cutting edge concerns out of individual domain microservices.',
      exampleLabel: 'Architecture',
      example: 'Client -> API Gateway [JWT Auth | Rate Limit | Route /orders/*] -> Order Service\n                      [Route /billing/*]                        -> Billing Service',
      pitfall: 'Stuffing complex domain business logic and multi-service orchestration into the API Gateway, turning it into a fragile monolith and deployment bottleneck.'
    },
    {
      index: 17,
      id: 'system-design-017',
      term: 'Content Delivery Network (CDN)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A globally distributed network of edge Points of Presence (PoPs) that cache static assets and cacheable API responses close to end users. CDNs slash propagation latency, absorb volumetric DDoS traffic, and offload 80-99% of read bandwidth from origin servers.',
      exampleLabel: 'HTTP',
      example: 'Response Headers from Origin:\n  Cache-Control: public, max-age=300, stale-while-revalidate=60\n  ETag: "v42-9f8a1c"\nEdge PoP Hit: 12 ms (Origin untouched) | Miss: PoP -> Origin Shield -> Origin',
      pitfall: 'Caching responses containing Set-Cookie or user-specific Authorization data at the CDN edge, leaking one user\'s private payload to another.'
    },
    {
      index: 18,
      id: 'system-design-018',
      term: 'Little\'s Law & Queueing Basics',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Little\'s Law states that in a stable system, the average number of items in the system (L) equals the arrival rate (lambda) multiplied by the average time spent in the system (W). As utilization approaches 100%, queueing delay grows non-linearly toward infinity.',
      exampleLabel: 'Formula',
      example: 'L = lambda * W\nExample: 500 req/s * 0.04 s avg latency = 20 concurrent in-flight requests\nM/M/1 Queue Wait ~ rho / (1 - rho):\n  At 50% util -> 1x wait | At 80% util -> 4x wait | At 95% util -> 19x wait',
      pitfall: 'Running CPU- or I/O-bound services at 90%+ steady-state utilization and being surprised when a tiny 10% traffic bump causes 10x latency spikes.'
    },
    {
      index: 19,
      id: 'system-design-019',
      term: 'Back-of-the-Envelope Capacity Estimation',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Rapid order-of-magnitude math used during design to bound QPS, storage growth, memory footprint, and network bandwidth before writing code. The goal is identifying the binding constraint (CPU, RAM, disk IOPS, or NIC) rather than exact precision.',
      exampleLabel: 'Formula',
      example: '10M DAU * 20 reads/day = 200M reads/day\nAvg QPS  : 200M / 86,400 (~10^5) ~= 2,300 QPS\nPeak QPS : 2,300 * 3x ~= 7,000 QPS\nStorage  : 1M writes/day * 2 KB * 365 days * 3 replicas ~= 2.2 TB/year',
      pitfall: 'Forgetting to multiply raw data size by replication factor (3x), index overhead (1.5x-2x), and backup retention when estimating storage costs.'
    },
    {
      index: 20,
      id: 'system-design-020',
      term: 'Single Point of Failure (SPOF)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Any component—hardware, software, network path, DNS provider, or human operational step—whose failure halts the entire system. Eliminating SPOFs requires redundancy across independent failure domains (power, racks, Availability Zones, or regions).',
      exampleLabel: 'Architecture',
      example: 'SPOF    : [3x App Servers] -> [1x NAT Gateway in AZ-a] -> Payment API\nFixed   : [App AZ-a -> NAT AZ-a] + [App AZ-b -> NAT AZ-b] (per-AZ isolation)',
      pitfall: 'Deploying redundant application pods across three Availability Zones while routing all their egress through a single NAT gateway or single primary database without failover.'
    },

    // =========================================================================
    // TIER 2: CORE MECHANICS (#021 - #040)
    // =========================================================================
  ]
};
