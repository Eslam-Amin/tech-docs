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
    {
      index: 1,
      id: 'docker-001',
      term: 'Container Image',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A read-only, immutable package containing an application binary, its runtime dependencies, filesystem layers, and OCI metadata such as default command and environment variables. Images are built once and promoted unchanged across development, staging, and production.',
      exampleLabel: 'Docker CLI',
      example: 'docker build -t billing-api:1.4.2 .\ndocker images billing-api',
      pitfall: 'Treating an image like a mutable VM template by SSHing in or patching packages at runtime instead of rebuilding from source.'
    },
    {
      index: 2,
      id: 'docker-002',
      term: 'Container',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A running (or stopped) Linux process isolated by kernel namespaces and cgroups, instantiated from an immutable image with a thin writable filesystem layer on top. Unlike a virtual machine, a container shares the host OS kernel directly.',
      exampleLabel: 'Docker CLI',
      example: 'docker run --name web-1 -p 8080:80 nginx:1.27-alpine\ndocker ps -a',
      pitfall: 'Storing durable database files or user uploads inside the container writable layer, which vanishes as soon as the container is recreated.'
    },
    {
      index: 3,
      id: 'docker-003',
      term: 'Dockerfile',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A declarative build recipe containing ordered instructions (FROM, COPY, RUN, ENV, CMD) that Docker evaluates sequentially to produce a container image. Every filesystem-mutating instruction creates a new cacheable layer.',
      exampleLabel: 'Dockerfile',
      example: 'FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD ["node", "server.js"]',
      pitfall: 'Copying the entire repository before installing dependencies, which busts the dependency layer cache on every single code edit.'
    },
    {
      index: 4,
      id: 'docker-004',
      term: 'Base Image (FROM)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The starting filesystem and runtime foundation specified by the FROM instruction at the top of a Dockerfile stage. Choosing a slim, alpine, or distroless base directly controls final image size and CVE surface.',
      exampleLabel: 'Dockerfile',
      example: 'FROM python:3.12-slim-bookworm\nENV PYTHONDONTWRITEBYTECODE=1',
      pitfall: 'Using floating tags like FROM node:latest or FROM ubuntu:latest, which silently break builds when upstream publishes a major version bump.'
    },
    {
      index: 5,
      id: 'docker-005',
      term: 'Image Tag',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A human-readable mutable pointer (such as :1.4.2 or :22-alpine) attached to an image digest in a registry. Tags are convenient for humans, but any tag can be overwritten to point to a different image manifest later.',
      exampleLabel: 'Docker CLI',
      example: 'docker tag api:local ghcr.io/acme/api:v2.3.1\ndocker push ghcr.io/acme/api:v2.3.1',
      pitfall: 'Deploying :latest to production, which makes rollbacks ambiguous and causes different nodes to pull different builds over time.'
    },
    {
      index: 6,
      id: 'docker-006',
      term: 'Docker Daemon (dockerd)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The persistent background service that listens for Docker Engine API requests, manages images, networks, and volumes, and delegates container lifecycle execution to containerd. It normally runs as root on the host.',
      exampleLabel: 'Docker CLI',
      example: 'docker info --format "{{.ServerVersion}} ({{.OSType}}/{{.Architecture}})"',
      pitfall: 'Assuming the daemon is only a local CLI helper; exposing dockerd over unauthenticated TCP port 2375 grants instant root execution on the host.'
    },
    {
      index: 7,
      id: 'docker-007',
      term: 'Docker CLI',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The client binary (docker) that parses subcommands and translates them into HTTP API calls sent to the Docker daemon over a Unix socket, named pipe, or SSH/TLS endpoint. The CLI itself never runs containers directly.',
      exampleLabel: 'Docker CLI',
      example: 'docker compose up -d\ndocker ps --format "table {{.Names}}\\t{{.Status}}\\t{{.Ports}}"',
      pitfall: 'Forgetting that the CLI and daemon can live on different machines; a stray DOCKER_HOST environment variable can accidentally target a staging or production host.'
    },
    {
      index: 8,
      id: 'docker-008',
      term: 'Build Context',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The directory or archive passed as the final argument to docker build (typically .) whose files are sent to the builder daemon so COPY and ADD instructions can reference them. Paths outside the build context cannot be copied.',
      exampleLabel: 'Docker CLI',
      example: 'docker build -f docker/api.Dockerfile -t acme/api:dev .',
      pitfall: 'Running docker build from your home directory or a monorepo root without a .dockerignore, sending gigabytes of node_modules or .git history to the daemon.'
    },
    {
      index: 9,
      id: 'docker-009',
      term: '.dockerignore',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'An exclusion file placed in the build context root that prevents matching files and directories from being transferred to the builder. It accelerates builds, prevents cache invalidation from irrelevant files, and keeps local secrets out of images.',
      exampleLabel: 'Dockerfile',
      example: '.git\nnode_modules\n.env*\ncoverage\n*.log',
      pitfall: 'Omitting .env and .git from .dockerignore when using COPY . ., which bakes credentials and full commit history into a pushed image layer.'
    },
    {
      index: 10,
      id: 'docker-010',
      term: 'Port Publishing (-p)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Maps a host network interface and port to a container port using -p host_ip:host_port:container_port. Without explicit publishing, services inside a bridge-networked container are unreachable from outside the host.',
      exampleLabel: 'Docker CLI',
      example: 'docker run -d -p 127.0.0.1:5432:5432 -e POSTGRES_PASSWORD=dev postgres:16',
      pitfall: 'Using -p 5432:5432 without binding to 127.0.0.1, which binds to 0.0.0.0 and bypasses UFW host firewall rules via Docker iptables chains.'
    },
    {
      index: 11,
      id: 'docker-011',
      term: 'Detached Mode (-d)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Starts a container in the background and prints its container ID instead of attaching stdout, stderr, and stdin to the current terminal. The container continues running until its main process exits or it is explicitly stopped.',
      exampleLabel: 'Docker CLI',
      example: 'docker run -d --name redis-cache -p 127.0.0.1:6379:6379 redis:7-alpine',
      pitfall: 'Running a daemonized wrapper script inside a detached container that backgrounds the real app and exits, causing Docker to stop the container immediately.'
    },
    {
      index: 12,
      id: 'docker-012',
      term: 'Ephemeral Container (--rm)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Instructs the Docker daemon to automatically remove the container and its anonymous volumes as soon as its main process exits. Ideal for one-off migrations, CLI tools, linters, and CI tasks.',
      exampleLabel: 'Docker CLI',
      example: 'docker run --rm -v "$PWD:/work" -w /work golang:1.23 go test ./...',
      pitfall: 'Running one-off commands in cron or CI without --rm, slowly accumulating thousands of stopped containers that exhaust disk space and inodes.'
    },
    {
      index: 13,
      id: 'docker-013',
      term: 'Container Logs (docker logs)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Streams the stdout and stderr output captured from a container main process (PID 1) by the configured logging driver. Containerized apps should log structured JSON to stdout/stderr rather than local files.',
      exampleLabel: 'Docker CLI',
      example: 'docker logs --tail 100 --timestamps -f billing-api',
      pitfall: 'Writing application logs to /var/log/app.log inside the container instead of stdout, making docker logs empty and silently filling the container writable layer.'
    },
    {
      index: 14,
      id: 'docker-014',
      term: 'Interactive Exec (docker exec)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Spawns an additional process inside an already running container sharing its namespaces, typically with -it to attach an interactive shell for debugging or inspecting live state.',
      exampleLabel: 'Docker CLI',
      example: 'docker exec -it billing-api /bin/sh\ndocker exec billing-api env',
      pitfall: 'Assuming /bin/bash exists in minimal alpine or distroless images, or using docker exec in production to hot-patch code instead of deploying a new image.'
    },
    {
      index: 15,
      id: 'docker-015',
      term: 'Container Lifecycle States',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The discrete states a container transitions through: created, running, paused, restarting, exited, and dead. Inspecting the exit code (0 for clean exit, 137 for SIGKILL/OOM, 143 for SIGTERM) is the first step in crash triage.',
      exampleLabel: 'Docker CLI',
      example: 'docker inspect --format "{{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}" billing-api',
      pitfall: 'Deleting a crashed container before checking its exit code, OOMKilled flag, and final log lines.'
    },
    {
      index: 16,
      id: 'docker-016',
      term: 'Environment Variables (-e / ENV)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Key-value configuration injected either at build time via ENV (persisted into the image config) or at runtime via -e / --env-file. Runtime variables cleanly decouple environment-specific config from immutable images.',
      exampleLabel: 'Docker CLI',
      example: 'docker run --rm --env-file .env.staging -e LOG_LEVEL=info billing-api:1.4.2',
      pitfall: 'Hardcoding API keys or database passwords in Dockerfile ENV directives, where anyone with docker inspect or image pull access can read them in plaintext.'
    },
    {
      index: 17,
      id: 'docker-017',
      term: 'Working Directory (WORKDIR)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Sets the active directory for all subsequent RUN, CMD, ENTRYPOINT, COPY, and ADD instructions, automatically creating the directory if it does not exist. Always prefer absolute paths for clarity.',
      exampleLabel: 'Dockerfile',
      example: 'WORKDIR /srv/app\nCOPY go.mod go.sum ./\nRUN go mod download',
      pitfall: 'Using RUN cd /srv/app && ... instead of WORKDIR, because each RUN executes in a fresh shell and discards the working directory change on the next instruction.'
    },
    {
      index: 18,
      id: 'docker-018',
      term: 'COPY vs ADD',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Both instructions transfer files into an image, but COPY is explicit and predictable while ADD also auto-extracts local tarballs and fetches remote URLs. Use COPY by default unless you specifically need local archive extraction.',
      exampleLabel: 'Dockerfile',
      example: 'COPY --chown=app:app dist/ /srv/app/dist/\n# Prefer curl/wget + checksum verification over ADD <url>',
      pitfall: 'Using ADD with a remote URL, which bypasses checksum verification, leaves uncleaned layers, and breaks deterministic offline builds.'
    },
    {
      index: 19,
      id: 'docker-019',
      term: 'CMD vs ENTRYPOINT',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'ENTRYPOINT defines the fixed executable a container always runs, whereas CMD supplies default arguments to ENTRYPOINT (or a default command if ENTRYPOINT is unset) that can be overridden at the end of docker run.',
      exampleLabel: 'Dockerfile',
      example: 'ENTRYPOINT ["/usr/local/bin/migrate"]\nCMD ["--help"]',
      pitfall: 'Mixing shell-form ENTRYPOINT with exec-form CMD, which causes the CMD arguments to be silently ignored by /bin/sh -c.'
    },
    {
      index: 20,
      id: 'docker-020',
      term: 'Docker Hub & Image Pull',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Docker Hub is the default public container registry resolved when an image reference omits a hostname (e.g., nginx:1.27 resolves to docker.io/library/nginx:1.27). Pulling downloads the manifest and only the layers not already cached locally.',
      exampleLabel: 'Docker CLI',
      example: 'docker pull ghcr.io/acme/worker:2.1.0\ndocker pull postgres:16-alpine',
      pitfall: 'Relying on unauthenticated Docker Hub pulls in CI or autoscaling clusters, triggering 429 Too Many Requests outages when shared NAT IPs hit pull rate limits.'
    }
  ]
};
