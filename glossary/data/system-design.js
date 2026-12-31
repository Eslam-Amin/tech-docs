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
  ]
};
