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
    {
      "index": 1,
      "id": "docker-001",
      "term": "Containers vs. Virtual Machines (Shared Kernel vs. Hypervisor)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A virtual machine (VM) emulates an entire physical computer—complete with virtual hardware and its own full guest operating system—so running three VMs means booting three separate OS kernels. A container, by contrast, is just an ordinary Linux process (or small process tree) running directly on the host OS kernel, wrapped in strict isolation boundaries so it believes it has its own filesystem, network stack, and process table. Think of VMs as detached houses with separate foundations and plumbing, whereas containers are apartments sharing the same building structure and utilities while keeping locked doors between units.",
      "underTheHood": "A hypervisor (Type 1 like KVM/ESXi or Type 2 like VirtualBox) uses hardware virtualization extensions (Intel VT-x / AMD-V) to allocate virtual CPUs, virtual NICs, and dedicated guest RAM pages, resulting in gigabyte-scale disk images and multi-second boot times. Containers eliminate the guest kernel entirely: the host Linux kernel creates isolated views using namespaces (PID, mount, net, UTS, IPC, user) and enforces CPU, memory, and I/O ceilings via cgroups v2, while an overlay filesystem (overlay2) provides the container's rootfs. Because there is no OS boot sequence, container startup is essentially a `clone()` syscall followed by `execve()`, completing in tens of milliseconds with near-native CPU performance and only megabytes of memory overhead. On macOS and Windows, Docker Desktop transparently runs a lightweight Linux VM under the hood so Linux containers can still share a real Linux kernel.",
      "exampleLabel": "Docker CLI",
      "example": "# Compare host kernel with a container's kernel (they are identical on Linux)\nuname -r\n\n# Start a minimal Alpine container and print its kernel version\ndocker run --rm alpine:3.20 uname -r\n\n# Measure container cold-start latency vs. a multi-second VM boot\ntime docker run --rm alpine:3.20 echo \"started in milliseconds\"\n\n# Inspect the container's isolated process table (only PID 1 is visible)\ndocker run --rm alpine:3.20 ps aux",
      "productionUseCase": "Microservice platforms pack dozens of stateless Go, Node.js, or Python services onto a single bare-metal or cloud VM node to maximize compute density and enable sub-second autoscaling during traffic spikes. CI/CD runners spawn fresh, isolated build containers per pull request in milliseconds instead of maintaining slow, stateful VM templates.",
      "pitfalls": [
        "Assuming containers provide the same hard security boundary as VMs: a kernel privilege-escalation vulnerability in the shared host kernel can allow a compromised container process to escape onto the host and affect sibling containers.",
        "Forgetting that Linux containers require a Linux kernel: trying to run a Linux binary directly on a Windows kernel without WSL2 or a lightweight Linux VM will fail because container images do not bundle a kernel."
      ],
      "whenToUse": "Use containers when you need fast startup, high compute density, immutable application packaging, and identical dev-to-production environments across Linux-compatible workloads.",
      "whenNotToUse": "Do not rely solely on standard containers when running untrusted multi-tenant code requiring hardware-level isolation, or when workloads require different OS kernels (such as Windows Server alongside Linux); use VMs, Kata Containers, or Firecracker microVMs instead.",
      "relatedTerms": [
        {
          "label": "Container Image vs. Running Container",
          "href": "#docker-002",
          "relation": "Next"
        },
        {
          "label": "Linux Namespaces Overview",
          "href": "#docker-061",
          "relation": "Related"
        },
        {
          "label": "Alternative OCI Runtimes & Sandboxes (gVisor, Kata, Firecracker)",
          "href": "#docker-079",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 2,
      "id": "docker-002",
      "term": "Container Image vs. Running Container (Immutable Template vs. Process)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A container image is a read-only, immutable blueprint—similar to a compiled binary or a class definition—that bundles your application code, runtime libraries, default environment variables, and startup command. A running container is a live, ephemeral execution instance created from that image, analogous to a running process or an instantiated object in memory. You can launch ten independent containers from the exact same image without those containers modifying the underlying template.",
      "underTheHood": "An OCI container image consists of a JSON manifest, an image configuration JSON (defining `Env`, `Cmd`, `Entrypoint`, `WorkingDir`, and `User`), and an ordered stack of immutable, content-addressed tar+gzip filesystem layers identified by SHA256 digests. When you start a container from an image, the storage driver (typically `overlay2`) stacks those read-only image layers as `lowerdir` and mounts a thin, container-specific read-write `upperdir` on top to form a unified `merged` root filesystem. Any file created or modified by the running process lands exclusively in that container's writable layer via Copy-on-Write (`copy_up`); when the container is removed, its writable layer is discarded while the underlying image layers remain untouched and shared across all other containers.",
      "exampleLabel": "Docker CLI",
      "example": "# Pull an immutable read-only image template locally\ndocker pull nginx:1.27-alpine\n\n# Spawn two isolated container instances from the same image\ndocker run -d --name web-a -p 8081:80 nginx:1.27-alpine\ndocker run -d --name web-b -p 8082:80 nginx:1.27-alpine\n\n# Mutate a file inside web-a's writable layer; web-b and the image stay unchanged\ndocker exec web-a sh -c 'echo \"instance A\" > /usr/share/nginx/html/index.html'\n\n# Inspect the filesystem diff recorded in web-a's ephemeral writable layer\ndocker diff web-a",
      "productionUseCase": "Immutable images let engineering teams build and test a single artifact once in CI, then promote that exact SHA256-verified image through staging and production clusters. If a running container crashes or drifts into a bad state, orchestrators destroy the container instance and respawn a clean copy from the immutable image in seconds.",
      "pitfalls": [
        "Treating a running container like a pet server by SSH-ing or exec-ing in to install packages or edit configs manually; all changes vanish as soon as the container is recreated from the image.",
        "Writing gigabytes of application logs or uploads into the container's ephemeral writable layer instead of streaming logs to stdout or mounting an external volume, which degrades I/O and fills host disk space."
      ],
      "whenToUse": "Use immutable images for every repeatable application deployment and treat containers as disposable execution instances that can be replaced at any time.",
      "whenNotToUse": "Do not store durable state (such as database data files or user uploads) inside a container's writable layer; attach named volumes, bind mounts, or external managed databases and object storage instead.",
      "relatedTerms": [
        {
          "label": "Containers vs. Virtual Machines",
          "href": "#docker-001",
          "relation": "Prerequisite"
        },
        {
          "label": "Image Layers, Immutability & Copy-on-Write",
          "href": "#docker-021",
          "relation": "Next"
        },
        {
          "label": "Stateless vs. Stateful Service Architecture",
          "href": "system-design.html#system-design-008",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 3,
      "id": "docker-003",
      "term": "Docker Architecture Overview (Docker CLI, dockerd, containerd & runc)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Docker is not a single monolithic binary that magically runs containers; it is a modular client-server stack split into distinct responsibilities. The `docker` CLI you type into your terminal is just a thin REST client that sends requests to the Docker daemon (`dockerd`), which delegates container lifecycle and image management to `containerd`, which in turn invokes `runc` to ask the Linux kernel to spawn the isolated process. Once the container is running, `runc` exits immediately and a tiny per-container supervisor (`containerd-shim`) stays attached so containers can even survive a daemon restart.",
      "underTheHood": "When you execute `docker run`, the CLI translates flags into an HTTP/JSON payload sent over the local Unix domain socket `/var/run/docker.sock` (or a TLS-secured TCP/SSH endpoint) to `dockerd`. The daemon coordinates higher-level concerns like BuildKit builds, bridge networks, volumes, and logging drivers, then issues gRPC calls to `containerd`. `containerd` pulls and unpacks OCI image layers into snapshots, prepares an OCI runtime bundle (`config.json` + rootfs), and forks a `containerd-shim-runc-v2` process that executes `runc`. `runc` configures Linux namespaces, cgroups, seccomp, and `pivot_root()`, launches the container's PID 1 process, and exits, leaving `containerd-shim` to own stdio pipes and report exit status back up the stack.",
      "exampleLabel": "Docker CLI",
      "example": "# Inspect client and server (dockerd, containerd, runc) versions\ndocker version\n\n# Display daemon storage driver, cgroup driver, and active OCI runtimes\ndocker info --format '{{.Driver}} | {{.CgroupDriver}} | {{.DefaultRuntime}}'\n\n# Query the Docker Engine REST API directly over the Unix socket\ncurl --unix-socket /var/run/docker.sock http://localhost/_ping\n\n# List active Docker contexts (local socket vs. remote SSH/TLS daemons)\ndocker context ls",
      "productionUseCase": "Understanding the decoupled stack explains why Kubernetes can run directly on `containerd` without `dockerd` while still executing the exact same OCI images you build with `docker build`. It also enables platform engineers to enable `live-restore` in `dockerd` so upgrading the Docker daemon does not kill running production containers.",
      "pitfalls": [
        "Mounting `/var/run/docker.sock` into an untrusted application container for convenience, which effectively grants full host root privileges because anyone who can talk to the daemon can bind-mount `/` from the host.",
        "Assuming the `docker` CLI runs containers locally inside the terminal process; if `DOCKER_HOST` or a remote `docker context` is active, commands silently execute on a remote server."
      ],
      "whenToUse": "Use the full Docker Engine stack (`docker` CLI + `dockerd`) for local development, BuildKit image builds, and Compose workflows where developer ergonomics and integrated networking matter.",
      "whenNotToUse": "Do not install the full `dockerd` daemon on production Kubernetes worker nodes where only OCI image pulling and container execution are needed; use `containerd` or `CRI-O` directly to minimize attack surface and overhead.",
      "relatedTerms": [
        {
          "label": "Container Image vs. Running Container",
          "href": "#docker-002",
          "relation": "Prerequisite"
        },
        {
          "label": "containerd, containerd-shim & Daemonless Persistence",
          "href": "#docker-072",
          "relation": "Related"
        },
        {
          "label": "runc & Low-Level clone()/unshare()/pivot_root() Flow",
          "href": "#docker-073",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 4,
      "id": "docker-004",
      "term": "Running Your First Container (docker run, Interactive -it & Detached -d)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`docker run` is a compound convenience command that pulls an image if missing, creates a new container from it, and starts the container's main process. By default, it runs in the foreground attached to your terminal, which is great for quick one-off scripts; adding `-it` wires up your keyboard and a virtual terminal for interactive shells, while `-d` launches long-running services like web servers or databases in the background.",
      "underTheHood": "Under the hood, `docker run` sequentially calls the Engine API endpoints `POST /containers/create` followed by `POST /containers/{id}/start`, plus `POST /images/create` if the image is not present in the local store. The `-i` (`--interactive`) flag keeps the container's `STDIN` stream open even when not attached, while `-t` (`--tty`) allocates a pseudo-terminal (`pty`) pair inside the container so line-buffered shells, colors, and `Ctrl+C` terminal signals work properly. Conversely, `-d` (`--detach`) instructs the CLI to print the 64-character container ID and return immediately without attaching to stdio streams, leaving `containerd-shim` to pipe stdout/stderr to the configured logging driver.",
      "exampleLabel": "Docker CLI",
      "example": "# Run a one-off foreground command and auto-remove the container on exit\ndocker run --rm alpine:3.20 echo \"Hello from an isolated container\"\n\n# Start an interactive shell (-i keeps STDIN open, -t allocates a pseudo-TTY)\ndocker run --rm -it alpine:3.20 /bin/sh\n\n# Run a background web server (-d detached), named, with port 8080 mapped to 80\ndocker run -d --name demo-nginx -p 8080:80 nginx:1.27-alpine\n\n# Verify the detached container is serving HTTP traffic\ncurl -sI http://localhost:8080 | head -n 1",
      "productionUseCase": "Developers use `docker run --rm -it` to test database migrations, run language-specific linters without installing host toolchains, or reproduce Linux-only bugs on macOS/Windows. Operations teams use detached mode (`-d`) with explicit `--name`, restart policies, and resource flags when running standalone services on single-host Docker nodes.",
      "pitfalls": [
        "Passing `-t` (pseudo-TTY) inside non-interactive CI/CD pipelines or piping scripts, which causes `the input device is not a TTY` errors or injects unwanted ANSI escape codes into structured log output.",
        "Forgetting to specify `--name` when starting detached containers, forcing you to hunt through randomly generated names like `jolly_curie` when inspecting logs or stopping the service."
      ],
      "whenToUse": "Use `docker run` for ad-hoc single-container tasks, quick troubleshooting utilities, and learning how specific flags map to container runtime configuration.",
      "whenNotToUse": "Do not manage multi-container stacks with long, imperative `docker run` shell scripts; use `compose.yaml` (`docker compose up`) or declarative cluster manifests so configuration stays version-controlled and reproducible.",
      "relatedTerms": [
        {
          "label": "Container Process Lifecycle & Ephemeral Cleanup",
          "href": "#docker-005",
          "relation": "Next"
        },
        {
          "label": "Port Publishing (-p) vs. Documentation (EXPOSE)",
          "href": "#docker-013",
          "relation": "Related"
        },
        {
          "label": "Standard Streams & Viewing Container Output",
          "href": "#docker-014",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 5,
      "id": "docker-005",
      "term": "Container Process Lifecycle & Ephemeral Cleanup (ps, stop, kill, --rm)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A container lives only as long as its main foreground process (PID 1) is running; the moment PID 1 exits, the container transitions from `Up` to `Exited` rather than staying alive like an idle VM. Stopping a container (`docker stop`) politely asks the app to shut down gracefully, whereas `docker kill` terminates it immediately. Even after exiting, a container's metadata and writable filesystem remain on disk until you remove it with `docker rm` or avoid the clutter upfront with `--rm`.",
      "underTheHood": "Container states follow a deterministic machine managed by `containerd`: `created -> running -> paused/restarting -> exited -> dead`. `docker ps` queries only `running` containers, while `docker ps -a` lists all states including `Exited` containers and their exit codes (such as `0` for clean exit, `137` for SIGKILL/OOM, or `143` for SIGTERM). `docker stop` sends `SIGTERM` (or the image's `STOPSIGNAL`) to container PID 1 and waits for a default 10-second grace period (configurable via `-t`) before escalating to an uncatchable `SIGKILL`; `docker kill` sends `SIGKILL` immediately. Passing `--rm` at creation sets `HostConfig.AutoRemove=true`, instructing `dockerd` to delete the container's writable layer and anonymous volumes as soon as PID 1 terminates.",
      "exampleLabel": "Docker CLI",
      "example": "# List running containers vs. all containers including exited ones\ndocker ps\ndocker ps -a --format \"table {{.Names}}\\t{{.Status}}\\t{{.Image}}\"\n\n# Gracefully stop a container with a 15-second drain timeout before SIGKILL\ndocker stop -t 15 demo-nginx\n\n# Force-terminate an unresponsive container immediately with SIGKILL\ndocker kill stuck-worker\n\n# Remove a stopped container (-v also deletes anonymous volumes)\ndocker rm -v demo-nginx\n\n# Run an ephemeral utility that auto-cleans its filesystem on exit\ndocker run --rm alpine:3.20 sh -c 'sleep 1 && echo done'",
      "productionUseCase": "During rolling deployments, orchestrators mirror `docker stop -t 30` so Go or Node.js HTTP servers receive `SIGTERM`, stop accepting new requests, finish in-flight database transactions, and exit cleanly with code `0` instead of dropping active customer connections.",
      "pitfalls": [
        "Running `docker kill` or `docker rm -f` routinely against stateful services like PostgreSQL or Redis, which skips `SIGTERM` graceful flush routines and risks corrupting write-ahead logs or losing in-memory buffers.",
        "Omitting `--rm` on frequent cron or CI one-off `docker run` jobs, leaving thousands of stopped containers and anonymous volumes that silently exhaust host disk inodes."
      ],
      "whenToUse": "Always use `docker stop` (with an appropriate `-t` grace period) for orderly shutdowns and `--rm` for short-lived CLI tasks, migrations, and test runners.",
      "whenNotToUse": "Do not use `--rm` when debugging a crashing container whose post-mortem filesystem, exit code, or logs you need to inspect via `docker logs` or `docker cp` after it exits; also note `--rm` cannot be combined with `--restart`.",
      "relatedTerms": [
        {
          "label": "Running Your First Container",
          "href": "#docker-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Troubleshooting Container Exit Codes",
          "href": "#docker-040",
          "relation": "Related"
        },
        {
          "label": "Graceful Shutdown (signal.NotifyContext & Draining)",
          "href": "golang.html#golang-049",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 6,
      "id": "docker-006",
      "term": "Dockerfile Fundamentals & The FROM Base Image Instruction",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A Dockerfile is a declarative, top-to-bottom recipe that tells Docker how to assemble a custom container image from scratch or on top of an existing parent image. Every valid build stage must begin with a `FROM` instruction (aside from global `ARG` directives or parser directives like `# syntax=...`), which establishes the starting filesystem—such as a minimal Debian or Alpine Linux userland, or a pre-installed language runtime like Node.js or Go.",
      "underTheHood": "When you run `docker build`, BuildKit parses the Dockerfile into a Low-Level Build (LLB) directed acyclic graph (DAG) of filesystem operations. Each `FROM` instruction initializes a new build stage by pulling the specified parent image manifest and layers (or creating an empty root filesystem when `FROM scratch` is used). Instructions that modify the filesystem (`RUN`, `COPY`, `ADD`) generate new content-addressed read-only layers on top of the base image, whereas metadata instructions (`ENV`, `WORKDIR`, `EXPOSE`, `CMD`, `USER`) primarily mutate the image's OCI configuration JSON. Naming a stage with `FROM ... AS builder` enables multi-stage builds where later stages copy only compiled artifacts from earlier stages.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\n# Pin a specific minor version and slim OS variant for reproducible builds\nFROM node:22.12-bookworm-slim AS runtime\n\n# Set metadata labels following OCI image spec conventions\nLABEL org.opencontainers.image.source=\"https://github.com/acme/orders-api\"\n\n# Define working directory, install production dependencies, and copy app code\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY src/ ./src/\n\n# Run the Node.js server as a non-root user\nUSER node\nCMD [\"node\", \"src/server.js\"]",
      "productionUseCase": "Teams commit a `Dockerfile` right alongside application source code in Git so every engineer and CI runner builds the exact same Linux userland, runtime version, and dependency tree without maintaining fragile server provisioning scripts.",
      "pitfalls": [
        "Using floating base tags like `FROM node:latest` or `FROM ubuntu`, which silently pull breaking major OS or runtime upgrades months later and break reproducible builds.",
        "Picking a bloated full OS image (e.g., `node:22` at ~1.1 GB with compilers and unused utilities) instead of a slim or distroless variant, dramatically inflating image pull times and CVE vulnerability surface."
      ],
      "whenToUse": "Use a Dockerfile whenever you need a reproducible, version-controlled, auditable container image tailored to your application's exact runtime and dependencies.",
      "whenNotToUse": "Do not write a custom Dockerfile when an official, well-maintained upstream image (such as `postgres:16-alpine` or `redis:7-alpine`) already meets your needs via environment variables and mounted config files.",
      "relatedTerms": [
        {
          "label": "Build Context & .dockerignore",
          "href": "#docker-007",
          "relation": "Next"
        },
        {
          "label": "Multi-Stage Builds",
          "href": "#docker-041",
          "relation": "Related"
        },
        {
          "label": "Minimal Base Images Compared (Slim, Alpine, Distroless, Scratch)",
          "href": "#docker-042",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 7,
      "id": "docker-007",
      "term": "Build Context & Preventing Context Bloat with .dockerignore",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "The trailing dot (`.`) in `docker build -t myapp .` does not just tell Docker where the Dockerfile lives—it defines the build context, which is the entire directory tree made available to `COPY` and `ADD` instructions. Without a `.dockerignore` file, Docker sends or scans everything inside that folder—including `.git` history, host `node_modules`, test datasets, and `.env` secrets—slowing down builds, busting layer caches, and risking accidental secret leaks into the image.",
      "underTheHood": "With legacy builders, the Docker CLI archived the entire build context directory into a tar stream and uploaded it over the daemon socket before building began; with modern BuildKit, the client uses a gRPC file-sync session to transfer only files referenced by `COPY`/`ADD`, but `.dockerignore` is still evaluated first to filter paths and compute content hashes. Any unignored file matched by `COPY . .` (such as a `.git/HEAD` change or a temporary log file) alters the layer's input checksum and invalidates the cache for that instruction and every subsequent layer. `.dockerignore` follows Go `filepath.Match` syntax with `**` globbing and `!` negation rules, and you can even place a per-Dockerfile ignore file named `<DockerfileName>.dockerignore` beside a custom Dockerfile.",
      "exampleLabel": "Dockerfile",
      "example": "# .dockerignore — place in the root of your Docker build context\n# Exclude version control history and local editor metadata\n.git\n.gitignore\n.vscode\n\n# Exclude host-installed dependencies and build caches (install cleanly in image)\nnode_modules\ndist\ncoverage\n\n# Never allow local secrets or environment files into the build context\n.env\n.env.*\n*.pem\n*.key\n\n# Exclude docs and tests not needed at runtime\nREADME.md\n**/*.test.js",
      "productionUseCase": "In monorepos or Node.js/Go repositories with hundreds of megabytes of `.git` objects, test fixtures, and local `node_modules`, a strict `.dockerignore` cuts CI build initialization from tens of seconds to milliseconds and enforces a hard guardrail preventing developer `.env` credentials from ever entering a `COPY . .` layer.",
      "pitfalls": [
        "Assuming Docker automatically reads `.gitignore`: Docker completely ignores `.gitignore`, so files like `.env` and `node_modules` will be copied straight into your image unless explicitly listed in `.dockerignore`.",
        "Writing `COPY .. /app` to reach files outside the build context directory; Docker strictly rejects parent-directory traversal for build reproducibility and security—you must widen the context root and pass `-f path/to/Dockerfile` instead."
      ],
      "whenToUse": "Always create a `.dockerignore` file in every repository with a Dockerfile, especially before using broad instructions like `COPY . .`.",
      "whenNotToUse": "Do not over-ignore files required during compilation (such as `go.mod`, `package-lock.json`, or `tsconfig.json`), and do not use `.dockerignore` as your sole secret-management strategy—combine it with BuildKit secret mounts and CI secret scanning.",
      "relatedTerms": [
        {
          "label": "Dockerfile Fundamentals & FROM",
          "href": "#docker-006",
          "relation": "Prerequisite"
        },
        {
          "label": "Layer Caching & Ordering Dockerfile Instructions",
          "href": "#docker-022",
          "relation": "Next"
        },
        {
          "label": "Ignoring Generated & Secret Files (.gitignore)",
          "href": "git.html#git-012",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 8,
      "id": "docker-008",
      "term": "The RUN Instruction & Chaining Shell Commands cleanly",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "The `RUN` instruction executes commands during `docker build` to install OS packages, compile binaries, or prepare directories, and commits the resulting filesystem changes as a new immutable image layer. Because each `RUN` instruction creates its own permanent layer, chaining related install-and-cleanup steps inside a single `RUN` command (using `&&`) ensures temporary package caches are deleted before the layer is frozen.",
      "underTheHood": "During a build, BuildKit mounts the previous stage's filesystem layers, spawns an ephemeral build container executing `/bin/sh -c \"<command>\"` (in shell form) or direct `execve` (in JSON exec form), captures the filesystem diff in the overlay upperdir, and commits that diff as a new read-only layer. Because lower layers are immutable, running `apt-get update && apt-get install ...` in one `RUN` and `rm -rf /var/lib/apt/lists/*` in a *second* `RUN` does not shrink the image—it merely writes overlay2 whiteout markers in the upper layer while the deleted megabytes stay trapped in the lower layer forever. Using `set -eux` (or `set -euo pipefail` with `SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]`) prevents silent mid-pipeline failures from producing broken images.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\nFROM debian:bookworm-slim\n\n# Always combine apt-get update, install, and cache cleanup in ONE RUN layer\nRUN set -eux; \\\n    apt-get update; \\\n    DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \\\n      ca-certificates \\\n      curl \\\n      tzdata; \\\n    rm -rf /var/lib/apt/lists/*\n\n# Verify the installed binary works during build time\nRUN curl --version",
      "productionUseCase": "Production Dockerfiles chain package updates, `--no-install-recommends` installs, and `/var/lib/apt/lists/*` cleanup into one `RUN` block to shave 50–150 MB off base layers, speeding up cluster-wide image pulls during autoscaling events.",
      "pitfalls": [
        "Splitting `RUN apt-get update` and `RUN apt-get install -y pkg` across two separate `RUN` instructions: Docker caches the stale `apt-get update` layer, causing future builds that add a new package to fail with 404 Not Found errors.",
        "Deleting temporary build tarballs or package caches in a subsequent `RUN` instruction, which leaves the original files permanently embedded in the earlier image layer and bloats image size."
      ],
      "whenToUse": "Use chained `RUN` commands whenever a step downloads, unpacks, or builds temporary artifacts that should be cleaned up in the same layer; use `RUN` with `--mount=type=cache` in BuildKit for repeated package installs.",
      "whenNotToUse": "Do not cram unrelated, fast-changing application build steps into the same `RUN` instruction as slow OS package installs, because editing app code would invalidate the cache and force slow OS package reinstalls on every build.",
      "relatedTerms": [
        {
          "label": "Setting Working Directories with WORKDIR",
          "href": "#docker-009",
          "relation": "Next"
        },
        {
          "label": "Overlay2 Whiteout Files & copy_up Latency",
          "href": "#docker-068",
          "relation": "Related"
        },
        {
          "label": "BuildKit Persistent Package Cache Mounts",
          "href": "#docker-051",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 9,
      "id": "docker-009",
      "term": "Setting Working Directories with WORKDIR",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`WORKDIR` sets the default current working directory inside the container for every subsequent `RUN`, `CMD`, `ENTRYPOINT`, `COPY`, and `ADD` instruction—and for anyone who later launches or `docker exec`s into the container. Unlike running `RUN cd /app`, which only lasts for that single subshell and vanishes on the next line, `WORKDIR` persists across layers and automatically creates the directory if it does not yet exist.",
      "underTheHood": "Each `RUN` instruction spawns a brand-new shell process whose initial working directory is read from the image configuration's `Config.WorkingDir` field. Calling `RUN cd /app` changes the current working directory (`chdir`) only inside that ephemeral build subshell, so the next `RUN` reverts to `/` or the previous `WORKDIR`. By contrast, `WORKDIR /app` updates `Config.WorkingDir` in the image metadata and ensures the target path exists on the filesystem (creating it owned by the currently active `USER` or `root` if no `USER` is set). Relative `WORKDIR` paths resolve relative to the previous `WORKDIR` (e.g., `WORKDIR /srv` followed by `WORKDIR api` yields `/srv/api`), and `ENV` variables can be interpolated inside `WORKDIR`.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\nFROM golang:1.23-alpine\n\n# Create and switch to an absolute application directory\nWORKDIR /src/orders\n\n# Subsequent COPY and RUN instructions execute inside /src/orders automatically\nCOPY go.mod go.sum ./\nRUN go mod download\n\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/orders ./cmd/orders\n\n# Relative WORKDIR appends to the previous path (/src/orders/migrations)\nWORKDIR migrations\nRUN ls -la",
      "productionUseCase": "Standardizing `WORKDIR /app` (or `/srv/service`) across all team Dockerfiles ensures relative paths in `COPY . .`, runtime config loaders, and `docker exec` debugging sessions always land in the exact application root without fragile `cd` chains.",
      "pitfalls": [
        "Using `RUN cd /app` followed by `RUN npm install` on the next line, which silently runs `npm install` in `/` because each `RUN` starts a fresh shell at the configured `WORKDIR`.",
        "Setting `WORKDIR /app` while still `root`, then switching to `USER nonroot` later without `chown`-ing `/app`, causing the non-root process to fail with `EACCES: permission denied` if it needs to write inside `/app`."
      ],
      "whenToUse": "Always use absolute `WORKDIR` paths (such as `WORKDIR /app`) early in every Dockerfile stage instead of `RUN mkdir -p ... && cd ...`.",
      "whenNotToUse": "Do not chain multiple obscure relative `WORKDIR` instructions across a long Dockerfile where readers cannot immediately tell what directory a `COPY` or `CMD` targets; prefer explicit absolute paths.",
      "relatedTerms": [
        {
          "label": "The RUN Instruction & Chaining Shell Commands",
          "href": "#docker-008",
          "relation": "Prerequisite"
        },
        {
          "label": "Copying Files: COPY vs. ADD",
          "href": "#docker-010",
          "relation": "Next"
        },
        {
          "label": "Least-Privilege Execution with Non-Root USER",
          "href": "#docker-043",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 10,
      "id": "docker-010",
      "term": "Copying Files: COPY vs. ADD (Security & Auto-Extraction Differences)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Both `COPY` and `ADD` transfer files from your build context into the container image, but `COPY` is strictly transparent and predictable: it only copies local files and directories verbatim. `ADD` has hidden extra magic—it automatically extracts local tar archives (`.tar.gz`, `.tar.xz`, etc.) into the destination directory and can download remote HTTP/HTTPS URLs or Git repositories—making `COPY` the safer default unless you specifically want tar auto-extraction.",
      "underTheHood": "When BuildKit processes `COPY src dest`, it hashes the source files (content, permissions, and metadata) to compute a deterministic layer cache key and streams the exact bytes into the destination path; `COPY --from=<stage>` can also copy build artifacts across multi-stage build stages, and `--chown=uid:gid` sets ownership directly in the new layer without duplicating files via a separate `RUN chown` (which would trigger overlay2 `copy_up` and double layer size). `ADD` inspects the magic bytes of local files and transparently invokes tar decompression if it recognizes a supported archive format, which can cause unexpected directory trees or zip-slip style surprises. For remote URLs, `ADD https://...` does not support authentication headers cleanly, cannot verify SHA256 checksums inline without BuildKit `--checksum`, and leaves downloaded archives permanently in that layer even if deleted later.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\nFROM node:22-bookworm-slim\nWORKDIR /app\n\n# Prefer COPY for transparent file transfer and atomic ownership assignment\nCOPY --chown=node:node package.json package-lock.json ./\nRUN npm ci --omit=dev\n\n# Copy source directory explicitly (trailing slash ensures directory semantics)\nCOPY --chown=node:node src/ ./src/\n\n# Only use ADD when you explicitly want automatic local tarball extraction\n# ADD ./assets/static-bundle.tar.gz /app/public/\nUSER node\nCMD [\"node\", \"src/index.js\"]",
      "productionUseCase": "Security-conscious teams enforce Hadolint rule `DL3020` in CI to ban `ADD` for normal files and remote downloads, using `COPY --chown` for local files and `RUN curl -fsSL ... | sha256sum -c` for remote downloads so checksums are verified and temporary tarballs are deleted in the same layer.",
      "pitfalls": [
        "Using `ADD https://example.com/tool.tar.gz /tmp/` followed by `RUN tar -xzf` and `RUN rm`, which leaves the downloaded archive permanently trapped in the `ADD` layer and skips cryptographic checksum verification.",
        "Running `COPY . /app` followed by `RUN chown -R appuser:appuser /app` in a separate layer, which triggers overlay2 `copy_up` on every copied file and doubles the final image size instead of using `COPY --chown=appuser:appuser . /app`."
      ],
      "whenToUse": "Use `COPY` (with `--chown` when running as non-root and `--from` in multi-stage builds) for 99% of file transfers; reserve `ADD` strictly for intentional local tarball auto-extraction or `ADD --checksum=sha256:...` with BuildKit.",
      "whenNotToUse": "Do not use `ADD` for fetching unverified remote URLs or copying plain application source files where implicit tar extraction could cause subtle bugs or security issues.",
      "relatedTerms": [
        {
          "label": "Setting Working Directories with WORKDIR",
          "href": "#docker-009",
          "relation": "Prerequisite"
        },
        {
          "label": "Build-Time vs. Runtime Configuration: ARG vs. ENV",
          "href": "#docker-011",
          "relation": "Next"
        },
        {
          "label": "Production Dockerfile Linting (Hadolint) & dive",
          "href": "#docker-060",
          "relation": "Related"
        }
      ]
    }
  ]
};
