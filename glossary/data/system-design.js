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
  ]
};
