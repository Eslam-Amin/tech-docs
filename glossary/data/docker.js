window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS["docker"] = {
  "id": "docker",
  "title": "Docker",
  "shortTitle": "Docker",
  "href": "docker.html",
  "tagline": "Complete beginner-to-staff container engineering guide: containers vs. VMs, Dockerfile mastery, layer caching, volumes, bridge/overlay networking, Compose, Linux namespaces/cgroups/overlay2, BuildKit, security hardening, and production orchestration.",
  "tiers": [
    {
      "id": "tier-1",
      "number": 1,
      "level": "Foundations",
      "title": "Containers vs. VMs, Images & Essential Dockerfile/CLI Basics",
      "range": "#001–#020",
      "summary": "Zero-background entry to containers: how containers differ from VMs, images vs. running containers, docker run/ps/logs/exec, build context, .dockerignore, and core Dockerfile directives (FROM, RUN, WORKDIR, COPY vs. ADD, ENV vs. ARG, CMD vs. ENTRYPOINT).",
      "prerequisites": "Basic terminal commands (cd, ls, cat) and familiarity with running an application process.",
      "nextStep": "Tier 2: Core Mechanics — UnionFS layer caching, volumes vs. bind mounts vs. tmpfs, bridge/host/none/overlay networking, container DNS, and Docker Compose.",
      "crossTrack": "Connects to Golang (#001, #082) and Node.js (#006, #020) packaging application source and dependencies into portable artifacts."
    },
    {
      "id": "tier-2",
      "number": 2,
      "level": "Core Mechanics",
      "title": "Layer Caching, Storage Mounts, Networking & Docker Compose",
      "range": "#021–#040",
      "summary": "Daily multi-container engineering workflows: layer cache invalidation ordering, named volumes vs. bind mounts vs. tmpfs, bridge/host/none/overlay networks, embedded DNS, Compose depends_on healthchecks, profiles, secrets/configs, and live inspection/stats.",
      "prerequisites": "Tier 1 Foundations (#001–#020): writing a basic Dockerfile, building an image, and running/exec-ing into containers.",
      "nextStep": "Tier 3: Production Patterns — Multi-stage builds, distroless/alpine trade-offs, non-root USER, read-only rootfs, PID 1 signals, BuildKit cache/secret mounts, and cgroup resource limits.",
      "crossTrack": "Connects to System Design (#015, #056) local reverse-proxy topologies, service discovery, and readiness checks."
    },
    {
      "id": "tier-3",
      "number": 3,
      "level": "Production Patterns",
      "title": "Multi-Stage Builds, Security Hardening & Runtime Hygiene",
      "range": "#041–#060",
      "summary": "Shipping lean, secure, production-grade containers: multi-stage builds, alpine vs. distroless vs. scratch, non-root USER, read-only rootfs, Linux capabilities, HEALTHCHECK, PID 1 signal handling (tini), BuildKit cache/secret/SSH mounts, and memory/CPU limits.",
      "prerequisites": "Tier 2 Core Mechanics (#021–#040): image layering, volumes, networks, and Docker Compose.",
      "nextStep": "Tier 4: Internals & Edge Cases — Linux namespaces, cgroups v2, UnionFS/overlay2 internals, seccomp/AppArmor, OCI specs, containerd/runc, and multi-arch buildx.",
      "crossTrack": "Connects directly to Golang (#049, #081–#082) static distroless binaries and Node.js (#058, #075) SIGTERM handling and V8 heap limits."
    },
    {
      "id": "tier-4",
      "number": 4,
      "level": "Internals & Edge Cases",
      "title": "Linux Kernel Primitives, overlay2, OCI Runtime & BuildKit Internals",
      "range": "#061–#080",
      "summary": "How containers actually work inside the Linux kernel: PID/mount/net/user namespaces, veth pairs & iptables, cgroups v2 controllers, overlay2 lowerdir/upperdir/whiteouts, seccomp & AppArmor, OCI image/runtime specs, containerd/runc, and multi-arch buildx.",
      "prerequisites": "Tier 3 Production Patterns (#041–#060): hardened Dockerfiles, resource limits, capabilities, and BuildKit features.",
      "nextStep": "Tier 5: Scale & Mastery — vulnerability scanning, SBOM/SLSA, Cosign signing, registry pull-through caches, CI DinD vs. DooD, and production orchestration concepts.",
      "crossTrack": "Explains kernel resource enforcement impacting Golang (#064, #081) and Node.js (#064, #075) under heavy container load."
    },
    {
      "id": "tier-5",
      "number": 5,
      "level": "Scale & Mastery",
      "title": "Supply-Chain Security, Fleet Operations & Orchestration Architecture",
      "range": "#081–#100",
      "summary": "Operating containers across CI/CD pipelines and production clusters: OCI registries, CVE scanning (Trivy/Scout), SBOMs, Cosign signing, remote BuildKit caches, DinD vs. DooD, immutable Git-SHA tags, and production orchestration concepts (pods, probes, ingress, autoscaling).",
      "prerequisites": "Tier 4 Internals (#061–#080): OCI specifications, overlay2 layers, namespaces, cgroups v2, and BuildKit builders.",
      "nextStep": "Combine with Git Tier 3/5 (#048, #055, #091) and System Design Tier 3/5 (#059–#060, #092) for automated fleet delivery.",
      "crossTrack": "Connects Git (#054, #091) signed release commits directly to System Design (#060, #092) canary/rolling cluster rollouts."
    }
  ],
  "terms": [
  ]
};
