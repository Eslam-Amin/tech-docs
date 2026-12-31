window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS['docker'] = {
  id: 'docker',
  title: 'Docker',
  shortTitle: 'Docker',
  href: 'docker.html',
  tagline: 'Container images, Linux isolation primitives, supply-chain hardening, and production runtime operations.',
  tiers: [
    {
      id: 'tier-1',
      number: 1,
      level: 'Foundations',
      title: 'Images, Containers & Everyday CLI',
      range: '#001–#020',
      summary: 'Master the core mental model of immutable images versus running containers, write clean Dockerfiles, and operate the everyday CLI workflow without leaking files or ports.',
      prerequisites: 'Basic Linux shell familiarity, process concepts, and TCP ports.',
      nextStep: 'Move into image layering, caching mechanics, persistent storage, and multi-container Compose stacks in Tier 2.',
      crossTrack: 'Pairs with Git (tracking Dockerfiles and .dockerignore cleanly) and Node.js Patterns or Golang (packaging local runtimes reproducibly).'
    },
    {
      id: 'tier-2',
      number: 2,
      level: 'Core Mechanics',
      title: 'Layering, Storage, Networking & Compose',
      range: '#021–#040',
      summary: 'Understand how copy-on-write layers and build caching actually work, persist state safely with volumes, isolate services on bridge networks, and orchestrate local stacks with Docker Compose.',
      prerequisites: 'Comfort building images and running single containers from Tier 1.',
      nextStep: 'Harden images, shrink attack surface, and tune runtime limits for production workloads in Tier 3.',
      crossTrack: 'Connects to System Design (service discovery, reverse proxies, and stateful vs stateless boundaries) and Node.js Patterns (local DB and Redis dependencies in Compose).'
    },
    {
      id: 'tier-3',
      number: 3,
      level: 'Production Patterns',
      title: 'Multi-Stage Builds, Hardening & Runtime Hygiene',
      range: '#041–#060',
      summary: 'Ship minimal, least-privilege containers that handle OS signals cleanly, enforce strict memory and CPU ceilings, and keep build secrets out of image layers.',
      prerequisites: 'Solid grasp of Dockerfile layer caching, volumes, and Compose networking.',
      nextStep: 'Go beneath the Docker CLI into Linux namespaces, cgroups v2, OCI specs, and containerd internals in Tier 4.',
      crossTrack: 'Directly bridges Golang (multi-stage static binaries into scratch/distroless) and Node.js Patterns (aligning V8 --max-old-space-size with cgroup memory limits and graceful SIGTERM handling).'
    },
    {
      id: 'tier-4',
      number: 4,
      level: 'Internals & Edge Cases',
      title: 'Linux Kernel Isolation, OCI & Daemon Internals',
      range: '#061–#080',
      summary: 'Demystify how Linux namespaces, cgroups v2, seccomp, containerd, and runc turn an OCI bundle into an isolated process, and diagnose subtle kernel-level edge cases.',
      prerequisites: 'Production container operation experience and familiarity with Linux processes and filesystems.',
      nextStep: 'Scale container builds, registries, provenance, and fleet hygiene across organizations in Tier 5.',
      crossTrack: 'Reinforces System Design (OS resource isolation, noisy-neighbor mitigation, and multi-architecture deployments) and Golang (since containerd, runc, and Docker Engine are written in Go).'
    },
    {
      id: 'tier-5',
      number: 5,
      level: 'Scale & Distributed Trade-offs',
      title: 'Registries, Supply Chain & Fleet Operations',
      range: '#081–#100',
      summary: 'Operate container infrastructure at organizational scale: SBOMs, SLSA provenance, cryptographic signing, remote BuildKit caching, lazy pulling, and fleet-wide base-image patching.',
      prerequisites: 'Deep understanding of OCI images, BuildKit, and production container runtime constraints.',
      nextStep: 'Apply these supply-chain and runtime guarantees inside Kubernetes clusters, CI/CD pipelines, and platform engineering standards.',
      crossTrack: 'Ties directly into Git (immutable image tags bound to Git commit SHAs), System Design (registry pull-through caches and blast-radius control), and CI/CD platform engineering.'
    }
  ],
  terms: [
  ]
};
