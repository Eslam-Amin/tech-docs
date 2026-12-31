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
    {
      index: 21,
      id: 'system-design-021',
      term: 'L4 vs. L7 Load Balancing',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Layer 4 (L4) load balancers route TCP/UDP packets using only IP addresses and ports without inspecting payloads, offering ultra-high throughput and low latency. Layer 7 (L7) load balancers terminate HTTP/gRPC and inspect headers, paths, and cookies to enable content-based routing, retries, and WAF rules.',
      exampleLabel: 'Architecture',
      example: 'L4 (NLB/IPVS) : Inspects Src/Dst IP:Port -> forwards TCP stream blindly\nL7 (ALB/Envoy): Parses HTTP/2 -> /api/v2/* -> Pool A | /static/* -> Pool B',
      pitfall: 'Using an L4 load balancer for long-lived gRPC/HTTP2 connections, which balances connections rather than requests and leaves newly scaled pods idle.'
    },
    {
      index: 22,
      id: 'system-design-022',
      term: 'Load Balancing Algorithms (Round Robin, Least Connections, EWMA)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Round Robin distributes requests sequentially and works best for uniform workloads; Least Connections favors nodes with fewer active requests; Peak EWMA (Exponentially Weighted Moving Average) routes away from nodes exhibiting rising latency. Power-of-Two-Choices (P2C) picks the better of two random nodes to avoid herd effects.',
      exampleLabel: 'Architecture',
      example: 'P2C + Least-Loaded:\n  Pick 2 random healthy backends: Node B (4 in-flight), Node E (19 in-flight)\n  Route request to Node B (O(1) decision, avoids global state lock)',
      pitfall: 'Using plain Round Robin when requests have wildly different execution costs or heterogeneous hardware, overloading slower instances until they time out.'
    },
    {
      index: 23,
      id: 'system-design-023',
      term: 'Consistent Hashing & Virtual Nodes',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Consistent hashing maps both keys and nodes onto a circular hash ring so adding or removing a node remaps only ~K/N keys instead of nearly all keys as in hash(key) % N. Virtual nodes (vnodes) assign each physical server many positions on the ring to smooth out load variance.',
      exampleLabel: 'Formula',
      example: 'Modulo Hashing     : node = hash(key) % N   (N -> N+1 remaps ~80-90% of keys)\nConsistent Hashing : walk clockwise from hash(key) to first vnode\n  Adding 1 node to N nodes remaps only 1/(N+1) of the keyspace',
      pitfall: 'Using consistent hashing without virtual nodes (e.g., 100-200 vnodes per server), resulting in severely skewed key ranges where one node gets 3x the traffic.'
    },
    {
      index: 24,
      id: 'system-design-024',
      term: 'Relational (SQL) vs. Non-Relational (NoSQL) Storage',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Relational databases enforce schemas, foreign keys, complex joins, and strong ACID transactions over structured tables. NoSQL stores (key-value, document, wide-column, graph) relax relational constraints to optimize for specific access patterns, horizontal sharding, or flexible schemas.',
      exampleLabel: 'Architecture',
      example: 'SQL (Postgres)      : Normalized tables, ad-hoc JOINs, multi-row ACID\nKey-Value (DynamoDB): PartitionKey + SortKey -> predictable single-digit ms at petabyte scale\nDocument (MongoDB)  : Nested aggregates co-located to avoid cross-table joins',
      pitfall: 'Choosing NoSQL "for scale" when the domain has highly relational queries, then reinventing slow, buggy application-side joins and transactions.'
    },
    {
      index: 25,
      id: 'system-design-025',
      term: 'ACID Transactions',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'ACID guarantees Atomicity (all-or-nothing execution), Consistency (invariants preserved), Isolation (concurrent transactions do not corrupt each other), and Durability (committed writes survive crashes). These properties make financial ledgers, inventory, and state transitions safe to reason about.',
      exampleLabel: 'SQL',
      example: 'BEGIN;\n  UPDATE accounts SET balance = balance - 100 WHERE id = 1 AND balance >= 100;\n  UPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT; -- Both rows update durably or neither does',
      pitfall: 'Assuming "ACID" implies Serializable isolation—most SQL databases default to Read Committed or Repeatable Read, which still allow subtle concurrency anomalies.'
    },
    {
      index: 26,
      id: 'system-design-026',
      term: 'BASE & Eventual Consistency',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'BASE (Basically Available, Soft state, Eventual consistency) prioritizes high write availability and low latency over immediate global agreement across replicas. Given no new updates, all replicas eventually converge to the same state.',
      exampleLabel: 'Architecture',
      example: 'Write -> Primary/Quorum (ACK in 5 ms)\nAsync Replication -> Replica B (converges in 40 ms)\nRead on Replica B at t=10 ms -> stale value | Read at t=50 ms -> latest value',
      pitfall: 'Applying eventual consistency to invariant-sensitive flows like seat booking or double-spend prevention, where stale reads cause permanent business corruption.'
    },
    {
      index: 27,
      id: 'system-design-027',
      term: 'Database Indexing (B-Tree & Composite Indexes)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A B-Tree index maintains sorted keys in a balanced tree so lookups and range scans execute in O(log N) page reads instead of O(N) full table scans. Composite indexes follow the leftmost-prefix rule, meaning an index on (a, b, c) accelerates queries on (a), (a, b), and (a, b, c), but not (b, c) alone.',
      exampleLabel: 'SQL',
      example: 'CREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);\n-- Fast index range scan:\nSELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;\n-- Cannot use index effectively:\nSELECT * FROM orders WHERE created_at > NOW() - INTERVAL \'1 day\';',
      pitfall: 'Adding indexes on every column, which bloats RAM/disk and slows every INSERT and UPDATE because every index must be maintained on write.'
    },
    {
      index: 28,
      id: 'system-design-028',
      term: 'Read Replicas & Replication Lag',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Read replicas asynchronously copy the primary database\'s change stream to scale read-heavy workloads and isolate analytics queries. Because replication is asynchronous, replicas trail the primary by milliseconds to seconds (replication lag).',
      exampleLabel: 'Architecture',
      example: 'Writes -> Primary DB --(WAL/Binlog stream, lag=150ms)--> Read Replica 1, 2\nReads  -> Read Replica Pool\nFix Read-Your-Writes: Route user\'s reads to Primary for 2s after they write',
      pitfall: 'Redirecting a user immediately after a profile update to a read replica, making them think their save failed when they see stale data.'
    },
    {
      index: 29,
      id: 'system-design-029',
      term: 'Database Sharding (Horizontal Partitioning)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Sharding splits a large logical table across multiple independent database instances by a shard key (e.g., tenant_id or user_id) to scale write throughput and storage beyond a single machine. Once sharded, cross-shard joins and multi-shard transactions become expensive or unsupported.',
      exampleLabel: 'Architecture',
      example: 'Shard Key = tenant_id\nShard 0: hash(tenant_id) in [0..33%]   -> DB Cluster 0\nShard 1: hash(tenant_id) in [34..66%]  -> DB Cluster 1\nShard 2: hash(tenant_id) in [67..100%] -> DB Cluster 2',
      pitfall: 'Choosing a monotonically increasing shard key like created_at or auto-increment ID, which funnels 100% of current writes onto a single hot shard.'
    },
    {
      index: 30,
      id: 'system-design-030',
      term: 'Vertical Partitioning & Functional Decomposition',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Vertical partitioning splits tables by column (e.g., separating hot metadata from large blob columns) or splits a monolithic database by business domain into separate service databases. It reduces buffer-pool churn and unlocks independent scaling before resorting to horizontal sharding.',
      exampleLabel: 'SQL',
      example: '-- Before: users (id, email, status, bio_text, avatar_blob)\n-- After vertical split:\nusers_core (id, email, status)          -- Fits cleanly in RAM\nusers_profile (user_id, bio_text, ...)  -- Loaded only on profile page',
      pitfall: 'Splitting tables across domain databases while keeping hidden cross-database foreign-key expectations, creating orphaned records on partial failure.'
    },
    {
      index: 31,
      id: 'system-design-031',
      term: 'Denormalization vs. Normalization',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Normalization eliminates redundant data across tables to ensure write integrity and a single source of truth. Denormalization intentionally duplicates data (such as storing author_name on a post) to eliminate expensive runtime joins on read-heavy hot paths.',
      exampleLabel: 'SQL',
      example: '-- Normalized: JOIN posts + users + comment_counts on every feed load\n-- Denormalized:\nposts (id, author_id, author_name, body, comment_count)\n-- Fast 1-row read, but author rename requires async fan-out update',
      pitfall: 'Denormalizing without a clear update/reconciliation strategy, leaving stale duplicated fields permanently out of sync across tables.'
    },
    {
      index: 32,
      id: 'system-design-032',
      term: 'Cache-Aside (Lazy Loading)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'The application checks the cache first; on a miss, it queries the database, writes the result into the cache with a TTL, and returns it. On writes, the application updates the database and invalidates (deletes) the cache entry so subsequent reads reload fresh data.',
      exampleLabel: 'Architecture',
      example: 'Read : App -> Redis.GET(k) -> [MISS] -> DB.SELECT -> Redis.SETEX(k, 300s, v)\nWrite: App -> DB.UPDATE(k, v2) -> Redis.DEL(k)\n(Deleting on write avoids race conditions better than updating cache directly)',
      pitfall: 'Updating the cache before the database commits—if the DB transaction rolls back, the cache serves phantom data until TTL expiry.'
    },
    {
      index: 33,
      id: 'system-design-033',
      term: 'Write-Through vs. Write-Back Caching',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Write-through writes synchronously to both cache and backing store before acknowledging the client, keeping cache warm at the cost of higher write latency. Write-back (write-behind) acknowledges immediately after writing to cache and flushes asynchronously to the database, boosting write throughput at the risk of data loss on cache crash.',
      exampleLabel: 'Architecture',
      example: 'Write-Through: App -> Cache -> (sync) DB -> ACK   [Strong durability, slower write]\nWrite-Back   : App -> Cache -> ACK -> (async batch) DB [Fast write, loss risk]',
      pitfall: 'Using write-back caching for financial or order state without durable replicated write-ahead logging in the cache tier.'
    },
    {
      index: 34,
      id: 'system-design-034',
      term: 'Cache Eviction Policies (LRU, LFU, TinyLFU)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'When a cache reaches its memory limit, eviction policies decide which keys to drop: LRU (Least Recently Used) evicts oldest-accessed items, LFU (Least Frequently Used) evicts rarely accessed items, and W-TinyLFU combines recency and frequency sketches for high hit ratios under skewed workloads.',
      exampleLabel: 'Architecture',
      example: 'LRU     : Good for temporal locality; vulnerable to one-time full-scan pollution\nLFU     : Keeps hot keys; slow to adapt when old popular keys go cold\nTinyLFU : Admission filter + segmented LRU (used in Caffeine/modern caches)',
      pitfall: 'Running Redis with maxmemory-policy=noeviction for a pure cache, causing write errors across the application the moment memory fills.'
    },
    {
      index: 35,
      id: 'system-design-035',
      term: 'Cache Stampede (Thundering Herd)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A failure mode where a hot cache key expires and hundreds of concurrent requests simultaneously miss the cache, hammering the backing database with identical expensive queries. Mitigations include single-flight request coalescing, mutex locks, probabilistic early expiration, and TTL jitter.',
      exampleLabel: 'Architecture',
      example: 'Problem : Key "homepage" expires -> 500 pods miss -> 500 heavy SQL queries -> DB OOM\nSolution: Singleflight per key (1 request recomputes, 499 wait) + TTL jitter (300s +/- 30s)',
      pitfall: 'Assigning identical fixed TTLs to bulk-warmed cache keys, causing thousands of keys to expire in the exact same second.'
    },
    {
      index: 36,
      id: 'system-design-036',
      term: 'Object Storage vs. Block Storage vs. File Storage',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Block storage (EBS, NVMe) exposes raw fixed-size blocks attached to one host for low-latency databases. File storage (NFS, EFS) provides a shared POSIX directory hierarchy across hosts, while Object storage (S3, GCS) stores immutable blobs via HTTP with massive durability and cheap petabyte scale.',
      exampleLabel: 'Architecture',
      example: 'Block (EBS) : Postgres data dir (sub-ms IOPS, single-node attach)\nFile  (EFS) : Shared CMS assets / ML checkpoints (POSIX mount across pods)\nObject (S3) : User uploads, Parquet data lake, backups (HTTP PUT/GET, 11 nines)',
      pitfall: 'Storing large user images, PDFs, or videos as BYTEA/BLOB columns inside a relational database instead of storing them in object storage with a URL reference.'
    },
    {
      index: 37,
      id: 'system-design-037',
      term: 'Time-Series Databases (TSDB)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Databases purpose-built for append-heavy, timestamp-indexed measurements (metrics, IoT telemetry, financial ticks) using delta-of-delta compression, time-partitioned chunks, and automatic retention downsampling. They handle millions of writes per second that would crush general-purpose B-Tree tables.',
      exampleLabel: 'Architecture',
      example: 'Metric Point: http_req_duration_ms{service="checkout",status="200"} 42.3 @ 1735689600\nRetention   : Raw 10s resolution (7d) -> 1m rollup (30d) -> 1h rollup (1y)',
      pitfall: 'Putting unbounded high-cardinality values like user_id or request_id into TSDB metric labels, causing index cardinality explosion and OOM crashes.'
    },
    {
      index: 38,
      id: 'system-design-038',
      term: 'Full-Text Search & Inverted Index',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'An inverted index maps every normalized token (word stem) to the posting list of document IDs and positions containing it, enabling millisecond full-text search, phrase matching, and relevance scoring (BM25). Search engines like Elasticsearch and OpenSearch maintain distributed inverted indexes across shards.',
      exampleLabel: 'Architecture',
      example: 'Tokenization: "Distributed Systems" -> ["distribut", "system"]\nInverted Index:\n  "distribut" -> [doc_12 (pos 1), doc_89 (pos 4)]\n  "system"    -> [doc_12 (pos 2), doc_44 (pos 1)]',
      pitfall: 'Using a search engine like Elasticsearch as your primary system of record—search indexes are eventually consistent, expensive to reindex, and not ACID.'
    },
    {
      index: 39,
      id: 'system-design-039',
      term: 'Connection Pool Sizing & Multiplexing',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Databases allocate significant memory and context-switching overhead per client connection, so applications maintain small bounded pools—or route through a server-side multiplexer like PgBouncer in transaction-pooling mode. Optimal database concurrency is far lower than most engineers assume.',
      exampleLabel: 'Formula',
      example: 'Rule of thumb (PostgreSQL): active_conns ~= (CPU_cores * 2) + effective_spindle_count\nFleet math: 40 app pods * 25 pool size = 1,000 DB connections (too high!)\nFix       : 40 app pods -> PgBouncer (transaction pool) -> 60 real DB connections',
      pitfall: 'Scaling application pods from 10 to 100 without reducing per-pod DB pool size, instantly hitting max_connections and crashing the database.'
    },
    {
      index: 40,
      id: 'system-design-040',
      term: 'Materialized Views & Precomputation',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Materialized views persist the result of expensive aggregations or multi-table joins on disk so reads execute in O(1) instead of recomputing on every request. They shift work from read time to write or scheduled-refresh time, trading data freshness for predictable latency.',
      exampleLabel: 'SQL',
      example: 'CREATE MATERIALIZED VIEW daily_revenue AS\n  SELECT date_trunc(\'day\', created_at) AS day, SUM(amount_cents) AS total\n  FROM orders WHERE status = \'PAID\' GROUP BY 1;\nREFRESH MATERIALIZED VIEW CONCURRENTLY daily_revenue;',
      pitfall: 'Running REFRESH MATERIALIZED VIEW without CONCURRENTLY in PostgreSQL, which takes an AccessExclusiveLock and blocks all readers until the refresh finishes.'
    },

    // =========================================================================
    // TIER 3: PRODUCTION PATTERNS (#041 - #060)
    // =========================================================================
    {
      index: 41,
      id: 'system-design-041',
      term: 'Message Queue vs. Event Log (Pub/Sub)',
      tier: 3,
      difficulty: 'Production',
      definition: 'A traditional message queue (SQS, RabbitMQ) routes each task to one competing worker and deletes it upon acknowledgment. A distributed event log (Kafka, Pulsar) appends immutable events to partitioned logs retained for days, allowing multiple independent consumer groups to read and replay history at their own offsets.',
      exampleLabel: 'Architecture',
      example: 'Queue (SQS)  : Producer -> [Job Queue] -> 1 of N Workers (deleted after ACK)\nLog   (Kafka): Producer -> [Topic Partition] -> Group A (offset 910, Billing)\n                                             -> Group B (offset 420, Analytics)',
      pitfall: 'Using Kafka as a per-message arbitrary-delay job queue with selective deletion, or using SQS when you need multi-consumer replayable event streams.'
    },
    {
      index: 42,
      id: 'system-design-042',
      term: 'Delivery Guarantees (At-Most-Once, At-Least-Once, Exactly-Once)',
      tier: 3,
      difficulty: 'Production',
      definition: 'At-most-once delivers zero or one time (fire-and-forget, possible loss); at-least-once retries until acknowledged (no loss, possible duplicates). True end-to-end "exactly-once" across arbitrary external side effects is impossible over unreliable networks—in practice, systems achieve effectively-once semantics by pairing at-least-once delivery with idempotent consumers.',
      exampleLabel: 'Architecture',
      example: 'At-Most-Once   : ACK before processing -> crash loses message\nAt-Least-Once  : Process then ACK      -> crash before ACK redelivers duplicate\nEffectively-Once = At-Least-Once Delivery + Idempotent Consumer Deduplication',
      pitfall: 'Trusting a broker\'s "exactly-once" marketing flag without making downstream HTTP calls and database writes idempotent.'
    },
    {
      index: 43,
      id: 'system-design-043',
      term: 'Idempotency & Idempotency Keys',
      tier: 3,
      difficulty: 'Production',
      definition: 'An operation is idempotent if executing it multiple times produces the same final state as executing it once. For non-idempotent mutations like charging a card, clients send a unique Idempotency-Key header that the server stores atomically with the operation result to safely replay cached responses on retry.',
      exampleLabel: 'HTTP',
      example: 'POST /v1/charges\nIdempotency-Key: ord_98234_attempt_1\n\nServer: INSERT INTO idempotency_keys (key, status) ... ON CONFLICT DO NOTHING\nIf duplicate key -> return stored 200 response without charging again',
      pitfall: 'Storing idempotency keys only in an in-memory cache (Redis) without atomic DB coordination, allowing duplicate charges if the cache evicts or fails over.'
    },
    {
      index: 44,
      id: 'system-design-044',
      term: 'Dead-Letter Queue (DLQ) & Poison Pills',
      tier: 3,
      difficulty: 'Production',
      definition: 'A poison pill is a malformed or unprocessable message that repeatedly crashes consumers and blocks partition progress. A Dead-Letter Queue (DLQ) isolates messages that exceed a maximum retry count so healthy traffic keeps flowing while engineers inspect, fix, and replay failed payloads.',
      exampleLabel: 'Architecture',
      example: 'Main Queue -> Worker (fails 5x on bad JSON) -> Move to Orders-DLQ\nAlert fires on DLQ depth > 0 -> Fix bug -> Replay DLQ back to Main Queue',
      pitfall: 'Routing failed messages to a DLQ with no monitoring alerts and no replay tooling, turning the DLQ into a silent data graveyard.'
    },
    {
      index: 45,
      id: 'system-design-045',
      term: 'Backpressure & Load Shedding',
      tier: 3,
      difficulty: 'Production',
      definition: 'Backpressure propagates congestion signals upstream so producers slow down to match consumer capacity (e.g., bounded queues, TCP flow control, HTTP 429). When callers cannot slow down, load shedding intentionally drops low-priority or excess requests early (returning 503) to preserve low latency for admitted traffic.',
      exampleLabel: 'Architecture',
      example: 'Bounded Queue (cap=100) full -> Shed low-priority traffic immediately (503)\nLIFO / CoDel queue: Drop requests already waiting longer than client timeout\nResult: 80% of users get 20 ms responses instead of 100% timing out at 30 s',
      pitfall: 'Using unbounded in-memory queues between producers and consumers, which hides overload until the process crashes with Out-Of-Memory and drops all buffered work.'
    },
    {
      index: 46,
      id: 'system-design-046',
      term: 'Rate Limiting Algorithms (Token Bucket, Leaky Bucket, Sliding Window)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Rate limiters protect APIs from abuse and overload by capping request rates per client, key, or endpoint. Token Bucket allows controlled bursts up to bucket capacity; Leaky Bucket smooths traffic to a constant outflow; Sliding Window Log/Counter avoids boundary burst spikes seen in Fixed Window counters.',
      exampleLabel: 'HTTP',
      example: 'Token Bucket: capacity=100, refill=10 tokens/sec (allows 100-req burst)\nExceeded Response:\n  HTTP/1.1 429 Too Many Requests\n  Retry-After: 2\n  X-RateLimit-Remaining: 0',
      pitfall: 'Using a Fixed Window counter (e.g., 100 req/min) where a client sends 100 requests at 00:59 and 100 at 01:00, inflicting 2x burst load in 2 seconds.'
    },
    {
      index: 47,
      id: 'system-design-047',
      term: 'Circuit Breaker Pattern',
      tier: 3,
      difficulty: 'Production',
      definition: 'A stateful proxy around remote calls that transitions from Closed (normal) to Open (fail fast) when downstream error rates or timeouts exceed a threshold. After a cooldown period, it enters Half-Open state to send probe requests and closes again only if the dependency has recovered.',
      exampleLabel: 'Architecture',
      example: 'CLOSED --(error rate > 50% over 20 reqs)--> OPEN (fast-fail 503 for 30s)\nOPEN   --(cooldown elapsed)---------------> HALF-OPEN (allow 3 probes)\nHALF-OPEN --(probes succeed)--> CLOSED | (probe fails) --> OPEN',
      pitfall: 'Setting circuit breaker thresholds too sensitive on low-traffic endpoints, where 2 transient errors trip the breaker and cause a self-inflicted 30-second outage.'
    },
    {
      index: 48,
      id: 'system-design-048',
      term: 'Retries with Exponential Backoff & Jitter',
      tier: 3,
      difficulty: 'Production',
      definition: 'When transient errors occur (network blips, HTTP 503), clients retry with exponentially increasing delays (e.g., 100ms, 200ms, 400ms) capped at a maximum wait. Adding random jitter desynchronizes retries across thousands of clients so they do not slam a recovering server in synchronized waves.',
      exampleLabel: 'Formula',
      example: 'Full Jitter Formula:\n  cap = 10_000 ms, base = 100 ms\n  sleep = random(0, min(cap, base * 2^attempt))\nRetry ONLY idempotent operations and transient errors (429, 502, 503, 504)',
      pitfall: 'Retrying non-idempotent POST requests without idempotency keys, or retrying HTTP 400/401/404 client errors that will never succeed.'
    },
    {
      index: 49,
      id: 'system-design-049',
      term: 'Bulkhead Isolation',
      tier: 3,
      difficulty: 'Production',
      definition: 'Named after watertight ship compartments, bulkheads partition resources—thread pools, connection pools, queues, or compute clusters—by dependency or tenant. If one slow downstream API exhausts its dedicated pool, unrelated endpoints continue serving normally.',
      exampleLabel: 'Architecture',
      example: 'Shared Pool (Bad) : 100 threads -> Slow Recommendations API takes all 100 -> Checkout dies\nBulkhead (Good)   : Pool A (60 threads -> Checkout) | Pool B (20 threads -> Recs)\n                    Recs hangs -> Pool B saturates -> Checkout unaffected',
      pitfall: 'Isolating thread pools per dependency while still sharing a single global database connection pool or CPU-starved container.'
    },
    {
      index: 50,
      id: 'system-design-050',
      term: 'Timeouts & Deadline Propagation',
      tier: 3,
      difficulty: 'Production',
      definition: 'Every network call must enforce connect and read timeouts so stalled dependencies cannot hold resources forever. Deadline propagation passes the caller\'s remaining time budget (e.g., gRPC-Timeout) down the call chain so downstream services abort work the user has already abandoned.',
      exampleLabel: 'Architecture',
      example: 'Edge Budget: 500 ms remaining\n  -> Service A spends 120 ms -> forwards deadline 380 ms to Service B\n  -> Service B spends 400 ms -> deadline expired -> skips calling Service C',
      pitfall: 'Setting downstream timeouts longer than upstream timeouts (e.g., Gateway=2s, Service=10s), wasting compute finishing requests the gateway already failed.'
    },
    {
      index: 51,
      id: 'system-design-051',
      term: 'Health Checks (Liveness, Readiness, Startup Probes)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Orchestrators use startup probes to wait for slow initialization, readiness probes to decide whether a pod should receive load-balancer traffic, and liveness probes to restart deadlocked processes. Separating liveness from readiness prevents cascading restarts during dependency blips.',
      exampleLabel: 'HTTP',
      example: 'GET /healthz/live  -> 200 OK (process event loop alive; NO DB checks!)\nGET /healthz/ready -> 200 OK (caches warm, DB pool reachable, not draining)\nFailed readiness   -> removed from LB | Failed liveness -> container restarted',
      pitfall: 'Checking external database or third-party API health inside a liveness probe—a brief DB hiccup causes Kubernetes to kill and restart your entire fleet simultaneously.'
    },
    {
      index: 52,
      id: 'system-design-052',
      term: 'Graceful Shutdown & Connection Draining',
      tier: 3,
      difficulty: 'Production',
      definition: 'During deploys or scale-down, an instance receives SIGTERM, marks itself unready so the load balancer stops sending new traffic, waits for in-flight requests to complete within a grace period, flushes buffers/pools, and exits cleanly. Connection draining prevents 502 Bad Gateway spikes on every release.',
      exampleLabel: 'Architecture',
      example: 't=0s : SIGTERM received -> /ready returns 503\nt=5s : LB finishes deregistering endpoint (propagates across proxies)\nt=12s: All in-flight HTTP requests finish -> close DB pools -> exit(0)',
      pitfall: 'Closing the HTTP listener the instant SIGTERM arrives before the load balancer has finished removing the pod from its target group, causing race-condition 502s.'
    },
    {
      index: 53,
      id: 'system-design-053',
      term: 'Transactional Outbox Pattern',
      tier: 3,
      difficulty: 'Production',
      definition: 'Solves the dual-write problem between a database and a message broker by inserting domain state changes and an outbox event row inside the same local ACID transaction. A background relay (or CDC connector) then reads the outbox table and publishes events to the broker with at-least-once guarantees.',
      exampleLabel: 'SQL',
      example: 'BEGIN;\n  INSERT INTO orders (id, status) VALUES (901, \'CREATED\');\n  INSERT INTO outbox (event_type, payload) VALUES (\'OrderCreated\', \'{"id":901}\');\nCOMMIT;\n-- Relay worker polls outbox -> publishes to Kafka -> marks sent',
      pitfall: 'Writing to Postgres and then calling Kafka.publish() directly in application code—if the process crashes between the two calls, the event is lost forever.'
    },
    {
      index: 54,
      id: 'system-design-054',
      term: 'Change Data Capture (CDC)',
      tier: 3,
      difficulty: 'Production',
      definition: 'CDC streams row-level inserts, updates, and deletes directly from a database\'s transaction log (Postgres WAL, MySQL binlog) into an event bus like Kafka via connectors such as Debezium. It decouples search indexes, caches, and data warehouses from application write paths with minimal DB overhead.',
      exampleLabel: 'Architecture',
      example: 'App -> Primary DB (WAL) -> Debezium CDC -> Kafka Topic -> Search Indexer\n                                                       -> Cache Invalidator\n                                                       -> Warehouse Loader',
      pitfall: 'Exposing raw internal database table schemas as public CDC events, tightly coupling downstream consumers to every internal column rename or migration.'
    },
    {
      index: 55,
      id: 'system-design-055',
      term: 'Saga Pattern (Orchestration vs. Choreography)',
      tier: 3,
      difficulty: 'Production',
      definition: 'A Saga coordinates a multi-service business workflow as a sequence of local ACID transactions where each step publishes an event or responds to a central orchestrator. If a later step fails, the saga executes compensating transactions to semantically undo prior steps rather than holding distributed locks.',
      exampleLabel: 'Architecture',
      example: 'Happy Path : Reserve Inventory -> Charge Card -> Confirm Shipment\nFailure    : Charge Card FAILS -> Compensate: Release Inventory -> Mark Order Failed\nOrchestration: Central state machine | Choreography: Services react to events',
      pitfall: 'Assuming compensating transactions can always cleanly "undo" reality (e.g., an already-sent email or settled wire transfer) and forgetting isolation anomalies (dirty reads) mid-saga.'
    },
    {
      index: 56,
      id: 'system-design-056',
      term: 'CQRS (Command Query Responsibility Segregation)',
      tier: 3,
      difficulty: 'Production',
      definition: 'CQRS separates the write model (optimized for validation, invariants, and normalized transactions) from one or more read models (denormalized projections optimized for fast queries). Updates flow asynchronously from the write store to read projections via events or CDC.',
      exampleLabel: 'Architecture',
      example: 'Command: POST /orders -> Write Service -> Postgres (normalized ACID)\n                           | (async event)\nQuery  : GET /orders  -> Read Service  <- Elasticsearch / Read-Optimized View',
      pitfall: 'Applying CQRS globally to simple CRUD services, doubling infrastructure complexity and introducing eventual consistency bugs where a single database would suffice.'
    },
    {
      index: 57,
      id: 'system-design-057',
      term: 'Event Sourcing',
      tier: 3,
      difficulty: 'Production',
      definition: 'Instead of mutating current state in place, Event Sourcing persists every state transition as an immutable sequence of domain events in an append-only log. Current state is reconstructed by replaying events from the beginning or from periodic snapshots, providing a complete audit trail and time-travel debugging.',
      exampleLabel: 'Architecture',
      example: 'Account #42 Event Stream:\n  1. AccountOpened { balance: 0 }\n  2. MoneyDeposited { amount: 500 }\n  3. MoneyWithdrawn { amount: 120 }\nDerived Current State -> balance: 380 (snapshot every 100 events)',
      pitfall: 'Underestimating schema evolution—old events live forever in the log, requiring upcasters, versioning, and careful GDPR erasure strategies (crypto-shredding).'
    },
    {
      index: 58,
      id: 'system-design-058',
      term: 'Service Discovery & Client-Side Load Balancing',
      tier: 3,
      difficulty: 'Production',
      definition: 'In dynamic container environments where pod IPs constantly churn, a service registry (Kubernetes Endpoints, Consul, Eureka) tracks healthy instances. With client-side load balancing (or a service mesh sidecar like Envoy), callers fetch the live endpoint list and route directly without an extra proxy hop.',
      exampleLabel: 'Architecture',
      example: 'Registry (K8s/Consul) <-- watches endpoints -- Client / Envoy Sidecar\nClient picks healthy pod directly using P2C/EWMA -> Pod 10.0.4.18:8080',
      pitfall: 'Letting stale endpoint caches linger when a pod terminates, or creating a control-plane bottleneck by having thousands of clients aggressively poll the registry.'
    },
    {
      index: 59,
      id: 'system-design-059',
      term: 'Distributed Tracing & Context Propagation',
      tier: 3,
      difficulty: 'Production',
      definition: 'Distributed tracing tracks a single user request across dozens of microservices by propagating a W3C traceparent header (Trace ID and Parent Span ID) across HTTP, gRPC, and queue boundaries. It visualizes the critical path so engineers pinpoint which downstream hop caused a p99 spike.',
      exampleLabel: 'HTTP',
      example: 'Header: traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\nTrace Tree:\n  [API Gateway 140ms]\n    |-- [Auth Service 12ms]\n    +-- [Order Service 122ms] -> [Postgres Query 108ms]',
      pitfall: 'Sampling 100% of traces at high QPS (exploding observability bills) or using head-based 1% random sampling that drops the exact rare error traces you need.'
    },
    {
      index: 60,
      id: 'system-design-060',
      term: 'Zero-Downtime Deployments (Blue/Green, Canary, Rolling)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Safe rollout strategies upgrade production without dropping traffic: Rolling updates replace pods incrementally; Blue/Green runs a full parallel environment and flips traffic atomically; Canary routes 1-5% of live traffic to the new version and promotes only if error and latency SLOs hold.',
      exampleLabel: 'Architecture',
      example: 'Canary Rollout:\n  v1 (95% traffic) + v2 (5% traffic) -> Compare p99 & 5xx for 15 min\n  Healthy -> 25% -> 50% -> 100% | Regression -> Auto-rollback to v1 in < 30s',
      pitfall: 'Running destructive database schema migrations (e.g., DROP COLUMN or RENAME) in the same deploy as code changes—always use expand-and-contract migrations so old and new versions coexist.'
    },

    // =========================================================================
    // TIER 4: INTERNALS & EDGE CASES (#061 - #080)
    // =========================================================================
    {
      index: 61,
      id: 'system-design-061',
      term: 'Write-Ahead Log (WAL)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Before modifying in-memory data pages or indexes, a database appends every mutation sequentially to a durable Write-Ahead Log on disk (flushed via fsync). Sequential appends are orders of magnitude faster than random page writes and guarantee crash recovery by replaying uncommitted dirty pages.',
      exampleLabel: 'Architecture',
      example: '1. Write mutation to WAL buffer -> fsync() to disk (sequential I/O)\n2. Update in-memory buffer pool page -> ACK client COMMIT\n3. Background checkpointer flushes dirty pages to data files lazily',
      pitfall: 'Disabling fsync or synchronous_commit for benchmark speed, risking silent corruption or lost committed transactions on sudden power loss.'
    },
    {
      index: 62,
      id: 'system-design-062',
      term: 'LSM-Tree & SSTables',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Log-Structured Merge-Trees (used by RocksDB, Cassandra, LevelDB) buffer writes in an in-memory sorted MemTable (backed by a WAL) and flush them sequentially into immutable sorted disk files called SSTables. This converts random writes into high-throughput sequential I/O at the cost of checking multiple levels on reads.',
      exampleLabel: 'Architecture',
      example: 'Write: WAL -> MemTable (RAM) --(flush)--> L0 SSTable -> L1 -> L2 (compacted)\nRead : Check MemTable -> Bloom Filters -> L0..Ln SSTables (newest key wins)',
      pitfall: 'Running heavy range scans or unindexed point lookups on an LSM store with high L0 file accumulation, causing severe read tail-latency spikes.'
    },
    {
      index: 63,
      id: 'system-design-063',
      term: 'Compaction & Write/Read/Space Amplification',
      tier: 4,
      difficulty: 'Internals',
      definition: 'LSM-trees run background compaction to merge overlapping SSTables, discard overwritten/deleted keys (tombstones), and bound read latency. Storage engines constantly balance three amplifications: Write Amplification (bytes written to disk per logical byte), Read Amplification (disk reads per lookup), and Space Amplification (disk footprint vs. logical data size).',
      exampleLabel: 'Formula',
      example: 'RUM Conjecture (Read / Update / Memory-Space trade-off):\n  Size-Tiered Compaction: Lower Write Amp, higher Space Amp (up to 2x temp disk)\n  Leveled Compaction    : Lower Space & Read Amp, higher Write Amp (10x-30x)',
      pitfall: 'Running disks above 70-80% capacity on an LSM database, leaving insufficient headroom for compaction to rewrite large SSTables and stalling all writes.'
    },
    {
      index: 64,
      id: 'system-design-064',
      term: 'Bloom Filters',
      tier: 4,
      difficulty: 'Internals',
      definition: 'A compact probabilistic bit-array data structure that tests set membership using k hash functions. It guarantees zero false negatives ("definitely not present") with a tunable small false-positive rate ("probably present"), letting LSM-trees skip disk reads for nonexistent keys.',
      exampleLabel: 'Formula',
      example: '10 bits per key, k = 7 hash functions -> ~1% false positive rate\nLookup key "user:999" in SSTable:\n  Bloom bit == 0 -> Skip SSTable completely (0 disk I/O)\n  Bloom bit == 1 -> Read SSTable index block to verify',
      pitfall: 'Using a standard Bloom filter when you need element deletion—clearing bits breaks other keys; use Counting Bloom filters or Cuckoo filters instead.'
    },
    {
      index: 65,
      id: 'system-design-065',
      term: 'MVCC (Multi-Version Concurrency Control)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'MVCC maintains multiple timestamped versions of each row so readers see a consistent point-in-time snapshot without blocking writers, and writers do not block readers. Old row versions (dead tuples) are later reclaimed by background garbage collection (e.g., PostgreSQL VACUUM).',
      exampleLabel: 'SQL',
      example: 'Row id=10: [v1: xmin=100, xmax=105, val="A"] | [v2: xmin=105, xmax=inf, val="B"]\nTx 102 (started before 105) reads v1 ("A") with zero locks\nTx 108 reads v2 ("B"); VACUUM reclaims v1 once no active tx < 105 exists',
      pitfall: 'Leaving idle-in-transaction connections open for hours, which prevents VACUUM from reclaiming dead tuples and causes catastrophic table bloat and transaction ID wraparound.'
    },
    {
      index: 66,
      id: 'system-design-066',
      term: 'Isolation Levels (Read Committed, Repeatable Read, Snapshot, Serializable)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Isolation levels define which concurrency anomalies (dirty reads, non-repeatable reads, phantom reads, write skew) a database prevents. Stronger levels simplify application correctness but increase lock contention or serialization aborts requiring client retries.',
      exampleLabel: 'SQL',
      example: 'Read Committed  : No dirty reads (Postgres default)\nRepeatable Read : Consistent snapshot; prevents non-repeatable reads\nSerializable    : Equivalent to serial execution (SSI or 2PL); prevents write skew\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE;',
      pitfall: 'Enabling Serializable isolation without adding retry logic for SQLSTATE 40001 (serialization_failure) errors in the application layer.'
    },
    {
      index: 67,
      id: 'system-design-067',
      term: 'Write Skew & Phantom Reads',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Write skew occurs under Snapshot Isolation when two concurrent transactions read overlapping rows, make decisions based on what they saw, and update disjoint rows—violating a multi-row invariant (like "at least one doctor stays on call"). Phantom reads occur when a transaction inserts a new row that invalidates a range query made by a concurrent transaction.',
      exampleLabel: 'SQL',
      example: '-- Invariant: >= 1 doctor on call. Both Alice & Bob are on call.\n-- Tx A & Tx B both run: SELECT count(*) FROM on_call WHERE active = true; -> 2\n-- Tx A: UPDATE on_call SET active=false WHERE name=\'Alice\'; COMMIT;\n-- Tx B: UPDATE on_call SET active=false WHERE name=\'Bob\';   COMMIT; -> 0 on call!',
      pitfall: 'Relying on Snapshot Isolation (Postgres Repeatable Read) to enforce cross-row invariants without SELECT ... FOR UPDATE locks or Serializable isolation.'
    },
    {
      index: 68,
      id: 'system-design-068',
      term: 'Two-Phase Locking (2PL) vs. Optimistic Concurrency Control (OCC)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Two-Phase Locking (pessimistic) acquires shared/exclusive locks before reading or writing and releases them only at commit, preventing conflicts upfront at the cost of deadlocks and blocking. Optimistic Concurrency Control lets transactions proceed without locks and validates a version/CAS token at commit time, aborting and retrying on conflict.',
      exampleLabel: 'SQL',
      example: '-- OCC with version column:\nUPDATE inventory SET qty = qty - 1, version = version + 1\nWHERE sku = \'A12\' AND version = 7;\n-- If 0 rows affected -> concurrent write won -> reload and retry',
      pitfall: 'Using OCC on a hyper-contended hot row (like a flash-sale counter), causing 95% of transactions to abort and waste CPU in endless retry loops.'
    },
    {
      index: 69,
      id: 'system-design-069',
      term: 'Leader-Follower Replication (Sync vs. Semi-Sync vs. Async)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'All writes go to a single leader, which ships logs to followers. Async replication returns immediately (fast, risks data loss on leader crash); sync waits for all followers (durable, stalls if any follower dies); semi-sync waits for at least one follower to confirm durability before acknowledging.',
      exampleLabel: 'Architecture',
      example: 'Async    : Leader commits -> ACK (0 extra RTT, RPO > 0)\nSemi-Sync: Leader -> 1 Follower WAL fsync -> ACK (durable to 1-node loss)\nFull Sync: Leader -> All Followers -> ACK (1 slow node halts cluster)',
      pitfall: 'Promoting an lagging async follower to leader during failover without accounting for lost committed writes, causing downstream systems to reference vanished IDs.'
    },
    {
      index: 70,
      id: 'system-design-070',
      term: 'Multi-Leader Replication & Conflict Resolution',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Multiple nodes accept writes concurrently (e.g., one leader per geographic region or offline-first mobile clients) and replicate asynchronously to peers. Because two leaders can modify the same record simultaneously, systems must resolve write conflicts via Last-Write-Wins (LWW), custom merge logic, or CRDTs.',
      exampleLabel: 'Architecture',
      example: 'US-East Leader: SET title="Alpha" @ t=10:00:01.050\nEU-West Leader: SET title="Beta"  @ t=10:00:01.045\nAsync sync collides -> LWW drops "Beta" silently unless merged',
      pitfall: 'Using Last-Write-Wins with wall-clock timestamps across regions—clock skew silently drops newer writes with zero error raised to the user.'
    },
    {
      index: 71,
      id: 'system-design-071',
      term: 'Leaderless Replication & Quorum Reads/Writes (W + R > N)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Dynamo-style stores (Cassandra, Riak) send writes and reads directly to multiple replicas without a single leader. With N replicas, write quorum W, and read quorum R, satisfying W + R > N ensures the read set overlaps with at least one replica holding the latest write.',
      exampleLabel: 'Formula',
      example: 'N = 3 replicas:\n  W = 2, R = 2 -> W + R = 4 > 3 (stronger overlap, tolerates 1 node down)\n  W = 1, R = 3 -> Fast writes, slow reads\n  W = 1, R = 1 -> Eventual consistency (highest availability, stale reads likely)',
      pitfall: 'Assuming W + R > N guarantees linearizability—concurrent writes, sloppy quorums, and node replacements can still return stale or non-monotonic reads.'
    },
    {
      index: 72,
      id: 'system-design-072',
      term: 'Sloppy Quorums & Hinted Handoff',
      tier: 4,
      difficulty: 'Internals',
      definition: 'When a network partition makes a key\'s home replicas unreachable, a sloppy quorum temporarily accepts writes on other healthy fallback nodes to preserve write availability. Once the home replicas recover, fallback nodes forward the buffered writes back via hinted handoff.',
      exampleLabel: 'Architecture',
      example: 'Home nodes for Key K: [Node 1, Node 2 (DOWN), Node 3]\nSloppy Write -> Written to Node 1, Node 3, and temporary Node 4 (with hint: "for Node 2")\nNode 2 recovers -> Node 4 replays hinted writes -> deletes local hint',
      pitfall: 'Relying on W + R > N to guarantee fresh reads while sloppy quorums are enabled—readers querying the original home nodes will not see writes parked on fallback nodes.'
    },
    {
      index: 73,
      id: 'system-design-073',
      term: 'Anti-Entropy & Merkle Trees',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Anti-entropy is a background reconciliation process that detects and repairs silent divergence between replicas caused by dropped writes or node downtime. Replicas exchange Merkle Trees (hierarchical hashes of key ranges) so they compare O(log N) branch hashes and transfer only the exact differing keys.',
      exampleLabel: 'Architecture',
      example: 'Root Hash differs -> Compare Left/Right Child Hashes\n  Left matches (skip 50% of data) | Right differs -> Recurse\n  Pinpoint differing leaf bucket -> Sync only 3 diverged keys',
      pitfall: 'Skipping periodic anti-entropy repairs in Cassandra/Dynamo clusters, allowing deleted data (tombstones) past gc_grace_seconds to resurrect as "zombie" records.'
    },
    {
      index: 74,
      id: 'system-design-074',
      term: 'Read Repair',
      tier: 4,
      difficulty: 'Internals',
      definition: 'During a quorum read in a leaderless store, the coordinator compares versions returned by all queried replicas. If one replica holds an older version, the coordinator writes the latest value back to the stale replica (synchronously or asynchronously) to heal divergence on the hot read path.',
      exampleLabel: 'Architecture',
      example: 'Client Read (R=2) -> Coordinator queries N1 (v5), N2 (v5), N3 (v3)\nCoordinator returns v5 to client AND sends Repair(k, v5) -> N3',
      pitfall: 'Relying solely on read repair for consistency—rarely read "cold" keys never get repaired and stay permanently diverged until anti-entropy runs.'
    },
    {
      index: 75,
      id: 'system-design-075',
      term: 'Vector Clocks & Lamport Timestamps',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Logical clocks order events across distributed nodes without trusting unsynchronized physical clocks. Lamport timestamps provide a total partial-order scalar (if A caused B, L(A) < L(B)), while Vector Clocks track a vector of per-node counters to distinguish causal ancestry from true concurrent conflicts.',
      exampleLabel: 'Architecture',
      example: 'Event X: {A:2, B:1} | Event Y: {A:2, B:2} -> X happened-before Y (no conflict)\nEvent P: {A:2, B:1} | Event Q: {A:1, B:2} -> Concurrent! Conflict detected\nClient/Server merges siblings P and Q -> writes {A:2, B:2}',
      pitfall: 'Letting vector clocks grow unboundedly by keying entries on transient client IDs rather than a small bounded set of server replica IDs.'
    },
    {
      index: 76,
      id: 'system-design-076',
      term: 'Split-Brain & Fencing Tokens',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Split-brain occurs when a network partition or GC pause causes two nodes to simultaneously believe they are the sole leader, corrupting shared storage. Fencing tokens solve this: the lock/consensus service issues a monotonically increasing epoch number with every lease, and the storage layer rejects any write carrying an older token.',
      exampleLabel: 'Architecture',
      example: 'Node A gets Lock (token=33) -> pauses 20s in GC -> lease expires\nNode B gets Lock (token=34) -> writes to Storage (storage stores max_token=34)\nNode A wakes up -> tries write with token=33 -> Storage REJECTS (33 < 34)',
      pitfall: 'Using a distributed lock (like Redis Redlock) without validating a monotonic fencing token at the storage layer, which still permits stale writes after process pauses.'
    },
    {
      index: 77,
      id: 'system-design-077',
      term: 'Cascading Failures & Retry Storms',
      tier: 4,
      difficulty: 'Internals',
      definition: 'A cascading failure happens when one overloaded component degrades and pushes extra load (timeouts, retries, failover traffic) onto neighboring nodes, knocking them down like dominoes. Retry storms amplify traffic exponentially across service layers: 3 retries at each of 3 layers multiplies a single failure by 27x.',
      exampleLabel: 'Formula',
      example: '3-hop call chain (Edge -> Service A -> Service B -> DB), 3 retries per hop:\n  1 failed DB call -> 3 * 3 * 3 = 27x traffic amplification!\nFix: Retry budgets (cap retries at 10% of normal traffic) + retry only at one layer',
      pitfall: 'Configuring automatic retries independently in the HTTP client, service mesh sidecar, and API gateway simultaneously.'
    },
    {
      index: 78,
      id: 'system-design-078',
      term: 'Gray Failures & Metastable Failures',
      tier: 4,
      difficulty: 'Internals',
      definition: 'A gray failure is a subtle partial degradation (e.g., 5% packet drops or slow disk I/O) that passes basic health checks while harming user traffic. A metastable failure is a self-sustaining degraded state where a system remains stuck in collapse—driven by retries, cold caches, or thread exhaustion—long after the original trigger is gone.',
      exampleLabel: 'Architecture',
      example: 'Trigger: 10s traffic spike -> Cache evicted / DB slows down -> Requests time out\nTrigger ends, but client retries keep DB at 100% CPU indefinitely (metastable)\nRecovery requires shedding load below the recovery threshold to break the loop',
      pitfall: 'Assuming an outage will heal automatically once a traffic spike ends—metastable states often require active load shedding or circuit opening to recover.'
    },
    {
      index: 79,
      id: 'system-design-079',
      term: 'Hot Keys & Partition Skew',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Even with uniform hashing, real-world traffic follows a Zipfian distribution where a few celebrity accounts, viral posts, or global config keys receive orders of magnitude more traffic than average, overloading one cache or database shard while peers sit idle.',
      exampleLabel: 'Architecture',
      example: 'Hot Key "celeb:1" -> 80,000 RPS hits Shard 3 (limit: 15,000 RPS)\nRead Fix : Local in-process L1 cache (5s TTL) or salted copies celeb:1#0..#9\nWrite Fix: Key salting (split counter across 10 sub-keys, sum on read)',
      pitfall: 'Adding more database or Redis shards to fix a hot-key outage—a single key still hashes to exactly one shard regardless of cluster size.'
    },
    {
      index: 80,
      id: 'system-design-080',
      term: 'Head-of-Line (HoL) Blocking',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Occurs when a slow or stalled item at the front of a FIFO queue, TCP stream, or Kafka partition delays all independent items queued behind it. HoL blocking appears at multiple layers: TCP packet loss stalling HTTP/2 streams, slow messages stalling a Kafka partition, or blocking CPU work stalling an event loop.',
      exampleLabel: 'Architecture',
      example: 'TCP HoL   : Packet 2 lost -> Packets 3,4,5 (for other HTTP/2 streams) held in kernel buffer\nQueue HoL : 1 slow 30s export job blocks 500 fast 10ms notification jobs in same queue\nFix       : HTTP/3 (QUIC) at transport; separate fast/slow priority queues at app layer',
      pitfall: 'Mixing fast interactive user tasks and slow batch jobs in the same queue or worker pool, causing interactive p99 latency to spike whenever batch jobs run.'
    },

    // =========================================================================
    // TIER 5: SCALE & DISTRIBUTED TRADE-OFFS (#081 - #100)
    // =========================================================================
    {
      index: 81,
      id: 'system-design-081',
      term: 'CAP Theorem',
      tier: 5,
      difficulty: 'Scale',
      definition: 'In a distributed data store experiencing a network partition (P), you must choose between Consistency (C, specifically linearizability—rejecting requests that cannot verify latest state) and Availability (A, every non-failing node returns a non-error response, even if potentially stale). Since network partitions are inevitable, real systems choose CP or AP behavior per operation.',
      exampleLabel: 'Architecture',
      example: 'Network splits [Node 1, Node 2] |X| [Node 3]:\n  CP (etcd, Spanner) : Node 3 rejects writes/reads to avoid stale data\n  AP (Cassandra, DNS): Node 3 serves reads/writes locally, reconciles later',
      pitfall: 'Treating CAP as a binary label for an entire system or claiming a distributed system is "CA"—you cannot opt out of network partitions.'
    },
    {
      index: 82,
      id: 'system-design-082',
      term: 'PACELC Theorem',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Extends CAP to capture normal, non-partitioned operation: if there is a Partition (P), trade off Availability (A) vs. Consistency (C); Else (E), when the network is healthy, trade off Latency (L) vs. Consistency (C). Most production architectural decisions live in the "ELC" half because partitions are rare while cross-region latency is constant.',
      exampleLabel: 'Architecture',
      example: 'DynamoDB / Cassandra: PA/EL (Available on partition; Low latency normally)\nSpanner / Cockroach : PC/EC (Consistent on partition; Consistent normally, pays RTT)\nMongoDB (default)   : PA/EC or PC/EC depending on writeConcern & readConcern',
      pitfall: 'Designing solely around CAP partition scenarios while ignoring the everyday speed-of-light latency penalty of synchronous cross-region consistency.'
    },
    {
      index: 83,
      id: 'system-design-083',
      term: 'Linearizability vs. Serializability',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Linearizability is a single-object recency guarantee: once a write completes, every subsequent read anywhere in the system sees that write or a newer one. Serializability is a multi-object transaction isolation guarantee: concurrent transactions behave as if executed in some serial order (not necessarily real-time order). Combining both yields Strict Serializability.',
      exampleLabel: 'Architecture',
      example: 'Linearizable (1 key)    : Write(x=1) finishes at t=5 -> Read(x) at t=6 MUST see 1\nSerializable (multi-key): Tx1 & Tx2 appear in some serial order (could reorder non-overlapping)\nStrict Serializable     : Serializable + respects real-time ordering (e.g., Spanner)',
      pitfall: 'Conflating "Serializable" SQL isolation with "Linearizable" replication—a serializable database with async read replicas is not linearizable.'
    },
    {
      index: 84,
      id: 'system-design-084',
      term: 'Causal Consistency & Session Guarantees',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Causal consistency ensures that causally related operations (e.g., a question and its reply) are observed in the same order by every node, while allowing concurrent unrelated operations to be seen in any order. Practical session guarantees—Read-Your-Writes, Monotonic Reads, and Monotonic Writes—give users intuitive behavior without global linearizability costs.',
      exampleLabel: 'Architecture',
      example: 'Causally Related: User A posts Q -> User B reads Q -> User B posts Reply R\nCausal Guarantee: No observer can see Reply R before Question Q\nMonotonic Reads : Pin user session to replica with LSN >= last_seen_lsn',
      pitfall: 'Paying for expensive global linearizability when session-level Read-Your-Writes and Monotonic Reads would satisfy every user expectation.'
    },
    {
      index: 85,
      id: 'system-design-085',
      term: 'Consensus Algorithms (Raft & Paxos)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Consensus protocols allow a cluster of 2f+1 nodes to agree on an ordered replicated state machine log despite up to f node crashes or network partitions. Raft decomposes consensus into Leader Election, Log Replication, and Safety using monotonic terms and majority quorums (e.g., 3 of 5 nodes), powering etcd, Consul, and CockroachDB.',
      exampleLabel: 'Architecture',
      example: '5-node Raft Cluster (quorum = 3, tolerates 2 failures):\n  1. Leader appends entry (term=7, idx=42) to local log\n  2. Sends AppendEntries RPC to followers\n  3. Once >= 2 followers persist -> Entry committed -> Applied to state machine',
      pitfall: 'Deploying an even number of consensus nodes (e.g., 4 nodes still only tolerates 1 failure, same as 3) or running consensus clusters across WAN links with high packet loss.'
    },
    {
      index: 86,
      id: 'system-design-086',
      term: 'Distributed Locks & Lease Expiration',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Distributed locks coordinate exclusive ownership of a resource across processes using a strongly consistent store (etcd, ZooKeeper, Chubby) with time-bounded leases (TTLs) so crashed holders do not deadlock the system forever. Locks used for efficiency (avoiding duplicate work) are far safer than locks used for correctness, which require fencing tokens.',
      exampleLabel: 'Architecture',
      example: 'Acquire Lease (etcd): Grant TTL=15s -> Put("/locks/job-7", owner, lease)\nKeepAlive heartbeat every 5s while worker runs\nIf worker crashes -> Lease expires in 15s -> Key auto-deleted -> Peer acquires',
      pitfall: 'Choosing a lease TTL shorter than worst-case GC pauses or network blips, causing premature lock expiration while the original holder is still mutating state.'
    },
    {
      index: 87,
      id: 'system-design-087',
      term: 'Two-Phase Commit (2PC) & Coordinator Blocking',
      tier: 5,
      difficulty: 'Scale',
      definition: '2PC achieves atomic commits across multiple independent databases/shards: in Phase 1 (Prepare), the coordinator asks all participants to lock resources and durably log a vote; in Phase 2 (Commit/Abort), it broadcasts the final decision. If the coordinator crashes after participants vote YES, participants remain blocked holding locks until the coordinator recovers.',
      exampleLabel: 'Architecture',
      example: 'Phase 1 (Prepare): Coordinator -> Shard A & B -> Both persist WAL & reply YES\nPhase 2 (Commit) : Coordinator logs COMMIT -> sends COMMIT to Shard A & B\nRisk: Coordinator dies after Phase 1 -> Shards hold locks in-doubt indefinitely',
      pitfall: 'Using XA/2PC across high-latency microservices—a single slow participant or coordinator crash stalls locks across every participating database.'
    },
    {
      index: 88,
      id: 'system-design-088',
      term: 'CRDTs (Conflict-Free Replicated Data Types)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Data structures (such as G-Counters, PN-Counters, OR-Sets, and RGA text sequences) whose merge operations are mathematically commutative, associative, and idempotent. Any two replicas that receive the same set of updates in any order converge deterministically to the exact same state without central coordination.',
      exampleLabel: 'Architecture',
      example: 'PN-Counter (distributed like counter across 3 regions):\n  State: P={US:12, EU:7, AP:4}, N={US:2, EU:1, AP:0}\n  Merge(A, B): element-wise max(A.P[r], B.P[r]) and max(A.N[r], B.N[r])\n  Value = sum(P) - sum(N) = 20 (always converges, zero locks)',
      pitfall: 'Using CRDTs to enforce global numeric invariants like "account balance >= 0"—CRDTs guarantee convergence, not pre-commit global constraints.'
    },
    {
      index: 89,
      id: 'system-design-089',
      term: 'Distributed ID Generation (Snowflake, ULID, UUIDv7)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Generates globally unique, roughly time-ordered identifiers without a central database sequence bottleneck. Twitter Snowflake packs timestamp, worker ID, and per-millisecond sequence into 64 bits; UUIDv7 and ULID embed a 48-bit millisecond timestamp plus randomness in 128 bits for B-Tree-friendly sequential inserts.',
      exampleLabel: 'Architecture',
      example: 'Snowflake (64-bit): [1b sign | 41b ms timestamp | 10b node ID | 12b seq (4096/ms)]\nUUIDv7   (128-bit): [48b unix_ts_ms | 4b ver=7 | 12b rand | 2b var | 62b rand]\nResult: Zero coordination + sequential B-Tree index appends',
      pitfall: 'Using random UUIDv4 as a clustered primary key in MySQL/Postgres, causing random B-Tree page splits, poor cache locality, and heavy write amplification.'
    },
    {
      index: 90,
      id: 'system-design-090',
      term: 'Gossip Protocol & Failure Detection (SWIM)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Decentralized peer-to-peer membership protocols where each node periodically exchanges state with a small random subset of peers, spreading cluster topology updates in O(log N) rounds. SWIM improves failure detection by using indirect pings through intermediary nodes to avoid false positives caused by single-link network blips.',
      exampleLabel: 'Architecture',
      example: 'SWIM Probe Cycle:\n  Node A pings Node B -> no reply\n  Node A asks K=3 random peers (C, D, E) to ping Node B indirectly\n  All fail -> Mark Node B SUSPECT -> Gossip -> Mark DEAD after timeout',
      pitfall: 'Using gossip protocols for strongly consistent leader election—gossip provides eventual membership convergence, not consensus.'
    },
    {
      index: 91,
      id: 'system-design-091',
      term: 'Cell-Based Architecture & Blast Radius Containment',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Partitions a massive system into multiple independent, self-contained "cells" (each with its own compute, cache, queues, and database) fronted by a thin, ultra-reliable routing layer. A bad deployment, noisy tenant, or database failure inside Cell 3 impacts only the small fraction of customers mapped to Cell 3.',
      exampleLabel: 'Architecture',
      example: 'Thin Cell Router (stateless, minimal code) -> hash(tenant_id) -> Cell ID\n  Cell 1 [API + Cache + DB] (Tenants 001..250)\n  Cell 2 [API + Cache + DB] (Tenants 251..500)\nZero shared mutable state between cells -> max blast radius = 1/N',
      pitfall: 'Building "cells" that all call a shared global auth service or shared metadata database, silently re-introducing a global single point of failure.'
    },
    {
      index: 92,
      id: 'system-design-092',
      term: 'Multi-Region Active-Active vs. Active-Passive',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Active-Passive serves traffic from one primary region while replicating data to a warm/cold standby region for disaster recovery (defined by RPO and RTO). Active-Active serves live reads and writes simultaneously across multiple regions for low global latency and rapid failover, but requires handling cross-region replication conflicts or home-region partitioning.',
      exampleLabel: 'Architecture',
      example: 'Active-Passive: US-East (100% live) --(async repl)--> US-West (standby, RTO=5m)\nActive-Active : US-East (live) <==(bi-dir repl or home-shard)==> EU-West (live)\n                Failover: Drain unhealthy region via DNS/Anycast health checks',
      pitfall: 'Never testing regional failover in production—untested passive regions almost always suffer from stale configs, missing secrets, or unscaled capacity during a real disaster.'
    },
    {
      index: 93,
      id: 'system-design-093',
      term: 'GeoDNS & Anycast Routing',
      tier: 5,
      difficulty: 'Scale',
      definition: 'GeoDNS returns different regional IP addresses based on the user\'s resolver location to route traffic to the nearest data center. Anycast advertises the exact same IP prefix from multiple global edge locations via BGP so internet routers automatically steer packets to the topologically closest PoP.',
      exampleLabel: 'Architecture',
      example: 'GeoDNS : EU user resolves api.example.com -> 198.51.100.10 (eu-west)\nAnycast: 203.0.113.1 announced via BGP from Tokyo, Frankfurt, Virginia\n         BGP routes each user to nearest edge PoP; absorbs DDoS locally',
      pitfall: 'Running long-lived stateful TCP connections over Anycast without careful BGP stability—mid-connection route flaps can redirect packets to a different PoP and reset sockets.'
    },
    {
      index: 94,
      id: 'system-design-094',
      term: 'Clock Skew, NTP & TrueTime',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Physical server clocks drift independently and NTP synchronization can jump backward or forward by tens of milliseconds, making wall-clock timestamps unreliable for ordering events across machines. Google Spanner\'s TrueTime uses atomic clocks and GPS receivers to expose a bounded time interval [earliest, latest] and performs a "commit wait" to guarantee external consistency.',
      exampleLabel: 'Architecture',
      example: 'TrueTime.now() -> [earliest, latest] (uncertainty epsilon ~ 1-7 ms)\nCommit timestamp s = latest\nCommit Wait: Sleep until TrueTime.now().earliest > s before releasing locks\nResult: Any later transaction is guaranteed to get a strictly larger timestamp',
      pitfall: 'Using System.currentTimeMillis() / Date.now() to measure elapsed timeouts or order distributed writes—use monotonic clocks for durations and logical/consensus clocks for ordering.'
    },
    {
      index: 95,
      id: 'system-design-095',
      term: 'Shuffle Sharding',
      tier: 5,
      difficulty: 'Scale',
      definition: 'An isolation technique that assigns each tenant a unique random subset (e.g., 2 out of 8 workers) rather than dedicating a single fixed shard. Because the combinatorial overlap between tenants is tiny (C(8,2) = 28 virtual shards), a toxic tenant knocking out both of its workers rarely overlaps completely with any other tenant.',
      exampleLabel: 'Formula',
      example: '8 physical workers, 2 assigned per tenant -> C(8, 2) = 28 combinations\nTenant A -> [W1, W4] | Tenant B -> [W1, W7]\nIf Tenant A kills W1 & W4, Tenant B still has healthy W7 (only 1/28 tenants fully hit)',
      pitfall: 'Using shuffle sharding without client-side retry/failover across the tenant\'s assigned subset—if a client stays pinned to the poisoned worker, isolation provides no benefit.'
    },
    {
      index: 96,
      id: 'system-design-096',
      term: 'Edge Compute & Regional Data Locality',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Edge compute executes lightweight logic (auth, A/B routing, SSR, personalization) in PoPs milliseconds from the user instead of a central cloud region. However, if an edge worker must make multiple round-trips back to a single centralized primary database, edge compute can actually increase total latency.',
      exampleLabel: 'Architecture',
      example: 'Bad Edge : Edge PoP (Tokyo) --(3x sequential SQL RTTs to US-East)--> 450 ms!\nGood Edge: Edge PoP (Tokyo) -> Local Read Replica / Edge KV (Tokyo) -> 18 ms\n           Compliance: Pin EU user PII strictly to EU regional shards (GDPR)',
      pitfall: 'Moving API compute to the global edge without co-locating read data or caches nearby, turning fast local DB queries into multiple trans-oceanic round-trips.'
    },
    {
      index: 97,
      id: 'system-design-097',
      term: 'Chaos Engineering & Game Days',
      tier: 5,
      difficulty: 'Scale',
      definition: 'The discipline of proactively injecting controlled faults (latency, packet loss, AZ blackholes, instance kills, dependency 500s) to verify that resilience mechanisms actually work under real traffic. Game Days are structured team exercises that test both technical failover and human incident-response runbooks.',
      exampleLabel: 'Architecture',
      example: 'Chaos Experiment Hypothesis:\n  Steady State : Checkout success >= 99.95%, p99 < 300 ms\n  Fault Inject : Drop 100% of traffic to Recommendations service for 10 min\n  Expected     : Circuit opens -> Fallback static list -> Checkout SLO holds',
      pitfall: 'Injecting chaos in production without automated abort conditions (kill switches) and before basic observability, dashboards, and alerts are already reliable.'
    },
    {
      index: 98,
      id: 'system-design-098',
      term: 'Capacity Planning & Auto-Scaling Lag',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Reactive auto-scaling takes minutes to detect metric breaches, provision instances, pull container images, and warm caches—far too slow for sudden flash-crowd spikes. Production capacity planning combines headroom buffers, predictive/scheduled scaling, and fast-starting warm pools.',
      exampleLabel: 'Architecture',
      example: 'Reactive Scale-Out Timeline:\n  Metric scrape (60s) + Eval window (60s) + VM/Pod boot (90s) + Warmup (30s) = 4 min lag\nMitigation: Maintain 30-40% headroom + pre-scale before known events + load shedding',
      pitfall: 'Auto-scaling stateless API pods aggressively on CPU while forgetting that the downstream database cannot auto-scale in seconds, causing the newly scaled pods to DDoS the database.'
    },
    {
      index: 99,
      id: 'system-design-099',
      term: 'Multi-Tenant Isolation (Silo, Pool, Bridge)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Multi-tenant SaaS architectures trade cost efficiency against noisy-neighbor and security isolation: Pool shares compute and tables via tenant_id (cheapest, highest blast radius); Silo dedicates separate databases/clusters per enterprise tenant (highest isolation and cost); Bridge shares compute while isolating storage per tenant.',
      exampleLabel: 'Architecture',
      example: 'Pool   : Shared App + Shared DB (Row-Level Security on tenant_id)\nBridge : Shared App + Dedicated Schema/DB per tenant\nSilo   : Dedicated App + Dedicated DB per enterprise tenant (strict compliance)',
      pitfall: 'Forgetting a WHERE tenant_id = ? predicate in a pooled database query—enforce PostgreSQL Row-Level Security (RLS) at the database layer as defense-in-depth.'
    },
    {
      index: 100,
      id: 'system-design-100',
      term: 'Distributed Transactions at Scale (Spanner & Deterministic Databases)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Global NewSQL systems scale strict ACID transactions across shards and regions by combining Raft/Paxos replication per shard with 2PC and synchronized clocks (Spanner, CockroachDB). Deterministic databases (Calvin, Fauna) instead agree on the global transaction input order first via consensus, letting every shard execute deterministically without 2PC lock round-trips.',
      exampleLabel: 'Architecture',
      example: 'Spanner Model : Per-shard Paxos + 2PC across shards + TrueTime commit-wait\nCalvin Model  : Consensus sequences all tx inputs -> Shards execute deterministically\nTrade-off     : Calvin avoids 2PC RTTs but requires knowing read/write sets upfront',
      pitfall: 'Assuming globally distributed ACID databases make cross-continent transactions free—speed-of-light RTTs still apply whenever a transaction spans geographically distant shard leaders.'
    }
  ]
};
