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
    },
    {
      "index": 11,
      "id": "docker-011",
      "term": "Build-Time vs. Runtime Configuration: ARG vs. ENV",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`ARG` defines a build-time variable that exists only while `docker build` is running—perfect for parameterizing a base image version, Git commit SHA, or build flag via `--build-arg`—and disappears once the image is built. `ENV` defines a persistent environment variable baked into the final image's metadata so it is available both during remaining build steps and inside every running container spawned from that image (where it can still be overridden with `docker run -e`).",
      "underTheHood": "During a build, BuildKit injects `ARG` values into the build environment of subsequent `RUN` instructions within the same `FROM` stage (an `ARG` declared before the first `FROM` is in global scope and must be re-declared with bare `ARG NAME` inside a stage to be visible there). Neither `ARG` nor `ENV` is secret: `ARG` values are recorded in the image's build history (`docker history`), and `ENV` values are stored in plaintext inside the OCI image config JSON (`docker inspect`). Changing an `ARG` value invalidates the layer cache starting at the first `RUN` instruction that consumes it, whereas changing an `ENV` invalidates the cache immediately at the `ENV` line itself.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\n# Global ARG usable inside FROM; disappears after FROM unless re-declared\nARG NODE_VERSION=22.12\nFROM node:${NODE_VERSION}-bookworm-slim\n\n# Stage-scoped build-time ARG (pass via: docker build --build-arg APP_SHA=$(git rev-parse --short HEAD) .)\nARG APP_SHA=dev\nWORKDIR /app\n\n# Persist safe runtime defaults with ENV (overridable via docker run -e LOG_LEVEL=debug)\nENV NODE_ENV=production \\\n    PORT=3000 \\\n    LOG_LEVEL=info \\\n    GIT_SHA=${APP_SHA}\n\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY src/ ./src/\nCMD [\"node\", \"src/server.js\"]",
      "productionUseCase": "CI pipelines pass `--build-arg APP_SHA=$GITHUB_SHA` to bake the exact Git commit into a service's `/health` endpoint via `ENV GIT_SHA=${APP_SHA}`, while injecting per-environment values like `DATABASE_URL` and `LOG_LEVEL` at container startup via `-e` or orchestrator config maps so one immutable image runs across dev, staging, and production.",
      "pitfalls": [
        "Passing API keys, npm tokens, or database passwords via `ARG` or `ENV` in a Dockerfile: both are trivially recoverable in plaintext via `docker history --no-trunc` or `docker inspect`, permanently leaking credentials into your registry.",
        "Declaring an `ARG` before `FROM` and expecting it to work in a `RUN` command below `FROM` without re-declaring bare `ARG VAR_NAME` inside the build stage."
      ],
      "whenToUse": "Use `ARG` for non-sensitive build parameters (version pins, commit SHAs, target platform flags) and `ENV` for safe runtime defaults (`NODE_ENV`, `PATH`, default ports).",
      "whenNotToUse": "Never use `ARG` or `ENV` for build-time or runtime secrets; use BuildKit `--mount=type=secret` during builds and orchestrator secret stores or mounted tmpfs secret files at runtime.",
      "relatedTerms": [
        {
          "label": "Leak-Free Build Credentials with BuildKit Secret Mounts",
          "href": "#docker-052",
          "relation": "Related"
        },
        {
          "label": "Process Execution: CMD vs. ENTRYPOINT",
          "href": "#docker-012",
          "relation": "Next"
        },
        {
          "label": "Fail-Fast Environment & Schema Configuration Pattern",
          "href": "nodejs-patterns.html#nodejs-patterns-020",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 12,
      "id": "docker-012",
      "term": "Process Execution: CMD vs. ENTRYPOINT (Exec Form vs. Shell Form)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`ENTRYPOINT` defines the fixed executable that turns a container into a dedicated command or service, while `CMD` provides default arguments to `ENTRYPOINT` (or a default command if no `ENTRYPOINT` is set) that users can easily override at the end of `docker run`. Equally critical is how you write them: JSON array exec form (`[\"node\", \"server.js\"]`) launches your app directly as PID 1, whereas shell form (`node server.js`) silently wraps it inside `/bin/sh -c`, which blocks clean shutdown signals.",
      "underTheHood": "In the OCI image config JSON, `Entrypoint` and `Cmd` are string arrays concatenated together as `argv` when `runc` calls `execve()`. When you write exec form (`CMD [\"./api\", \"--port=8080\"]`), no shell is spawned, so your binary runs directly as PID 1 and immediately receives `SIGTERM` from `docker stop`. When you write shell form (`CMD ./api --port=8080`), Docker stores `[\"/bin/sh\", \"-c\", \"./api --port=8080\"]`: `/bin/sh` becomes PID 1 and forks `./api` as a child process, but POSIX `sh` does not forward `SIGTERM` to child processes, causing `docker stop` to hang for 10 seconds until `SIGKILL` abruptly terminates the container. Note that exec form does not perform `$VAR` environment variable expansion unless you explicitly invoke a shell or read `os.Getenv`/`process.env` inside your application.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\nFROM alpine:3.20\nRUN apk add --no-cache curl\n\n# Pattern 1: ENTRYPOINT (fixed binary) + CMD (overridable default flags)\n# Both use JSON exec form so curl runs directly as PID 1\nENTRYPOINT [\"curl\", \"-fsS\"]\nCMD [\"--help\"]\n\n# Usage examples:\n# docker run --rm my-curl                     -> runs: curl -fsS --help\n# docker run --rm my-curl https://example.com -> runs: curl -fsS https://example.com\n# docker run --rm --entrypoint /bin/sh my-curl -c 'echo override'",
      "productionUseCase": "Teams pair `ENTRYPOINT [\"/usr/local/bin/orders-api\"]` with `CMD [\"--addr=:8080\", \"--log-format=json\"]` in exec form so the container always executes the compiled server binary as PID 1 (receiving `SIGTERM` cleanly during rolling updates) while letting operators tweak CLI flags per deployment without rebuilding the image.",
      "pitfalls": [
        "Using shell form (`CMD node server.js`) in production, which makes `/bin/sh` PID 1 and swallows `SIGTERM`, causing every deployment rollout to stall for 10–30 seconds and end with an abrupt `SIGKILL`.",
        "Writing single quotes inside JSON exec form (`CMD ['node', 'server.js']`), which is invalid JSON and silently causes Docker to fall back to shell form, failing at runtime with a syntax error."
      ],
      "whenToUse": "Use exec form `ENTRYPOINT` + `CMD` when building focused CLI wrapper images or microservices with overridable flags, and standalone exec form `CMD` for general-purpose runtime images.",
      "whenNotToUse": "Do not use shell form for long-running services unless you explicitly use `exec` as the final shell statement (e.g., `exec \"$@\"` in an entrypoint wrapper script) so the application replaces the shell as PID 1.",
      "relatedTerms": [
        {
          "label": "Build-Time vs. Runtime Configuration: ARG vs. ENV",
          "href": "#docker-011",
          "relation": "Prerequisite"
        },
        {
          "label": "PID 1 Signal Handling, SIGTERM Traps & Graceful Shutdown",
          "href": "#docker-048",
          "relation": "Next"
        },
        {
          "label": "Graceful Shutdown Pattern (SIGTERM & Server Drain)",
          "href": "nodejs-patterns.html#nodejs-patterns-058",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 13,
      "id": "docker-013",
      "term": "Port Publishing (-p host:container) vs. Documentation (EXPOSE)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`EXPOSE 8080` in a Dockerfile does not actually open a port on your host machine or make your container reachable from your browser—it is strictly metadata documenting which port the application inside the container listens on. To actually route traffic from your host network into the container's isolated network namespace, you must explicitly publish the port at runtime with `-p hostPort:containerPort` (or `-P` to auto-map all exposed ports to random host ports).",
      "underTheHood": "Every container on a bridge network gets its own private network namespace (`netns`) and virtual IP (e.g., `172.17.0.2`), unreachable from outside the host by default. `EXPOSE 8080/tcp` simply writes `\"8080/tcp\": {}` into the OCI image config's `ExposedPorts` map. When you pass `-p 127.0.0.1:8080:3000`, `dockerd` configures `iptables`/`nftables` DNAT rules (and a `docker-proxy` userland listener if needed) that forward incoming TCP packets on host `127.0.0.1:8080` directly to `<container-ip>:3000`. Crucially, omitting the host IP (`-p 8080:3000`) binds to `0.0.0.0` (all host interfaces) and inserts DNAT rules in the `PREROUTING` chain that bypass standard `ufw`/`INPUT` firewall rules on Linux.",
      "exampleLabel": "Docker CLI",
      "example": "# Bind to loopback ONLY so a local database is not exposed to the LAN/internet\ndocker run -d --name local-pg \\\n  -e POSTGRES_PASSWORD=devpass \\\n  -p 127.0.0.1:5432:5432 \\\n  postgres:16-alpine\n\n# Map host port 8080 to container port 80 on all interfaces\ndocker run -d --name web -p 8080:80 nginx:1.27-alpine\n\n# Inspect active host-to-container port mappings\ndocker port web\n\n# Publish all EXPOSEd ports to random ephemeral host ports (-P)\ndocker run -d --name web-ephemeral -P nginx:1.27-alpine",
      "productionUseCase": "Backend services inside a user-defined Docker network communicate directly over their container ports without publishing anything to the host, while only the reverse proxy (Nginx/Envoy/Traefik) publishes ports `80` and `443` externally—shrinking the host's network attack surface.",
      "pitfalls": [
        "Binding a container app to `127.0.0.1` instead of `0.0.0.0` inside the container: even with `-p 8080:8080`, connections from the host fail with `Connection reset by peer` because the container's loopback interface is isolated from its `eth0` bridge interface.",
        "Publishing internal databases with `-p 5432:5432` on a public cloud VM without `127.0.0.1:`, inadvertently exposing the database to the public internet because Docker's `iptables` DNAT rules bypass `ufw` host firewall rules."
      ],
      "whenToUse": "Always include `EXPOSE` in Dockerfiles as self-documenting metadata, and use `-p 127.0.0.1:<host>:<container>` locally or `-p <host>:<container>` only for intentional ingress gateways.",
      "whenNotToUse": "Do not publish ports to the host for internal-only services (such as Redis or Postgres) that only need to talk to sibling containers; connect them via a user-defined bridge network instead.",
      "relatedTerms": [
        {
          "label": "Default Bridge vs. User-Defined Bridge Networks",
          "href": "#docker-028",
          "relation": "Next"
        },
        {
          "label": "iptables / nftables NAT Masquerading & Port Forwarding",
          "href": "#docker-064",
          "relation": "Related"
        },
        {
          "label": "Forward Proxy vs. Reverse Proxy",
          "href": "system-design.html#system-design-015",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 14,
      "id": "docker-014",
      "term": "Standard Streams & Viewing Container Output (docker logs -f)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Containers are designed to follow the Twelve-Factor App principle for logging: applications should write structured logs directly to standard output (`stdout`) and standard error (`stderr`) rather than managing log files inside the container. Docker intercepts those two streams automatically and lets you tail, filter by timestamp, or forward them to centralized log aggregators using `docker logs`.",
      "underTheHood": "`containerd-shim` opens FIFO pipes connected to the container's PID 1 `stdout` (FD 1) and `stderr` (FD 2) and streams every line to the Docker daemon's configured logging driver—by default `json-file`, which writes JSON-wrapped log entries to `/var/lib/docker/containers/<id>/<id>-json.log` on the host. Because `json-file` has no default size limit unless `max-size` and `max-file` are configured, verbose apps can fill the host root disk. Running `docker logs -f --tail 100 --timestamps` streams from the daemon's log reader API; note that if a background daemon inside the container writes to `/var/log/app.log` instead of FD 1/2, `docker logs` will show nothing.",
      "exampleLabel": "Docker CLI",
      "example": "# Tail the last 50 log lines with timestamps and follow new output live\ndocker logs -f --tail 50 --timestamps demo-nginx\n\n# Filter logs emitted within the last 10 minutes\ndocker logs --since 10m demo-nginx\n\n# Separate stdout and stderr when piping to jq or grep\ndocker logs demo-nginx 2>errors.log 1>access.log\n\n# Run a container with built-in log rotation to prevent disk exhaustion\ndocker run -d --name api \\\n  --log-driver json-file \\\n  --log-opt max-size=20m --log-opt max-file=5 \\\n  nginx:1.27-alpine",
      "productionUseCase": "Microservices emit single-line JSON logs to `stdout` (using Go's `log/slog` or Node.js Pino), while a host log shipper (Fluent Bit, Vector, or OpenTelemetry Collector) tails container log files and ships them to Datadog, Loki, or Elasticsearch with container metadata attached automatically.",
      "pitfalls": [
        "Leaving the default `json-file` driver unbounded on production hosts: a noisy error loop can write tens of gigabytes to `/var/lib/docker/containers/`, exhausting host disk space and crashing every container on the node.",
        "Configuring an app (like Apache, Nginx, or a custom service) to log to a file inside `/var/log/` without symlinking it to `/dev/stdout` and `/dev/stderr`, leaving `docker logs` completely blank during an outage."
      ],
      "whenToUse": "Always write container application logs to `stdout`/`stderr` and inspect them during development or triage with `docker logs --tail` and `--since`.",
      "whenNotToUse": "Do not run `docker logs` without `--tail` on a long-running container with gigabytes of historical logs, as streaming the entire JSON file can spike daemon CPU and memory; configure log rotation and query a centralized log store in production.",
      "relatedTerms": [
        {
          "label": "Live Container Debugging with docker exec",
          "href": "#docker-015",
          "relation": "Next"
        },
        {
          "label": "Logging Drivers & Log Rotation Prevention",
          "href": "#docker-055",
          "relation": "Related"
        },
        {
          "label": "Structured Logging with log/slog",
          "href": "golang.html#golang-052",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 15,
      "id": "docker-015",
      "term": "Live Container Debugging with docker exec & Interactive Shells",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`docker exec` launches a secondary diagnostic process inside an *already running* container—letting you open an interactive shell, inspect environment variables, test DNS resolution, or query a local database without restarting the container or installing an SSH server inside it. Exiting your `docker exec` shell terminates only that helper process while leaving the container's main PID 1 process untouched.",
      "underTheHood": "When you run `docker exec -it <container> /bin/sh`, `dockerd` instructs `containerd` and `runc exec` to spawn a new process that calls `setns()` to join the target container's existing PID, mount, network, IPC, and UTS namespaces, as well as its cgroups v2 hierarchy. Because the exec'd process shares the exact same cgroup memory limit as PID 1, running a memory-heavy tool inside `docker exec` can push the container over its memory cap and trigger the Linux OOM killer against the entire container. Minimal images like Alpine only ship `/bin/sh` (not `/bin/bash`), while hardened distroless or `scratch` images intentionally omit shells altogether.",
      "exampleLabel": "Docker CLI",
      "example": "# Open an interactive shell inside a running container (use /bin/sh on Alpine)\ndocker exec -it demo-nginx /bin/sh\n\n# Run a one-off non-interactive diagnostic command without allocating a TTY\ndocker exec demo-nginx env\n\n# Execute a command as root (-u 0) inside a non-root container for triage\ndocker exec -u 0 -it demo-nginx sh -c 'cat /etc/resolv.conf'\n\n# Run a quick SQL health query inside a running PostgreSQL container\ndocker exec local-pg psql -U postgres -c 'SELECT now();'",
      "productionUseCase": "Engineers use `docker exec` in development and staging to inspect mounted config files, verify `/etc/resolv.conf` DNS entries, or run ad-hoc `psql`/`redis-cli` commands directly inside the container's network namespace without exposing database ports to the host.",
      "pitfalls": [
        "Installing an SSH daemon (`sshd`) inside containers just to debug them; this bloats images, violates single-process container hygiene, and introduces unnecessary credential and port exposure.",
        "Making ad-hoc hotfixes to code or config files via `docker exec` in production—changes vanish on the next container restart and create undocumented configuration drift."
      ],
      "whenToUse": "Use `docker exec` for read-only live inspection, verifying mounted volumes, checking environment variables, and running built-in admin CLIs during local dev or incident triage.",
      "whenNotToUse": "Do not rely on `docker exec` against distroless or `scratch` production images that contain no shell; use `docker debug`, ephemeral debug sidecars (`--pid=container:... --net=container:...`), or external telemetry instead.",
      "relatedTerms": [
        {
          "label": "Standard Streams & Viewing Container Output",
          "href": "#docker-014",
          "relation": "Prerequisite"
        },
        {
          "label": "Inspecting Low-Level Metadata (docker inspect)",
          "href": "#docker-018",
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
      "index": 16,
      "id": "docker-016",
      "term": "Image Naming, Repositories, Registries & Mutable Tags (:latest Trap)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Every Docker image reference follows the canonical format `[registry/][namespace/]repository[:tag|@digest]`, where omitting the registry defaults to Docker Hub (`docker.io`), omitting the namespace defaults to `library/`, and omitting the tag defaults to `:latest`. The `:latest` tag is not a special keyword that auto-updates your running containers—it is just an ordinary, mutable pointer that can silently move to a completely different image digest overnight, making deployments non-reproducible.",
      "underTheHood": "When you type `nginx`, the Docker CLI normalizes it to `docker.io/library/nginx:latest`. In an OCI registry, a tag is merely a mutable string key pointing to a manifest JSON document identified by an immutable cryptographic SHA256 digest (`@sha256:...`). Because tags can be overwritten by any push, Node A pulling `myapp:latest` at 10:00 and Node B autoscaling and pulling `myapp:latest` at 10:05 can end up running two incompatible versions of your application simultaneously—and rolling back `:latest` is impossible once overwritten. Pinning by immutable release tags (such as Git commit SHAs like `myapp:sha-9f8a2c1`) or explicit `@sha256:...` digests guarantees bit-for-bit identical deployments across every host.",
      "exampleLabel": "Docker CLI",
      "example": "# Canonical reference anatomy: [registry]/[namespace]/[repo]:[tag]\n# 'alpine' expands to 'docker.io/library/alpine:latest'\ndocker pull ghcr.io/acme/orders-api:v1.4.2\n\n# Tag an existing local image with an immutable Git commit SHA\ndocker tag orders-api:local ghcr.io/acme/orders-api:sha-7b3c9e1\n\n# Inspect the immutable RepoDigests (SHA256) of a pulled image\ndocker image inspect --format '{{join .RepoDigests \"\\n\"}}' alpine:3.20\n\n# Pull by immutable digest (guaranteed identical bytes forever)\ndocker pull alpine@sha256:beefdbd8a1da6d2915566fde36db9db0b524eb737fc57cd1367effd16dc0d06d",
      "productionUseCase": "CI/CD pipelines tag every built image with the exact Git commit SHA (`registry.acme.internal/payments:git-a1b2c3d`) and deploy that immutable tag to staging and production, ensuring autoscalers never pull mismatched code and rollbacks simply re-deploy the previous SHA tag.",
      "pitfalls": [
        "Deploying `:latest` in production Compose files or Kubernetes manifests, causing newly scaled replicas to pull a newer, untested build mid-incident and making rollback impossible.",
        "Assuming `docker run myapp:latest` automatically checks the registry for updates: if a local image tagged `myapp:latest` already exists from weeks ago, Docker silently runs the stale local copy unless you explicitly run `docker pull` or `--pull=always`."
      ],
      "whenToUse": "Use explicit semantic version tags (`postgres:16.6-alpine`) for upstream dependencies, immutable Git-SHA tags for your own services, and `@sha256:...` digests for high-security or regulated builds.",
      "whenNotToUse": "Do not use `:latest` in production manifests, CI base images, or reproducible Dockerfiles; reserve `:latest` solely for casual local experimentation.",
      "relatedTerms": [
        {
          "label": "Pulling, Pushing & Authenticating with Container Registries",
          "href": "#docker-017",
          "relation": "Next"
        },
        {
          "label": "Tagging Strategies & Pinning Base Images by SHA256 Digest",
          "href": "#docker-037",
          "relation": "Related"
        },
        {
          "label": "Immutable Release Tagging (Git SHA vs. SemVer)",
          "href": "#docker-090",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 17,
      "id": "docker-017",
      "term": "Pulling, Pushing & Authenticating with Container Registries",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A container registry (such as Docker Hub, GitHub Container Registry `ghcr.io`, AWS ECR, or Google Artifact Registry) is the distribution hub where built images are stored, versioned, and pulled by developer laptops and production servers. You authenticate with `docker login`, upload locally built images with `docker push`, and download them on target hosts with `docker pull`—transferring only the layers the recipient does not already have.",
      "underTheHood": "Container registries implement the OCI Distribution Specification over HTTPS. During `docker pull`, the daemon fetches the image manifest, checks the SHA256 digest of each referenced layer blob against its local content-addressable store, and downloads only missing compressed layer tarballs in parallel. During `docker push`, the client issues `HEAD` existence checks for each layer digest so unchanged base layers are skipped (or cross-repo mounted) before uploading the manifest. `docker login` stores credentials via OS credential helpers (`desktop`, `osxkeychain`, `wincred`, `pass`) configured in `~/.docker/config.json`; if no helper is configured, Docker warns that credentials are stored base64-encoded (not encrypted) in plaintext.",
      "exampleLabel": "Docker CLI",
      "example": "# Authenticate safely via STDIN so the token is never saved in shell history\necho \"$GHCR_TOKEN\" | docker login ghcr.io -u octocat --password-stdin\n\n# Tag a local build for the target registry and push all missing layers\ndocker tag orders-api:local ghcr.io/acme/orders-api:v1.2.0\ndocker push ghcr.io/acme/orders-api:v1.2.0\n\n# Pull an image explicitly on a target host before restarting services\ndocker pull ghcr.io/acme/orders-api:v1.2.0\n\n# Remove stored registry credentials when finished on a shared machine\ndocker logout ghcr.io",
      "productionUseCase": "Automated GitHub Actions workflows authenticate to GHCR or AWS ECR using short-lived OIDC tokens (never long-lived static passwords), push multi-arch images tagged with the Git SHA, and configure cluster nodes with read-only pull credentials or private pull-through mirrors to avoid Docker Hub anonymous rate limits.",
      "pitfalls": [
        "Running `docker login -u user -p MySecretPass`, which exposes the password in shell history (`~/.bash_history`), process listings (`ps aux`), and CI logs; always use `--password-stdin` or OIDC credential helpers.",
        "Hitting Docker Hub's anonymous pull rate limits (100 pulls per 6 hours per IP) in CI/CD or NAT-ed clusters, causing random deployment failures until you authenticate or route through a registry mirror."
      ],
      "whenToUse": "Use private OCI registries (ECR, GAR, GHCR, Harbor) with `--password-stdin` or cloud IAM credential helpers for all proprietary application images and CI/CD artifact promotion.",
      "whenNotToUse": "Do not push images containing embedded secrets or unredacted customer data to any registry, and avoid `docker save`/`docker load` tarballs when a networked OCI registry is available (reserve tarballs for air-gapped environments).",
      "relatedTerms": [
        {
          "label": "Image Naming, Repositories, Registries & Mutable Tags",
          "href": "#docker-016",
          "relation": "Prerequisite"
        },
        {
          "label": "OCI Distribution Spec & Chunked Blob Push/Pull",
          "href": "#docker-081",
          "relation": "Related"
        },
        {
          "label": "Registry Pull-Through Caches & Avoiding Rate Limits",
          "href": "#docker-082",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 18,
      "id": "docker-018",
      "term": "Inspecting Low-Level Metadata (docker inspect & Go Templates)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "`docker inspect` is your X-ray machine for any Docker object—containers, images, volumes, or networks—dumping its complete live configuration and runtime state as structured JSON. Instead of scrolling through hundreds of lines of raw JSON, you can pass `--format` with Go template syntax to extract exact fields like a container's IP address, restart count, OOM-killed flag, or mounted volumes in one line.",
      "underTheHood": "`docker inspect` queries the daemon's HTTP inspect endpoint (e.g., `GET /containers/{id}/json`) and deserializes the object's state struct directly from `dockerd`. The `--format` flag evaluates standard Go `text/template` expressions augmented with Docker helper functions such as `json`, `join`, `lower`, `split`, and `println`. Key diagnostic subtrees include `.State` (`Status`, `Running`, `OOMKilled`, `ExitCode`, `Health`), `.Config` (`Env`, `Cmd`, `Entrypoint`, `User`, `Labels`), `.HostConfig` (`Memory`, `NanoCpus`, `RestartPolicy`, `LogConfig`), `.Mounts`, and `.NetworkSettings.Networks`.",
      "exampleLabel": "Docker CLI",
      "example": "# Check if a container exited due to Linux OOM Killer and print its exit code\ndocker inspect --format '{{.Name}} | Exit={{.State.ExitCode}} | OOMKilled={{.State.OOMKilled}}' api\n\n# Extract all assigned container IP addresses across attached networks\ndocker inspect --format '{{range $net, $cfg := .NetworkSettings.Networks}}{{$net}}={{$cfg.IPAddress}} {{end}}' api\n\n# Pretty-print mounted volumes and bind mounts using the built-in json helper\ndocker inspect --format '{{json .Mounts}}' api | jq .\n\n# Inspect an image's default Entrypoint, Cmd, and User before running it\ndocker image inspect --format 'User={{.Config.User}} Entrypoint={{.Config.Entrypoint}} Cmd={{.Config.Cmd}}' nginx:1.27-alpine",
      "productionUseCase": "On-call engineers run `docker inspect` one-liners to immediately distinguish a graceful shutdown (`ExitCode=0`), an application crash (`ExitCode=1`), and a cgroup out-of-memory kill (`ExitCode=137, OOMKilled=true`), or to audit exact volume mounts and healthcheck failure logs during live incidents.",
      "pitfalls": [
        "Assuming `docker inspect` redacts secrets: `.Config.Env` prints every runtime environment variable in plaintext, so piping full `docker inspect` output into public bug reports or Slack threads can leak API keys and DB passwords.",
        "Forgetting to specify the object subcommand (`docker image inspect` vs. `docker container inspect`) when an image and a container share the same name, causing `docker inspect` to return the wrong object."
      ],
      "whenToUse": "Use `docker inspect --format` whenever you need exact, scriptable ground truth about container state, network IPs, mounts, health checks, or image configuration.",
      "whenNotToUse": "Do not use `docker inspect` for real-time CPU/memory telemetry or live log tailing; use `docker stats`, `docker logs`, or Prometheus/cAdvisor metrics for continuous monitoring.",
      "relatedTerms": [
        {
          "label": "Live Resource Diagnostics (stats, top & events)",
          "href": "#docker-019",
          "relation": "Next"
        },
        {
          "label": "Troubleshooting Container Exit Codes",
          "href": "#docker-040",
          "relation": "Related"
        },
        {
          "label": "Container HEALTHCHECK Directives & Thresholds",
          "href": "#docker-047",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 19,
      "id": "docker-019",
      "term": "Live Resource Diagnostics (docker stats, docker top & docker events)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Docker provides three built-in observability commands for watching containers in motion: `docker stats` is a live `top`-style dashboard of CPU, memory, network, and disk I/O per container; `docker top` lists the actual OS processes running inside a container without needing `ps` installed in the image; and `docker events` streams a real-time audit feed of every lifecycle event (starts, health failures, OOM kills, and restarts) emitted by the daemon.",
      "underTheHood": "`docker stats` polls each container's cgroups v2 accounting files (such as `cpu.stat`, `memory.current`, `memory.max`, and `io.stat`) plus network interface counters in `/proc/<pid>/net/dev` every second; note that `MEM USAGE` excludes reclaimable page cache (`inactive_file`) on modern Docker versions so it reflects true working-set pressure. `docker top <container>` runs the host's `ps` command filtered to the PIDs belonging to that container's cgroup, which works even on distroless or `scratch` containers that have no shell or `ps` binary. `docker events` subscribes to the daemon's real-time event bus (`GET /events`) and supports `--since`, `--until`, and `--filter` (e.g., `event=oom` or `event=die`) to capture transient crashes.",
      "exampleLabel": "Docker CLI",
      "example": "# Take a single non-streaming snapshot of CPU, memory, and PIDs across containers\ndocker stats --no-stream --format \"table {{.Name}}\\t{{.CPUPerc}}\\t{{.MemUsage}}\\t{{.PIDs}}\"\n\n# Inspect live processes inside a container from the host (works on distroless)\ndocker top api -eo pid,ppid,user,pcpu,pmem,cmd\n\n# Stream real-time container crash, OOM, and healthcheck events\ndocker events --filter 'type=container' --filter 'event=die' --filter 'event=oom'\n\n# Replay daemon events from the last 30 minutes to investigate a restart loop\ndocker events --since 30m --until 0s --format '{{.Time}} {{.Action}} {{.Actor.Attributes.name}}'",
      "productionUseCase": "During a load test or latency spike, engineers run `docker stats --no-stream` to verify whether a Node.js or Go service is approaching its `--memory` limit or spawning unbounded threads (`PIDs`), while `docker events --filter event=oom` catches silent OOM restart loops in real time.",
      "pitfalls": [
        "Misreading `CPU %` in `docker stats`: because Docker sums percentages across cores, a container using 2 full CPU cores displays `200%`, not `100%` of the host.",
        "Assuming `docker stats` is a substitute for production monitoring: it only shows instantaneous point-in-time counters while your terminal is open and retains no historical time-series data."
      ],
      "whenToUse": "Use `docker stats`, `docker top`, and `docker events` for fast local profiling, load-test verification, and immediate single-host incident triage.",
      "whenNotToUse": "Do not rely on manual CLI polling for multi-host production fleets; export cgroup metrics via cAdvisor/OpenTelemetry to Prometheus and Grafana with automated alerting instead.",
      "relatedTerms": [
        {
          "label": "Inspecting Low-Level Metadata (docker inspect)",
          "href": "#docker-018",
          "relation": "Prerequisite"
        },
        {
          "label": "Hard & Soft Memory Limits & OOM Killer Exit 137",
          "href": "#docker-053",
          "relation": "Related"
        },
        {
          "label": "Observability Pillars: Logs, Metrics & Tracing",
          "href": "system-design.html#system-design-055",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 20,
      "id": "docker-020",
      "term": "Reclaiming Disk Space (docker system df, image prune & container prune)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Every `docker build`, image pull, and stopped container leaves behind layers, build caches, and volumes on your host disk—and Docker never deletes them automatically out of fear of destroying work you still need. `docker system df` acts like `df -h` for Docker, showing exactly where gigabytes are going across images, containers, volumes, and BuildKit cache, while targeted `prune` commands safely reclaim unused space.",
      "underTheHood": "Docker stores images, overlay2 layers, BuildKit cache snapshots, and volumes under `/var/lib/docker` (or inside a virtual disk image like `Docker.raw` on macOS/Windows). When you rebuild an image with the same tag, the previous image loses its tag and becomes a *dangling* image (`<none>:<none>`) that still occupies disk space until pruned. `docker image prune` deletes only dangling images, whereas `docker image prune -a` deletes *every* image not currently referenced by a container (running or stopped). `docker builder prune` reclaims BuildKit mount and layer caches, while `docker system prune` sweeps stopped containers, unused networks, dangling images, and build cache—deliberately skipping named volumes unless you pass `--volumes` to prevent catastrophic database data loss.",
      "exampleLabel": "Docker CLI",
      "example": "# Audit Docker disk usage across images, containers, volumes, and build cache\ndocker system df -v\n\n# Safely remove stopped containers and dangling (<none>) images older than 24h\ndocker container prune -f --filter \"until=24h\"\ndocker image prune -f --filter \"until=24h\"\n\n# Reclaim BuildKit cache while keeping 10 GB of hot layers for fast rebuilds\ndocker builder prune --keep-storage=10GB -f\n\n# Full sweep of unused objects (omit --volumes to protect database data!)\ndocker system prune -a --filter \"until=168h\"",
      "productionUseCase": "CI build runners and long-lived Docker hosts run scheduled weekly maintenance (`docker builder prune --keep-storage=20GB` and `docker image prune -a --filter until=168h`) so stale layers never trigger `no space left on device` outages while preserving warm build caches for active branches.",
      "pitfalls": [
        "Running `docker system prune -a --volumes -f` carelessly on a dev laptop or host where a database container happens to be stopped, permanently wiping named volumes containing local or production data.",
        "Running `docker builder prune -a` on every CI build, which destroys the BuildKit layer cache and forces every pipeline to re-download OS packages and recompile dependencies from scratch."
      ],
      "whenToUse": "Run `docker system df` regularly to diagnose disk growth, and use targeted, time-filtered (`--filter until=...`) or size-capped (`--keep-storage=...`) prune commands to reclaim space safely.",
      "whenNotToUse": "Do not run `docker system prune --volumes` blindly without first verifying `docker volume ls`, and do not prune all images (`-a`) right before an offline flight or on a host that needs fast rollbacks to recent local images.",
      "relatedTerms": [
        {
          "label": "Container Process Lifecycle & Ephemeral Cleanup",
          "href": "#docker-005",
          "relation": "Prerequisite"
        },
        {
          "label": "Named Volumes (Docker-Managed Persistent Storage)",
          "href": "#docker-024",
          "relation": "Next"
        },
        {
          "label": "Ephemeral Disk Exhaustion & Node Pressure",
          "href": "#docker-098",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 21,
      "id": "docker-021",
      "term": "Image Layers, Immutability & Copy-on-Write (CoW) Mechanics",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A Docker image is not a single monolithic blob; it is a vertical stack of read-only filesystem diffs called layers, each produced by an instruction like FROM, RUN, or COPY. Multiple containers launched from the same image share these identical immutable lower layers in memory and on disk, rather than duplicating gigabytes of OS files. Whenever a running container modifies a file that lives in a read-only image layer, the storage driver intercepts the write, copies the file up into the container's private writable layer, and applies the mutation there so the underlying image remains untouched.",
      "underTheHood": "On modern Linux hosts, Docker uses the overlay2 storage driver, which mounts all read-only image layers as a colon-separated lowerdir stack and pairs them with a container-specific upperdir and workdir to present a unified merged view. Each layer is identified by a content-addressable SHA256 digest (DiffID for the uncompressed tar archive, ChainID for the cumulative stack). During a Copy-on-Write (copy_up) event, the kernel allocates a new inode in upperdir, copies the entire file from lowerdir even if only a single byte is changed, and redirects subsequent reads and writes to the upper copy. Deleting a file from a lower layer cannot modify the read-only layer, so overlay2 writes a zero-byte character device (0/0) whiteout file in upperdir that masks the original file from directory listings.",
      "exampleLabel": "Docker CLI",
      "example": "# Inspect the read-only layers and size contribution of an image\ndocker history --no-trunc node:22-alpine\n\n# View the exact lowerdir/upperdir/merged paths of a running container\ndocker run -d --name cow-demo alpine:3.20 sleep 300\ndocker inspect cow-demo --format '{{json .GraphDriver.Data}}' | jq\n\n# Trigger a Copy-on-Write copy_up by appending to a lower-layer file\ndocker exec cow-demo sh -c 'echo \"127.0.0.1 demo.local\" >> /etc/hosts'\n# Observe added (A), changed (C), and deleted (D) files in the upperdir\ndocker diff cow-demo\ndocker rm -f cow-demo",
      "productionUseCase": "Microservice fleets running dozens of replicas of the same Node.js or Go service on a single host rely on shared immutable layers to keep disk utilization and page-cache memory pressure low. When rolling out a patch that only changes the final application layer, container nodes only download the few megabytes of the changed top layer instead of re-fetching the entire base OS image.",
      "pitfalls": [
        "Running chmod -R or chown -R across large directories in a subsequent RUN instruction forces a full copy_up of every touched file into the new layer, silently doubling the final image size.",
        "Deleting temporary build artifacts in a later RUN instruction only creates whiteout markers in the upper layer; the original bytes remain permanently embedded in the lower layer and are still pushed over the network.",
        "High-write workloads like databases writing directly to files initialized in a lower image layer suffer severe copy_up latency spikes on the first write to large files."
      ],
      "whenToUse": "Rely on immutable image layers for read-heavy static assets, OS packages, language runtimes, and compiled application binaries that benefit from deduplication and fast pull times across hosts.",
      "whenNotToUse": "Do not store high-churn mutable state, write-heavy database files, or large log files inside image layers or the CoW writable layer; offload mutable I/O to named volumes or bind mounts that bypass overlay2 copy_up.",
      "relatedTerms": [
        {
          "label": "Container Image vs. Running Container",
          "href": "#docker-002",
          "relation": "Prerequisite"
        },
        {
          "label": "Layer Caching & Instruction Ordering",
          "href": "#docker-022",
          "relation": "Next"
        },
        {
          "label": "OverlayFS / overlay2 Internals",
          "href": "#docker-067",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 22,
      "id": "docker-022",
      "term": "Layer Caching & Ordering Dockerfile Instructions for Maximum Cache Hits",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Docker evaluates a Dockerfile top to bottom and caches the output of every instruction as a reusable layer keyed by its parent layer and inputs. The moment any instruction changes—such as a single modified source file copied early in the build—its cache key changes and every subsequent instruction below it is invalidated and must re-execute from scratch. Ordering instructions from least-frequently changing (OS packages, lockfiles) to most-frequently changing (application source code) turns multi-minute builds into sub-second incremental rebuilds.",
      "underTheHood": "For RUN, ENV, and WORKDIR instructions, BuildKit hashes the parent layer digest, the exact instruction string, and active build arguments to look up a matching node in its build cache graph. For COPY and ADD instructions, BuildKit computes a content checksum over the matched files and their metadata (permissions and ownership, excluding timestamps by default) from the build context rather than merely checking the command string. If a manifest file like package-lock.json or go.mod is copied and installed before copying the rest of the repository, edits to source files only invalidate the final COPY and compile layers while keeping the expensive dependency installation layer intact.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1\nFROM node:22-alpine\nWORKDIR /app\n\n# 1. Copy only dependency manifests first (rarely changes)\nCOPY package.json package-lock.json ./\n\n# 2. Install dependencies; cached until package*.json changes\nRUN npm ci --omit=dev\n\n# 3. Copy volatile application source code last\nCOPY src/ ./src/\n\n# 4. Run the application\nCMD [\"node\", \"src/server.js\"]",
      "productionUseCase": "In CI/CD pipelines running hundreds of pull-request builds per day, separating dependency manifest installation from source code copying keeps median build times under 15 seconds. Combined with BuildKit cache mounts and registry cache backends, teams avoid repeatedly downloading megabytes of npm, pip, or Go module dependencies on every commit.",
      "pitfalls": [
        "Placing COPY . . before RUN npm ci or RUN pip install invalidates the dependency installation cache on every single edit to a README, test file, or source line.",
        "Passing a volatile ARG such as GIT_COMMIT or BUILD_TIMESTAMP near the top of the Dockerfile invalidates the cache for every instruction below that ARG declaration.",
        "Splitting apt-get update and apt-get install into two separate RUN lines can leave a stale cached package index, causing future builds that add a package to fail with 404 errors."
      ],
      "whenToUse": "Apply strict least-volatile-to-most-volatile instruction ordering in every production and development Dockerfile to minimize local inner-loop latency and CI compute bills.",
      "whenNotToUse": "Do not rely solely on Docker layer caching for security-critical base OS package upgrades; periodically run builds with --no-cache or --pull so upstream CVE patches in base images and repositories are actually fetched.",
      "relatedTerms": [
        {
          "label": "Image Layers, Immutability & CoW",
          "href": "#docker-021",
          "relation": "Prerequisite"
        },
        {
          "label": "BuildKit Persistent Package Cache Mounts",
          "href": "#docker-051",
          "relation": "Next"
        },
        {
          "label": "Build Context & .dockerignore",
          "href": "#docker-007",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 23,
      "id": "docker-023",
      "term": "Container Ephemeral Writable Layer & Why Data Disappears on rm",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "When you start a container, Docker places a thin, private read-write layer directly on top of the image's read-only stack to capture any files the process creates, modifies, or deletes at runtime. This writable layer is tightly bound to the lifecycle of that specific container instance, not the image or the host. Stopping a container preserves the writable layer on disk, but removing the container with docker rm permanently deletes the upperdir and every byte written inside it.",
      "underTheHood": "During container creation, containerd allocates a unique snapshot directory under /var/lib/docker/overlay2/<cache-id>/diff as the upperdir and mounts it above the image's lowerdir chain. All runtime writes to paths not covered by an explicit volume, bind, or tmpfs mount land in this upperdir. Because the writable layer is not referenced by any image manifest or named volume metadata, docker rm unmounts the merged rootfs and recursively unlinks the upperdir and workdir. Furthermore, writing heavily to the writable layer incurs overlay2 metadata overhead and can silently exhaust the host's /var/lib/docker partition if unconstrained.",
      "exampleLabel": "Docker CLI",
      "example": "# Create a container and write state into its ephemeral writable layer\ndocker run --name temp-writer alpine:3.20 sh -c 'echo \"ephemeral\" > /tmp/data.txt'\n\n# Inspect the size of the container's writable layer (SizeRw)\ndocker ps -as --filter name=temp-writer\n\n# Restarting the same container still sees the writable layer\ndocker start -a temp-writer\n\n# Removing the container destroys upperdir and all data inside it\ndocker rm temp-writer\n\n# A fresh container from the same image has no /tmp/data.txt\ndocker run --rm alpine:3.20 ls -la /tmp/data.txt || echo \"File gone\"",
      "productionUseCase": "Stateless web servers and API workers treat the ephemeral writable layer as disposable scratch space so crashed or outdated containers can be replaced cleanly during rolling deployments. Operators routinely pair stateless services with --read-only root filesystems and targeted tmpfs mounts to guarantee no critical state is accidentally written to the ephemeral layer.",
      "pitfalls": [
        "Assuming that a database container without an explicit volume mount will retain its data across image upgrades or docker compose down/up cycles leads to total data loss.",
        "Writing unbounded application logs or temporary upload files to the container's writable layer can fill the host root filesystem and crash unrelated containers on the same node.",
        "Using docker commit on a modified container's writable layer to preserve state creates irreproducible, opaque snowflake images that break auditability and CI/CD pipelines."
      ],
      "whenToUse": "Allow short-lived, non-critical runtime files such as PID files or small caches to use the ephemeral layer only during quick ad-hoc debugging or disposable one-off scripts.",
      "whenNotToUse": "Never rely on the container's writable layer for databases, user uploads, TLS certificates, or any state that must survive container recreation, upgrades, or node restarts; use named volumes or external managed storage instead.",
      "relatedTerms": [
        {
          "label": "Image Layers, Immutability & CoW",
          "href": "#docker-021",
          "relation": "Prerequisite"
        },
        {
          "label": "Named Volumes (Docker-Managed Storage)",
          "href": "#docker-024",
          "relation": "Next"
        },
        {
          "label": "Immutable Runtime Hardening (--read-only)",
          "href": "#docker-044",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 24,
      "id": "docker-024",
      "term": "Named Volumes (Docker-Managed Persistent Storage)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Named volumes are persistent storage units created and managed directly by the Docker daemon outside any container's ephemeral writable layer. Instead of coupling your container to a fragile host directory path, you give the volume a logical name like pg_data and mount it at a target path inside one or more containers. Because volumes have an independent lifecycle, you can stop, remove, upgrade, and recreate containers without losing a single byte of stored data.",
      "underTheHood": "When using the default local volume driver, dockerd creates a directory at /var/lib/docker/volumes/<volume-name>/_data on the host and bind-mounts it directly into the container's mount namespace, completely bypassing the overlay2 Copy-on-Write layer for native filesystem performance. If a freshly created empty named volume is mounted onto a container path that already contains files in the image, Docker automatically copies those initial image files and their ownership metadata into the volume before starting the process. Docker also supports third-party volume driver plugins (such as NFS, CIFS, or cloud block storage) while keeping the container CLI and Compose syntax identical.",
      "exampleLabel": "Docker CLI",
      "example": "# Create an explicit named volume managed by Docker\ndocker volume create pg_data\n\n# Mount the named volume into Postgres using the explicit --mount syntax\ndocker run -d --name app-db \\\n  -e POSTGRES_PASSWORD=devpass \\\n  --mount type=volume,source=pg_data,target=/var/lib/postgresql/data \\\n  postgres:16-alpine\n\n# Inspect host mountpoint, labels, and driver options\ndocker volume inspect pg_data\n\n# Back up volume contents cleanly via a short-lived helper container\ndocker run --rm -v pg_data:/source:ro -v \"$PWD\":/backup alpine:3.20 \\\n  tar -czf /backup/pg_data.tar.gz -C /source .",
      "productionUseCase": "Teams running PostgreSQL, Redis AOF persistence, Prometheus TSDBs, or RabbitMQ queues in Docker Compose or single-node production hosts attach named volumes to the data directories so image upgrades (for example, postgres:16.2 to 16.4) preserve database state with native ext4/xfs I/O speed.",
      "pitfalls": [
        "Running docker compose down -v or docker volume prune without checking active backups permanently destroys named volumes and all persisted database files.",
        "Pre-population only occurs when a named volume is completely empty; if you upgrade an image with new default config files under a mounted volume path, the older volume contents silently mask the new image files.",
        "Creating anonymous volumes (via Dockerfile VOLUME directives or -v /data without a name) leaves behind orphaned hash-named directories that accumulate silently and exhaust disk space."
      ],
      "whenToUse": "Use named volumes for all persistent stateful workloads (databases, queues, metrics stores), shared data between containers, and any scenario where you need native I/O performance without hardcoding host paths.",
      "whenNotToUse": "Do not use named volumes when you need your host IDE to live-edit source code inside a container (use bind mounts), or in multi-node cloud production where managed databases or distributed CSI block storage provide replication and automated failover.",
      "relatedTerms": [
        {
          "label": "Container Ephemeral Writable Layer",
          "href": "#docker-023",
          "relation": "Prerequisite"
        },
        {
          "label": "Bind Mounts (Host Filesystem Mapping)",
          "href": "#docker-025",
          "relation": "Next"
        },
        {
          "label": "Database & Stateful Containers",
          "href": "#docker-059",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 25,
      "id": "docker-025",
      "term": "Bind Mounts (Host Filesystem Mapping & Dev Inner-Loop)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A bind mount maps a specific file or directory from the host machine's filesystem directly into a target path inside the container. Changes made in your host editor appear immediately inside the container, and files written by the container appear immediately on the host. This bidirectional link makes bind mounts the backbone of local hot-reload development loops and injecting host configuration files without rebuilding images.",
      "underTheHood": "At the kernel level, runc invokes the Linux mount(2) syscall with the MS_BIND flag to attach the host inode hierarchy directly onto the container's mountpoint inside its mount namespace. Unlike named volumes, Docker does not pre-populate an empty host directory with files from the image; instead, the host directory completely shadows whatever existed at that path in the container image. On macOS and Windows (Docker Desktop), bind mounts cross a Linux VM boundary via VirtioFS or 9p file sharing, which introduces metadata syscall latency for directory trees containing tens of thousands of small files like node_modules.",
      "exampleLabel": "Docker CLI",
      "example": "# Run a dev server with host source code bind-mounted for live reload\n# An anonymous volume shadows /app/node_modules so host OS binaries do not collide\ndocker run --rm -it -p 3000:3000 \\\n  --mount type=bind,source=\"$PWD/src\",target=/app/src \\\n  --mount type=bind,source=\"$PWD/nginx.conf\",target=/etc/nginx/nginx.conf,readonly \\\n  node:22-alpine sh -c \"node --watch /app/src/server.js\"\n\n# Note: --mount fails fast if the host source path does not exist,\n# whereas legacy -v silently creates an empty root-owned directory.",
      "productionUseCase": "Backend engineers mount local source directories into language runtime containers so tools like Air (Go) or node --watch reload on save without rebuilding the image. Operations teams also mount read-only configuration files (such as nginx.conf or prometheus.yml) from host configuration management directly into immutable vendor images.",
      "pitfalls": [
        "Bind-mounting the entire project root over /app shadows container-built node_modules or virtualenvs with host-compiled binaries (for example, macOS native addons failing inside Linux containers).",
        "Using the legacy -v /typo/path:/app syntax silently creates an empty root-owned directory on the host instead of raising an error; always prefer --mount type=bind so missing paths fail immediately.",
        "Mounting host directories read-write into a container running as root allows a compromised container process to overwrite or delete arbitrary files on the host filesystem."
      ],
      "whenToUse": "Use bind mounts for local development hot-reloading, injecting host-managed read-only configuration files, or exporting build artifacts generated inside a containerized toolchain back to the host.",
      "whenNotToUse": "Avoid bind mounts for high-I/O databases in production, portable multi-host deployments, or mounting huge dependency trees across macOS/Windows VM boundaries where VirtioFS latency degrades performance.",
      "relatedTerms": [
        {
          "label": "Named Volumes (Docker-Managed Storage)",
          "href": "#docker-024",
          "relation": "Prerequisite"
        },
        {
          "label": "Volume Permissions & UID/GID Mismatches",
          "href": "#docker-027",
          "relation": "Next"
        },
        {
          "label": "Compose Watch & Fast Local Dev Workflows",
          "href": "#docker-036",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 26,
      "id": "docker-026",
      "term": "In-Memory tmpfs Mounts (Sensitive Ephemeral Data & Fast Scratch)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A tmpfs mount creates a temporary filesystem backed entirely by the host's RAM rather than disk or the container's overlay2 writable layer. Files written to a tmpfs mount are fast, never persist to non-volatile storage, and vanish automatically the moment the container stops. It is the ideal mechanism for short-lived secrets, TLS private keys, PID files, and scratch directories inside hardened read-only containers.",
      "underTheHood": "When you attach a tmpfs mount, runc mounts a Linux kernel tmpfs instance inside the container's mount namespace, storing file data and metadata directly in kernel page cache and dentry/inode caches. Because tmpfs memory is accounted against the container's cgroup memory limit, unbounded writes to a tmpfs mount without an explicit tmpfs-size cap can trigger the Linux OOM killer (Exit 137) against the container. You can also pass mount options like noexec, nosuid, and nodev to prevent an attacker from dropping and executing malicious binaries inside writable scratch paths like /tmp.",
      "exampleLabel": "Docker CLI",
      "example": "# Run a hardened read-only container with a capped, non-executable /tmp in RAM\ndocker run -d --name hardened-api \\\n  --read-only \\\n  --memory 256m \\\n  --mount type=tmpfs,destination=/tmp,tmpfs-size=64m,tmpfs-mode=1777 \\\n  --mount type=tmpfs,destination=/run/secrets-cache,tmpfs-size=4m,tmpfs-mode=0700 \\\n  nginx:1.27-alpine\n\n# Verify the tmpfs mount and its size cap inside the container\ndocker exec hardened-api df -h /tmp /run/secrets-cache",
      "productionUseCase": "Security-conscious teams deploy production microservices with --read-only root filesystems and mount small, size-capped tmpfs volumes on /tmp and /var/cache/nginx so applications can write transient sockets or session caches without touching disk or leaving decrypted credentials behind on host storage.",
      "pitfalls": [
        "Omitting tmpfs-size allows a runaway process to write up to 50% of host RAM (or exhaust the container's cgroup memory limit), triggering an unexpected OOM kill of the service.",
        "Forgetting that tmpfs is strictly local to a single container and volatile on stop causes confusion when operators expect tmpfs data to survive a docker restart or be shared between containers.",
        "Leaving /tmp mounted without noexec in a hardened container allows attackers who achieve file write to drop and execute compiled payloads directly from memory."
      ],
      "whenToUse": "Use tmpfs mounts for decrypted runtime secrets, PID/socket files in --read-only containers, and ultra-low-latency scratch space (such as test databases in CI) where persistence is undesirable.",
      "whenNotToUse": "Do not use tmpfs for data that must survive restarts, large file processing that exceeds available container RAM, or Windows native containers (tmpfs is a Linux kernel feature).",
      "relatedTerms": [
        {
          "label": "Bind Mounts (Host Filesystem Mapping)",
          "href": "#docker-025",
          "relation": "Prerequisite"
        },
        {
          "label": "Immutable Runtime Hardening (--read-only)",
          "href": "#docker-044",
          "relation": "Next"
        },
        {
          "label": "Hard & Soft Memory Limits & OOM Killer",
          "href": "#docker-053",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 27,
      "id": "docker-027",
      "term": "Volume Permissions, UID/GID Ownership Mismatches & Subpath Mounts",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Linux filesystems enforce permissions using numeric user IDs (UID) and group IDs (GID), not human-readable usernames. Because a container shares the host kernel, a process running as UID 1000 inside the container is evaluated against the exact same numeric UID on any mounted volume or host bind mount. When the container's non-root user UID does not match the numeric owner of the mounted directory, the application immediately crashes with EACCES (Permission denied), or writes files on the host that your host user cannot edit or delete.",
      "underTheHood": "The kernel VFS checks inode uid/gid bits against the container process's credentials during every open(2) and mkdir(2) syscall. By default, Docker creates new named volumes owned by root:root (0:0) unless pre-populated from an image directory that already had a non-root owner set via RUN chown or COPY --chown. With bind mounts, host ownership is preserved verbatim, and on SELinux-enforcing hosts (RHEL/Fedora), missing :z or :Z relabel flags block access even when numeric UIDs match. Modern Docker (26+) also supports subpath mounts (--mount ...,volume-subpath=subdir), letting multiple containers mount isolated subdirectories of a single volume without exposing sibling data.",
      "exampleLabel": "Dockerfile",
      "example": "# Build-time aligned non-root UID/GID with pre-owned volume target\nFROM node:22-alpine\nARG APP_UID=1001\nARG APP_GID=1001\n\n# Create dedicated non-root user/group with deterministic numeric IDs\nRUN addgroup -g ${APP_GID} appgroup \\\n && adduser -D -u ${APP_UID} -G appgroup appuser \\\n && mkdir -p /var/lib/app/data \\\n && chown -R ${APP_UID}:${APP_GID} /var/lib/app\n\nWORKDIR /app\nCOPY --chown=${APP_UID}:${APP_GID} . .\nUSER ${APP_UID}:${APP_GID}\nCMD [\"node\", \"server.js\"]",
      "productionUseCase": "Production containers run as non-root users (such as UID 1001) to satisfy security policies, while mounted persistent volumes or CI workspace directories often start owned by root or the CI runner's UID. Pre-creating mountpoint directories with matching ownership in the Dockerfile—or running an init container to fix permissions before dropping privileges—prevents startup crashes across Linux dev laptops and Kubernetes nodes.",
      "pitfalls": [
        "Running a container as root during local development against a bind-mounted repo creates root-owned build artifacts on the Linux host that break git clean and host IDE builds.",
        "Passing --user 1000:1000 at runtime without ensuring the target named volume was pre-owned by UID 1000 causes EACCES crashes on the first write.",
        "Using the SELinux :Z flag on a shared host directory like /home/user relabels the entire host directory exclusively for one container, potentially breaking host services or other containers."
      ],
      "whenToUse": "Always assign explicit numeric UID/GID pairs in Dockerfiles and align volume ownership whenever running non-root containers with persistent volumes or host bind mounts.",
      "whenNotToUse": "Do not recursively chown massive multi-terabyte volumes on every container entrypoint startup; perform one-time ownership initialization or use user namespace ID mapping instead.",
      "relatedTerms": [
        {
          "label": "Bind Mounts (Host Filesystem Mapping)",
          "href": "#docker-025",
          "relation": "Prerequisite"
        },
        {
          "label": "Least-Privilege Non-Root USER Directives",
          "href": "#docker-043",
          "relation": "Next"
        },
        {
          "label": "User Namespaces & Rootless Docker",
          "href": "#docker-065",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 28,
      "id": "docker-028",
      "term": "Default Bridge vs. User-Defined Bridge Networks & Automatic Container DNS",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Every Docker host has a built-in default bridge network (docker0), but containers attached to it can only reach each other by fragile, ephemeral IP addresses. Creating a user-defined bridge network unlocks Docker's embedded DNS server, allowing containers to discover and talk to each other reliably by container name or service alias (such as postgres or redis). User-defined bridges also provide automatic network isolation so unrelated stacks cannot inspect or connect to each other's internal ports.",
      "underTheHood": "When you create a user-defined bridge, Docker creates a dedicated Linux bridge interface (br-<id>) with its own subnet, allocates a veth pair for each attached container, and injects nameserver 127.0.0.11 into each container's /etc/resolv.conf. The Docker daemon's embedded DNS resolver listens on 127.0.0.11 inside the container's network namespace, resolves container names and network aliases dynamically to current private IPs, and forwards external queries to the host's upstream DNS servers. On the legacy default bridge, Docker deliberately disables embedded DNS and relies on raw IP routing, forcing deprecated --link flags that do not update when containers restart.",
      "exampleLabel": "Docker CLI",
      "example": "# Create an isolated user-defined bridge network\ndocker network create --driver bridge app-net\n\n# Start a Redis cache attached to app-net (no host port exposure needed)\ndocker run -d --name cache --network app-net redis:7-alpine\n\n# Start an API container on the same network; it resolves 'cache' via 127.0.0.11\ndocker run --rm --network app-net alpine:3.20 \\\n  sh -c 'cat /etc/resolv.conf && ping -c 2 cache'\n\n# Inspect attached containers, subnet, and gateway\ndocker network inspect app-net --format '{{json .Containers}}' | jq",
      "productionUseCase": "Multi-container stacks place reverse proxies, API servers, and databases on dedicated user-defined bridges (for example, frontend-net and backend-net) so the database is completely unreachable from the public internet or the edge proxy, while the API connects cleanly using stable hostnames like db:5432.",
      "pitfalls": [
        "Deploying containers on the default bridge network and hardcoding 172.17.0.x IP addresses breaks communication whenever a container restarts and receives a different IP.",
        "Publishing internal database ports with -p 5432:5432 exposes the database on 0.0.0.0 of the host (often bypassing UFW host firewalls due to Docker's iptables NAT rules) even when only other containers need access.",
        "Using underscores in container or service names can break strict URL parsers in Java, Go, or HTTP clients that reject underscores in DNS hostnames."
      ],
      "whenToUse": "Always use user-defined bridge networks (explicitly via docker network create or automatically via Docker Compose) for any multi-container communication on a single host.",
      "whenNotToUse": "Do not use the default docker0 bridge for multi-container applications, and do not use single-host bridge networks when containers must communicate across multiple physical servers (use overlay or cluster networking instead).",
      "relatedTerms": [
        {
          "label": "Port Publishing (-p) vs. EXPOSE",
          "href": "#docker-013",
          "relation": "Prerequisite"
        },
        {
          "label": "Host Network & None Network Modes",
          "href": "#docker-029",
          "relation": "Next"
        },
        {
          "label": "DNS Resolution Hierarchy & TTL",
          "href": "system-design.html#system-design-009",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 29,
      "id": "docker-029",
      "term": "Host Network (--network host) & None Network (--network none) Modes",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "While bridge networking gives each container its own isolated virtual network stack, Docker offers two opposite extremes for specialized workloads. Host networking (--network host) removes network isolation entirely so the container shares the host's network interfaces and binds directly to host ports with zero NAT overhead. None networking (--network none) strips away all external interfaces, leaving only a private loopback (lo) device so the container is completely air-gapped from the network.",
      "underTheHood": "With --network host, runc skips creating a new network namespace (CLONE_NEWNET), meaning the container sees the host's physical NICs, routing tables, and localhost directly; -p port mapping flags are ignored because sockets bind straight to the host's TCP/IP stack, eliminating veth pair traversal and iptables/nftables conntrack NAT overhead. With --network none, runc creates an empty network namespace containing only the 127.0.0.1 loopback interface with no veth pair, no bridge attachment, and no default route, making outbound exfiltration or inbound network attacks impossible at the kernel level.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Host mode: bind directly to host NICs with zero NAT/conntrack overhead\n# Note: Linux native only (Docker Desktop runs inside a Linux VM)\ndocker run -d --name node-exporter --network host \\\n  prom/node-exporter:v1.8.2\n\n# 2. None mode: completely air-gapped batch processing container\ndocker run --rm --network none \\\n  --mount type=bind,source=\"$PWD/input\",target=/data,readonly \\\n  alpine:3.20 sh -c 'ip addr && ls -la /data'\n\n# Confirm zero external routes exist in --network none\ndocker run --rm --network none alpine:3.20 ping -c 1 1.1.1.1 || echo \"Air-gapped\"",
      "productionUseCase": "Infrastructure agents like Prometheus node-exporter, high-throughput ingress proxies handling hundreds of thousands of packets per second, and VoIP/WebRTC media servers use --network host to avoid conntrack table exhaustion. Conversely, untrusted document converters (PDF/image processors) and offline cryptographic key-ceremony tools run with --network none so a compromised parser cannot phone home.",
      "pitfalls": [
        "Running two containers in --network host mode that both listen on port 8080 causes an immediate address-already-in-use bind failure because they share the host's single port namespace.",
        "Assuming --network host works identically on macOS or Windows Docker Desktop leads to confusion because containers share the Docker Desktop Linux VM's network stack rather than the host OS's interfaces unless host networking is explicitly enabled.",
        "Using --network host disables Docker's embedded container DNS (127.0.0.11), breaking hostname resolution to other containers running on user-defined bridge networks."
      ],
      "whenToUse": "Use --network host for host-level monitoring daemons or ultra-high-PPS network workloads that cannot tolerate NAT overhead; use --network none for air-gapped batch jobs, compilers, or untrusted file parsers.",
      "whenNotToUse": "Do not use --network host for standard multi-tenant microservices where port isolation, service DNS, and network segmentation are required.",
      "relatedTerms": [
        {
          "label": "Default vs. User-Defined Bridge Networks",
          "href": "#docker-028",
          "relation": "Prerequisite"
        },
        {
          "label": "Overlay Networks & Multi-Host Comms",
          "href": "#docker-030",
          "relation": "Next"
        },
        {
          "label": "Network Namespaces, veth & Linux Bridge",
          "href": "#docker-063",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 30,
      "id": "docker-030",
      "term": "Overlay Networks & Multi-Host Container Communication",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A bridge network only connects containers running on the same physical machine, so once an application spans multiple servers, containers need a virtual fabric that spans host boundaries. An overlay network creates a distributed Layer-2 virtual network on top of the underlying physical Layer-3 network, allowing a container on Host A to talk to a container on Host B using private IPs and service DNS names as if they were plugged into the same local switch.",
      "underTheHood": "Docker overlay networks encapsulate container Ethernet frames inside UDP packets using VXLAN (UDP port 4789 by default), adding a 50-byte outer header containing the destination host's physical IP and a 24-bit VXLAN Network Identifier (VNI). Control-plane state—mapping container IPs and MAC addresses to host VTEP (VXLAN Tunnel Endpoint) IPs—is synchronized across cluster nodes via an embedded gossip protocol (UDP/TCP port 7946) and Raft consensus (TCP port 2377) in Swarm mode. Enabling the --opt encrypted flag wraps VXLAN traffic in IPsec ESP tunnels between hosts, providing transparent encryption in transit at the cost of extra CPU overhead and reduced effective MTU.",
      "exampleLabel": "Docker CLI",
      "example": "# Initialize a Swarm manager (control plane for Docker overlay networks)\ndocker swarm init --advertise-addr 10.0.1.10\n\n# Create an encrypted multi-host overlay network\ndocker network create \\\n  --driver overlay \\\n  --opt encrypted \\\n  --attachable \\\n  prod-mesh\n\n# Deploy replicated services that communicate across nodes by service name\ndocker service create --name api --network prod-mesh --replicas 3 myorg/api:1.4\n\n# Inspect overlay subnet, VXLAN VNI, and peer nodes\ndocker network inspect prod-mesh",
      "productionUseCase": "Multi-node container clusters running Docker Swarm or Kubernetes CNI plugins (such as Flannel VXLAN, Cilium, or Calico) use overlay networks so stateless API pods on worker node 1 can seamlessly reach cache or worker replicas on worker node 4 without manual static route configuration on cloud VPC routers.",
      "pitfalls": [
        "Forgetting to open UDP port 4789 (VXLAN data plane) and TCP/UDP 7946 (gossip control plane) in cloud security groups causes silent cross-host packet drops while same-host traffic still works.",
        "Ignoring VXLAN encapsulation overhead (50 bytes, plus IPsec headers when encrypted) causes MTU black-holing and stalled TLS handshakes when inner packets exceed the physical network's 1500-byte MTU.",
        "Enabling --opt encrypted on high-bandwidth East-West workloads without benchmarking can saturate host CPUs and cut network throughput significantly compared to application-level mTLS."
      ],
      "whenToUse": "Use overlay networks when containers must communicate securely across multiple physical or virtual hosts without reconfiguring underlying datacenter or VPC routing tables.",
      "whenNotToUse": "Do not use overlay networks on a single-host deployment (use a user-defined bridge instead), and consider native VPC/BGP routing (e.g., AWS VPC CNI or Cilium native routing) when you need bare-metal throughput without VXLAN encapsulation overhead.",
      "relatedTerms": [
        {
          "label": "Host Network & None Network Modes",
          "href": "#docker-029",
          "relation": "Prerequisite"
        },
        {
          "label": "Diagnosing DNS, conntrack & MTU Drops",
          "href": "#docker-080",
          "relation": "Next"
        },
        {
          "label": "Gossip Protocols & Failure Detection",
          "href": "system-design.html#system-design-091",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 31,
      "id": "docker-031",
      "term": "Docker Compose Fundamentals (compose.yaml Services, Networks & Volumes)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Running a realistic application manually with five separate docker run commands, custom flags, networks, and volume mounts is error-prone and impossible to version-control cleanly. Docker Compose lets you declare your entire multi-container topology—services, build contexts, ports, environment variables, isolated networks, and named volumes—in a single declarative compose.yaml file so any engineer can spin up the entire stack with one command.",
      "underTheHood": "The modern docker compose v2 CLI plugin parses compose.yaml according to the Compose Specification, assigns a project name (defaulting to the parent directory name), and labels every created container, network, and volume with com.docker.compose.project and com.docker.compose.service metadata. By default, Compose provisions a project-scoped user-defined bridge network and registers each service key as a DNS alias so services reach one another by name (for example, postgres:5432). On subsequent docker compose up runs, Compose diffs the desired YAML configuration hash against existing container labels and recreates only the services whose configuration actually changed.",
      "exampleLabel": "Compose",
      "example": "# compose.yaml - Declarative multi-container local & staging stack\nservices:\n  api:\n    build: ./api\n    ports:\n      - \"8080:8080\"\n    environment:\n      DATABASE_URL: postgres://app:devpass@db:5432/appdb\n    networks: [backend]\n\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: devpass\n      POSTGRES_DB: appdb\n    volumes:\n      - pg_data:/var/lib/postgresql/data\n    networks: [backend]\n\nnetworks:\n  backend:\n\nvolumes:\n  pg_data:",
      "productionUseCase": "Engineering teams commit compose.yaml to every service repository so new hires can run docker compose up -d and immediately have a working API, PostgreSQL database, Redis cache, and local object store with zero manual setup scripts. Integration test suites in CI reuse the same Compose file to spin up ephemeral dependencies before executing end-to-end tests.",
      "pitfalls": [
        "Using the legacy docker-compose v1 Python binary (with a hyphen) instead of the built-in docker compose v2 plugin misses modern Compose Spec features like profiles, watch, and include.",
        "Including the obsolete top-level version: '3.8' field triggers deprecation warnings and misleads teams into thinking older Swarm v3 schema restrictions still apply.",
        "Running docker compose up without --build after editing a Dockerfile silently reuses the stale previously built local image."
      ],
      "whenToUse": "Use Docker Compose for local multi-container development, CI integration test environments, and simple single-host production deployments that do not require multi-node failover.",
      "whenNotToUse": "Do not use Docker Compose as a multi-node high-availability orchestrator in production; it lacks automated cross-node rescheduling, rolling zero-downtime health-gated rollouts, and cluster-wide autoscaling (use Kubernetes or Nomad instead).",
      "relatedTerms": [
        {
          "label": "Default vs. User-Defined Bridge Networks",
          "href": "#docker-028",
          "relation": "Prerequisite"
        },
        {
          "label": "Startup Ordering & Readiness Gating",
          "href": "#docker-032",
          "relation": "Next"
        },
        {
          "label": "From Docker Compose to Orchestration",
          "href": "#docker-091",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 32,
      "id": "docker-032",
      "term": "Startup Ordering & Readiness Gating (depends_on with service_healthy)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A basic depends_on list in Docker Compose only waits for a dependency container's process to start—not for the database or broker inside it to finish initializing and accept TCP connections. As a result, your API container starts 50 milliseconds after Postgres launches and immediately crashes with ECONNREFUSED. Pairing depends_on with condition: service_healthy and a real healthcheck probe gates startup until the dependency proves it is genuinely ready to serve traffic.",
      "underTheHood": "When a service defines a healthcheck block, the Docker daemon periodically runs the specified command inside the container's namespaces and transitions the container's health state from starting to healthy (exit code 0) or unhealthy (after retries consecutive non-zero exits or timeouts). Compose subscribes to Docker daemon health_status events before starting any downstream service whose depends_on specifies condition: service_healthy. Compose also supports condition: service_completed_successfully for one-shot database migration containers that must exit 0 before the API boots.",
      "exampleLabel": "Compose",
      "example": "services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: devpass\n      POSTGRES_DB: appdb\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U app -d appdb\"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\n      start_period: 10s\n\n  api:\n    build: ./api\n    depends_on:\n      db:\n        condition: service_healthy\n    restart: on-failure",
      "productionUseCase": "Local Compose stacks and CI test harnesses chain database containers (service_healthy) -> schema migration jobs (service_completed_successfully) -> API services, eliminating flaky wait-for-it.sh shell hacks and race-condition test failures on cold CI runners.",
      "pitfalls": [
        "Using the short-form depends_on: [db] syntax only enforces container start order (service_started), leaving applications vulnerable to connection-refused crashes while Postgres runs recovery or init scripts.",
        "Writing a healthcheck that depends on curl or wget inside a minimal Alpine or distroless image that does not ship those binaries causes the container to stay permanently unhealthy.",
        "Relying solely on Compose startup gating instead of implementing connection retry logic in application code still causes outages if the database restarts after the API is already running."
      ],
      "whenToUse": "Use depends_on with condition: service_healthy and service_completed_successfully in Compose stacks to orchestrate deterministic startup for databases, message brokers, and one-off migration jobs.",
      "whenNotToUse": "Do not treat Compose startup ordering as a substitute for resilient retry/backoff logic in application code, because runtime network blips and dependency restarts happen long after initial boot.",
      "relatedTerms": [
        {
          "label": "Docker Compose Fundamentals",
          "href": "#docker-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Container HEALTHCHECK Directives",
          "href": "#docker-047",
          "relation": "Next"
        },
        {
          "label": "Liveness, Readiness & Startup Probes",
          "href": "system-design.html#system-design-056",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 33,
      "id": "docker-033",
      "term": "Compose Environment Files, Variable Interpolation & OverrideMerging",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Docker Compose separates configuration that shapes the YAML file itself (interpolation variables like ${API_PORT:-8080}) from environment variables injected into a running container (env_file and environment). By layering a base compose.yaml with environment-specific override files such as compose.override.yaml or compose.prod.yaml, teams keep one canonical service definition while cleanly swapping ports, volumes, and debug flags across local dev, CI, and staging.",
      "underTheHood": "Before starting any container, Compose resolves ${VAR} interpolation expressions using a strict precedence order: host shell environment variables override --env-file flags, which override the project directory's .env file, which fall back to inline defaults (${VAR:-default} or fail-fast ${VAR:?missing}). Crucially, variables in .env are NOT automatically injected into container processes unless explicitly passed via environment: or env_file:. When merging multiple Compose files (-f compose.yaml -f compose.prod.yaml), Compose deep-merges mappings (like environment and labels), concatenates sequence lists (like ports and volumes), and overwrites scalar fields (like image or command), while automatically loading compose.override.yaml when no -f flag is specified.",
      "exampleLabel": "Compose",
      "example": "# compose.yaml (base definition shared across all environments)\nservices:\n  api:\n    image: myorg/api:${APP_TAG:?APP_TAG must be set}\n    env_file:\n      - path: ./default.env\n        required: true\n      - path: ./local.env\n        required: false\n    environment:\n      LOG_LEVEL: ${LOG_LEVEL:-info}\n      PORT: \"8080\"\n\n# Render the exact merged & interpolated config before deploying:\n# docker compose -f compose.yaml -f compose.prod.yaml config",
      "productionUseCase": "Teams maintain a single production-ready compose.yaml in Git alongside an untracked or dev-only compose.override.yaml that adds host bind mounts, debug ports, and verbose logging. In CI and staging, pipelines explicitly pass -f compose.yaml -f compose.ci.yaml so local developer overrides are never accidentally applied.",
      "pitfalls": [
        "Assuming values placed in the project .env file are automatically visible inside containers; .env only feeds YAML interpolation unless explicitly referenced in environment: or env_file:.",
        "Forgetting that Docker Compose automatically merges compose.override.yaml when you run bare docker compose up, which can unexpectedly mount local dev directories or expose debug ports in staging if -f is omitted.",
        "Using literal dollar signs (such as bcrypt hashes or regexes) inside compose.yaml without escaping them as $$ causes Compose to silently interpolate them as empty strings."
      ],
      "whenToUse": "Use variable interpolation with fail-fast :? guards and explicit multi-file -f merging to keep environment differences declarative, auditable via docker compose config, and free of duplicated YAML.",
      "whenNotToUse": "Do not pass high-sensitivity credentials like production database passwords or private API keys via plain .env files committed to Git or visible in docker inspect environment blocks; use Compose secrets or an external vault instead.",
      "relatedTerms": [
        {
          "label": "Docker Compose Fundamentals",
          "href": "#docker-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Managing Sensitive Data with Secrets & Configs",
          "href": "#docker-035",
          "relation": "Next"
        },
        {
          "label": "Fail-Fast Environment & Schema Config",
          "href": "nodejs-patterns.html#nodejs-patterns-020",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 34,
      "id": "docker-034",
      "term": "Selective Service Activation with Compose Profiles",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "As a repository grows, a single compose.yaml often accumulates optional tooling—database admin UIs, local mail catchers, observability stacks (Prometheus/Grafana), and one-off seeders—that every developer does not need running at once. Compose profiles let you tag optional services with logical group names like debug, observability, or seed so the core application boots fast and lean by default, while extra subsystems opt in on demand.",
      "underTheHood": "Services without a profiles attribute are always enabled on every docker compose up invocation. Any service assigned one or more profiles is excluded from the active dependency graph unless at least one of its profile names is activated via --profile <name> or the COMPOSE_PROFILES environment variable (comma-separated). Importantly, running docker compose down without specifying profiles will still stop previously started profiled services only if you pass --profile '*' or include the active profile, preventing orphaned debug containers from lingering on host ports.",
      "exampleLabel": "Compose",
      "example": "services:\n  api:\n    build: ./api\n    ports: [\"8080:8080\"]\n\n  db:\n    image: postgres:16-alpine\n\n  # Only starts when --profile debug is passed\n  pgadmin:\n    image: dpage/pgadmin4:8\n    profiles: [\"debug\"]\n    ports: [\"5050:80\"]\n\n  # Only starts when --profile observability or full is passed\n  prometheus:\n    image: prom/prometheus:v2.54.1\n    profiles: [\"observability\", \"full\"]\n    ports: [\"9090:9090\"]\n\n# Usage: docker compose --profile debug up -d",
      "productionUseCase": "Monorepos and microservice teams keep core API + database services unprofiled for fast 5-second local startups, while placing Jaeger, Prometheus, Grafana, and synthetic load generators under observability and loadtest profiles so engineers only pay the RAM and CPU cost when actively profiling.",
      "pitfalls": [
        "Having an unprofiled core service declare depends_on for a profiled service causes docker compose up to fail unless that profile is explicitly enabled.",
        "Running docker compose down without --profile '*' leaves containers that were started under a profile running in the background, holding onto host ports and memory.",
        "Over-fragmenting a stack into a dozen micro-profiles forces developers to memorize long --profile flag combinations instead of using clear role-based groups like debug, tools, and full."
      ],
      "whenToUse": "Use Compose profiles to keep optional dev tools, admin UIs, seeders, and local observability stacks in the same single-source-of-truth compose.yaml without slowing down everyday startup.",
      "whenNotToUse": "Do not use profiles to split completely unrelated applications or to model production vs. staging configuration overrides (use separate compose files with -f for environment overrides).",
      "relatedTerms": [
        {
          "label": "Docker Compose Fundamentals",
          "href": "#docker-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Compose Watch & Fast Local Dev Workflows",
          "href": "#docker-036",
          "relation": "Next"
        },
        {
          "label": "Compose Env Files & Override Merging",
          "href": "#docker-033",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 35,
      "id": "docker-035",
      "term": "Managing Sensitive Data with Compose Secrets & Configs",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Passing database passwords, signing keys, and API tokens as plain environment variables exposes them in docker inspect output, crash dumps, process listings (/proc/1/environ), and accidental debug logs. Docker Compose secrets and configs decouple sensitive credentials and non-secret configuration files from both the image and environment variables by mounting them as read-only files at predictable paths inside the container.",
      "underTheHood": "Top-level secrets declared in compose.yaml are mounted into services by default at /run/secrets/<secret_name> (mode 0444 or restricted via uid/gid/mode in long syntax). In standalone Docker Compose, file-based secrets are implemented as read-only bind mounts from the host (while environment-backed secrets are materialized securely), whereas in Swarm mode secrets are encrypted in the Raft log and delivered strictly into an in-memory tmpfs mount inside the container. Top-level configs follow the same declarative file-mounting model for non-sensitive files like nginx.conf or feature flags, supporting inline content or host files without requiring custom image rebuilds.",
      "exampleLabel": "Compose",
      "example": "services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      # Official images support *_FILE vars to read from mounted secrets\n      POSTGRES_PASSWORD_FILE: /run/secrets/db_password\n    secrets:\n      - db_password\n    configs:\n      - source: pg_tuning\n        target: /etc/postgresql/custom.conf\n\nsecrets:\n  db_password:\n    file: ./secrets/db_password.txt  # Git-ignored host file\n\nconfigs:\n  pg_tuning:\n    file: ./config/postgresql.conf",
      "productionUseCase": "Production-grade services read credentials from /run/secrets/* via *_FILE conventions (supported natively by Postgres, MySQL, MariaDB, and custom Go/Node.js config loaders), keeping secrets out of shell history, container env metadata, and image layers while allowing config files to be updated without rebuilding images.",
      "pitfalls": [
        "Committing the ./secrets/db_password.txt file referenced by compose.yaml into Git defeats the entire purpose of secrets management; always add secret directories to both .gitignore and .dockerignore.",
        "Assuming standalone Docker Compose encrypts secrets at rest in tmpfs like Swarm does—in local Compose, file secrets are read-only bind mounts of host files, so host file permissions still matter.",
        "Leaving trailing newlines inside secret text files without trimming them in application code causes subtle authentication failures against databases and JWT verifiers."
      ],
      "whenToUse": "Use Compose secrets for passwords, TLS private keys, and tokens, and Compose configs for non-secret runtime configuration files so images remain immutable and environment-agnostic.",
      "whenNotToUse": "Do not use static file-based Compose secrets as a complete secret-management solution for multi-host production fleets; integrate dynamic secret managers like HashiCorp Vault, AWS Secrets Manager, or Kubernetes External Secrets.",
      "relatedTerms": [
        {
          "label": "Compose Env Files & Override Merging",
          "href": "#docker-033",
          "relation": "Prerequisite"
        },
        {
          "label": "Leak-Free BuildKit Secret & SSH Mounts",
          "href": "#docker-052",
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
      "index": 36,
      "id": "docker-036",
      "term": "Compose Watch & Fast Local Development Workflows",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Traditional bind mounts work well for hot-reloading source code, but they suffer from host-vs-container OS binary mismatches, slow VirtioFS performance on macOS/Windows, and cannot automatically trigger an image rebuild when package.json or go.mod changes. Docker Compose Watch solves this by watching host files natively and executing targeted actions—syncing edited source files into the running container, restarting on config edits, or rebuilding the image automatically when dependency manifests change.",
      "underTheHood": "Configured under each service's develop.watch block, Compose Watch runs a host-side filesystem watcher (respecting .dockerignore and explicit ignore patterns) and supports three primary actions: sync copies changed files directly into the container filesystem via the Docker archive API without needing a bind mount; sync+restart copies files and restarts the container process; and rebuild invokes a BuildKit image rebuild and hot-swaps the container in place. Because files live natively inside the container's Linux filesystem rather than across a VM file-sharing mount, tools like Vite, webpack, and go test run at native Linux I/O speeds.",
      "exampleLabel": "Compose",
      "example": "services:\n  api:\n    build: ./api\n    ports:\n      - \"3000:3000\"\n    develop:\n      watch:\n        # Copy edited source files into the container for hot reload\n        - action: sync\n          path: ./api/src\n          target: /app/src\n          ignore:\n            - \"**/*.test.ts\"\n        # Trigger full image rebuild when dependencies change\n        - action: rebuild\n          path: ./api/package-lock.json\n        # Sync config and restart the process cleanly\n        - action: sync+restart\n          path: ./api/config.yaml\n          target: /app/config.yaml\n# Run with: docker compose watch (or docker compose up --watch)",
      "productionUseCase": "Cross-platform teams with engineers on macOS, Windows WSL2, and Linux use Compose Watch to get sub-second hot reload for TypeScript/Node.js and Go services without maintaining fragile OS-specific bind-mount workarounds or manually remembering to run docker compose up --build after pulling a teammate's dependency update.",
      "pitfalls": [
        "Forgetting to ignore node_modules, .git, or build output directories in develop.watch causes watcher storms and high CPU usage whenever local tools touch untracked files.",
        "Combining a bind mount and a Compose Watch sync action on the exact same target path creates redundant writes and confusing file ownership behavior.",
        "Expecting sync alone to reload a compiled language like Go or a non-watching Node process without running an in-container watcher (such as air or node --watch) or using sync+restart."
      ],
      "whenToUse": "Use Compose Watch for modern local inner-loop development, especially on macOS and Windows where bind-mount I/O over large directory trees is slow and dependency lockfiles change frequently.",
      "whenNotToUse": "Do not use Compose Watch in production or CI pipelines; it is strictly a local development workflow feature and requires Compose v2.22+.",
      "relatedTerms": [
        {
          "label": "Bind Mounts (Host Filesystem Mapping)",
          "href": "#docker-025",
          "relation": "Prerequisite"
        },
        {
          "label": "Selective Service Activation with Profiles",
          "href": "#docker-034",
          "relation": "Related"
        },
        {
          "label": "BuildKit Persistent Package Cache Mounts",
          "href": "#docker-051",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 37,
      "id": "docker-037",
      "term": "Tagging Strategies & Pinning Base Images by Immutable SHA256 Digest",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A Docker image tag like node:22-alpine or myorg/api:1.4 is merely a mutable pointer—like a Git branch—that can be silently overwritten at any moment with completely different bytes. Pinning a base image by its cryptographic SHA256 digest (image:tag@sha256:...) locks your build to an exact, immutable manifest snapshot so builds today and builds six months from now resolve to bit-for-bit identical layers.",
      "underTheHood": "When Docker pulls an image by tag, it queries the registry's manifest endpoint and receives a Docker-Content-Digest header containing the SHA256 hash of the image manifest (or multi-arch OCI Image Index). Including @sha256:<64-hex-chars> in FROM or compose.yaml forces the Docker daemon and BuildKit to verify the downloaded manifest bytes against that exact digest before unpacking any layer. Keeping both the human-readable tag and the digest (for example, node:22.9-alpine@sha256:...) preserves readability for humans and automated dependency-update bots (Renovate/Dependabot) while enforcing cryptographic immutability at pull time.",
      "exampleLabel": "Dockerfile",
      "example": "# Pin base images by BOTH readable tag and immutable SHA256 digest\nFROM golang:1.23.2-alpine3.20@sha256:ac67716dd016429be8d4c2c53a248d7bcdf06d34127d3dc451bda6aa5a87bc06 AS builder\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 GOOS=linux go build -o /out/server ./cmd/server\n\n# Pin the minimal runtime base image by digest as well\nFROM gcr.io/distroless/static-debian12:nonroot@sha256:e9ac71e2b8e279a8372741b7a0293afda17650d926900233ec3a7b2b7c22a246\nCOPY --from=builder /out/server /server\nENTRYPOINT [\"/server\"]",
      "productionUseCase": "Regulated and high-reliability engineering orgs pin all Dockerfile FROM lines to SHA256 digests and tag their own release artifacts with immutable Git commit SHAs (e.g., api:git-9f3a2c1) rather than overwriting :latest or :prod. Automated bots like Renovate open PRs whenever upstream security patches publish a new digest so upgrades pass full CI testing before rollout.",
      "pitfalls": [
        "Pinning to a floating tag like python:3.12-slim without a digest can silently pull an upstream OpenSSL or glibc change overnight, breaking previously passing builds or introducing regressions.",
        "Copying a single-architecture image digest instead of the multi-arch manifest list (index) digest breaks builds on Apple Silicon (arm64) or Graviton CI runners.",
        "Pinning digests without configuring automated dependency update tooling (Renovate/Dependabot) freezes base images permanently and causes critical OS CVEs to go unpatched."
      ],
      "whenToUse": "Always pin production base images by immutable SHA256 digest and tag deployed application images with immutable Git commit SHAs or build IDs for deterministic builds and safe rollbacks.",
      "whenNotToUse": "Avoid manual digest pinning without automated update PRs if your team lacks a patch cadence; in throwaway local scratch experiments, explicit minor-version tags (e.g., alpine:3.20) are sufficient.",
      "relatedTerms": [
        {
          "label": "Image Naming, Registries & :latest Trap",
          "href": "#docker-016",
          "relation": "Prerequisite"
        },
        {
          "label": "Immutable Release Tagging (Git SHA vs. SemVer)",
          "href": "#docker-090",
          "relation": "Next"
        },
        {
          "label": "Content-Addressable Storage & DiffIDs",
          "href": "#docker-069",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 38,
      "id": "docker-038",
      "term": "Exporting, Saving & Loading Air-Gapped Image Tarballs (save/load vs. export)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "When deploying containers into air-gapped environments, classified networks, or offline edge devices that cannot reach a container registry, you must serialize images into portable tar archives. Docker provides two deceptively similar command pairs with very different semantics: docker save/load operates on images and preserves every layer, tag, ENV, CMD, and ENTRYPOINT metadata, whereas docker export/import flattens a running container's filesystem into a single raw tar archive and strips away all image history and runtime metadata.",
      "underTheHood": "docker save emits an OCI/Docker archive tarball containing manifest.json, the image config JSON (which stores ENV, WORKDIR, USER, ENTRYPOINT, CMD, and HEALTHCHECK), and every immutable layer tarball intact, allowing docker load to reconstruct the exact image with layer deduplication preserved. Conversely, docker export reads the container's merged overlay2 rootfs (including any unsaved writes in the writable layer, excluding mounted volumes) and streams a flat POSIX tar of files with zero manifest or config metadata; re-importing it with docker import creates a brand-new single-layer image that requires manually re-specifying CMD and ENV via --change flags.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Save one or more full images (layers + metadata + tags) compressed for transfer\ndocker save myorg/api:1.4.2 postgres:16-alpine | gzip > release-bundle.tar.gz\n\n# Verify integrity before moving across the air gap\nsha256sum release-bundle.tar.gz > release-bundle.tar.gz.sha256\n\n# 2. On the air-gapped target host: verify and load images back into dockerd\nsha256sum -c release-bundle.tar.gz.sha256\ndocker load < release-bundle.tar.gz\n\n# 3. Contrast: docker export flattens a container filesystem (no CMD/ENV/layers)\ndocker export broken-container -o forensic-rootfs.tar",
      "productionUseCase": "Defense contractors, on-premises enterprise software vendors, and factory-floor edge teams bundle verified release images with docker save (or OCI tools like skopeo/crane), sign the tarball checksum, transfer it over physical media or a bastion diode, and ingest it into an internal air-gapped host or private registry with docker load.",
      "pitfalls": [
        "Using docker export and docker import to transfer an application image strips ENTRYPOINT, CMD, ENV, EXPOSE, and USER metadata, causing the imported container to fail immediately on startup.",
        "Forgetting to specify the image tag when running docker save <image-id> produces a tarball with no repository or tag name, resulting in <none>:<none> untagged images after docker load.",
        "Exporting a container with docker export silently omits all data stored in named volumes or bind mounts because those live outside the container's merged rootfs."
      ],
      "whenToUse": "Use docker save and docker load for air-gapped image delivery, offline backups of immutable release artifacts, or moving multi-image bundles without a registry; use docker export only for forensic filesystem inspection of a misbehaving container.",
      "whenNotToUse": "Do not use tarballs as a regular CI/CD distribution mechanism when a private OCI registry or pull-through mirror is reachable, because tarballs cannot skip layers already present on the destination host.",
      "relatedTerms": [
        {
          "label": "Pulling, Pushing & Authenticating Registries",
          "href": "#docker-017",
          "relation": "Prerequisite"
        },
        {
          "label": "OCI Image Specification (Manifests & Layers)",
          "href": "#docker-070",
          "relation": "Next"
        },
        {
          "label": "Offline Repository Transport with git bundle",
          "href": "git.html#git-079",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 39,
      "id": "docker-039",
      "term": "Remote Daemon Management with Docker Contexts",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "The Docker CLI is just an API client; it does not have to talk to the local Docker daemon on your laptop. Docker Contexts let you store named connection profiles—such as local, staging-vm, or arm64-builder—pointing to remote Docker daemons over encrypted SSH tunnels or mutual TLS, allowing you to switch targets cleanly without juggling brittle DOCKER_HOST environment variables.",
      "underTheHood": "Each context is persisted as a JSON metadata file under ~/.docker/contexts/meta/<hash>/meta.json storing the endpoint URI (unix:///var/run/docker.sock, ssh://user@host, or tcp://host:2376 with TLS CA/client certs). When using an ssh:// context, the Docker CLI spawns a local ssh client process that forwards the Docker REST API over SSH stdio (docker system dial-stdio) to the remote host's Unix socket—meaning you never have to expose the Docker TCP daemon port to the network. You can switch globally with docker context use, override a single command via docker --context <name>, or export/import context bundles for teammates.",
      "exampleLabel": "Docker CLI",
      "example": "# Create a secure remote context over SSH (no exposed TCP port required)\ndocker context create staging-eu \\\n  --description \"EU Staging Docker Host\" \\\n  --docker \"host=ssh://deploy@staging-eu.internal\"\n\n# List all configured contexts (* marks the active context)\ndocker context ls\n\n# Run a one-off inspection against staging without switching default context\ndocker --context staging-eu ps\n\n# Deploy a Compose stack directly to the remote host\ndocker --context staging-eu compose -f compose.yaml -f compose.staging.yaml up -d",
      "productionUseCase": "Engineers operating lightweight single-node VPS deployments, dedicated GPU inference boxes, or remote Linux ARM64 build hosts use SSH-backed Docker Contexts to run docker compose up, inspect logs, and stream docker stats securely from their local terminal without manually SSHing into servers or opening port 2375/2376.",
      "pitfalls": [
        "Leaving DOCKER_HOST set in your shell profile silently overrides the active Docker Context and can cause you to run destructive commands (like docker system prune) against the wrong environment.",
        "Switching globally with docker context use prod and forgetting to switch back to default risks accidentally deploying experimental local builds onto a production server; prefer per-command --context flags.",
        "Exposing a remote daemon on unencrypted TCP port 2375 instead of using ssh:// or mutual-TLS contexts grants unauthenticated root-equivalent control over the host to anyone who can reach the port."
      ],
      "whenToUse": "Use SSH-based Docker Contexts to manage remote single-host Docker servers, remote BuildKit/GPU machines, or distinct local runtimes (e.g., Colima, OrbStack, Docker Desktop) safely from one CLI.",
      "whenNotToUse": "Do not use Docker Contexts as a replacement for GitOps CI/CD pipelines on production clusters where audited, peer-reviewed deployments and RBAC are required.",
      "relatedTerms": [
        {
          "label": "Docker Architecture Overview",
          "href": "#docker-003",
          "relation": "Prerequisite"
        },
        {
          "label": "Custom Buildx Builders & Bake Files",
          "href": "#docker-078",
          "relation": "Next"
        },
        {
          "label": "The /var/run/docker.sock Root-Equivalence Hazard",
          "href": "#docker-057",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 40,
      "id": "docker-040",
      "term": "Troubleshooting Container Exit Codes (Exit 0, 1, 126, 127, 137, 143)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Every time a container stops, its PID 1 process returns a numeric exit code from 0 to 255 that immediately tells you whether it finished cleanly, crashed from an application bug, failed to launch its binary, or was terminated by a Linux signal. Memorizing the core codes—0 (clean exit), 1 (app error), 126 (not executable), 127 (command not found), 137 (SIGKILL / OOM kill), and 143 (SIGTERM)—lets you diagnose most container crashes in seconds before even opening application logs.",
      "underTheHood": "POSIX shells and container runtimes encode fatal Linux signals as 128 + signal_number: SIGTERM (signal 15) produces exit code 143 (128 + 15), while SIGKILL (signal 9) produces exit code 137 (128 + 9). Exit 137 has two distinct causes—either the kernel's cgroup OOM killer terminated the container for exceeding its memory limit (flagged by .State.OOMKilled: true in docker inspect), or docker stop's 10-second grace period expired because PID 1 ignored SIGTERM and Docker forcibly sent SIGKILL. Exit 126 indicates the entrypoint exists but lacks execute permissions (+x) or has the wrong CPU architecture/dynamic linker (e.g., glibc binary on musl Alpine), while 127 indicates a missing binary in PATH or Windows CRLF line endings corrupting a shell script's shebang (#!/bin/sh\\r).",
      "exampleLabel": "Docker CLI",
      "example": "# Inspect exact exit code, OOMKilled flag, and error message of a stopped container\ndocker inspect my-api --format \\\n  'Status={{.State.Status}} ExitCode={{.State.ExitCode}} OOMKilled={{.State.OOMKilled}} Error={{.State.Error}}'\n\n# Check the last 50 log lines with timestamps right before exit\ndocker logs --tail 50 --timestamps my-api\n\n# Reproduce Exit 137 via cgroup OOM kill (allocating >32MB inside a 32MB cap)\ndocker run --name oom-test --memory 32m --memory-swap 32m alpine:3.20 \\\n  sh -c 'head -c 64m /dev/zero | tail'\ndocker inspect oom-test --format 'Exit={{.State.ExitCode}} OOM={{.State.OOMKilled}}'\ndocker rm oom-test",
      "productionUseCase": "On-call engineers triaging CrashLoopBackOff or restart-loop alerts check the container exit code and OOMKilled boolean first: an Exit 137 with OOMKilled=true points immediately to a memory leak or undersized cgroup limit (such as V8 --max-old-space-size or Go GOMEMLIMIT misconfiguration), whereas Exit 137 with OOMKilled=false points to a broken PID 1 SIGTERM handler during rolling deploys.",
      "pitfalls": [
        "Assuming every Exit 137 is an Out-Of-Memory kill; if a container ignores SIGTERM during docker stop, Docker sends SIGKILL after 10 seconds and also reports Exit 137 with OOMKilled=false.",
        "Debugging Exit 127 ('not found') when the binary clearly exists inside the container—this frequently happens when a dynamically linked glibc binary is copied onto a musl-based Alpine image or a shell script has Windows CRLF (\\r\\n) line endings.",
        "Wrapping a process in shell-form CMD/ENTRYPOINT so /bin/sh runs as PID 1 and swallows SIGTERM, turning graceful Exit 0/143 shutdowns into abrupt 10-second delayed Exit 137 kills."
      ],
      "whenToUse": "Always inspect docker inspect .State.ExitCode and .State.OOMKilled alongside container logs and kernel dmesg as the first triage step for any crashed or restarting container.",
      "whenNotToUse": "Do not assume Exit 0 guarantees business-logic success in poorly written entrypoint scripts that fail to use set -e or forget to propagate the exit code of a backgrounded child process.",
      "relatedTerms": [
        {
          "label": "PID 1 Signal Handling & SIGTERM Traps",
          "href": "#docker-048",
          "relation": "Next"
        },
        {
          "label": "Hard & Soft Memory Limits & OOM Killer",
          "href": "#docker-053",
          "relation": "Related"
        },
        {
          "label": "V8 Heap Sizing Inside Containers",
          "href": "nodejs-patterns.html#nodejs-patterns-075",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 41,
      "id": "docker-041",
      "term": "Multi-Stage Builds (Separating Compiler Toolchains from Runtime Artifacts)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "A multi-stage build splits a single Dockerfile into multiple named FROM stages so heavy compilers, package managers, header files, and build credentials live only in throwaway build stages. The final runtime stage copies solely the compiled binary or pruned production bundle using COPY --from=<stage>, discarding hundreds of megabytes of build tooling. This shrinks image transfer times, lowers registry storage costs, and dramatically reduces the attack surface of CVEs shipped to production.",
      "underTheHood": "BuildKit parses every FROM instruction into an independent subgraph within its Low-Level Builder (LLB) intermediate representation, assigning each stage a local alias or zero-based index. When a downstream stage executes COPY --from=builder, BuildKit creates a file-copy edge in the DAG that snapshots only the referenced paths from the upstream stage's content-addressed mount into a fresh layer of the final stage. Unreferenced intermediate stages are never exported to the final OCI image manifest or layer tarballs, and BuildKit can even prune unreachable stages entirely when building a specific --target.",
      "exampleLabel": "Dockerfile",
      "example": "# Stage 1: Full compiler toolchain (discarded from final image)\nFROM golang:1.23-bookworm AS builder\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags=\"-s -w\" -o /out/api ./cmd/api\n\n# Stage 2: Minimal runtime image containing only the binary\nFROM gcr.io/distroless/static-debian12:nonroot AS runtime\nCOPY --from=builder /out/api /api\nEXPOSE 8080\nENTRYPOINT [\"/api\"]",
      "productionUseCase": "Backend teams compiling Go, Rust, Java, or TypeScript services use multi-stage Dockerfiles to produce 10–30 MB immutable production images from 1+ GB SDK images without maintaining separate build scripts or builder-pattern shell wrappers. CI pipelines can also target an intermediate test or lint stage via docker build --target test before exporting the final runtime stage.",
      "pitfalls": [
        "Copying an entire build directory (COPY --from=builder /src .) into the runtime stage accidentally drags source code, .git metadata, and devDependencies into production, defeating the security and size benefits.",
        "Dynamically linked binaries compiled in a Debian or Ubuntu builder stage fail with 'no such file or directory' when copied into an Alpine or scratch runtime stage because the ELF dynamic linker (ld-linux) and glibc shared libraries are missing.",
        "Running RUN rm -rf /build-tools in a single-stage Dockerfile does not shrink the image because previous layers remain immutable in the OCI manifest; only multi-stage separation prevents those bytes from ever entering the final layers."
      ],
      "whenToUse": "Use multi-stage builds for virtually every production service that requires compilation, asset bundling, devDependencies, or code generation prior to runtime execution, and whenever you want deterministic CI test and release targets in one Dockerfile.",
      "whenNotToUse": "Skip multi-stage builds for pure configuration wrappers or trivial single-binary wrapper images that copy a pre-built artifact directly from an external release system or package repository without any build-time dependencies.",
      "relatedTerms": [
        {
          "label": "Layer Caching & Ordering Dockerfile Instructions",
          "href": "#docker-022",
          "relation": "Prerequisite"
        },
        {
          "label": "Minimal Base Images Compared: Debian-Slim vs. Alpine vs. Distroless vs. Scratch",
          "href": "#docker-042",
          "relation": "Next"
        },
        {
          "label": "Static Binaries (CGO_ENABLED=0) & Distroless Packaging",
          "href": "golang.html#golang-082",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 42,
      "id": "docker-042",
      "term": "Minimal Base Images Compared: Debian-Slim vs. Alpine (musl) vs. Distroless vs. Scratch",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Choosing a base image is a concrete engineering trade-off between image size, CVE surface area, libc compatibility, and live debugging ergonomics. Debian-slim offers full glibc compatibility with familiar apt tooling (~75 MB), Alpine shrinks to ~7 MB using musl libc and BusyBox, Distroless removes shells and package managers entirely while keeping glibc/CA certs/tzdata (~2–20 MB), and scratch is a literally empty 0-byte filesystem for purely static binaries.",
      "underTheHood": "The sharpest runtime divergence is glibc (used by Debian-slim and Distroless) versus musl libc (used by Alpine). Musl uses a smaller default thread stack size (128 KB vs. glibc's 8 MB), different DNS resolver behavior (parallel A/AAAA queries without full /etc/resolv.conf search-domain parity on older versions), and an allocator that can suffer lock contention under multi-threaded workloads like Python, Rust, or Node.js native addons. Distroless images contain no /bin/sh, curl, or apt, eliminating living-off-the-land post-exploitation binaries while preserving /etc/ssl/certs, /etc/passwd, and /usr/share/zoneinfo.",
      "exampleLabel": "Dockerfile",
      "example": "# Option A: Pure static Go/Rust binary on scratch (0-byte base)\nFROM scratch AS scratch-runtime\nCOPY --from=builder /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/\nCOPY --from=builder /out/api /api\nUSER 65532:65532\nENTRYPOINT [\"/api\"]\n\n# Option B: Distroless static (includes ca-certs, tzdata, nonroot user)\nFROM gcr.io/distroless/static-debian12:nonroot AS distroless-runtime\nCOPY --from=builder /out/api /api\nENTRYPOINT [\"/api\"]\n\n# Option C: glibc-compatible slim base for Python/Node native wheels\nFROM node:22-bookworm-slim AS slim-runtime\nWORKDIR /app\nUSER node\nCMD [\"node\", \"dist/server.js\"]",
      "productionUseCase": "Security-conscious platform teams standardize on gcr.io/distroless/static or cc for Go/Rust/Java microservices to cut Trivy CVE counts by over 90%, while keeping Debian-slim for Python data-science or Node.js services that depend on precompiled manylinux/glibc native extensions.",
      "pitfalls": [
        "Deploying Python services on Alpine forces pip to compile C extensions (numpy, cryptography, grpcio) from source because manylinux wheels target glibc, causing 10x slower builds and larger final images than Debian-slim.",
        "Using scratch without copying /etc/ssl/certs/ca-certificates.crt and /usr/share/zoneinfo causes every outbound HTTPS call to fail with x509 unknown authority errors and breaks time.LoadLocation calls.",
        "Choosing Distroless without establishing an ephemeral debug container workflow (kubectl debug or distroless :debug tag) leaves on-call engineers unable to inspect live network or filesystem state during an outage."
      ],
      "whenToUse": "Use Distroless or scratch for statically linked or JVM/Node runtimes in high-security production clusters, Debian-slim when glibc ABI compatibility or prebuilt native wheels matter, and Alpine when you need a tiny shell-capable utility container.",
      "whenNotToUse": "Avoid Alpine for glibc-dependent Python/C++ workloads or latency-sensitive multi-threaded apps without benchmarking musl's allocator and DNS resolver; avoid scratch if your binary dynamically links libc or requires shell-based healthcheck probes.",
      "relatedTerms": [
        {
          "label": "Multi-Stage Builds",
          "href": "#docker-041",
          "relation": "Prerequisite"
        },
        {
          "label": "Packaging Static Go vs. Dynamic Node.js Runtime Images",
          "href": "#docker-058",
          "relation": "Related"
        },
        {
          "label": "Automated Image Vulnerability Scanning (Trivy, Grype & Docker Scout)",
          "href": "#docker-083",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 43,
      "id": "docker-043",
      "term": "Least-Privilege Execution with Non-Root USER Directives",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "By default, container processes execute as UID 0 (root) inside the container, which maps directly to UID 0 on the Linux host unless user namespaces are remapped. Setting an explicit non-root USER in the Dockerfile ensures that even if an attacker achieves remote code execution inside the app, they cannot modify root-owned system binaries, install packages, or trivially escalate to host root via a kernel or mount escape.",
      "underTheHood": "The Dockerfile USER directive writes the target UID/GID into the OCI image config JSON (config.User). When runc spawns the container process, it calls setgroups(), setgid(), and setuid() before execve(), dropping the process's real, effective, and saved UIDs to the non-root numeric ID. Because non-root processes start with empty effective and permitted Linux capability sets, they also cannot bind privileged ports below 1024 unless CAP_NET_BIND_SERVICE is explicitly granted or net.ipv4.ip_unprivileged_port_start is lowered.",
      "exampleLabel": "Dockerfile",
      "example": "FROM node:22-bookworm-slim\nWORKDIR /app\n\n# Create a dedicated system user/group with fixed numeric UID/GID\nRUN groupadd --gid 10001 appgroup \\\n    && useradd --uid 10001 --gid 10001 --no-create-home --shell /sbin/nologin appuser\n\n# Copy application artifacts owned by root (immutable to appuser)\nCOPY --chown=root:root package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY --chown=root:root dist ./dist\n\n# Switch to numeric UID so Kubernetes runAsNonRoot validation succeeds\nUSER 10001:10001\nEXPOSE 8080\nCMD [\"node\", \"dist/server.js\"]",
      "productionUseCase": "Enterprise Kubernetes clusters enforce Pod Security Admission (restricted profile) or OPA Gatekeeper policies that reject any container running as UID 0 or specifying a username instead of a numeric UID. Baking a fixed numeric USER (such as 10001 or Distroless 65532) into the image guarantees smooth admission across dev, staging, and production.",
      "pitfalls": [
        "Specifying a username like USER appuser instead of a numeric USER 10001:10001 causes Kubernetes runAsNonRoot checks to fail with CreateContainerConfigError because the kubelet cannot inspect /etc/passwd before starting the container.",
        "Running COPY --chown=appuser:appuser on application code gives the runtime process write permission over its own executable files, allowing an RCE attacker to tamper with scripts or binaries.",
        "Binding a non-root container process to port 80 or 443 fails with EACCES permission denied; always listen on an unprivileged port like 8080 and map it externally via -p 80:8080 or a cluster Service."
      ],
      "whenToUse": "Use a dedicated non-root numeric USER in every production application Dockerfile by default to enforce defense-in-depth and satisfy compliance and orchestrator admission policies.",
      "whenNotToUse": "Only run as root inside short-lived init containers that must fix volume ownership or low-level host-network system daemons (like CNI plugins or node exporters) that genuinely require privileged host access.",
      "relatedTerms": [
        {
          "label": "Volume Permissions & UID/GID Ownership Mismatches",
          "href": "#docker-027",
          "relation": "Prerequisite"
        },
        {
          "label": "Immutable Runtime Hardening (--read-only Root Filesystem + tmpfs)",
          "href": "#docker-044",
          "relation": "Next"
        },
        {
          "label": "User Namespaces (userns-remap) & Rootless Docker Execution",
          "href": "#docker-065",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 44,
      "id": "docker-044",
      "term": "Immutable Runtime Hardening (--read-only Root Filesystem + tmpfs)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Running a container with --read-only mounts its entire root filesystem as read-only so no process can modify binaries, drop webshells, alter configuration files, or fill the overlay2 writable layer. Any scratch paths the application legitimately needs (such as /tmp, /var/run, or framework caches) are explicitly carved out as size-bounded, in-memory tmpfs mounts.",
      "underTheHood": "When --read-only is enabled, the OCI runtime spec sets root.readonly=true, instructing runc to remount the merged OverlayFS root mount with the MS_RDONLY flag via mount(2) after pivot_root(). Every write(2), open(O_CREAT), or unlink(2) outside explicit mount points immediately returns EROFS (Read-only file system) directly from the kernel VFS layer. Pairing this with --tmpfs /tmp:rw,noexec,nosuid,size=64m creates an isolated RAM-backed filesystem that blocks executing dropped binaries (MS_NOEXEC) and caps memory consumption.",
      "exampleLabel": "Docker CLI",
      "example": "# Run hardened API container with read-only rootfs and bounded tmpfs scratch\ndocker run -d \\\n  --name payments-api \\\n  --read-only \\\n  --tmpfs /tmp:rw,noexec,nosuid,size=64m \\\n  --tmpfs /var/run:rw,noexec,nosuid,size=16m \\\n  --user 10001:10001 \\\n  --cap-drop ALL \\\n  --security-opt no-new-privileges:true \\\n  -p 8080:8080 \\\n  registry.example.com/payments-api:sha-9f3a1c",
      "productionUseCase": "PCI-DSS and SOC2 regulated services deploy stateless APIs and reverse proxies (NGINX, Envoy, Go, Node.js) with readOnlyRootFilesystem: true to neutralize file-dropper malware, prevent rogue log files from exhausting host disk, and guarantee runtime immutability.",
      "pitfalls": [
        "Forgetting to mount a writable tmpfs for framework temp paths (such as /var/cache/nginx, /tmp, or Node.js /tmp/v8-compile-cache) causes the container to crash immediately at startup with EROFS errors.",
        "Omitting noexec and size limits on /tmp tmpfs mounts allows an attacker to download and execute a payload in /tmp or trigger a container OOM kill (Exit 137) by filling RAM-backed tmpfs storage.",
        "Using a read-only rootfs on a container that generates self-signed certificates or compiles templates into /app at startup without moving those steps to docker build time breaks deployment."
      ],
      "whenToUse": "Enable --read-only with explicit noexec,nosuid,size-bounded tmpfs mounts for all stateless microservices, web servers, API gateways, and worker processes in production.",
      "whenNotToUse": "Avoid forcing --read-only without careful mount mapping on legacy stateful applications that scatter temporary state across arbitrary root paths, or interactive developer tooling containers where installing packages ad hoc is the primary goal.",
      "relatedTerms": [
        {
          "label": "In-Memory tmpfs Mounts",
          "href": "#docker-026",
          "relation": "Prerequisite"
        },
        {
          "label": "Dropping Linux Kernel Capabilities (--cap-drop ALL)",
          "href": "#docker-045",
          "relation": "Next"
        },
        {
          "label": "Ephemeral Disk Exhaustion & Node Pressure",
          "href": "#docker-098",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 45,
      "id": "docker-045",
      "term": "Dropping Linux Kernel Capabilities (--cap-drop ALL & Minimal --cap-add)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Linux splits traditional monolithic root power into roughly 40 discrete kernel capabilities (such as CAP_NET_BIND_SERVICE, CAP_NET_RAW, and CAP_CHOWN). Docker grants 14 default capabilities to every container, most of which normal web applications never need. Hardening follows a deny-all allowlist model: strip everything with --cap-drop ALL, then add back only the single capability a workload provably requires.",
      "underTheHood": "The Linux kernel stores per-thread capability bitmasks in struct cred (effective, permitted, inheritable, bounding, and ambient sets). When runc configures a container, it drops capabilities from the bounding set using prctl(PR_CAPBSET_DROP) and updates the thread capability sets via capset(2) before executing the entrypoint. Passing --cap-drop ALL zeros the bounding set (CapBnd: 0000000000000000 in /proc/self/status), making it cryptographically impossible for the process or any child it spawns to ever reacquire those kernel privileges.",
      "exampleLabel": "Compose",
      "example": "services:\n  edge-proxy:\n    image: nginx:1.27-alpine\n    read_only: true\n    tmpfs:\n      - /var/cache/nginx:rw,noexec,nosuid,size=64m\n      - /var/run:rw,noexec,nosuid,size=16m\n    cap_drop:\n      - ALL\n    cap_add:\n      # Allow binding port 80/443 without granting full root powers\n      - NET_BIND_SERVICE\n    security_opt:\n      - no-new-privileges:true",
      "productionUseCase": "Security teams drop ALL capabilities across all microservices—specifically eliminating Docker's default CAP_NET_RAW (which allows crafting raw ARP/ICMP packets for network spoofing) and CAP_CHOWN/CAP_SETUID—reducing kernel exploit reachability to the absolute minimum.",
      "pitfalls": [
        "Passing --privileged to fix a capability error disables all capability drops, seccomp, and AppArmor simultaneously and exposes every host /dev device, effectively handing host root to the container.",
        "Adding CAP_SYS_ADMIN as a quick workaround for FUSE or mount issues grants a catch-all capability that security researchers treat as equivalent to full host root escape.",
        "Dropping CAP_SETUID and CAP_SETGID on an entrypoint script that starts as root and uses gosu or su-exec to step down to a non-root user causes the entrypoint to fail; set USER directly in the Dockerfile instead."
      ],
      "whenToUse": "Apply --cap-drop ALL to every production container by default, and add back only tightly scoped capabilities like NET_BIND_SERVICE when binding ports below 1024 is unavoidable.",
      "whenNotToUse": "Do not expect --cap-drop ALL to work unchanged on network diagnostic containers (tcpdump/ping require NET_RAW), VPN/WireGuard sidecars (require NET_ADMIN), or container-in-container builders without explicitly allowlisting their required capabilities.",
      "relatedTerms": [
        {
          "label": "Blocking Privilege Escalation (no-new-privileges)",
          "href": "#docker-046",
          "relation": "Next"
        },
        {
          "label": "Seccomp System-Call Filtering Profiles",
          "href": "#docker-074",
          "relation": "Related"
        },
        {
          "label": "Admission Controllers & Policy-as-Code Gates",
          "href": "#docker-099",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 46,
      "id": "docker-046",
      "term": "Blocking Privilege Escalation (--security-opt no-new-privileges)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Even inside a non-root container, setuid/setgid binaries (like su, sudo, or mount) or binaries carrying file capabilities can silently elevate a process's privileges during execve(). Enabling --security-opt no-new-privileges:true sets a one-way kernel latch on the container process and all its descendants so no child process can ever gain more privileges than its parent.",
      "underTheHood": "Setting no-new-privileges instructs runc to invoke prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0) immediately before executing the container entrypoint. Once this bit is set in the kernel task_struct, it is strictly inherited across fork()/clone() and execve() and can never be cleared. Whenever execve() runs a binary with S_ISUID, S_ISGID, or security.capability extended attributes (file caps), the Linux kernel ignores those elevation bits and keeps the caller's existing UID, GID, and capability sets.",
      "exampleLabel": "Docker CLI",
      "example": "# Verify that no-new-privileges sets NoNewPrivs: 1 in /proc/self/status\ndocker run --rm \\\n  --user 10001:10001 \\\n  --cap-drop ALL \\\n  --security-opt no-new-privileges:true \\\n  debian:bookworm-slim \\\n  sh -c \"grep -E '^(Uid|CapEff|CapBnd|NoNewPrivs):' /proc/self/status\"\n\n# Expected hardened output:\n# Uid:        10001 10001 10001 10001\n# CapEff:     0000000000000000\n# CapBnd:     0000000000000000\n# NoNewPrivs: 1",
      "productionUseCase": "Production Docker Compose stacks, ECS task definitions, and Kubernetes deployments (allowPrivilegeEscalation: false) pair no-new-privileges with non-root USER and --cap-drop ALL to close setuid binary escalation paths in Debian or Alpine base images.",
      "pitfalls": [
        "Assuming non-root USER alone prevents privilege escalation ignores setuid-root binaries left in OS base images (like /bin/su or /usr/bin/passwd) unless no-new-privileges is enabled or setuid bits are stripped.",
        "Enabling no-new-privileges breaks legacy entrypoint wrappers that invoke sudo or su as a non-root user to elevate temporarily; refactor those containers to perform setup at build time or via a separate init container.",
        "Forgetting to set allowPrivilegeEscalation: false in Kubernetes when migrating from Docker CLI leaves the pod vulnerable even if the Dockerfile specifies USER 10001."
      ],
      "whenToUse": "Enable --security-opt no-new-privileges:true on every production container unless a documented requirement proves the workload must execute a setuid helper.",
      "whenNotToUse": "Avoid enabling no-new-privileges on specialized administrative containers that intentionally invoke setuid/file-capability binaries such as ping with CAP_NET_RAW file caps or SSH bastion tools requiring PAM privilege transitions.",
      "relatedTerms": [
        {
          "label": "Dropping Linux Kernel Capabilities (--cap-drop ALL)",
          "href": "#docker-045",
          "relation": "Prerequisite"
        },
        {
          "label": "Mandatory Access Control: AppArmor & SELinux",
          "href": "#docker-075",
          "relation": "Next"
        },
        {
          "label": "Admission Controllers & Policy-as-Code Gates",
          "href": "#docker-099",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 47,
      "id": "docker-047",
      "term": "Container HEALTHCHECK Directives & Failure Threshold Tuning",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "A running container process (docker ps showing Up) only proves PID 1 has not exited; the application inside might be deadlocked, out of database connections, or stuck in an infinite event-loop block. The HEALTHCHECK directive teaches Docker how to periodically probe the service and transition its status from starting to healthy or unhealthy after a configured number of consecutive failures.",
      "underTheHood": "The Docker daemon runs an internal timer loop per container that executes the HEALTHCHECK command inside the container's namespaces (via containerd exec) every --interval, enforcing --timeout on each execution. Exit code 0 marks the check healthy, exit code 1 marks it unhealthy, and consecutive failures during --start-period are ignored while the service warms up. Only after --retries consecutive failures outside the start period does the daemon flip State.Health.Status to unhealthy and emit a health_status: unhealthy event.",
      "exampleLabel": "Dockerfile",
      "example": "FROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=builder /out/api /api\n\n# Distroless has no curl/wget, so embed a lightweight -healthcheck subcommand\nHEALTHCHECK \\\n  --interval=15s \\\n  --timeout=3s \\\n  --start-period=20s \\\n  --retries=3 \\\n  CMD [\"/api\", \"-healthcheck\"]\n\nEXPOSE 8080\nENTRYPOINT [\"/api\"]",
      "productionUseCase": "Docker Compose stacks use HEALTHCHECK paired with depends_on: condition: service_healthy to gate API startup until PostgreSQL and Redis are genuinely accepting queries, while Docker Swarm and AWS ECS automatically drain and replace tasks that transition to unhealthy.",
      "pitfalls": [
        "Writing HEALTHCHECK CMD curl -f http://localhost:8080/health inside a Distroless or slim image without curl installed causes every probe to fail with exit 127, marking healthy services permanently unhealthy.",
        "Making the health endpoint query every downstream microservice or run heavy SQL queries turns a transient downstream hiccup into a cascading restart storm across your entire fleet.",
        "Setting --interval too aggressive (e.g., 1s) spawns a new exec process inside the container every second, burning significant CPU and PIDs across dozens of containers on a host."
      ],
      "whenToUse": "Define a fast, cheap, self-contained HEALTHCHECK for Docker Compose, Docker Swarm, and AWS ECS workloads to verify that the listening socket and core event loop are responsive.",
      "whenNotToUse": "Do not rely on Dockerfile HEALTHCHECK in Kubernetes clusters, which ignore OCI HEALTHCHECK metadata entirely and require explicit livenessProbe, readinessProbe, and startupProbe definitions in Pod specs.",
      "relatedTerms": [
        {
          "label": "Startup Ordering & Readiness Gating (depends_on service_healthy)",
          "href": "#docker-032",
          "relation": "Prerequisite"
        },
        {
          "label": "Liveness vs. Readiness vs. Startup Probes in Orchestrated Clusters",
          "href": "#docker-095",
          "relation": "Next"
        },
        {
          "label": "Liveness, Readiness & Startup Health Probes",
          "href": "system-design.html#system-design-056",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 48,
      "id": "docker-048",
      "term": "PID 1 Signal Handling, SIGTERM Traps & Graceful Shutdown",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Every container starts inside its own PID namespace where the ENTRYPOINT/CMD process becomes PID 1. In Linux, PID 1 is special: the kernel ignores default signal dispositions for SIGTERM and SIGINT unless the process explicitly installs a signal handler. If your app ignores SIGTERM or is wrapped in a shell that swallows signals, docker stop hangs for 10 seconds and then brutally kills the process with SIGKILL (Exit 137), dropping in-flight HTTP requests and corrupting state.",
      "underTheHood": "When you run docker stop (or Kubernetes terminates a Pod), containerd sends SIGTERM (signal 15) to the container's PID 1. Inside the Linux kernel, signal_wake_up checks SIGNAL_UNKILLABLE on PID 1 of a PID namespace and silently drops any fatal signal that lacks an explicit user-space sigaction() handler. Using shell form (CMD node server.js) makes /bin/sh PID 1, which does not forward SIGTERM to child processes; using exec form (CMD [\"node\", \"server.js\"]) makes the runtime PID 1 directly so its signal handler receives SIGTERM, drains connections, flushes logs, and exits cleanly with code 0.",
      "exampleLabel": "Dockerfile",
      "example": "FROM node:22-bookworm-slim\nWORKDIR /app\nCOPY --chown=root:root package*.json ./\nRUN npm ci --omit=dev\nCOPY --chown=root:root dist ./dist\nUSER 10001:10001\n\n# Optionally customize stop signal (e.g., SIGQUIT for NGINX graceful drain)\nSTOPSIGNAL SIGTERM\n\n# Exec form ensures node is PID 1 and directly receives SIGTERM\n# Avoid shell form (CMD node dist/server.js) or npm start wrappers!\nCMD [\"node\", \"dist/server.js\"]",
      "productionUseCase": "Zero-downtime rolling deployments rely on PID 1 receiving SIGTERM immediately, failing readiness probes, waiting for load balancers to deregister the container, draining active HTTP/gRPC streams, and closing database pools cleanly within the orchestrator's terminationGracePeriodSeconds.",
      "pitfalls": [
        "Using CMD [\"npm\", \"start\"] or shell-form CMD node server.js spawns sh or npm as PID 1, which fails to forward SIGTERM to Node.js and causes every deploy to stall for 10–30 seconds until SIGKILL drops live traffic.",
        "Writing a custom entrypoint.sh script without exec \"$@\" at the final line leaves bash as PID 1 instead of replacing the shell process image with the application binary.",
        "Starting graceful shutdown instantaneously on SIGTERM without a brief propagation delay can still drop requests in Kubernetes because kube-proxy/endpoints deregistration happens asynchronously in parallel with SIGTERM delivery."
      ],
      "whenToUse": "Always use JSON exec-form ENTRYPOINT/CMD (or exec \"$@\" in entrypoint scripts) and register explicit SIGTERM/SIGINT handlers in every long-running network server and queue consumer.",
      "whenNotToUse": "Short-lived batch jobs or CLI tools that run to completion and exit immediately do not need HTTP connection draining, though they should still trap SIGTERM to flush partial checkpoints cleanly.",
      "relatedTerms": [
        {
          "label": "Process Execution: CMD vs. ENTRYPOINT (Exec vs. Shell Form)",
          "href": "#docker-012",
          "relation": "Prerequisite"
        },
        {
          "label": "Reaping Zombie Processes with an Init Wrapper (--init / tini)",
          "href": "#docker-049",
          "relation": "Next"
        },
        {
          "label": "Graceful Shutdown (signal.NotifyContext & Connection Draining)",
          "href": "golang.html#golang-049",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 49,
      "id": "docker-049",
      "term": "Reaping Zombie Processes with an Init Wrapper (--init / tini)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "When a subprocess exits in Linux, it remains in the kernel process table as a defunct 'zombie' until its parent reads its exit status via wait(). If a grandchild's parent exits first, the kernel reparents the orphan to PID 1. Standard application runtimes like Node.js, Python, or Java are not written to reap adopted orphans, so a minimal init wrapper like tini (or docker run --init) takes PID 1 to both reap zombies and forward signals cleanly.",
      "underTheHood": "An exited Linux process releases its memory pages and file descriptors, but its task_struct and PID slot remain allocated in the kernel until a parent calls waitpid(2). Without a reaping PID 1, long-running containers that spawn helper binaries (ffmpeg, headless Chrome, git, shell commands) slowly accumulate defunct entries until the cgroup pids.max limit or host kernel.pid_max is exhausted, causing all future fork() calls to fail with EAGAIN. Tini sits at PID 1 with a ~20 KB static footprint, loops on waitpid(-1, &status, WNOHANG) upon receiving SIGCHLD, and forwards SIGTERM/SIGINT directly to the child process group.",
      "exampleLabel": "Dockerfile",
      "example": "FROM python:3.12-slim-bookworm\n\n# Install tini so zombie subprocesses (e.g., ffmpeg/wkhtmltopdf) are reaped\nRUN apt-get update \\\n    && apt-get install -y --no-install-recommends tini \\\n    && rm -rf /var/lib/apt/lists/*\n\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER 10001:10001\n\n# Tini runs as PID 1, forwards signals to gunicorn, and reaps orphans\nENTRYPOINT [\"/usr/bin/tini\", \"--\"]\nCMD [\"gunicorn\", \"--workers=4\", \"--bind=0.0.0.0:8080\", \"app:create_app()\"]",
      "productionUseCase": "Media-processing workers, PDF generators running headless Chromium, CI runner containers, and multi-worker Gunicorn/Node.js services bake tini into ENTRYPOINT (or enable init: true in Compose) to prevent silent PID-table exhaustion over multi-week uptimes.",
      "pitfalls": [
        "Relying solely on docker run --init in local development works because Docker injects docker-init, but fails in Kubernetes where --init is not passed automatically; bake tini into the Dockerfile ENTRYPOINT for orchestrator portability.",
        "Forgetting the -- separator after /usr/bin/tini causes tini to misparse application flags like -v or -s as tini's own CLI options.",
        "Passing --init while your application itself still fails to close connections on SIGTERM only solves zombie reaping and signal delivery—tini forwards SIGTERM, but your app must still handle it."
      ],
      "whenToUse": "Use tini (or dumb-init) as PID 1 whenever a container spawns child processes, runs a shell entrypoint, or executes a runtime (Node.js, Python, JVM) that does not implement an orphan-reaping waitpid loop.",
      "whenNotToUse": "Skip tini for single-process static Go or Rust binaries running on Distroless or scratch that never fork external subprocesses and already register explicit signal.NotifyContext handlers.",
      "relatedTerms": [
        {
          "label": "PID 1 Signal Handling, SIGTERM Traps & Graceful Shutdown",
          "href": "#docker-048",
          "relation": "Prerequisite"
        },
        {
          "label": "Control Groups (cgroups v2): Memory, CPU, I/O & PIDs Controllers",
          "href": "#docker-066",
          "relation": "Related"
        },
        {
          "label": "Graceful Shutdown Pattern (SIGTERM, Server Drain & DB Cleanup)",
          "href": "nodejs-patterns.html#nodejs-patterns-058",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 50,
      "id": "docker-050",
      "term": "BuildKit Architecture & Parallel Build Graph Execution",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "BuildKit is Docker's modern build engine that replaces the legacy sequential line-by-line builder with a concurrent compiler-style execution engine. Instead of executing Dockerfile instructions one after another and transferring the entire build context upfront, BuildKit compiles the Dockerfile into a dependency graph (DAG), runs independent stages in parallel, skips unused stages, and streams only the files actually referenced by COPY instructions.",
      "underTheHood": "A BuildKit frontend (such as docker/dockerfile:1) translates the Dockerfile into LLB (Low-Level Builder), a content-addressed binary directed acyclic graph of filesystem operations. The BuildKit solver walks the LLB graph backwards from the target output, checking content hashes (rather than only parent layer IDs) in its local or remote cache, and dispatches independent branches concurrently across worker threads. Because context transfer uses an interactive gRPC session with the client, BuildKit requests only changed files matching COPY paths, eliminating full-tarball uploads on every build.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1.10\n# Independent frontend and backend stages execute concurrently in BuildKit\nFROM node:22-bookworm-slim AS web-builder\nWORKDIR /web\nCOPY web/package*.json ./\nRUN npm ci\nCOPY web/ ./\nRUN npm run build\n\nFROM golang:1.23-bookworm AS api-builder\nWORKDIR /api\nCOPY api/go.mod api/go.sum ./\nRUN go mod download\nCOPY api/ ./\nRUN CGO_ENABLED=0 go build -o /out/server ./cmd/server\n\n# Final stage waits for both parallel branches to converge\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=api-builder /out/server /server\nCOPY --from=web-builder /web/dist /static\nENTRYPOINT [\"/server\"]",
      "productionUseCase": "Monorepo CI pipelines building full-stack services (e.g., React frontend + Go API + Protobuf codegen) cut build wall-clock times by 40–70% by restructuring Dockerfiles into independent BuildKit stages that execute concurrently and leverage content-addressed remote registry caches.",
      "pitfalls": [
        "Omitting # syntax=docker/dockerfile:1 at line 1 of the Dockerfile pins you to whatever older syntax version ships with the host daemon, breaking newer BuildKit features like --mount or COPY --link in CI.",
        "Passing --progress=auto in non-interactive CI logs collapses RUN stdout output, hiding compiler warnings; use --progress=plain in CI jobs when diagnosing failing builds.",
        "Assuming COPY --from=unused-stage still runs tests in an unreferenced stage leads to silent CI bypasses because BuildKit prunes any stage not reachable from the final target."
      ],
      "whenToUse": "Always use BuildKit (the default in modern Docker Engine and docker buildx) with # syntax=docker/dockerfile:1 for every local and CI image build to unlock parallel DAG execution, cache mounts, and secret mounts.",
      "whenNotToUse": "There is practically no reason to fall back to the deprecated legacy builder (DOCKER_BUILDKIT=0) except when maintaining obsolete third-party CI tooling that has not migrated to BuildKit-compatible daemons.",
      "relatedTerms": [
        {
          "label": "Multi-Stage Builds",
          "href": "#docker-041",
          "relation": "Prerequisite"
        },
        {
          "label": "BuildKit Persistent Package Cache Mounts (--mount=type=cache)",
          "href": "#docker-051",
          "relation": "Next"
        },
        {
          "label": "Distributed CI Build Caching (Registry & GitHub Actions Cache)",
          "href": "#docker-087",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 51,
      "id": "docker-051",
      "term": "BuildKit Persistent Package Cache Mounts (--mount=type=cache)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Standard Docker layer caching is all-or-nothing: changing a single dependency in package-lock.json or go.sum invalidates the entire RUN npm ci or RUN go mod download layer and forces a full re-download from the internet. BuildKit's --mount=type=cache attaches a persistent, host-managed cache directory (such as /root/.npm, /go/pkg/mod, or /var/cache/apt) to a RUN step so package managers reuse previously downloaded artifacts even on cache misses, without committing a single byte of cache into the final image layer.",
      "underTheHood": "During RUN execution, BuildKit bind-mounts a dedicated persistent snapshot directory from its internal cache store onto the specified target path inside the build container. Because the mount point sits outside the layer diff recorded by OverlayFS, files written inside the cache directory never appear in the resulting OCI layer tarball. By default, sharing=shared allows concurrent builds to access the same cache mount, while sharing=locked serializes access for package managers like apt or dpkg that use lockfiles and corrupt state under concurrent writes.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1.10\nFROM golang:1.23-bookworm AS builder\nWORKDIR /src\nCOPY go.mod go.sum ./\n\n# Persist Go module download cache and compiler build cache across builds\nRUN --mount=type=cache,target=/go/pkg/mod \\\n    go mod download\n\nCOPY . .\nRUN --mount=type=cache,target=/go/pkg/mod \\\n    --mount=type=cache,target=/root/.cache/go-build \\\n    CGO_ENABLED=0 go build -o /out/api ./cmd/api\n\n# For apt on Debian/Ubuntu, remove docker-clean and use sharing=locked:\n# RUN rm -f /etc/apt/apt.conf.d/docker-clean \\\n#     && --mount=type=cache,target=/var/cache/apt,sharing=locked apt-get update ...",
      "productionUseCase": "High-frequency CI runners and developer laptops use BuildKit cache mounts for Go build caches, Cargo registries, npm/pnpm stores, pip wheels, and apt archives to turn 5-minute dependency-bump rebuilds into 15-second incremental builds.",
      "pitfalls": [
        "Using --mount=type=cache on /var/cache/apt in official Debian/Ubuntu images without removing /etc/apt/apt.conf.d/docker-clean silently deletes downloaded .deb files immediately after apt-get install finishes, yielding zero cache hits.",
        "Forgetting sharing=locked on apt or dpkg cache mounts causes intermittent 'Could not get lock /var/cache/apt/archives/lock' failures when parallel CI jobs build on the same BuildKit daemon.",
        "Combining --mount=type=cache with --no-cache-dir (pip) or npm cache clean defeats the cache mount completely because the package manager is instructed not to write to the mounted cache directory."
      ],
      "whenToUse": "Use --mount=type=cache on every RUN instruction that invokes package managers (apt, apk, npm, pnpm, pip, uv, go mod, cargo) or incremental compilers (go build, rustc, ccache).",
      "whenNotToUse": "Do not mount a cache directory over a path whose contents must actually remain inside the final runtime image (such as node_modules or /usr/local/lib), because mounted paths are invisible to the committed image layer.",
      "relatedTerms": [
        {
          "label": "BuildKit Architecture & Parallel Build Graph Execution",
          "href": "#docker-050",
          "relation": "Prerequisite"
        },
        {
          "label": "Leak-Free Build Credentials with BuildKit Secret & SSH Mounts",
          "href": "#docker-052",
          "relation": "Next"
        },
        {
          "label": "Distributed CI Build Caching (Registry & GitHub Actions Cache)",
          "href": "#docker-087",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 52,
      "id": "docker-052",
      "term": "Leak-Free Build Credentials with BuildKit Secret & SSH Mounts",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Passing private registry tokens or SSH keys via Dockerfile ARG, ENV, or COPY bakes secrets permanently into image layers and docker history metadata—even if you delete the file in a subsequent RUN step. BuildKit's --mount=type=secret and --mount=type=ssh inject credentials ephemerally into RAM (tmpfs) for the exact duration of a single RUN instruction and vanish completely before the layer is committed.",
      "underTheHood": "When invoked with docker build --secret id=npmrc,src=$HOME/.npmrc or --ssh default, the Docker CLI streams the secret bytes or forwards the local SSH agent socket over the BuildKit gRPC session. BuildKit mounts secret files onto a read-only tmpfs at /run/secrets/<id> (or a custom target) and binds the forwarded SSH agent socket to SSH_AUTH_SOCK solely inside that RUN step's mount namespace. Because neither the tmpfs mount nor the UNIX socket modifies the OverlayFS upperdir, zero secret bytes ever enter the layer tarball, OCI config JSON, or BuildKit cache metadata.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1.10\nFROM node:22-bookworm-slim AS builder\nWORKDIR /app\nCOPY package.json package-lock.json ./\n\n# Mount private .npmrc ephemerally; never persisted in any image layer\nRUN --mount=type=secret,id=npmrc,target=/root/.npmrc \\\n    --mount=type=cache,target=/root/.npm \\\n    npm ci\n\n# Or fetch private Git repos via forwarded SSH agent socket:\n# RUN --mount=type=ssh git clone git@github.com:org/private-lib.git\n#\n# Build command:\n# docker build --secret id=npmrc,src=$HOME/.npmrc -t app:prod .",
      "productionUseCase": "Teams fetching private npm packages, internal Go modules (GOPRIVATE), private PyPI indexes, or enterprise Git repositories during CI builds use BuildKit secret and SSH mounts to pass short-lived OIDC/CI tokens without leaking credentials into pushed registry images.",
      "pitfalls": [
        "Passing a token via --build-arg NPM_TOKEN=... leaks the secret in plaintext inside docker history and the OCI image config JSON, allowing anyone with pull access to extract it.",
        "Copying a secret file from /run/secrets/token into /app/config during the RUN step defeats BuildKit's protection by persisting the secret into the OverlayFS upperdir.",
        "Forgetting to add the Git host's public key to known_hosts (e.g., ssh-keyscan github.com >> ~/.ssh/known_hosts) causes --mount=type=ssh git clones to hang or abort on host key verification."
      ],
      "whenToUse": "Always use --mount=type=secret for API tokens, .npmrc, .netrc, or PyPI credentials and --mount=type=ssh for private Git clones whenever build-time authentication is required.",
      "whenNotToUse": "Never use BuildKit secret mounts for runtime application secrets (database passwords, JWT signing keys); inject runtime secrets at container start via orchestrator secret volumes or a secrets manager.",
      "relatedTerms": [
        {
          "label": "Build-Time vs. Runtime Configuration: ARG vs. ENV",
          "href": "#docker-011",
          "relation": "Prerequisite"
        },
        {
          "label": "BuildKit Persistent Package Cache Mounts",
          "href": "#docker-051",
          "relation": "Related"
        },
        {
          "label": "Secret Scanning & Push Protection",
          "href": "git.html#git-093",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 53,
      "id": "docker-053",
      "term": "Hard & Soft Memory Limits (--memory, --memory-reservation & OOM Killer Exit 137)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Without explicit memory limits, a single leaky container can consume all host RAM and trigger the host Linux OOM killer to terminate unrelated databases or the Docker daemon itself. Setting --memory enforces a hard ceiling via cgroups, --memory-reservation sets a soft target under contention, and disabling swap (--memory-swap equal to --memory) guarantees deterministic failure instead of catastrophic swap thrashing.",
      "underTheHood": "In cgroups v2, --memory writes to memory.max (hard limit) and --memory-reservation writes to memory.low (soft protection under host memory pressure). When a container's combined anonymous heap, tmpfs, and kernel memory approaches memory.max, the kernel first reclaims clean page cache; if usage still exceeds memory.max, the cgroup OOM killer sends SIGKILL (signal 9) to the highest oom_score process inside the cgroup, terminating the container with exit code 137 (128 + 9) and setting State.OOMKilled=true in docker inspect.",
      "exampleLabel": "Docker CLI",
      "example": "# Enforce a strict 512 MB RAM ceiling with swap disabled\ndocker run -d \\\n  --name billing-worker \\\n  --memory=512m \\\n  --memory-swap=512m \\\n  --memory-reservation=384m \\\n  -e GOMEMLIMIT=430MiB \\\n  -e NODE_OPTIONS=\"--max-old-space-size=384\" \\\n  registry.example.com/billing-worker:1.4.2\n\n# Inspect whether a crashed container was killed by the cgroup OOM killer\ndocker inspect --format '{{.State.ExitCode}} OOMKilled={{.State.OOMKilled}}' billing-worker",
      "productionUseCase": "Multi-tenant container hosts and Kubernetes clusters set strict memory limits alongside language-runtime soft ceilings (Go's GOMEMLIMIT at ~85% of memory.max, Node.js --max-old-space-size at ~75%, JVM -XX:MaxRAMPercentage) so garbage collectors reclaim memory proactively before hitting Exit 137.",
      "pitfalls": [
        "Setting --memory=512m without also setting --memory-swap=512m secretly grants an extra 512 MB of disk swap by default (2x memory), turning memory leaks into severe latency degradation instead of clean OOM restarts.",
        "Setting --memory below a runtime's default heap assumptions (e.g., Node.js or older JVMs reading host RAM instead of cgroup limits) triggers sudden Exit 137 kills during normal traffic spikes.",
        "Ignoring Linux page cache vs. RSS confusion: file-heavy containers appear close to 100% memory in naive monitors, even though reclaimable page cache is automatically evicted by the kernel before OOM triggers."
      ],
      "whenToUse": "Always configure explicit --memory limits (with swap disabled) on every production container so memory leaks are strictly isolated to the offending service's blast radius.",
      "whenNotToUse": "Avoid setting overly tight memory limits without headroom for native off-heap buffers, TLS sessions, and GC spikes, and avoid relying on --memory-reservation alone because it is only enforced when the host is already under memory contention.",
      "relatedTerms": [
        {
          "label": "Troubleshooting Container Exit Codes (Exit 137, 143)",
          "href": "#docker-040",
          "relation": "Prerequisite"
        },
        {
          "label": "Control Groups (cgroups v2): Memory, CPU, I/O & PIDs",
          "href": "#docker-066",
          "relation": "Next"
        },
        {
          "label": "V8 Heap Sizing (--max-old-space-size) Inside Containers",
          "href": "nodejs-patterns.html#nodejs-patterns-075",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 54,
      "id": "docker-054",
      "term": "CPU Quotas, Shares & Pinning (--cpus, --cpu-shares & CFS Throttling)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "CPU limits prevent a runaway compute loop in one container from starving latency-sensitive neighbors on the same host. However, hard CPU quotas (--cpus) do not slow a CPU down smoothly—they allocate a time slice every 100 ms and freeze all threads in the container for the remainder of the window once the budget is spent, causing tail-latency (p99) spikes known as CFS throttling.",
      "underTheHood": "In cgroups v2, --cpus=1.5 writes '150000 100000' to cpu.max (150 ms of cumulative CPU time across all threads per 100 ms period), whereas --cpu-shares maps to cpu.weight (a relative priority only enforced when the host CPUs are saturated). If a multi-threaded Go or JVM container spawns 16 threads matching host cores on a 1.5-CPU quota, those threads can burn 150 ms of CPU time in less than 10 ms of wall clock and then sit completely frozen for the remaining 90 ms, incrementing nr_throttled and throttled_usec in cpu.stat.",
      "exampleLabel": "Docker CLI",
      "example": "# Cap container to 1.5 cores with higher relative contention weight\ndocker run -d \\\n  --name search-api \\\n  --cpus=1.5 \\\n  --cpu-shares=2048 \\\n  -e GOMAXPROCS=2 \\\n  registry.example.com/search-api:2.1.0\n\n# Inspect live CFS throttling metrics inside the container's cgroup v2\ndocker exec search-api cat /sys/fs/cgroup/cpu.stat\n# Watch for high nr_throttled and throttled_usec values indicating p99 stalls",
      "productionUseCase": "High-throughput Go, Java, and Rust services align runtime thread pools (GOMAXPROCS via automaxprocs, JVM ActiveProcessorCount) with the container's CPU quota and monitor cpu.stat throttling ratios to eliminate mysterious 50–100 ms p99 latency spikes.",
      "pitfalls": [
        "Setting tight --cpus limits on multi-threaded runtimes without capping GOMAXPROCS or worker threads causes severe CFS throttling stalls even when average CPU utilization looks below 40%.",
        "Confusing --cpu-shares (soft relative weight under contention) with --cpus (hard ceiling) leaves an idle host allowing a container with low shares to burst to 100% of all cores.",
        "Pinning containers to fixed host cores with --cpuset-cpus without cluster-wide coordination leads to accidental core collisions where two pinned services fight over the same physical CPU while other cores sit idle."
      ],
      "whenToUse": "Use --cpu-shares (or Kubernetes CPU requests) to guarantee fair contention scheduling, and apply --cpus hard quotas on noisy batch jobs or multi-tenant workloads while keeping thread pools aligned with the quota.",
      "whenNotToUse": "Avoid aggressive hard CPU limits on latency-critical microservices in trusted single-tenant clusters where bursty GC pauses benefit from using spare host CPU cycles without triggering 100 ms CFS throttling stalls.",
      "relatedTerms": [
        {
          "label": "Hard & Soft Memory Limits & OOM Killer Exit 137",
          "href": "#docker-053",
          "relation": "Prerequisite"
        },
        {
          "label": "Resource Requests vs. Limits & Right-Sizing Workloads",
          "href": "#docker-096",
          "relation": "Next"
        },
        {
          "label": "Container-Aware GOMAXPROCS & Linux CFS CPU Throttling",
          "href": "golang.html#golang-081",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 55,
      "id": "docker-055",
      "term": "Logging Drivers (json-file, local, fluentd) & Log Rotation Prevention",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "By default, Docker uses the json-file logging driver with no size limit and no rotation, appending every line of container stdout/stderr to a JSON file on the host disk forever. A single chatty container stuck in a tight error loop can silently fill 100% of /var/lib/docker, crashing every container on the node. Configuring log rotation (max-size and max-file) or switching to the local or non-blocking fluentd/journald drivers prevents disk exhaustion.",
      "underTheHood": "The Docker daemon attaches pipes to each container's stdout and stderr via containerd-shim and routes each chunk through the configured logging driver. With json-file, each line is wrapped in a JSON envelope and written synchronously to /var/lib/docker/containers/<id>/<id>-json.log; the local driver instead uses a compact protobuf binary format with automatic compression and default 100 MB rotation (20m x 5). When shipping remotely (fluentd, syslog, awslogs), setting mode=non-blocking inserts a fixed in-memory ring buffer (max-buffer-size) so a slow log collector drops excess logs rather than blocking the application's write(2) calls on stdout.",
      "exampleLabel": "Compose",
      "example": "services:\n  checkout-api:\n    image: registry.example.com/checkout-api:3.2.0\n    logging:\n      # Bound disk usage to max 30 MB per container (3 x 10 MB files)\n      driver: \"json-file\"\n      options:\n        max-size: \"10m\"\n        max-file: \"3\"\n        compress: \"true\"\n        # Prevent stdout writes from stalling app if disk/collector lags\n        mode: \"non-blocking\"\n        max-buffer-size: \"4m\"",
      "productionUseCase": "Production Docker hosts set daemon-wide defaults in /etc/docker/daemon.json (log-driver: local or json-file with max-size: 50m and max-file: 3) while log shippers like Fluent Bit or Vector tail container logs and forward structured JSON to centralized observability backends.",
      "pitfalls": [
        "Leaving the default json-file driver unconfigured causes a single noisy container to fill the root filesystem (/var/lib/docker), taking down the Docker daemon and SSH access on the entire VM.",
        "Configuring a synchronous (blocking) remote logging driver like fluentd or gelf without mode=non-blocking freezes the application process whenever the remote log aggregator restarts or experiences a network partition.",
        "Writing application logs to internal files like /var/log/app.log instead of stdout/stderr bypasses Docker's logging driver rotation completely, filling the overlay2 writable layer unseen by docker logs."
      ],
      "whenToUse": "Always configure max-size, max-file, and compression in /etc/docker/daemon.json (or per-service Compose logging blocks), and prefer the local driver when you do not need raw JSON files for external log tailers.",
      "whenNotToUse": "Avoid switching to remote push drivers (fluentd, splunk) directly in the Docker daemon when a node-level log collector (Fluent Bit, Promtail, Vector) can tail rotated local JSON files asynchronously with better backpressure and disk buffering.",
      "relatedTerms": [
        {
          "label": "Standard Streams & Viewing Container Output (docker logs)",
          "href": "#docker-014",
          "relation": "Prerequisite"
        },
        {
          "label": "Ephemeral Disk Exhaustion & Node Pressure",
          "href": "#docker-098",
          "relation": "Related"
        },
        {
          "label": "Observability Pillars: Structured Logs, Metrics & Tracing",
          "href": "system-design.html#system-design-055",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 56,
      "id": "docker-056",
      "term": "Container Restart Policies (no, on-failure, unless-stopped, always)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Restart policies instruct the Docker daemon how to react when a container's main process exits or when the host machine reboots. Choosing between no (default), on-failure[:max-retries], unless-stopped, and always determines whether transient crashes self-heal automatically and whether manually stopped containers stay stopped after a daemon restart.",
      "underTheHood": "The Docker daemon tracks each container's exit status and RestartCount, applying an exponential backoff timer starting at 100 ms and doubling on each consecutive failure (capped by daemon limits) to avoid tight crash-loop CPU storms. The backoff counter resets only after the container stays running continuously for at least 10 seconds. Crucially, unless-stopped records a manual docker stop intent in container state so the daemon will not resurrect that container on host reboot, whereas always unconditionally restarts even explicitly stopped containers once dockerd restarts.",
      "exampleLabel": "Compose",
      "example": "services:\n  api:\n    image: registry.example.com/api:1.8.0\n    # Restart on crash or host reboot, but respect manual 'docker stop'\n    restart: unless-stopped\n\n  db-migrator:\n    image: registry.example.com/api:1.8.0\n    command: [\"/api\", \"migrate\"]\n    # Retry up to 5 times on non-zero exit, then stop if still failing\n    restart: \"on-failure:5\"",
      "productionUseCase": "Single-host production Compose deployments use restart: unless-stopped for long-running APIs, reverse proxies, and databases so they survive VM reboots and OOM kills, while using on-failure:5 for one-shot database migration or seed jobs so successful Exit 0 runs do not loop forever.",
      "pitfalls": [
        "Setting restart: always on a one-shot migration or batch job causes an infinite execution loop every time the job exits cleanly with code 0.",
        "Using restart: always during incident maintenance surprises operators when containers they manually stopped with docker stop suddenly come back online after a Docker daemon upgrade or host reboot.",
        "Relying on restart policies without monitoring RestartCount masks chronic OOM kills or segfaults that silently drop requests every few minutes while docker ps still shows Status: Up."
      ],
      "whenToUse": "Use unless-stopped for long-lived services on standalone Docker hosts, on-failure[:max-retries] for retryable batch/migration tasks, and no for interactive or ephemeral CI containers.",
      "whenNotToUse": "Do not combine Docker restart policies with external process supervisors (like systemd Restart=always wrapping docker run) because conflicting supervisors fight over container lifecycle; in Kubernetes or Swarm, use the orchestrator's native restartPolicy instead.",
      "relatedTerms": [
        {
          "label": "Container Process Lifecycle & Ephemeral Cleanup",
          "href": "#docker-005",
          "relation": "Prerequisite"
        },
        {
          "label": "Troubleshooting Container Exit Codes",
          "href": "#docker-040",
          "relation": "Related"
        },
        {
          "label": "Declarative Reconciliation Loops & Rolling Updates",
          "href": "#docker-094",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 57,
      "id": "docker-057",
      "term": "The /var/run/docker.sock Root-Equivalence Hazard & Safer Proxies",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Mounting /var/run/docker.sock into a container grants that container unrestricted API access to the host's Docker daemon. Because anyone who can call the Docker API can spawn a new privileged container mounting the host's root filesystem (/:/host), docker.sock access is 100% equivalent to passwordless root access on the host machine—even if the container runs as a non-root user or mounts the socket read-only.",
      "underTheHood": "The Docker Engine API listens on the /var/run/docker.sock UNIX domain socket with no per-endpoint RBAC by default. A single POST /containers/create request specifying HostConfig.Binds: [\"/:/host\"] and Privileged: true instructs dockerd (running as host root) to launch a container that can read /host/etc/shadow, plant SSH keys, or modify host systemd units. Mounting the socket with :ro does nothing to prevent this because UNIX domain sockets are bidirectional IPC endpoints—the kernel still permits connect(2) and write(2) HTTP POST commands over a read-only bind mount.",
      "exampleLabel": "Compose",
      "example": "services:\n  # Isolate docker.sock inside a tightly filtered read-only proxy\n  docker-socket-proxy:\n    image: tecnativa/docker-socket-proxy:0.3\n    environment:\n      CONTAINERS: 1\n      EVENTS: 1\n      POST: 0          # Block all mutating API calls (create/exec/start)\n    volumes:\n      - /var/run/docker.sock:/var/run/docker.sock:ro\n    networks: [proxy-internal]\n\n  traefik:\n    image: traefik:v3.2\n    # Traefik talks to the filtered TCP proxy instead of raw docker.sock\n    command: [\"--providers.docker.endpoint=tcp://docker-socket-proxy:2375\"]\n    networks: [proxy-internal]",
      "productionUseCase": "Reverse proxies (Traefik, Caddy), monitoring agents (cAdvisor, Datadog), and CI dashboards that only need to list containers or watch Docker events connect through a read-only docker-socket-proxy (with POST=0) on an internal network instead of directly mounting /var/run/docker.sock into internet-facing containers.",
      "pitfalls": [
        "Mounting /var/run/docker.sock:/var/run/docker.sock:ro gives a false sense of security because :ro only blocks unlinking the socket file, not sending mutating HTTP POST requests over the socket.",
        "Exposing a reverse proxy like Traefik directly to internet traffic while mounting /var/run/docker.sock turns any proxy RCE vulnerability into immediate full host compromise.",
        "Exposing the socket proxy on a public host port (-p 2375:2375) instead of an isolated internal Docker network hands unauthenticated host root to the entire network."
      ],
      "whenToUse": "Use a filtered docker-socket-proxy with POST=0 (or rootless Docker / dedicated BuildKit daemons) whenever a service genuinely needs to inspect container metadata or events on a Docker host.",
      "whenNotToUse": "Never mount /var/run/docker.sock into untrusted, internet-facing, or multi-tenant CI build containers; use rootless BuildKit, Kaniko, or ephemeral VM-isolated runners instead.",
      "relatedTerms": [
        {
          "label": "Docker Architecture Overview (CLI, dockerd, containerd, runc)",
          "href": "#docker-003",
          "relation": "Prerequisite"
        },
        {
          "label": "User Namespaces & Rootless Docker Execution",
          "href": "#docker-065",
          "relation": "Next"
        },
        {
          "label": "CI Container Builds: DinD vs. DooD vs. Kaniko/BuildKit",
          "href": "#docker-088",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 58,
      "id": "docker-058",
      "term": "Packaging Static Go vs. Dynamic Node.js Runtime Images",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Packaging a compiled language like Go versus an interpreted/JIT runtime like Node.js follows fundamentally different container architectures. A static Go binary (CGO_ENABLED=0) bundles its runtime, scheduler, and standard library into a single ELF executable that runs in a 2–15 MB Distroless or scratch image, whereas Node.js requires shipping the V8/libuv binary, glibc/libstdc++, and a pruned production node_modules tree in a 120–200 MB slim or distroless-nodejs image.",
      "underTheHood": "With CGO_ENABLED=0, the Go toolchain compiles pure-Go implementations of DNS resolution (netgo) and user lookups (osusergo) directly into the static ELF binary, removing all dynamic shared library (PT_INTERP) dependencies. By contrast, Node.js dynamically links glibc and libstdc++ and resolves hundreds or thousands of small files from node_modules at startup; therefore, Node.js Dockerfiles must separate TypeScript compilation and devDependencies in a builder stage, copy only dist/ plus pruned production node_modules, and tune NODE_ENV=production and --max-old-space-size for container cgroups.",
      "exampleLabel": "Dockerfile",
      "example": "# syntax=docker/dockerfile:1.10\n# Production multi-stage Dockerfile for a TypeScript Node.js service\nFROM node:22-bookworm-slim AS deps\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN --mount=type=cache,target=/root/.npm npm ci\n\nFROM deps AS builder\nCOPY tsconfig.json ./\nCOPY src ./src\nRUN npm run build && npm prune --omit=dev\n\nFROM gcr.io/distroless/nodejs22-debian12:nonroot AS runtime\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=builder --chown=root:root /app/node_modules ./node_modules\nCOPY --from=builder --chown=root:root /app/dist ./dist\nEXPOSE 8080\nCMD [\"dist/server.js\"]",
      "productionUseCase": "Polyglot engineering teams maintain standardized golden Dockerfile templates per language—producing ~15 MB scratch/distroless Go services for edge proxies and high-throughput APIs, and ~140 MB distroless-nodejs or bookworm-slim images with pruned dependencies for BFF and web services.",
      "pitfalls": [
        "Leaving devDependencies (TypeScript, ESLint, Jest, Webpack) in Node.js production images bloats image size by 300+ MB and introduces dozens of irrelevant CVEs into vulnerability scans.",
        "Building a Go binary without CGO_ENABLED=0 on a Debian builder and copying it to scratch or Alpine causes immediate startup crashes because the binary dynamically links /lib64/ld-linux-x86-64.so.2.",
        "Running npm start instead of invoking node directly in CMD breaks SIGTERM forwarding and adds an unnecessary 50 MB npm parent process inside every Node.js replica."
      ],
      "whenToUse": "Use static CGO_ENABLED=0 + Distroless/scratch for Go services without C library dependencies, and multi-stage npm prune --omit=dev + distroless/nodejs or bookworm-slim for Node.js services.",
      "whenNotToUse": "Do not force CGO_ENABLED=0 if your Go service genuinely requires C libraries (such as SQLite via mattn/go-sqlite3 or OpenCV); instead use gcr.io/distroless/cc-debian12 which includes glibc and libgcc.",
      "relatedTerms": [
        {
          "label": "Minimal Base Images Compared: Debian-Slim vs. Alpine vs. Distroless vs. Scratch",
          "href": "#docker-042",
          "relation": "Prerequisite"
        },
        {
          "label": "Static Binaries (CGO_ENABLED=0) & Distroless Packaging",
          "href": "golang.html#golang-082",
          "relation": "Cross-Track"
        },
        {
          "label": "V8 Heap Sizing (--max-old-space-size) Inside Containers",
          "href": "nodejs-patterns.html#nodejs-patterns-075",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 59,
      "id": "docker-059",
      "term": "Database & Stateful Containers: Data Integrity, fsync & Backup Patterns",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Running PostgreSQL, MySQL, or Redis in a container is completely viable in development and self-managed infrastructure, provided data never touches the ephemeral overlay2 layer and shutdowns never corrupt uncommitted pages. Stateful containers require dedicated named volumes (or host block volumes) backed by real POSIX filesystems, sufficient /dev/shm shared memory, generous stop_grace_period timeouts for checkpoint flushing, and logical or WAL-archived backups rather than naive file copies.",
      "underTheHood": "OverlayFS incurs copy_up overhead and does not provide the same predictable direct-I/O and fsync() durability guarantees as a native ext4/XFS mount, so database data directories (PGDATA) must always live on a mounted volume bypassing overlay2. Furthermore, PostgreSQL relies on POSIX shared memory (/dev/shm) for parallel query workers, yet Docker defaults /dev/shm to just 64 MB—causing 'could not resize shared memory segment' crashes under heavy analytical queries unless shm_size is raised. During shutdown, sending SIGINT or SIGTERM lets Postgres flush dirty buffers and write a clean WAL checkpoint; a premature SIGKILL forces crash recovery and risks data loss if the storage layer lied about fsync.",
      "exampleLabel": "Compose",
      "example": "services:\n  postgres:\n    image: postgres:16.4-bookworm\n    shm_size: 256mb                 # Raise /dev/shm above Docker's 64 MB default\n    stop_grace_period: 60s          # Allow clean WAL checkpoint before SIGKILL\n    restart: unless-stopped\n    environment:\n      POSTGRES_PASSWORD_FILE: /run/secrets/db_password\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 10s\n      timeout: 3s\n      retries: 5\n\nvolumes:\n  pgdata:",
      "productionUseCase": "Teams running containerized PostgreSQL in staging, CI, or self-hosted production pair named volumes with continuous WAL archiving (pgBackRest or WAL-G to S3) and scheduled logical pg_dump verification jobs to guarantee point-in-time recovery.",
      "pitfalls": [
        "Backing up a running database by running tar on the host volume directory copies torn pages and mismatched WAL files, producing a silently corrupted backup that fails to start on restore.",
        "Leaving stop_grace_period at Docker's 10-second default causes docker stop to SIGKILL a busy database mid-checkpoint, extending startup recovery times or corrupting non-ACID stores.",
        "Binding a database volume to a network filesystem (NFS/SMB) or macOS/Windows host bind mount breaks POSIX file locking and fsync semantics, leading to database corruption."
      ],
      "whenToUse": "Use containerized databases with named volumes, raised shm_size, extended stop_grace_period, and proper pg_dump/WAL-G backup tooling for local dev, CI, and self-managed single-node or operator-managed clusters.",
      "whenNotToUse": "Avoid hand-rolling raw Docker Compose databases for mission-critical HA production workloads when managed cloud databases (RDS, Cloud SQL) or dedicated Kubernetes operators (CloudNativePG) can automate failover, patching, and backups.",
      "relatedTerms": [
        {
          "label": "Named Volumes (Docker-Managed Persistent Storage)",
          "href": "#docker-024",
          "relation": "Prerequisite"
        },
        {
          "label": "OverlayFS / overlay2 Internals",
          "href": "#docker-067",
          "relation": "Related"
        },
        {
          "label": "Write-Ahead Log (WAL) & Crash Recovery Mechanics",
          "href": "system-design.html#system-design-061",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 60,
      "id": "docker-060",
      "term": "Production Dockerfile Linting (Hadolint) & Image Layer Auditing (dive)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Even experienced engineers accidentally ship bloated layers, unpinned base tags, or subtly broken shell pipes inside Dockerfiles. Hadolint acts as a static linter (combining Dockerfile best-practice rules with ShellCheck for every RUN command) before you even build, while dive inspects the built OCI image layer-by-layer to expose wasted bytes, duplicated files, and layer efficiency scores.",
      "underTheHood": "Hadolint parses the Dockerfile into an Abstract Syntax Tree (AST), evaluates rule IDs (such as DL3006 for unpinned tags, DL3008 for unpinned apt versions, DL3025 for shell-form CMD, and DL4006 for missing pipefail), and feeds every RUN shell snippet through ShellCheck's static analyzer. Dive unpacks the image's OCI manifest and layer tarballs from the Docker daemon or registry, reconstructs the OverlayFS file tree diff per layer, and flags files that were created in one layer and deleted or overwritten in a later layer as wasted space.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Lint Dockerfile statically with Hadolint (runs ShellCheck on RUN lines)\ndocker run --rm -i hadolint/hadolint:v2.12.0 < Dockerfile\n\n# 2. Audit built image layers interactively or enforce CI efficiency gates\ndocker run --rm \\\n  -v /var/run/docker.sock:/var/run/docker.sock \\\n  -e CI=true \\\n  wagoodman/dive:v0.12.0 \\\n  registry.example.com/payments-api:sha-9f3a1c \\\n  --lowestEfficiency=0.95 \\\n  --highestWastedBytes=10MB",
      "productionUseCase": "Platform teams wire Hadolint into pre-commit Git hooks and pull-request CI checks to block unpinned base images and missing pipefail flags automatically, while running dive in CI with --lowestEfficiency=0.95 to catch accidental cache bloat or chown layer duplication before images reach production.",
      "pitfalls": [
        "Ignoring ShellCheck DL4006 (missing SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]) allows a failing curl or build command on the left side of a pipe (curl ... | tar -xz) to succeed silently with exit code 0.",
        "Running chown -R appuser:appuser /app in a separate RUN instruction after COPY duplicates every single file into a new overlay2 layer; dive immediately reveals this 2x image bloat, which is fixed by COPY --chown.",
        "Suppressing all Hadolint warnings globally instead of using scoped inline # hadolint ignore=DL3008 directives disables valuable security and reproducibility checks across the entire file."
      ],
      "whenToUse": "Run Hadolint on every Dockerfile change in pre-commit and CI, and run dive whenever optimizing image size, investigating unexpected registry bloat, or establishing golden base-image templates.",
      "whenNotToUse": "Do not treat Hadolint or dive as substitutes for runtime vulnerability scanning (Trivy/Grype) or SBOM/provenance verification; they catch Dockerfile hygiene and layer waste, not known CVEs inside compiled dependencies.",
      "relatedTerms": [
        {
          "label": "Image Layers, Immutability & Copy-on-Write (CoW)",
          "href": "#docker-021",
          "relation": "Prerequisite"
        },
        {
          "label": "Automated Image Vulnerability Scanning (Trivy, Grype & Docker Scout)",
          "href": "#docker-083",
          "relation": "Next"
        },
        {
          "label": "Client-Side Git Hooks (pre-commit, commit-msg, pre-push)",
          "href": "git.html#git-053",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 61,
      "id": "docker-061",
      "term": "Linux Namespaces Overview (isolating What a Process Can See)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "A container is not a lightweight virtual machine; it is an ordinary Linux process whose view of global kernel resources is scoped by namespaces. Think of namespaces as per-process tinted glass partitions inside a single shared operating system kernel: each partition exposes a private process tree, mount table, network stack, or hostname while the underlying host kernel schedules every thread directly. Because namespaces only control visibility and never resource consumption, Docker always pairs them with cgroups to restrict CPU, memory, and I/O.",
      "underTheHood": "The Linux kernel tracks a process's namespace memberships through a `struct nsproxy` pointer inside its `task_struct`, referencing individual namespace objects for `mnt`, `pid`, `net`, `ipc`, `uts`, `cgroup`, `time`, and `user` (stored directly in `struct cred`). Each namespace instance is identified by a unique inode number exposed as symbolic links under `/proc/<pid>/ns/*`, and processes join or create namespaces using the `clone(2)`, `unshare(2)`, and `setns(2)` syscalls. When a container starts, the runtime allocates a fresh set of namespace descriptors so kernel lookups—such as resolving a PID, binding a socket, or walking the VFS mount table—operate strictly within that task's namespace context. Because the kernel itself is shared across all namespaces, kernel bugs, global sysctls not yet namespaced, and hardware interrupts remain common to the host.",
      "exampleLabel": "Runtime",
      "example": "# Inspect the host PID and all namespace inodes of a running container\nCID=$(docker inspect -f '{{.State.Pid}}' api-prod)\nls -l \"/proc/${CID}/ns/\"\n\n# List every active namespace on the host and see which processes share them\nlsns --output NS,TYPE,NPROCS,PID,USER,COMMAND\n\n# Enter a container's mount and network namespaces directly without docker exec\nsudo nsenter --target \"${CID}\" --mount --uts --ipc --net --pid -- /bin/sh -c 'ip addr; ps aux'",
      "productionUseCase": "During a production incident where a distroless container lacks a shell or debugging binaries, platform engineers locate the container's host PID and use `nsenter` to attach only to its network or mount namespace while keeping the host's diagnostic tools (`tcpdump`, `ss`, `strace`) in PATH. This lets responders capture live packets or inspect open sockets without mutating the running image or restarting the affected workload.",
      "pitfalls": [
        "Assuming namespaces provide hypervisor-grade security boundaries; a kernel privilege-escalation vulnerability or an un-namespaced subsystem like `/sys/kernel` or loadable kernel modules can compromise the entire host.",
        "Forgetting that non-namespaced resources such as system time (without a time namespace), kernel keyring quotas, and hardware devices in `/dev` can leak state or allow noisy-neighbor interference across containers.",
        "Confusing namespace isolation with resource throttling: a process inside fresh namespaces can still fork-bomb or exhaust all host RAM unless cgroups v2 limits are also enforced."
      ],
      "whenToUse": "Inspect and manipulate Linux namespaces directly whenever debugging minimal or distroless containers, building sidecar patterns that intentionally share a `net` or `pid` namespace, or auditing isolation posture on Linux nodes.",
      "whenNotToUse": "Do not rely on standard Linux namespaces alone for hostile multi-tenant workloads running untrusted third-party code; use microVM or user-space kernel sandboxes such as Kata Containers, Firecracker, or gVisor instead.",
      "relatedTerms": [
        {
          "label": "Containers vs. Virtual Machines",
          "href": "#docker-001",
          "relation": "Prerequisite"
        },
        {
          "label": "PID, Mount (mnt), UTS & IPC Namespaces Deep Dive",
          "href": "#docker-062",
          "relation": "Next"
        },
        {
          "label": "Control Groups (cgroups v2)",
          "href": "#docker-066",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 62,
      "id": "docker-062",
      "term": "PID, Mount (mnt), UTS & IPC Namespaces Deep Dive",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "These four foundational namespaces give a container the illusion of owning a dedicated Linux machine. The PID namespace assigns the container's entrypoint process ID 1 inside a nested process tree; the Mount namespace provides an isolated filesystem mount table; UTS isolates the hostname and NIS domain name; and IPC isolates System V message queues, semaphores, and POSIX shared memory segments. Together they let identical binaries run side by side with conflicting hostnames, `/tmp` mounts, and shared memory keys without colliding.",
      "underTheHood": "PID namespaces are strictly hierarchical: a process created with `CLONE_NEWPID` receives PID 1 inside its new namespace while simultaneously holding a distinct host-level PID in every ancestor PID namespace, allowing the host to signal or inspect it while children cannot see upward. Mount namespaces (`CLONE_NEWNS`) clone the parent's VFS mount table and enforce mount propagation flags (`MS_SHARED`, `MS_PRIVATE`, `MS_SLAVE`, `MS_UNBINDABLE`) so mounts inside a container do not leak back to the host unless explicitly configured. UTS namespaces (`CLONE_NEWUTS`) virtualize `struct new_utsname` queried by `uname(2)` and modified by `sethostname(2)`, while IPC namespaces (`CLONE_NEWIPC`) partition `/dev/mqueue`, `/dev/shm`, and SysV IPC identifiers so processes in separate containers cannot attach to each other's shared memory segments.",
      "exampleLabel": "Docker CLI",
      "example": "# Run a sidecar debugger sharing ONLY the target container's PID and IPC namespaces\ndocker run --rm -it \\\n  --pid=container:payments-api \\\n  --ipc=container:payments-api \\\n  --cap-add=SYS_PTRACE \\\n  nicolaka/netshoot sh -c 'ps -ef; ipcs -m'\n\n# Inspect mount propagation (rprivate vs rslave) and /proc/1/status NSpid mapping\ndocker inspect -f '{{json .HostConfig.Mounts}}' payments-api\ngrep -E '^(Pid|NSpid):' \"/proc/$(docker inspect -f '{{.State.Pid}}' payments-api)/status\"",
      "productionUseCase": "In Kubernetes pods and Docker Compose sidecar architectures, co-located containers intentionally share a PID namespace so a lightweight log shipper or reloader can send `SIGHUP` to Nginx, or share an IPC namespace so high-throughput ML inference workers pass tensors via `/dev/shm` without TCP serialization overhead.",
      "pitfalls": [
        "Leaving `/dev/shm` at Docker's default 64 MB IPC tmpfs cap causes Chromium headless browsers, PostgreSQL parallel hash joins, and PyTorch DataLoader workers to crash with `SIGBUS` or `ENOSPC`.",
        "Running a language runtime directly as PID 1 in a new PID namespace breaks default `SIGTERM` termination because the kernel strips default fatal signal dispositions from PID 1 unless explicit signal handlers are registered.",
        "Mounting a host directory with `rshared` propagation into a privileged container allows mount events inside the container to mutate the host's root mount table."
      ],
      "whenToUse": "Share `pid` or `ipc` namespaces explicitly between tightly coupled sidecars (profilers, shared-memory ML workers, process reloaders) while keeping `mnt` and `uts` isolated per container by default.",
      "whenNotToUse": "Avoid `--pid=host` or `--ipc=host` on multi-tenant nodes because exposing the host process tree or shared memory segments lets a compromised container read `/proc/<host-pid>/environ` secrets or tamper with host daemons.",
      "relatedTerms": [
        {
          "label": "Linux Namespaces Overview",
          "href": "#docker-061",
          "relation": "Prerequisite"
        },
        {
          "label": "PID 1 Signal Handling, SIGTERM Traps & Graceful Shutdown",
          "href": "#docker-048",
          "relation": "Related"
        },
        {
          "label": "Orchestration Core Model: Pods & Shared Namespace Co-Location",
          "href": "#docker-092",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 63,
      "id": "docker-063",
      "term": "Network Namespaces (netns), Virtual Ethernet (veth) Pairs & Linux Bridge",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Every bridged container receives its own independent Linux network stack—complete with loopback interface, routing table, ARP cache, sockets, and firewall rules—via a network namespace (`netns`). To connect that isolated island to the host and other containers, Docker creates a virtual Ethernet (`veth`) pair that acts like an in-kernel patch cable: packets transmitted into `eth0` inside the container emerge instantaneously from the peer `veth*` interface plugged into a virtual L2 switch (Linux bridge such as `docker0` or `br-<id>`) on the host.",
      "underTheHood": "When `containerd` or `dockerd` configures bridge networking via libnetwork/CNI, it creates a `netns` (`CLONE_NEWNET`), instantiates a `veth` device pair via netlink (`RTM_NEWLINK`), moves one end into the container's `netns` renamed to `eth0`, and assigns it an IPv4/IPv6 address from the bridge subnet. The host-side peer remains in the root network namespace and is enslaved to the Linux bridge device (`ip link set vethX master br-XXXX`), which maintains a forwarding database (FDB) mapping MAC addresses to bridge ports. East-west traffic between containers on the same bridge is switched at Layer 2 in kernel space, whereas north-south traffic leaving the subnet is routed through the bridge's gateway IP via the host's IP forwarding table (`net.ipv4.ip_forward=1`).",
      "exampleLabel": "Runtime",
      "example": "# Locate the container's interface index (iflink) to find its host-side veth peer\nPID=$(docker inspect -f '{{.State.Pid}}' web-api)\nIFLINK=$(sudo nsenter -t \"$PID\" -n cat /sys/class/net/eth0/iflink)\nip -o link | grep \"^${IFLINK}:\"\n\n# Inspect bridge FDB MAC table, attached veth ports, and container routing table\nbridge fdb show br docker0\nip link show master docker0\nsudo nsenter -t \"$PID\" -n ip route show",
      "productionUseCase": "When diagnosing asymmetric packet drops or unexpected latency spikes between microservices on the same Docker host, SREs map `eth0/iflink` to the exact host `veth` interface and run `tcpdump -i veth<id>` or `ethtool -S veth<id>` to verify whether frames are being dropped at the bridge, netfilter, or container socket layer.",
      "pitfalls": [
        "Exceeding the bridge's ARP/neighbor table limits (`net.ipv4.neigh.default.gc_thresh3`) on dense nodes running hundreds of short-lived containers causes intermittent `Destination Host Unreachable` drops.",
        "Forgetting that `veth` pairs bypass physical NIC offloading quirks differently than hardware interfaces: mismatched TX/RX checksum offload or MTU between `eth0` and an encapsulated underlay silently drops oversized frames.",
        "Assuming containers in separate user-defined bridges can talk directly; Docker installs `DOCKER-ISOLATION-STAGE-1/2` firewall chains specifically to drop cross-bridge Layer 3 forwarding."
      ],
      "whenToUse": "Use per-container `netns` with `veth` pairs and user-defined Linux bridges for standard microservice isolation, predictable IPAM subnets, and automatic embedded DNS resolution.",
      "whenNotToUse": "Avoid `veth` + Linux bridge traversal for ultra-low-latency packet-processing workloads (such as high-frequency trading, telecom DPUs, or line-rate proxies) where `--network host`, macvlan/ipvlan, or SR-IOV VF passthrough eliminates bridge and NAT overhead.",
      "relatedTerms": [
        {
          "label": "Default Bridge vs. User-Defined Bridge Networks",
          "href": "#docker-028",
          "relation": "Prerequisite"
        },
        {
          "label": "iptables / nftables NAT Masquerading & Hairpin Port Forwarding",
          "href": "#docker-064",
          "relation": "Next"
        },
        {
          "label": "Diagnosing DNS Timeouts, conntrack Races & MTU Packet Drops",
          "href": "#docker-080",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 64,
      "id": "docker-064",
      "term": "iptables / nftables NAT Masquerading & Hairpin Port Forwarding",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Containers on a bridge network hold private RFC1918 IP addresses that upstream routers know nothing about. Docker bridges that gap by programming Linux netfilter (`iptables` or `nftables`) rules to translate addresses in both directions: outbound container traffic is source-NATted (MASQUERADE) to the host's IP, while inbound published ports (`-p 8080:80`) are destination-NATted (DNAT) to the container's private IP. Hairpin NAT adds a loopback translation rule so a container can reach its own or a sibling's published host port without packets looping endlessly.",
      "underTheHood": "When a container starts with `-p 8080:80`, `dockerd` inserts a `DNAT` rule into the `DOCKER` chain hooked at `PREROUTING` (for external traffic) and `OUTPUT` (for host-local traffic) in the `nat` table, rewriting the destination to `<container-ip>:80`, plus a matching `ACCEPT` rule in the `filter` table's `DOCKER` chain. Every translated flow is recorded in the kernel's `nf_conntrack` state table so return packets are automatically reverse-translated (`ESTABLISHED,RELATED`). For outbound traffic leaving the bridge subnet, a `POSTROUTING` `MASQUERADE` rule rewrites the source IP to the egress host interface IP; when hairpinning occurs (a container calls `<host-ip>:8080`), `POSTROUTING` also SNATs the source to the bridge gateway so the target container replies through the bridge instead of sending an unexpected direct L2 reply that the caller would discard.",
      "exampleLabel": "Runtime",
      "example": "# Inspect Docker's NAT PREROUTING/POSTROUTING and DNAT port-forwarding rules\nsudo iptables -t nat -L DOCKER -n -v --line-numbers\nsudo iptables -t nat -L POSTROUTING -n -v\n\n# Check filter-table isolation and DOCKER-USER custom firewall hook\nsudo iptables -t filter -L DOCKER-USER -n -v\n\n# Inspect live conntrack entries for a published container port\nsudo conntrack -L --dport 8080 2>/dev/null | head -n 10",
      "productionUseCase": "Security teams hardening internet-facing Docker hosts insert explicit allow/deny rules in the `DOCKER-USER` chain (which Docker guarantees to evaluate before its own `DOCKER` chain) so published container ports are restricted to corporate VPN CIDRs rather than accidentally bypassing host `INPUT` firewall policies like UFW.",
      "pitfalls": [
        "Publishing `-p 8080:80` on a host protected only by UFW or `INPUT` rules exposes the port publicly to the internet because Docker's `PREROUTING` DNAT routes packets through `FORWARD`, bypassing `INPUT` completely.",
        "High connection churn (thousands of short-lived HTTP or DNS connections per second) can saturate `nf_conntrack_max`, causing the kernel to silently drop new SYN packets and log `nf_conntrack: table full, dropping packet`.",
        "Disabling `userland-proxy` without enabling `net.bridge.bridge-nf-call-iptables` or hairpin mode breaks host-local and container-to-self calls to published ports."
      ],
      "whenToUse": "Rely on netfilter DNAT/MASQUERADE for standard bridge port publishing and place all custom host-level ingress restrictions inside the `DOCKER-USER` chain or bind published ports explicitly to `127.0.0.1:8080:80`.",
      "whenNotToUse": "Do not rely on `iptables` linear rule chains when publishing thousands of services on a single node; switch to `nftables` sets, IPVS, or eBPF-based dataplanes (such as Cilium) to avoid O(n) per-packet rule traversal.",
      "relatedTerms": [
        {
          "label": "Network Namespaces (netns), veth Pairs & Linux Bridge",
          "href": "#docker-063",
          "relation": "Prerequisite"
        },
        {
          "label": "Diagnosing DNS Timeouts, conntrack Races & MTU Packet Drops",
          "href": "#docker-080",
          "relation": "Next"
        },
        {
          "label": "Host Network & None Network Modes",
          "href": "#docker-029",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 65,
      "id": "docker-065",
      "term": "User Namespaces (userns-remap) & Rootless Docker Execution",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "By default, UID 0 (`root`) inside a container is the exact same UID 0 on the host kernel, meaning a container escape immediately grants full host root privileges. User namespaces break this equivalence by translating UIDs and GIDs at the kernel boundary: a process believes it is UID 0 inside the container (allowing it to install packages or bind ports), while the host kernel sees it as an unprivileged high-numbered UID like 100000. Rootless Docker takes this one step further by running `dockerd`, `containerd`, and `runc` themselves inside an unprivileged user namespace with zero root daemon on the host.",
      "underTheHood": "User namespaces (`CLONE_NEWUSER`) maintain per-namespace translation tables written to `/proc/<pid>/uid_map` and `/proc/<pid>/gid_map`, backed by subordinate ranges allocated in `/etc/subuid` and `/etc/subgid` via `newuidmap`/`newgidmap`. Every VFS ownership check and capability evaluation translates container UIDs into host `kuid_t` values, and any capabilities held inside the user namespace (`CAP_NET_ADMIN`, `CAP_SYS_ADMIN`) are strictly scoped to resources owned by that namespace. In `userns-remap` mode, `dockerd` still runs as host root but spawns containers under the mapped subordinate range and uses ID-mapped mounts (`mount_setattr` on Linux 5.12+) or shifted overlay directories. In Rootless Docker, `rootlesskit` creates the user and network namespaces upfront and forwards packets from the host via `slirp4netns` or `pasta` (using a TAP device) since unprivileged users cannot create host `veth` bridges.",
      "exampleLabel": "Config",
      "example": "# /etc/subuid and /etc/subgid range delegated to dockremap\n# dockremap:100000:65536\n\n# /etc/docker/daemon.json enabling daemon-wide userns-remap\n{\n  \"userns-remap\": \"default\"\n}\n\n# Verify the UID mapping inside a running container (0 inside -> 100000 on host)\nPID=$(docker inspect -f '{{.State.Pid}}' app)\ncat \"/proc/${PID}/uid_map\"\n#          0     100000      65536",
      "productionUseCase": "Multi-tenant CI build runners and university/enterprise shared Linux workstations deploy Rootless Docker so developers can build and run arbitrary Dockerfiles without ever being added to the `docker` group (which is otherwise equivalent to passwordless host `sudo`).",
      "pitfalls": [
        "Bind-mounting host directories owned by UID 1000 into a `userns-remap` container fails with `Permission denied` unless ID-mapped mounts are enabled or host ownership is shifted to the subordinate UID range (e.g., 101000).",
        "Rootless Docker networking through `slirp4netns` introduces user-space packet copying overhead and hides original client source IPs unless switched to `pasta` or a configured proxy protocol.",
        "Enabling `userns-remap` on an existing Docker daemon creates a separate `/var/lib/docker/<uid>.<gid>` storage root, making previously pulled images and volumes appear missing until migrated."
      ],
      "whenToUse": "Enable `userns-remap` or Rootless Docker on shared developer hosts, untrusted CI build fleets, and compliance-bound environments where eliminating root-daemon blast radius is mandatory.",
      "whenNotToUse": "Avoid Rootless Docker when workloads require `--network host` with raw packet performance, privileged hardware device passthrough, or legacy kernel versions (< 5.11) lacking unprivileged overlayfs support.",
      "relatedTerms": [
        {
          "label": "Least-Privilege Execution with Non-Root USER Directives",
          "href": "#docker-043",
          "relation": "Prerequisite"
        },
        {
          "label": "Seccomp System-Call Filtering Profiles",
          "href": "#docker-074",
          "relation": "Related"
        },
        {
          "label": "Alternative OCI Runtimes & Sandboxes (gVisor, Kata & Firecracker)",
          "href": "#docker-079",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 66,
      "id": "docker-066",
      "term": "Control Groups (cgroups v2): Memory, CPU, I/O & PIDs Controllers",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "If namespaces control what a container can see, cgroups v2 control how much hardware a container is allowed to consume. Unlike legacy cgroups v1—which scattered each resource controller across separate, hard-to-coordinate mount trees—cgroups v2 enforces a single unified hierarchy under `/sys/fs/cgroup`. Every container lives in its own leaf directory where simple text control files govern hard/soft memory ceilings, CFS CPU bandwidth quotas, block I/O throughput, and maximum process counts, preventing a single runaway container from starving the host.",
      "underTheHood": "The kernel attaches each container's PIDs to a cgroup directory (e.g., `/sys/fs/cgroup/system.slice/docker-<id>.scope`) by writing PIDs to `cgroup.procs` and enabling controllers via `cgroup.subtree_control`. The `cpu` controller enforces `cpu.max` (`$QUOTA $PERIOD`, e.g., `200000 100000` for 2 vCPUs) using the Completely Fair Scheduler (CFS) bandwidth control; once a container exhausts its quota within a 100ms period, all its runnable threads are throttled until the next period and `nr_throttled` increments in `cpu.stat`. The `memory` controller unifies anonymous RAM, page cache, and kernel slab accounting under `memory.max` (hard OOM trigger) and `memory.high` (throttling reclaim pressure), while `io.max` throttles buffered and direct block writes (fixing v1's inability to account for async page-cache writeback) and `pids.max` caps `fork(2)`/`clone(2)` calls.",
      "exampleLabel": "Runtime",
      "example": "# Locate a container's unified cgroup v2 path on a systemd-managed Linux host\nCID=$(docker inspect -f '{{.Id}}' api-prod)\nCG=\"/sys/fs/cgroup/system.slice/docker-${CID}.scope\"\n\n# Inspect CPU quota and CFS throttling counters (nr_throttled & throttled_usec)\ncat \"${CG}/cpu.max\" \"${CG}/cpu.stat\"\n\n# Inspect unified memory ceiling, current usage, OOM events, and PID limits\ncat \"${CG}/memory.max\" \"${CG}/memory.current\" \"${CG}/memory.events\" \"${CG}/pids.max\"",
      "productionUseCase": "When a Go or Node.js microservice exhibits mysterious 100ms p99 latency spikes despite average CPU utilization sitting below 40%, engineers inspect `cpu.stat` inside the container's cgroup v2 directory to discover high `nr_throttled` counts caused by bursty multi-threaded GC cycles burning through the 100ms CFS quota in 15ms.",
      "pitfalls": [
        "Setting a tight `--cpus` quota on multi-threaded runtimes (Go, JVM, Node.js libuv) without matching `GOMAXPROCS` or thread-pool size causes threads to burn the entire 100ms quota in milliseconds and stall for the remainder of the period.",
        "Ignoring `memory.events` (`high` and `oom_kill`) while monitoring only RSS misses kernel page-cache pressure and silent cgroup-level OOM kills of worker subprocesses that do not immediately crash PID 1.",
        "Leaving `pids.max` unset allows a buggy recursive spawn or fork bomb inside one container to exhaust the host's global `kernel.pid_max` table and lock out SSH recovery."
      ],
      "whenToUse": "Always inspect cgroups v2 control files and Pressure Stall Information (`cpu.pressure`, `memory.pressure`, `io.pressure`) when diagnosing throttling, OOM kills, or noisy-neighbor storage contention in production.",
      "whenNotToUse": "Do not apply aggressive `memory.high` or low `cpu.max` hard quotas to latency-critical single-tenant databases without profiling burst characteristics; prefer `cpu.weight` (shares) and dedicated CPU pinning (`cpuset`) instead.",
      "relatedTerms": [
        {
          "label": "Hard & Soft Memory Limits & OOM Killer Exit 137",
          "href": "#docker-053",
          "relation": "Prerequisite"
        },
        {
          "label": "Container-Aware GOMAXPROCS & Linux CFS CPU Throttling",
          "href": "golang.html#golang-081",
          "relation": "Cross-Track"
        },
        {
          "label": "V8 Heap Sizing (--max-old-space-size) Inside Containers",
          "href": "nodejs-patterns.html#nodejs-patterns-075",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 67,
      "id": "docker-067",
      "term": "OverlayFS / overlay2 Internals (lowerdir, upperdir, workdir & merged)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "OverlayFS (`overlay2`) is the union filesystem that makes a stack of immutable image layers look like a single normal read-write directory tree to a container. Picture stacking transparent acetate sheets (`lowerdir`) on a light table with one blank erasable sheet (`upperdir`) on top: reading a file looks down through the stack until the first sheet containing that path is found, while writing or editing always lands on the top sheet, leaving every lower image layer untouched and safely shared across hundreds of containers.",
      "underTheHood": "When `containerd` or `dockerd` prepares a container rootfs, it issues a `mount(2)` call of type `overlay` specifying four parameters: `lowerdir` (a colon-separated list of up to 128 read-only image layer directories ordered topmost-first), `upperdir` (the container's private read-write directory under `/var/lib/docker/overlay2/<id>/diff`), `workdir` (an empty directory on the same backing filesystem used by the kernel for atomic rename/create staging before exposing entries in `upperdir`), and the target `merged` mountpoint. Because all containers running the same image reference the identical `lowerdir` inodes on the backing ext4/XFS filesystem, Linux shares a single copy of read-only binaries and shared libraries in the kernel page cache across every container instance.",
      "exampleLabel": "Runtime",
      "example": "# Inspect the exact overlay2 lowerdir, upperdir, workdir, and merged paths\ndocker inspect -f '{{json .GraphDriver.Data}}' api-prod | jq .\n\n# View the live kernel overlay mount options from /proc/mounts\nMOUNT_ID=$(docker inspect -f '{{.GraphDriver.Data.MergedDir}}' api-prod)\ngrep \"$MOUNT_ID\" /proc/mounts\n\n# Audit files modified at runtime inside the container's upperdir (ephemeral writes)\nUPPER=$(docker inspect -f '{{.GraphDriver.Data.UpperDir}}' api-prod)\nsudo find \"$UPPER\" -maxdepth 3 -ls",
      "productionUseCase": "During forensic incident response after a suspected container intrusion, security engineers inspect the container's `UpperDir` directly from the host filesystem—even if the attacker deleted tools or trojanized `/bin/ls` inside the container—because every file added or tampered with after startup is isolated in `upperdir`.",
      "pitfalls": [
        "Formatting the backing XFS filesystem without `ftype=1` (`d_type` support) breaks `overlay2` directory entry type detection, causing silent whiteout failures or forcing Docker to fall back to slow storage drivers.",
        "Placing `upperdir` and `workdir` on different filesystems or inside a non-empty `workdir` causes the `overlay` mount syscall to fail with `EINVAL`.",
        "Writing heavy logs or temporary files into the container rootfs fills the host's `/var/lib/docker` partition because `upperdir` has no per-container size cap unless XFS project quotas (`pquota`) are enabled."
      ],
      "whenToUse": "Use `overlay2` on ext4 or XFS (`ftype=1`) as the default Linux snapshotter for fast container startup, page-cache deduplication across replicas, and low memory overhead.",
      "whenNotToUse": "Never store write-heavy databases, WAL segments, or high-IOPS scratch files on the `overlay2` rootfs; mount a dedicated named volume or local block-backed PVC to bypass unionfs metadata overhead.",
      "relatedTerms": [
        {
          "label": "Image Layers, Immutability & Copy-on-Write (CoW) Mechanics",
          "href": "#docker-021",
          "relation": "Prerequisite"
        },
        {
          "label": "Overlay2 Whiteout Files, Opaque Directories & copy_up Latency Spikes",
          "href": "#docker-068",
          "relation": "Next"
        },
        {
          "label": "Immutable Runtime Hardening (--read-only Root Filesystem)",
          "href": "#docker-044",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 68,
      "id": "docker-068",
      "term": "Overlay2 Whiteout Files, Opaque Directories & copy_up Latency Spikes",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Because `lowerdir` image layers are strictly read-only, `overlay2` cannot actually delete or edit a file in place inside a lower layer. Instead, deleting a file places a special zero-byte tombstone marker called a whiteout in `upperdir` to hide the lower file, and editing even a single byte of a lower-layer file triggers a `copy_up` operation that copies the entire file into `upperdir` first. That hidden copy explains why `chmod -R` or opening a 500 MB file for a 1-byte append inside a container can suddenly stall I/O and double disk usage.",
      "underTheHood": "In Linux OverlayFS, a deleted file is represented in `upperdir` as a character device with major/minor `0/0` (e.g., `c 0, 0`), which the VFS interprets during lookup as `ENOENT` even though the file still exists in `lowerdir`. When an entire directory is deleted and recreated, OverlayFS attaches the extended attribute `trusted.overlay.opaque=\"y\"` to the new directory in `upperdir`, instructing the kernel to stop merging any entries from matching lower directories. Whenever a process opens a lower-layer file with `O_WRONLY` or `O_RDWR`, or mutates its inode metadata (`chown`, `chmod`, `touch`), the kernel synchronously copies the entire file's data blocks and xattrs from `lowerdir` into `workdir` and atomically renames it into `upperdir` before returning from `open(2)`—unless `metacopy=on` is enabled for metadata-only changes.",
      "exampleLabel": "Runtime",
      "example": "# Demonstrate whiteout (char 0,0) and opaque xattr inside a container's upperdir\ndocker run -d --name ovl-demo alpine sleep 300\ndocker exec ovl-demo sh -c 'rm /etc/hosts; rm -rf /etc/apk && mkdir /etc/apk'\n\nUPPER=$(docker inspect -f '{{.GraphDriver.Data.UpperDir}}' ovl-demo)\n# Inspect the 0,0 character device whiteout hiding /etc/hosts\nsudo ls -l \"${UPPER}/etc/hosts\"\n# Inspect the trusted.overlay.opaque=\"y\" xattr on the recreated /etc/apk dir\nsudo getfattr -d -m 'trusted.overlay.*' \"${UPPER}/etc/apk\"\ndocker rm -f ovl-demo",
      "productionUseCase": "A Dockerfile that downloads a 1.5 GB model or database fixture in one `RUN` layer and runs `chown -R appuser:appuser /data` in a subsequent `RUN` layer doubles the final image size to 3 GB and causes multi-second build stalls because `overlay2` performs a full `copy_up` of every file; combining the download and `chown` in one layer (or using `COPY --chown`) eliminates the duplicate layer data entirely.",
      "pitfalls": [
        "Running `rm -rf /tmp/huge-installer` in a later Dockerfile `RUN` instruction does not shrink the image—it only writes a `0/0` whiteout in the new layer while the original gigabytes remain permanently stored in the lower layer.",
        "Calling `open(O_RDWR)` or `chown` on large pre-baked files at container startup triggers synchronous `copy_up` I/O storms that stall startup probes and exhaust node disk space.",
        "Checking `df` inside a container after deleting lower-layer files shows zero reclaimed disk space because whiteouts only mask visibility without freeing lower-layer blocks."
      ],
      "whenToUse": "Always inspect `upperdir` whiteouts and `docker history` when auditing bloated images or diagnosing unexplained startup latency spikes caused by `chown`/`chmod` or log-rotation writes against lower-layer files.",
      "whenNotToUse": "Do not store mutable files, SQLite databases, or runtime caches in image layers where `copy_up` will duplicate them on first write; place mutable state on named volumes or `tmpfs` mounts instead.",
      "relatedTerms": [
        {
          "label": "OverlayFS / overlay2 Internals",
          "href": "#docker-067",
          "relation": "Prerequisite"
        },
        {
          "label": "Layer Caching & Ordering Dockerfile Instructions",
          "href": "#docker-022",
          "relation": "Related"
        },
        {
          "label": "Content-Addressable Storage (CAS) & Layer SHA256 DiffIDs",
          "href": "#docker-069",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 69,
      "id": "docker-069",
      "term": "Content-Addressable Storage (CAS), Merkle DAGs & Layer SHA256 DiffIDs",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Container images are not stored by mutable names like `node:22`; internally they are Content-Addressable Storage (CAS) graphs—a Merkle DAG identical in spirit to Git's object model. Every layer blob, image config JSON, and manifest is addressed by the cryptographic SHA-256 hash of its exact bytes, and each higher-level object embeds the digests of its children. If even a single bit changes inside a layer, its hash cascades upward to a new config digest and manifest digest, guaranteeing tamper detection and effortless cross-image deduplication.",
      "underTheHood": "Container runtimes distinguish three related SHA-256 digests for every layer. The **blob digest** (distribution digest) is the SHA-256 of the compressed tar+gzip (or zstd) archive transmitted over the registry wire. The **DiffID** is the SHA-256 of the uncompressed tar stream stored in the image config JSON's `rootfs.diff_ids` array, making image identity independent of gzip compression levels or gzip header variations. Finally, the **ChainID** recursively hashes each layer with its parent (`ChainID(L_n) = sha256(ChainID(L_{n-1}) + \" \" + DiffID(L_n))`) so snapshotters like `containerd`'s overlayfs plugin can uniquely cache and reuse an exact ordered stack of unpacked layers across completely different images.",
      "exampleLabel": "Docker CLI",
      "example": "# Compare an image's immutable config digest, repo manifest digest, and layer DiffIDs\ndocker inspect alpine:3.20 --format '\nImage ID (Config Digest): {{.Id}}\nRepo Digests (Manifest):  {{json .RepoDigests}}\nUncompressed DiffIDs:     {{json .RootFS.Layers}}\n'\n\n# Inspect the remote manifest's compressed blob digests (wire digests != DiffIDs)\ndocker buildx imagetools inspect --raw alpine:3.20 | jq '.manifests[0]'\n\n# Verify deterministic ChainID / layer sharing across two images sharing the same base\ndocker image inspect nginx:alpine alpine:3.20 --format '{{.RepoTags}}: {{index .RootFS.Layers 0}}'",
      "productionUseCase": "Production deployment pipelines pin base images and release manifests by full `@sha256:<digest>` rather than mutable tags so that every node in a fleet verifies the exact Merkle root on pull, preventing supply-chain tag-overwrites and ensuring bit-identical rollbacks.",
      "pitfalls": [
        "Confusing the compressed registry blob digest in a manifest with the uncompressed `DiffID` in `docker inspect .RootFS.Layers` leads to false-alarm integrity mismatches during custom auditing scripts.",
        "Re-compressing the exact same tar layer with a different gzip implementation or timestamp changes the wire blob digest (forcing redundant registry pushes/pulls) even though the `DiffID` remains identical.",
        "Deleting an image tag (`docker rmi repo:tag`) does not delete shared CAS blobs if another image or dangling manifest still references those layer digests in the Merkle DAG."
      ],
      "whenToUse": "Reference images by immutable `@sha256:` digests in production `FROM` lines and deployment manifests, and leverage shared base layer prefixes so fleets deduplicate CAS blobs across services.",
      "whenNotToUse": "Do not embed volatile timestamps, build numbers, or random UUIDs into early Dockerfile layers, as doing so invalidates the `DiffID` and `ChainID` of every subsequent layer in the Merkle DAG.",
      "relatedTerms": [
        {
          "label": "Tagging Strategies & Pinning Base Images by SHA256 Digest",
          "href": "#docker-037",
          "relation": "Prerequisite"
        },
        {
          "label": "OCI Image Specification (Manifests, Config JSON & Layer Tar+Gzip)",
          "href": "#docker-070",
          "relation": "Next"
        },
        {
          "label": "Git as a Content-Addressable Merkle DAG Filesystem",
          "href": "git.html#git-061",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 70,
      "id": "docker-070",
      "term": "OCI Image Specification (Manifests, Config JSON & Layer Tar+Gzip)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "The OCI Image Specification is the universal contract that lets an image built with Docker BuildKit, Podman, or Kaniko be pulled by containerd, CRI-O, or AWS ECR without vendor lock-in. An OCI image is simply a small directory or registry graph of three JSON/tar artifacts: an **Image Manifest** (the table of contents), an **Image Config** (default `Env`, `Cmd`, `User`, `Architecture`, and `rootfs.diff_ids`), and an ordered stack of **Filesystem Layer Tarballs** containing additions and `.wh.` whiteout markers.",
      "underTheHood": "An OCI image layout starts with `oci-layout` and an `index.json` pointing to one or more `application/vnd.oci.image.manifest.v1+json` descriptors. Each manifest contains a `config` descriptor (`application/vnd.oci.image.config.v1+json`) and a `layers` array (`application/vnd.oci.image.layer.v1.tar+gzip` or `+zstd`), where every descriptor carries `mediaType`, `digest`, and `size`. Unlike runtime OverlayFS `0/0` character devices, OCI layer tarballs encode file deletions portably as empty files prefixed with `.wh.<filename>` (or `.wh..wh..opq` for opaque directories), which the snapshotter translates into native filesystem whiteouts when unpacking the layer into `containerd`'s snapshot store.",
      "exampleLabel": "Docker CLI",
      "example": "# Export a Docker image directly as an OCI image layout directory (without dockerd quirks)\ndocker buildx build --output type=oci,dest=./app-oci.tar .\nmkdir -p ./app-oci && tar -xf ./app-oci.tar -C ./app-oci\n\n# Inspect the OCI index.json -> manifest -> config JSON chain\ncat ./app-oci/index.json | jq .\nMANIFEST=$(jq -r '.manifests[0].digest | sub(\"sha256:\"; \"\")' ./app-oci/index.json)\ncat \"./app-oci/blobs/sha256/${MANIFEST}\" | jq '{schemaVersion, mediaType, config, layers}'",
      "productionUseCase": "Air-gapped financial and defense environments transfer verified OCI layout tarballs (with attached SBOM and Cosign signature artifacts stored as OCI referrers) across security boundaries using `oras` or `skopeo` without ever running a Docker daemon on the transfer jump host.",
      "pitfalls": [
        "Assuming legacy Docker Manifest V2 Schema 2 media types (`application/vnd.docker.distribution.manifest.v2+json`) and OCI media types (`application/vnd.oci.image.manifest.v1+json`) are interchangeable; older registries or scanners may reject OCI image indexes or zstd-compressed layers.",
        "Building images with `zstd` layer compression for faster pulls without verifying that every production node runs containerd >= 1.5 and a compatible registry, causing pull failures on older clusters.",
        "Confusing `docker save` (legacy Docker tarball format with `manifest.json`) with `--output type=oci` (standard OCI layout with `oci-layout` and `index.json`)."
      ],
      "whenToUse": "Standardize on OCI image manifests and OCI layout exports when integrating multi-tool build/sign/scan pipelines (`buildx`, `skopeo`, `oras`, `cosign`, `trivy`) across heterogeneous registries and container runtimes.",
      "whenNotToUse": "Avoid enabling non-default OCI layer compression (such as `zstd` or `estargz`) until you confirm full compatibility across every target registry, pull-through cache, and node runtime version.",
      "relatedTerms": [
        {
          "label": "Content-Addressable Storage (CAS) & Layer SHA256 DiffIDs",
          "href": "#docker-069",
          "relation": "Prerequisite"
        },
        {
          "label": "OCI Runtime Specification (config.json Bundle & Lifecycle Hooks)",
          "href": "#docker-071",
          "relation": "Next"
        },
        {
          "label": "OCI Distribution Spec & Registry Chunked Blob Push/Pull Protocol",
          "href": "#docker-081",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 71,
      "id": "docker-071",
      "term": "OCI Runtime Specification (config.json Bundle & Lifecycle Hooks)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "While the OCI Image Spec defines an image at rest, the OCI Runtime Specification defines how a low-level runtime like `runc`, `crun`, or `runsc` actually turns an unpacked filesystem into a running Linux process. The contract is a **filesystem bundle**—just a directory containing a `rootfs/` folder and a single `config.json` blueprint describing the process arguments, UID/GID, capabilities, mounts, namespaces, cgroup limits, seccomp rules, and lifecycle hooks. High-level daemons like `containerd` translate an OCI image into this bundle and hand it off to the OCI runtime.",
      "underTheHood": "The OCI Runtime Spec defines a deterministic state machine (`creating` -> `created` -> `running` -> `stopped`) driven by CLI verbs (`create`, `start`, `state`, `kill`, `delete`). Separating `create` from `start` is critical: during `create`, the runtime sets up namespaces, mounts, cgroups, and executes `createRuntime`/`createContainer` hooks while holding the container's entrypoint paused on a sync FIFO pipe—allowing network plugins (CNI) to attach `veth` interfaces into the live `netns` before `start` unblocks `execve(2)` of the application binary. Lifecycle hooks (`prestart`, `createRuntime`, `createContainer`, `startContainer`, `poststart`, `poststop`) receive the container's JSON state on `stdin`, enabling GPU device injection (NVIDIA Container Toolkit) or custom auditing without modifying `runc`.",
      "exampleLabel": "Config",
      "example": "{\n  \"ociVersion\": \"1.1.0\",\n  \"process\": {\n    \"user\": { \"uid\": 1000, \"gid\": 1000 },\n    \"args\": [\"/app/server\", \"--port=8080\"],\n    \"noNewPrivileges\": true,\n    \"capabilities\": { \"bounding\": [\"CAP_NET_BIND_SERVICE\"], \"effective\": [\"CAP_NET_BIND_SERVICE\"] }\n  },\n  \"root\": { \"path\": \"rootfs\", \"readonly\": true },\n  \"linux\": {\n    \"namespaces\": [{ \"type\": \"pid\" }, { \"type\": \"network\" }, { \"type\": \"mount\" }],\n    \"resources\": { \"memory\": { \"limit\": 536870912 }, \"pids\": { \"limit\": 128 } }\n  }\n}",
      "productionUseCase": "GPU-accelerated AI platforms use OCI `createContainer` hooks (`nvidia-container-runtime-hook`) to dynamically bind-mount host CUDA driver libraries and `/dev/nvidia*` device nodes into the container's `rootfs` at creation time, keeping container images portable across different host driver versions.",
      "pitfalls": [
        "Using deprecated `prestart` hooks instead of `createRuntime` / `createContainer` hooks leads to subtle namespace-context bugs because `prestart` runs in the host mount namespace after `pivot_root` has already occurred.",
        "Misconfiguring `process.capabilities` (setting `effective` without matching `bounding` and `permitted` sets) causes `runc` to reject the bundle or silently strip the capability on `execve`.",
        "Inspecting only `docker inspect` instead of the generated `config.json` in `/run/containerd/io.containerd.runtime.v2.task/...` hides runtime-level mutations injected by hooks, seccomp defaults, or AppArmor profiles."
      ],
      "whenToUse": "Generate and inspect OCI `config.json` bundles directly (`runc spec` or `/run/containerd/.../config.json`) when debugging low-level capability, mount, seccomp, or GPU hook failures.",
      "whenNotToUse": "Do not hand-author `config.json` bundles for routine application deployments; let `dockerd`, `containerd`, or Kubernetes CRI generate and manage the bundle lifecycle automatically.",
      "relatedTerms": [
        {
          "label": "OCI Image Specification",
          "href": "#docker-070",
          "relation": "Prerequisite"
        },
        {
          "label": "containerd, containerd-shim & Daemonless Container Persistence",
          "href": "#docker-072",
          "relation": "Next"
        },
        {
          "label": "runc & Low-Level clone()/unshare()/pivot_root() Flow",
          "href": "#docker-073",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 72,
      "id": "docker-072",
      "term": "containerd, containerd-shim & Daemonless Container Persistence",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "In modern Docker, `dockerd` does not directly spawn or own your running containers—it delegates image pulls, snapshot storage, and container execution to `containerd`. Even more importantly, `containerd` does not stay as the direct parent of your container process either: it spawns a tiny, independent `containerd-shim-runc-v2` process per container (or pod) that owns the container's STDIO pipes and exit status. Because the shim is decoupled from both `dockerd` and `containerd`, you can upgrade or restart the Docker daemon on a live production node without killing a single running container.",
      "underTheHood": "When `docker run` executes, `dockerd` calls `containerd` over a local gRPC socket (`/run/containerd/containerd.sock`), which unpacks layers via its snapshotter, writes the OCI bundle, and launches `containerd-shim-runc-v2` via the ttrpc shim v2 API. The shim sets itself as a `PR_SET_CHILD_SUBREAPER`, invokes `runc create` and `runc start`, and once `runc` exits (after spawning the actual container process), the container process is reparented to the shim. The shim holds open the container's `stdin`/`stdout`/`stderr` FIFOs so logs are never lost with `SIGPIPE` if `dockerd` restarts, and captures the exact `waitpid(2)` exit code for `containerd` to retrieve once it reconnects.",
      "exampleLabel": "Runtime",
      "example": "# Visualize the live process tree showing containerd-shim-runc-v2 owning container PIDs\npstree -ap | grep -A 3 containerd-shim\n\n# Query containerd directly (bypassing dockerd) using ctr in the moby namespace\nsudo ctr -n moby containers list\nsudo ctr -n moby tasks list\n\n# Inspect the live OCI config.json bundle managed by containerd-shim\nCID=$(docker inspect -f '{{.Id}}' api-prod)\nsudo cat \"/run/containerd/io.containerd.runtime.v2.task/moby/${CID}/config.json\" | jq '.process'",
      "productionUseCase": "Enabling `\"live-restore\": true` in `/etc/docker/daemon.json` allows infrastructure teams to patch `dockerd` CVEs across thousands of production hosts with zero application downtime, because `containerd-shim-runc-v2` keeps every container running and buffers its stdio streams while `dockerd` restarts.",
      "pitfalls": [
        "Assuming `systemctl restart docker` keeps containers alive by default; without `\"live-restore\": true` in `daemon.json`, `dockerd` intentionally stops all running containers during a graceful daemon shutdown.",
        "Forgetting that `ctr` requires the `-n moby` namespace (or `-n k8s.io` on Kubernetes nodes); running `ctr containers list` without `-n` queries the empty `default` namespace and misleads responders into thinking no containers are running.",
        "Each `containerd-shim-runc-v2` process consumes ~5–15 MB of RSS; running thousands of tiny single-container tasks per host without pod-level shim grouping can consume gigabytes of host memory in shim overhead."
      ],
      "whenToUse": "Use `ctr -n moby` (or `nerdctl`) and inspect `containerd-shim-runc-v2` when `dockerd` is unresponsive, during live-restore daemon upgrades, or when debugging zombie/stdio hangs between the daemon and container.",
      "whenNotToUse": "Avoid mutating or deleting containers directly via `ctr -n moby` on a host managed by `dockerd` unless performing emergency recovery, as bypassing `dockerd` leaves its internal metadata state out of sync.",
      "relatedTerms": [
        {
          "label": "Docker Architecture Overview (CLI, dockerd, containerd & runc)",
          "href": "#docker-003",
          "relation": "Prerequisite"
        },
        {
          "label": "OCI Runtime Specification (config.json Bundle & Lifecycle Hooks)",
          "href": "#docker-071",
          "relation": "Related"
        },
        {
          "label": "runc & Low-Level clone()/unshare()/pivot_root() Flow",
          "href": "#docker-073",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 73,
      "id": "docker-073",
      "term": "runc & Low-Level clone()/unshare()/pivot_root() Container Spawn Flow",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "`runc` is the short-lived reference OCI runtime that performs the actual Linux kernel surgery required to birth a container and then disappears. Because Go's multi-threaded runtime cannot safely call `unshare(CLONE_NEWUSER)` or `setns` after spawning OS threads, `runc` embeds a tiny C bootstrapper (`nsexec`) that runs before Go initializes, creates the namespaces via `clone(2)`, pivots the root filesystem with `pivot_root(2)`, locks down capabilities and seccomp, and finally replaces itself with your container's entrypoint via `execve(2)`.",
      "underTheHood": "When `containerd-shim` invokes `runc create`, `runc` spawns an intermediate `runc init` process whose C constructor (`libcontainer/nsenter/nsexec.c`) executes before the Go runtime starts any threads. `nsexec` creates the user, mount, IPC, UTS, net, and PID namespaces via `clone(2)`/`unshare(2)`, forks a grandchild so the child becomes PID 1 inside the new PID namespace, and passes bootstrap state over a netlink-encoded socketpair. Inside the new namespaces, the Go `runc init` code mounts `/proc`, `/sys`, `/dev`, and bind mounts, invokes `pivot_root(2)` (which swaps the rootfs and completely unmounts the old host root, unlike `chroot` which can be escaped), applies AppArmor/SELinux labels, drops Linux capabilities, loads the seccomp BPF filter, and blocks on an `exec.fifo` pipe until `runc start` opens the FIFO and triggers `execve(2)` of the user's binary.",
      "exampleLabel": "Runtime",
      "example": "# Create a minimal OCI bundle and launch a container directly with runc (no dockerd!)\nmkdir -p /tmp/mybundle/rootfs\ndocker export $(docker create alpine:3.20) | tar -C /tmp/mybundle/rootfs -xf -\ncd /tmp/mybundle && runc spec\n\n# Inspect the two-phase OCI lifecycle: create (paused at exec.fifo) -> start -> delete\nsudo runc create demo-ctr\nsudo runc state demo-ctr | jq '{id, status, pid, bundle}'\nsudo runc start demo-ctr\nsudo runc delete --force demo-ctr",
      "productionUseCase": "Security engineers evaluating CVEs like `CVE-2019-5736` or `CVE-2024-21626` (leaked file descriptors during `runc init`) trace the exact `nsexec` -> `pivot_root` -> `execve` sequence to verify whether leaked host `/proc/self/exe` or `/sys/fs/cgroup` FDs are closed with `O_CLOEXEC` before user code executes.",
      "pitfalls": [
        "Using `chroot` instead of `pivot_root` in custom container tools leaves the host root filesystem reachable via open directory file descriptors; `runc` relies on `pivot_root` + `umount2(MNT_DETACH)` specifically to eliminate that escape vector.",
        "Passing a non-existent or dynamically linked binary (e.g., glibc binary on Alpine musl) fails at the final `execve(2)` inside `runc start`, producing the cryptic `exec /app: no such file or directory` error because the dynamic linker (`/lib64/ld-linux-x86-64.so.2`) is missing inside the pivoted rootfs.",
        "Leaving `runc` unpatched on hosts exposes the kernel-boundary transition phase (`runc init`), which briefly runs with host privileges before dropping capabilities and invoking `execve`."
      ],
      "whenToUse": "Run `runc` directly on a staging host or inspect its debug logs (`--debug --log-format json`) when diagnosing OCI runtime spawn failures, `pivot_root` mount errors, or C-level namespace setup crashes.",
      "whenNotToUse": "Do not invoke `runc` directly to manage long-lived production services; `runc` does not manage image pulls, networking, logging, or restart policies—use `containerd` or `dockerd` above it.",
      "relatedTerms": [
        {
          "label": "containerd, containerd-shim & Daemonless Container Persistence",
          "href": "#docker-072",
          "relation": "Prerequisite"
        },
        {
          "label": "Seccomp System-Call Filtering Profiles",
          "href": "#docker-074",
          "relation": "Next"
        },
        {
          "label": "Troubleshooting Container Exit Codes",
          "href": "#docker-040",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 74,
      "id": "docker-074",
      "term": "Seccomp System-Call Filtering Profiles",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Every container shares the host's Linux kernel, which exposes over 350 system calls—many of them obscure, legacy, or historically rich in privilege-escalation bugs (`kexec_load`, `bpf`, `keyctl`, `io_uring_setup`). Seccomp (Secure Computing Mode) acts as a per-process kernel firewall at the syscall boundary: before the kernel executes any syscall from the container, a tiny compiled BPF filter checks the syscall number and arguments against an allowlist and immediately rejects forbidden calls with `EPERM` or terminates the process.",
      "underTheHood": "When `runc` initializes a container, it compiles the OCI `linux.seccomp` JSON profile into a classic Berkeley Packet Filter (`cBPF`) program and installs it into the kernel using `seccomp(SECCOMP_SET_MODE_FILTER, ...)` (which requires `PR_SET_NO_NEW_PRIVS` or `CAP_SYS_ADMIN`). Docker's built-in default profile uses a default-deny (`SCMP_ACT_ERRNO`) policy that blocks ~44 dangerous syscalls (including `mount`, `reboot`, `ptrace`, `unshare`, `clone` with `CLONE_NEWUSER`, and `keyctl`) while allowing standard application syscalls. Because seccomp filters are inherited across `fork(2)` and `execve(2)` and can never be removed or relaxed once installed, even a compromised process inside the container cannot bypass its syscall filter.",
      "exampleLabel": "Config",
      "example": "// minimal-seccomp.json: default-deny profile allowing only safe read/write/exit syscalls\n{\n  \"defaultAction\": \"SCMP_ACT_ERRNO\",\n  \"defaultErrnoRet\": 1,\n  \"architectures\": [\"SCMP_ARCH_X86_64\", \"SCMP_ARCH_AARCH64\"],\n  \"syscalls\": [\n    {\n      \"names\": [\"read\", \"write\", \"close\", \"fstat\", \"mmap\", \"brk\", \"rt_sigreturn\", \"exit_group\"],\n      \"action\": \"SCMP_ACT_ALLOW\"\n    }\n  ]\n}\n// Apply custom seccomp profile at runtime:\n// docker run --security-opt seccomp=./minimal-seccomp.json --security-opt no-new-privileges app:prod",
      "productionUseCase": "High-security fintech and multi-tenant SaaS platforms record the exact syscalls used by a Go or Rust microservice during integration tests (using eBPF `seccomp-profile` generators like `oci-seccomp-bpf-hook` or Inspektor Gadget) and ship a tailored allowlist seccomp profile that shrinks the reachable kernel attack surface by over 80%.",
      "pitfalls": [
        "Passing `--security-opt seccomp=unconfined` to fix a single blocked syscall (such as `ptrace` for a debugger or `io_uring`) disables the entire default syscall firewall instead of granting only the one needed syscall in a custom profile.",
        "Running a newer glibc container (e.g., Ubuntu 24.04) on an older Docker/runc host causes `clone3` or `faccessat2` syscalls to return `EPERM` instead of `ENOSYS`, breaking `pthread_create` unless the host's default seccomp profile is updated.",
        "Forgetting that seccomp inspects syscall numbers rather than dereferenced user-space memory pointers (to prevent TOCTOU races), so seccomp cannot filter by file path strings—pair it with AppArmor or SELinux for path-level MAC."
      ],
      "whenToUse": "Always keep Docker's default seccomp profile enabled at minimum, and generate custom least-privilege allowlist profiles for internet-facing parsers, untrusted plugin runners, and regulated workloads.",
      "whenNotToUse": "Do not hand-maintain massive custom seccomp allowlists for rapidly changing dynamic runtimes without automated CI syscall-recording tests, as a minor glibc or runtime upgrade introducing a new syscall will break production with `EPERM`.",
      "relatedTerms": [
        {
          "label": "Dropping Linux Kernel Capabilities",
          "href": "#docker-045",
          "relation": "Prerequisite"
        },
        {
          "label": "Blocking Privilege Escalation (no-new-privileges)",
          "href": "#docker-046",
          "relation": "Related"
        },
        {
          "label": "Mandatory Access Control: AppArmor & SELinux Container Labels",
          "href": "#docker-075",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 75,
      "id": "docker-075",
      "term": "Mandatory Access Control: AppArmor & SELinux Container Labels",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Standard Linux file permissions (DAC) trust UID 0 to read or write anything, and seccomp only filters syscall numbers without understanding file paths or object ownership. Mandatory Access Control (MAC) modules—AppArmor on Debian/Ubuntu and SELinux on RHEL/Fedora—enforce kernel-level rules on *what specific paths, sockets, and labels* a process may touch, even if that process is root. For containers, MAC is the defense-in-depth safety net that stops a container process from reading host `/proc/kcore`, remounting `/sys`, or escaping across volumes into another container's files.",
      "underTheHood": "Both AppArmor and SELinux hook into the Linux Security Modules (LSM) framework inside the kernel VFS and socket layers. Docker automatically loads and applies the `docker-default` AppArmor profile (written to `/proc/self/attr/apparmor/exec` by `runc`), which denies writes to sensitive `/proc/sysrq-trigger`, `/proc/kcore`, and `/sys` paths and blocks `mount` operations. On SELinux-enforcing hosts, `runc` assigns each container a `container_t` process type plus a unique random Multi-Category Security (MCS) label pair (e.g., `system_u:system_r:container_t:s0:c123,c456`); every file in the container's rootfs and `:z`/`:Z` bind mount is labeled with `container_file_t` and the matching MCS categories, so even if a container escapes its mount namespace, the kernel denies access to host files (`etc_t`, `var_t`) or other containers' files carrying different MCS categories.",
      "exampleLabel": "Docker CLI",
      "example": "# Verify the active AppArmor profile or SELinux MCS label on a running container\ndocker inspect -f 'AppArmor={{.AppArmorProfile}} | MountLabel={{.MountLabel}}' api-prod\n\n# On SELinux hosts, use :Z (private single-container MCS relabel) or :z (shared)\ndocker run -d --name db-prod \\\n  -v /srv/pgdata:/var/lib/postgresql/data:Z \\\n  postgres:16-alpine\n\n# Inspect SELinux context on the host volume directory and check AVC denials\nls -Zd /srv/pgdata\nsudo ausearch -m avc -ts recent 2>/dev/null | tail -n 5",
      "productionUseCase": "In multi-tenant Kubernetes and OpenShift clusters running on RHEL/CoreOS, SELinux MCS isolation ensures that a volume-mounting bug or container breakout in Tenant A's pod (`s0:c101,c204`) is blocked by the kernel from reading Tenant B's mounted volumes (`s0:c305,c812`) even if both containers run as UID 0.",
      "pitfalls": [
        "Appending `:Z` to a bind mount of a critical host directory like `/etc`, `/home`, or `/var/log` recursively relabels host system files to `container_file_t`, breaking host daemons and SSH logins immediately.",
        "Passing `--security-opt apparmor=unconfined` or `label=disable` removes kernel MAC protection for the entire container; use targeted custom profiles (`udica` for SELinux or `bane` for AppArmor) instead.",
        "Sharing a single host bind mount across two containers with `:Z` (uppercase, private MCS label) causes the second container's relabel to lock out the first container with `Permission denied`; use `:z` (lowercase) for shared volumes."
      ],
      "whenToUse": "Keep `docker-default` AppArmor or SELinux enforcing mode active on all production nodes, and use `:Z`/`:z` volume relabeling (or custom `udica` policies) whenever bind-mounting host storage on SELinux systems.",
      "whenNotToUse": "Never apply `:Z` or `:z` relabeling flags to system directories (`/`, `/etc`, `/usr`) or NFS mounts that do not support extended security attributes (`xattrs`).",
      "relatedTerms": [
        {
          "label": "Seccomp System-Call Filtering Profiles",
          "href": "#docker-074",
          "relation": "Prerequisite"
        },
        {
          "label": "User Namespaces (userns-remap) & Rootless Docker Execution",
          "href": "#docker-065",
          "relation": "Related"
        },
        {
          "label": "Alternative OCI Runtimes & Sandboxes (gVisor, Kata & Firecracker)",
          "href": "#docker-079",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 76,
      "id": "docker-076",
      "term": "Multi-Architecture Builds (linux/amd64 & linux/arm64 Manifest Lists)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "A compiled container image is CPU-architecture specific: an `x86_64` ELF binary will fail with `exec format error` on an Apple Silicon Mac or AWS Graviton ARM64 server. A multi-architecture image solves this by publishing a **Manifest List** (OCI Image Index) under a single tag like `myapp:v2.4`. Think of the manifest list as a smart routing directory: when a client pulls `myapp:v2.4`, `containerd` inspects the index, picks the child manifest matching its local `os/architecture` (such as `linux/arm64`), and downloads only those layers.",
      "underTheHood": "An OCI Image Index (`application/vnd.oci.image.index.v1+json`) or Docker Manifest List (`application/vnd.docker.distribution.manifest.list.v2+json`) is a JSON document listing child manifest descriptors, each annotated with a `platform` object (`os`, `architecture`, optional `variant` like `v8`, and `os.version`). BuildKit exposes automatic `TARGETPLATFORM`, `TARGETOS`, `TARGETARCH`, and `TARGETVARIANT` build args alongside `BUILDPLATFORM` so a single Dockerfile can produce both `linux/amd64` and `linux/arm64` images in one graph. Because Docker's classic local image store historically only held single-platform images (prior to the containerd image store integration), `docker buildx build --platform linux/amd64,linux/arm64 --push` pushes the per-arch manifests and parent index directly to a registry.",
      "exampleLabel": "Docker CLI",
      "example": "# Build and push a dual-architecture OCI Image Index in a single command\ndocker buildx build \\\n  --platform linux/amd64,linux/arm64 \\\n  --tag ghcr.io/acme/api:v2.4.0 \\\n  --push .\n\n# Inspect the published OCI Image Index and its per-architecture child digests\ndocker buildx imagetools inspect ghcr.io/acme/api:v2.4.0\n\n# Verify that a specific architecture resolves cleanly when pulled\ndocker pull --platform linux/arm64 ghcr.io/acme/api:v2.4.0",
      "productionUseCase": "Teams migrating production Kubernetes workloads to AWS Graviton (`linux/arm64`) for 20–30% better price-performance while developers use mixed Intel and Apple Silicon laptops publish unified multi-arch manifest lists so every environment pulls the exact same release tag without maintaining separate `-arm64` tag suffixes.",
      "pitfalls": [
        "Using `--load` with `--platform linux/amd64,linux/arm64` fails on classic `dockerd` without the containerd image store enabled because the legacy Docker Engine image store cannot hold multi-platform manifest lists locally.",
        "Pinning a base image `FROM alpine@sha256:<single-arch-digest>` instead of the multi-arch index digest forces every target platform build to inherit the wrong architecture's base layers.",
        "Hardcoding `amd64` URLs when downloading CLI binaries inside `RUN curl ...` breaks `linux/arm64` builds silently until runtime fails with `exec format error`; always interpolate `${TARGETARCH}`."
      ],
      "whenToUse": "Publish multi-arch OCI Image Indexes whenever your fleet spans `amd64` and `arm64` nodes (e.g., AWS Graviton, Apple Silicon devs, Raspberry Pi edge nodes) or when distributing public base images.",
      "whenNotToUse": "Skip multi-arch builds for internal workloads guaranteed to run exclusively on homogeneous `x86_64` clusters when CI build minutes and registry storage costs outweigh cross-architecture portability.",
      "relatedTerms": [
        {
          "label": "OCI Image Specification",
          "href": "#docker-070",
          "relation": "Prerequisite"
        },
        {
          "label": "Cross-Compilation vs. QEMU binfmt_misc Emulation in docker buildx",
          "href": "#docker-077",
          "relation": "Next"
        },
        {
          "label": "BuildKit Architecture & Parallel Build Graph Execution",
          "href": "#docker-050",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 77,
      "id": "docker-077",
      "term": "Cross-Compilation vs. QEMU binfmt_misc Emulation in docker buildx",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "There are two fundamentally different ways to build an `arm64` container image on an `amd64` CI runner: **QEMU user-mode emulation** or **native cross-compilation**. QEMU lets the host kernel transparently execute foreign-architecture binaries inside `RUN` instructions, which is effortless to set up but 5x to 20x slower for CPU-heavy compilers. Cross-compilation runs the compiler natively on the fast host CPU (`--platform=$BUILDPLATFORM`) and instructs it to emit target-architecture machine code (`GOARCH=$TARGETARCH`), turning 15-minute emulated builds into 20-second native builds.",
      "underTheHood": "QEMU emulation relies on Linux's `binfmt_misc` kernel feature (`/proc/sys/fs/binfmt_misc/`): when `tonistiigi/binfmt` registers handlers with the `F` (fix-binary) flag, the kernel inspects the ELF magic header of any executed binary, detects an `aarch64` header on an `x86_64` host, and transparently invokes `qemu-aarch64-static` to translate instructions user-space syscall by syscall. In contrast, BuildKit cross-compilation pins the builder stage with `FROM --platform=$BUILDPLATFORM golang:1.23`, so the Go compiler runs natively on the build host while passing `GOOS=$TARGETOS GOARCH=$TARGETARCH` to produce the foreign ELF binary, which is then `COPY --from=builder` into a target-architecture runtime stage (`FROM scratch` or `distroless`) with zero emulation.",
      "exampleLabel": "Config",
      "example": "# syntax=docker/dockerfile:1\n# Run compiler natively on the CI host ($BUILDPLATFORM) to avoid 10x QEMU slowdown\nFROM --platform=$BUILDPLATFORM golang:1.23-alpine AS builder\nARG TARGETOS\nARG TARGETARCH\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \\\n    go build -trimpath -ldflags=\"-s -w\" -o /out/server ./cmd/server\n\n# Final stage automatically inherits the target platform (linux/amd64 or linux/arm64)\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=builder /out/server /server\nENTRYPOINT [\"/server\"]",
      "productionUseCase": "A platform team building 40 Go and Rust microservices for both `amd64` and AWS Graviton `arm64` switched from QEMU emulation to `--platform=$BUILDPLATFORM` cross-compilation (and native ARM64 remote BuildKit nodes for C++/Node native-addon services), cutting CI build times from 18 minutes to under 90 seconds.",
      "pitfalls": [
        "Running `npm ci` with native C++ addons (`node-gyp`), Rust `cargo build`, or CMake under QEMU `binfmt_misc` emulation frequently triggers 10–20x slowdowns, CI timeouts, or subtle QEMU threading/futex crashes.",
        "Forgetting `FROM --platform=$BUILDPLATFORM` on the builder stage causes BuildKit to run the entire Go/Node toolchain under QEMU even when you pass `GOARCH=$TARGETARCH`.",
        "Enabling `CGO_ENABLED=1` with cross-compilation without installing the matching cross-C toolchain (`gcc-aarch64-linux-gnu`) fails at link time; for CGo/C++ workloads, prefer distributed native `amd64` + `arm64` Buildx builder nodes."
      ],
      "whenToUse": "Always use `--platform=$BUILDPLATFORM` cross-compilation for Go, Rust, and pure-JS/Java builds; reserve QEMU `binfmt_misc` only for lightweight shell/package-manager steps (`apk add`, `apt-get`) or quick local verification.",
      "whenNotToUse": "Do not use QEMU emulation for heavy C/C++, Rust, or native Node-API compilation in CI; attach a real native `arm64` Buildx node alongside your `amd64` node instead.",
      "relatedTerms": [
        {
          "label": "Multi-Architecture Builds (Manifest Lists)",
          "href": "#docker-076",
          "relation": "Prerequisite"
        },
        {
          "label": "Custom Buildx Builders & Bake Files",
          "href": "#docker-078",
          "relation": "Next"
        },
        {
          "label": "Build Tags & Cross-Compilation (GOOS/GOARCH)",
          "href": "golang.html#golang-057",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 78,
      "id": "docker-078",
      "term": "Custom Buildx Builders (docker-container Driver) & Bake Files (docker buildx bake)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "The default `docker` buildx driver shares the host daemon's embedded BuildKit instance, which limits advanced features like remote cache export, OCI tar outputs, and multi-node builds. Creating a custom builder with the `docker-container` (or `remote`/`kubernetes`) driver runs a dedicated, isolated BuildKit daemon that unlocks the full feature set and can even fan out `amd64` and `arm64` targets across separate native hosts. `docker buildx bake` then replaces brittle shell scripts with a declarative HCL or Compose build graph that builds, tags, caches, and pushes an entire matrix of targets concurrently.",
      "underTheHood": "When you run `docker buildx create --driver docker-container`, Buildx launches a `moby/buildkit` container with its own BuildKit worker, content store, and cache volume, communicating over Docker exec stdio or TLS/SSH for remote nodes. You can append a second physical ARM64 host to the same named builder (`docker buildx create --append --node arm64-node ssh://arm-builder`), and Buildx's scheduler automatically routes `linux/amd64` solves to the x86 node and `linux/arm64` solves to the ARM node before assembling the unified OCI Image Index. `docker buildx bake` parses `docker-bake.hcl` (HashiCorp Configuration Language), resolves target inheritance, variable interpolation, and matrix expansions, and submits all independent targets to BuildKit in parallel over a single gRPC session.",
      "exampleLabel": "Config",
      "example": "# docker-bake.hcl: declarative multi-service, multi-arch build matrix\nvariable \"TAG\" { default = \"dev\" }\nvariable \"REGISTRY\" { default = \"ghcr.io/acme\" }\n\ngroup \"default\" { targets = [\"api\", \"worker\"] }\n\ntarget \"_common\" {\n  platforms  = [\"linux/amd64\", \"linux/arm64\"]\n  cache-from = [\"type=registry,ref=${REGISTRY}/buildcache:main\"]\n  cache-to   = [\"type=registry,ref=${REGISTRY}/buildcache:main,mode=max\"]\n}\n\ntarget \"api\" {\n  inherits = [\"_common\"]\n  context  = \"./services/api\"\n  tags     = [\"${REGISTRY}/api:${TAG}\"]\n}\ntarget \"worker\" {\n  inherits = [\"_common\"]\n  context  = \"./services/worker\"\n  tags     = [\"${REGISTRY}/worker:${TAG}\"]\n}",
      "productionUseCase": "Monorepo CI pipelines use `docker buildx bake --push` backed by a `kubernetes` or `docker-container` builder with `mode=max` registry caching to build 12 microservices across `amd64` and `arm64` in parallel while sharing identical base-layer and dependency-stage caches across every PR.",
      "pitfalls": [
        "Building with a `docker-container` driver without `--push` or `--load` leaves the resulting image trapped inside the BuildKit container's internal cache, invisible to `docker images` on the host.",
        "Using `mode=min` (the default) for remote `cache-to` only exports layers of the final stage, causing multi-stage builder stages (`go build`, `npm ci`) to miss cache on every fresh CI runner; always specify `mode=max`.",
        "Forgetting to configure garbage collection (`--buildkitd-flags` or `buildkitd.toml`) on long-lived remote Buildx builders allows the BuildKit cache volume to silently fill the builder node's disk."
      ],
      "whenToUse": "Use a `docker-container`, `kubernetes`, or `remote` Buildx builder with `docker-bake.hcl` whenever you need multi-arch builds, `mode=max` remote CI caching, SBOM/provenance attestations, or declarative multi-target build matrices.",
      "whenNotToUse": "Avoid maintaining a complex `docker-bake.hcl` for a single simple Dockerfile built locally; a plain `docker build` or `compose.yaml` `build:` section is simpler and easier for newcomers to read.",
      "relatedTerms": [
        {
          "label": "BuildKit Architecture & Parallel Build Graph Execution",
          "href": "#docker-050",
          "relation": "Prerequisite"
        },
        {
          "label": "Cross-Compilation vs. QEMU binfmt_misc Emulation",
          "href": "#docker-077",
          "relation": "Related"
        },
        {
          "label": "Distributed CI Build Caching (Registry & GHA Backends)",
          "href": "#docker-087",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 79,
      "id": "docker-079",
      "term": "Alternative OCI Runtimes & Sandboxes (gVisor, Kata Containers & Firecracker)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Standard `runc` containers share the host Linux kernel directly, which is fast but risky when executing untrusted customer code, AI-generated scripts, or multi-tenant serverless functions. Because `containerd` speaks the standardized OCI Runtime Spec, you can swap `runc` for hardened sandbox runtimes without changing your Dockerfiles or images: **gVisor (`runsc`)** intercepts syscalls in a memory-safe Go user-space kernel, while **Kata Containers** and **Firecracker** wrap each container or pod inside a stripped-down hardware-virtualized microVM with its own private Linux kernel.",
      "underTheHood": "gVisor's `runsc` runtime replaces direct host kernel access with the **Sentry**—a Go user-space kernel that intercepts guest syscalls via `systrap` (fast seccomp/SIGSYS trap) or KVM, implements ~70% of Linux syscalls in user space, and delegates file I/O to a separate sandboxed **Gofer** process over 9P/LISAFS while running the Sentry itself under a tiny host seccomp filter. Kata Containers (`containerd-shim-kata-v2`) boots an ultra-minimal guest Linux kernel inside a lightweight VMM (Cloud Hypervisor, QEMU, or Firecracker) using hardware virtualization (`VT-x`/`AMD-V`) and `virtio-fs` for fast rootfs sharing. Firecracker (built in Rust for AWS Lambda and Fargate) strips legacy BIOS/PCI emulation down to a minimal virtio device model, booting isolated microVMs in ~125 ms with <5 MB of VMM memory overhead per VM.",
      "exampleLabel": "Docker CLI",
      "example": "# Register gVisor (runsc) in /etc/docker/daemon.json and run a sandboxed container\n# { \"runtimes\": { \"runsc\": { \"path\": \"/usr/bin/runsc\" } } }\ndocker run --rm --runtime=runsc alpine:3.20 uname -a\n\n# Compare kernel isolation: runsc reports gVisor's virtualized kernel, not host kernel\ndocker run --rm --runtime=runsc alpine:3.20 dmesg | head -n 5\n\n# Inspect configured OCI runtimes on the Docker daemon\ndocker info --format '{{json .Runtimes}}' | jq .",
      "productionUseCase": "Cloud serverless platforms (Google Cloud Run, GKE Sandbox, AWS Fargate, Fly.io) and AI code-execution sandboxes run untrusted user containers under gVisor or Firecracker microVMs so a zero-day Linux kernel exploit inside one tenant's container cannot compromise neighboring tenants or host cloud credentials.",
      "pitfalls": [
        "Expecting identical I/O and syscall latency from gVisor: syscall-heavy workloads (such as databases, `git` clones, or high-rate `stat`/`open` loops) incur noticeable Sentry/Gofer interception overhead compared to native `runc`.",
        "Deploying Kata Containers or Firecracker inside cloud VMs that do not expose nested hardware virtualization (`/dev/kvm` missing) fails to start; bare-metal instances or nested-virt enabled VMs are required.",
        "Assuming 100% Linux syscall compatibility in gVisor: niche syscalls (`io_uring`, raw `ebpf`, certain `netlink` flags) may be unimplemented and return `ENOSYS`."
      ],
      "whenToUse": "Use gVisor (`runsc`), Kata Containers, or Firecracker microVMs whenever running untrusted third-party code, multi-tenant SaaS plugins, CI jobs from external PRs, or AI agent code-execution environments.",
      "whenNotToUse": "Avoid sandboxed runtimes for trusted first-party, latency-sensitive databases or high-throughput packet processors where `runc` with non-root users, read-only rootfs, seccomp, and AppArmor already meets your threat model.",
      "relatedTerms": [
        {
          "label": "runc & Low-Level clone()/unshare()/pivot_root() Flow",
          "href": "#docker-073",
          "relation": "Prerequisite"
        },
        {
          "label": "Seccomp System-Call Filtering Profiles",
          "href": "#docker-074",
          "relation": "Related"
        },
        {
          "label": "Staff-Level Container Hardening & Incident War Stories",
          "href": "#docker-100",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 80,
      "id": "docker-080",
      "term": "Diagnosing DNS Timeouts, conntrack Races & MTU Packet Drops in Containers",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "The three most notorious container networking outages all look identical at the application layer—random 5-second timeouts or hanging TLS handshakes—yet stem from distinct kernel mechanics. **DNS timeouts** happen when UDP A and AAAA lookups race through the same NAT `conntrack` slot and one packet is dropped; **conntrack exhaustion** drops brand-new TCP/UDP flows when the host NAT state table fills up; and **MTU blackholes** occur when overlay encapsulation (VXLAN/Geneve/WireGuard) shrinks the real path MTU below 1500 bytes while ICMP `Fragmentation Needed` packets are blocked, letting tiny pings succeed while real TLS payloads hang forever.",
      "underTheHood": "In Linux netfilter prior to kernel 5.0 (and still under high UDP concurrency with parallel `getaddrinfo` lookups), glibc sends IPv4 `A` and IPv6 `AAAA` DNS queries simultaneously from the same ephemeral UDP source port; when both packets hit `SNAT`/`MASQUERADE` on different CPU cores, they race to insert into `nf_conntrack`, causing the loser to be dropped (`insert_failed`) and triggering a 5-second glibc resolver retry. Adding `options single-request-reopen` or `use-vc` (TCP DNS) in `/etc/resolv.conf` (or running a node-local DNS cache) eliminates the race. Meanwhile, overlay networks add 50 bytes of VXLAN header overhead: if the container's `eth0` MTU stays at 1500 while the underlay is 1500 (or 1450 in cloud VPCs), packets with the DF (Don't Fragment) bit set are silently dropped at the tunnel boundary unless the bridge/overlay MTU is lowered (e.g., 1400 or 1450).",
      "exampleLabel": "Runtime",
      "example": "# 1. Check host conntrack utilization and race-drop counters (insert_failed / drop)\ncat /proc/sys/net/netfilter/nf_conntrack_count /proc/sys/net/netfilter/nf_conntrack_max\nsudo conntrack -S\n\n# 2. Test path MTU blackhole from inside a container with Don't-Fragment (-M do)\n# 1472 payload + 28 IP/ICMP = 1500 bytes; lower until it succeeds (e.g., 1422 for 1450 MTU)\ndocker exec api-prod ping -c 3 -M do -s 1472 10.0.1.25\n\n# 3. Inspect container /etc/resolv.conf options and ndots amplification\ndocker exec api-prod cat /etc/resolv.conf",
      "productionUseCase": "When a microservice fleet experiences sporadic 5000ms latency spikes on external API calls, SREs check `conntrack -S` (`insert_failed > 0`), inspect `/etc/resolv.conf` for `ndots:5` search-domain multiplication (turning 1 DNS lookup into 8–10 UDP queries), and remediate by deploying NodeLocal DNSCache, setting `single-request-reopen`, and sizing `nf_conntrack_max`.",
      "pitfalls": [
        "Leaving `ndots:5` in container `/etc/resolv.conf` causes every external FQDN without a trailing dot (like `api.stripe.com`) to fire 4–8 futile search-domain UDP queries before resolving, multiplying conntrack pressure by 10x.",
        "Debugging MTU blackholes with plain `ping` (64-byte packets) gives a false green signal because small packets fit inside the encapsulated tunnel while 1500-byte TLS ServerHello certificates silently hang.",
        "Raising `nf_conntrack_max` without proportionally increasing the `nf_conntrack` hash table buckets (`hashsize`) degrades kernel NAT lookup performance from O(1) to long linked-list scans under load."
      ],
      "whenToUse": "Run `conntrack -S`, DF-bit `ping -M do -s`, and `/etc/resolv.conf` audits immediately whenever containerized services exhibit intermittent 5-second timeouts, hanging TLS handshakes, or cross-node packet stalls.",
      "whenNotToUse": "Do not blindly disable IPv6 or switch all DNS to TCP (`use-vc`) without testing upstream DNS server TCP connection limits; prefer fixing `ndots`, lowering overlay MTU, and deploying a node-local DNS cache first.",
      "relatedTerms": [
        {
          "label": "iptables / nftables NAT Masquerading & Hairpin Port Forwarding",
          "href": "#docker-064",
          "relation": "Prerequisite"
        },
        {
          "label": "Overlay Networks & Multi-Host Container Communication",
          "href": "#docker-030",
          "relation": "Related"
        },
        {
          "label": "DNS Resolution Hierarchy, Records & TTL Caching Trade-offs",
          "href": "system-design.html#system-design-009",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 81,
      "id": "docker-081",
      "term": "OCI Distribution Spec & Registry Chunked Blob Push/Pull Protocol",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Think of an OCI registry as a content-addressable HTTP object store split into two distinct planes: immutable binary blobs (layers and config JSONs) and mutable pointers (manifests and tags). Pushing an image is never a single giant tarball upload; it is a negotiated transaction where the client checks which layer digests already exist, streams only missing blobs in resumable chunks, and atomically publishes the manifest last so no reader ever sees a half-uploaded image.",
      "underTheHood": "The OCI Distribution Specification v1.1 standardizes REST endpoints under /v2/<name>/. On push, the client issues HEAD /v2/<name>/blobs/<digest> to skip existing layers (or cross-repository mounts via POST ?mount=<digest>&from=<repo>). Missing blobs start a session via POST /v2/<name>/blobs/uploads/ returning a 202 Accepted with a Location UUID, followed by PATCH requests with Content-Range headers and a final PUT ?digest=sha256:... that triggers server-side SHA256 verification. Only after all layer and config blobs are committed does the client PUT /v2/<name>/manifests/<tag>, while OCI 1.1 also defines GET /v2/<name>/referrers/<digest> to attach SBOMs and signatures without mutating the image digest.",
      "exampleLabel": "Docker CLI",
      "example": "# Authenticate and inspect an OCI registry manifest directly via curl\nTOKEN=$(curl -s \"https://auth.docker.io/token?service=registry.docker.io&scope=repository:library/alpine:pull\" | jq -r .token)\n\n# 1. Fetch the OCI Image Index / Manifest List with strict Accept headers\ncurl -sH \"Authorization: Bearer $TOKEN\" \\\n  -H \"Accept: application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json\" \\\n  https://registry-1.docker.io/v2/library/alpine/manifests/3.20 | jq '.manifests[0]'\n\n# 2. Check blob existence (HEAD returns 200 without downloading payload)\ncurl -sI -H \"Authorization: Bearer $TOKEN\" \\\n  https://registry-1.docker.io/v2/library/alpine/blobs/sha256:<layer-digest>\n\n# 3. Query OCI 1.1 referrers API for attached SBOMs/signatures\ncurl -sH \"Authorization: Bearer $TOKEN\" \\\n  https://ghcr.io/v2/org/service/referrers/sha256:<manifest-digest> | jq '.manifests'",
      "productionUseCase": "A platform team migrating 40 TB of container images between AWS ECR and Google Artifact Registry uses OCI cross-repository blob mounting and Skopeo copy pipelines rather than docker pull/push. Because Skopeo speaks the OCI Distribution API directly without unpacking layers to disk, the migration completes 6x faster and preserves original manifest digests and Cosign referrer signatures intact.",
      "pitfalls": [
        "Sending an outdated Accept header when querying /manifests/<tag> causes registries to synthesize a legacy Docker v2 schema 1 manifest on the fly, yielding a different SHA256 digest and breaking signature verification.",
        "Configuring aggressive load-balancer timeouts or non-sticky routing in front of a self-hosted registry breaks multi-PATCH chunked uploads because upload session state is often scoped to a single registry backend instance.",
        "Running garbage collection on a self-hosted OCI registry while active pushes are in flight can delete unreferenced blobs uploaded before their final manifest PUT if the registry is not placed in read-only mode or protected by a GC grace window."
      ],
      "whenToUse": "Use direct OCI Distribution API tooling (oras, crane, skopeo) whenever you need zero-daemon image promotion, registry-to-registry replication, or storing non-container artifacts like Helm charts, Wasm modules, and SBOMs alongside images.",
      "whenNotToUse": "Do not hand-roll raw HTTP chunked upload scripts in CI when crane, skopeo, or oras already handle OAuth2 bearer token challenges, HTTP 307 S3/GCS presigned blob redirects, and retry backoff reliably.",
      "relatedTerms": [
        {
          "label": "OCI Image Specification (Manifests, Config JSON & Layer Tar+Gzip)",
          "href": "#docker-070",
          "relation": "Prerequisite"
        },
        {
          "label": "Registry Pull-Through Caches, Mirrors & Avoiding Docker Hub Rate Limits",
          "href": "#docker-082",
          "relation": "Next"
        },
        {
          "label": "Git as a Content-Addressable Merkle DAG Filesystem",
          "href": "git.html#git-061",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 82,
      "id": "docker-082",
      "term": "Registry Pull-Through Caches, Mirrors & Avoiding Docker Hub Rate Limits",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Every node in a fleet pulling public base images directly from Docker Hub is both a reliability hazard and a NAT-gateway rate-limit magnet. A pull-through cache sits inside your private network (or VPC) as a transparent local proxy: the first pull fetches and caches the immutable blobs from upstream, and the next 500 nodes pull at local LAN speeds with zero upstream quota consumption.",
      "underTheHood": "When containerd or dockerd is configured with a registry mirror (via /etc/containerd/certs.d/docker.io/hosts.toml or daemon.json registry-mirrors), pull requests route first to the mirror endpoint. On a cache miss, the mirror authenticates upstream using a single service account, streams the manifest and blobs to the client while persisting them to local object storage (S3/GCS), and records a manifest TTL. On subsequent pulls, the mirror serves blobs directly from regional storage and issues lightweight HEAD requests (which do not count against Docker Hub pull limits) or serves cached digests offline when upstream is degraded.",
      "exampleLabel": "Config",
      "example": "# /etc/containerd/certs.d/docker.io/hosts.toml\n# Configure containerd to route docker.io pulls through a private VPC mirror\nserver = \"https://registry-1.docker.io\"\n\n[host.\"https://mirror.internal.corp/v2/dockerhub\"]\n  # Allow pulling layers and resolving tags through the mirror\n  capabilities = [\"pull\", \"resolve\"]\n  # Skip fallback to public internet in air-gapped clusters if desired\n  override_path = true\n\n# Alternative: AWS ECR Pull-Through Cache prefix in Dockerfiles\n# FROM 123456789012.dkr.ecr.us-east-1.amazonaws.com/docker-hub/library/node:22-alpine@sha256:...\n# First pull caches upstream; subsequent cluster scale-outs stay inside VPC",
      "productionUseCase": "During a Black Friday autoscaling surge, 120 Kubernetes nodes behind a single NAT Gateway simultaneously launch pods referencing public Docker Hub images and immediately hit HTTP 429 Too Many Requests. Deploying a regional Harbor/ECR pull-through cache eliminates the 429 outage, cuts NAT Gateway egress charges by 90%, and slashes image pull p99 from 28 seconds to 2.1 seconds.",
      "pitfalls": [
        "Assuming a pull-through cache protects you from upstream mutable tag deletion: if a mirror expires its tag metadata and upstream deletes or force-pushes a tag, new pulls will fail unless you mirror by immutable digest or replicate into a curated internal repo.",
        "Forgetting that Docker Engine's registry-mirrors setting only mirrors Docker Hub (docker.io) by default, leaving pulls from ghcr.io, quay.io, and registry.k8s.io hitting the public internet unless explicitly configured in containerd hosts.toml.",
        "Running a pull-through cache without upstream authentication credentials still subjects cache misses to anonymous IP rate limits, causing cold-cache storms after cache eviction."
      ],
      "whenToUse": "Always deploy a VPC-local pull-through cache (ECR Pull-Through Cache, Artifact Registry Remote Repo, or Harbor proxy cache) for any production cluster or CI farm with more than a handful of nodes.",
      "whenNotToUse": "Do not rely solely on a pass-through cache when strict compliance requires vetting and freezing third-party base images before developers can consume them; use an explicit curated replication/promotion pipeline instead.",
      "relatedTerms": [
        {
          "label": "OCI Distribution Spec & Registry Chunked Blob Push/Pull Protocol",
          "href": "#docker-081",
          "relation": "Prerequisite"
        },
        {
          "label": "Pulling, Pushing & Authenticating with Container Registries",
          "href": "#docker-017",
          "relation": "Related"
        },
        {
          "label": "Content Delivery Networks (CDN: Push vs. Pull & Edge Caching)",
          "href": "system-design.html#system-design-017",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 83,
      "id": "docker-083",
      "term": "Automated Image Vulnerability Scanning (Trivy, Grype & Docker Scout)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "A container image is a frozen bundle of OS packages and language dependencies that quietly ages into a security liability the day after it is built. Automated vulnerability scanners unpack image layers without executing the container, inventory every installed package version, and cross-reference them against continuously updated CVE advisories so broken dependencies are caught in CI and monitored in production.",
      "underTheHood": "Scanners like Trivy, Grype, and Docker Scout parse the OCI manifest and walk each compressed tar layer in order, respecting overlay2 whiteout (.wh.*) files so deleted packages are not falsely reported. They extract OS package databases (/var/lib/dpkg/status, /lib/apk/db/installed, /var/lib/rpm/rpmdb.sqlite) alongside application lockfiles and Go/Rust compiled binary build-info sections (debug/buildinfo). Extracted package-version tuples (PURLs) are matched against normalized vulnerability databases (NVD, Alpine SecDB, Debian Security Tracker, OSV, GHSA) using ecosystem-specific version comparators, then filtered by severity and fix availability.",
      "exampleLabel": "Docker CLI",
      "example": "# Scan a freshly built image in CI, failing only on fixable HIGH/CRITICAL CVEs\ntrivy image \\\n  --severity HIGH,CRITICAL \\\n  --ignore-unfixed \\\n  --exit-code 1 \\\n  --format table \\\n  --scanners vuln,secret \\\n  ghcr.io/acme/payments-api:sha-9f4c2a1\n\n# Export SARIF report for GitHub Security tab code-scanning alerts\ntrivy image --format sarif --output trivy-results.sarif \\\n  ghcr.io/acme/payments-api:sha-9f4c2a1\n\n# Compare against Docker Scout for base-image upgrade recommendations\ndocker scout recommendations ghcr.io/acme/payments-api:sha-9f4c2a1",
      "productionUseCase": "A fintech CI pipeline runs Trivy on every pull request with --ignore-unfixed --severity CRITICAL to block merges introducing known-exploitable OpenSSL or glibc flaws, while a nightly registry-side continuous scanner re-evaluates already-deployed production digests against newly published zero-day CVEs and pages owners within 30 minutes of disclosure.",
      "pitfalls": [
        "Scanning only at build time creates a dangerous blind spot because an image with zero CVEs on Monday can inherit a critical zero-day CVE on Wednesday without a single line of code changing.",
        "Blocking CI merges on unfixable or low-severity CVEs triggers alert fatigue and pushes developers to disable the scanner or add blanket ignore rules that hide real vulnerabilities.",
        "Using full-OS base images (ubuntu:24.04) instead of distroless/alpine floods scan reports with hundreds of CVEs in unused utilities like perl, curl, or apt that your application never invokes."
      ],
      "whenToUse": "Run fast vulnerability scanning in both CI build gates (for immediate developer feedback) and continuously inside your container registry or cluster admission pipeline (to catch newly disclosed CVEs in running workloads).",
      "whenNotToUse": "Do not treat raw CVE counts as a direct measure of runtime exploitability without layering in reachability analysis, VEX statements, and minimal base images to eliminate noise.",
      "relatedTerms": [
        {
          "label": "Minimal Base Images Compared: Debian-Slim vs. Alpine (musl) vs. Distroless vs. Scratch",
          "href": "#docker-042",
          "relation": "Prerequisite"
        },
        {
          "label": "Distinguishing Exploitable CVEs (VEX) & Base-Image Patching Pipelines",
          "href": "#docker-084",
          "relation": "Next"
        },
        {
          "label": "Secret Scanning, Pre-Receive Push Protection & Credential Helper Security",
          "href": "git.html#git-093",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 84,
      "id": "docker-084",
      "term": "Distinguishing Exploitable CVEs (VEX) & Base-Image Patching Pipelines",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Knowing a CVE exists inside an image is only half the battle; most reported CVEs either sit in dead code paths or cannot be triggered under your runtime configuration. Vulnerability Exploitability eXchange (VEX) documents let security teams formally declare why a specific CVE is not_affected in an image, while automated base-image patching pipelines continuously rebuild and re-roll fleets when genuinely exploitable OS flaws land.",
      "underTheHood": "VEX (standardized via OpenVEX, CycloneDX VEX, and CSAF) encodes machine-readable statements linking a product PURL/image digest, a CVE ID, a status (not_affected, affected, fixed, under_investigation), and a mandatory justification such as vulnerable_code_not_in_execute_path or inline_mitigations_already_exist. Scanners like Trivy (--vex) and Grype consume VEX documents to suppress verified false positives with an audit trail. For actionable OS-layer CVEs, automated patching combines Renovate/Dependabot digest bumps with in-place binary patching tools like Project Copacetic (copa), which uses BuildKit to mount the vulnerable image, apply only the patched OS packages as a thin new layer, and emit a remediated image without needing the original source repo.",
      "exampleLabel": "Config",
      "example": "# openvex.json: Machine-readable VEX attestation suppressing a non-reachable CVE\n{\n  \"@context\": \"https://openvex.dev/ns/v0.2.0\",\n  \"@id\": \"https://acme.corp/vex/payments-2026-01\",\n  \"author\": \"security-platform@acme.corp\",\n  \"statements\": [\n    {\n      \"vulnerability\": { \"name\": \"CVE-2024-12345\" },\n      \"products\": [{ \"@id\": \"pkg:oci/payments@sha256:9f4c2a1...\" }],\n      \"status\": \"not_affected\",\n      \"justification\": \"vulnerable_code_not_in_execute_path\",\n      \"impact_statement\": \"Service disables HTTP/2 Cleartext (h2c) listener\"\n    }\n  ]\n}\n# Apply VEX in CI: trivy image --vex openvex.json ghcr.io/acme/payments@sha256:9f4c2a1...",
      "productionUseCase": "When a critical zlib CVE drops across 400 microservices, a platform team cannot wait weeks for every product squad to manually bump Dockerfiles. Their golden-base-image pipeline publishes a patched distroless digest within 15 minutes, Renovate opens auto-merging PRs for active services, and Copacetic patches legacy vendor images on the fly while OpenVEX documents suppress non-exploitable CVEs for compliance auditors.",
      "pitfalls": [
        "Writing blanket .trivyignore entries without expiration dates or VEX justifications creates permanent security blind spots that outlive the original architecture and fail SOC 2 or FedRAMP audits.",
        "Using in-place layer patching (Copacetic) as a permanent substitute for source rebuilds leaves application-level dependencies (npm/Go modules) unpatched and can cause subtle drift from the declared Dockerfile.",
        "Triggering fleet-wide automated base-image rebuilds simultaneously across hundreds of repos without staged canary rollouts can amplify a subtle glibc or CA-certificate regression into an org-wide outage."
      ],
      "whenToUse": "Adopt OpenVEX attestations when you operate regulated workloads or high-noise scanners where triaged false positives must be auditable, and automate golden base-image rebuilds whenever you manage more than 10 container repositories.",
      "whenNotToUse": "Do not invest in complex VEX authoring workflows for CVEs that can be eliminated in two minutes by upgrading a base image or switching to a distroless image—always prefer fixing over justifying.",
      "relatedTerms": [
        {
          "label": "Automated Image Vulnerability Scanning (Trivy, Grype & Docker Scout)",
          "href": "#docker-083",
          "relation": "Prerequisite"
        },
        {
          "label": "Generating Software Bills of Materials (SBOM: SPDX & CycloneDX)",
          "href": "#docker-085",
          "relation": "Next"
        },
        {
          "label": "Zero-Downtime Deployments (Rolling, Blue/Green, Canary & Feature Flags)",
          "href": "system-design.html#system-design-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 85,
      "id": "docker-085",
      "term": "Generating Software Bills of Materials (SBOM: SPDX & CycloneDX)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "An SBOM is the nutrition label and ingredient manifest for a container image: a machine-readable graph of every OS library, language package, license, and transitive dependency baked inside. Instead of scrambling to grep 300 repositories during the next Log4Shell-style incident, you query your centralized SBOM index in seconds to find every affected digest running in production.",
      "underTheHood": "BuildKit natively generates SBOM attestations at build time (--sbom=true) by running a sandboxed Syft scanner directly over the build graph before final layer squashing, capturing both build-stage and runtime dependencies. The resulting document is formatted in either SPDX (Linux Foundation ISO/IEC 59620 standard, strong on licensing and file-level provenance) or CycloneDX (OWASP standard, optimized for dependency graphs, PURLs, and VEX security integration). BuildKit attaches the SBOM as an in-toto attestation manifest linked inside the OCI Image Index or via the OCI 1.1 Referrers API so it travels atomically with the image digest.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Build, push, and attach an OCI SBOM attestation directly via Buildx\ndocker buildx build \\\n  --platform linux/amd64,linux/arm64 \\\n  --sbom=true \\\n  --provenance=mode=max \\\n  --push -t ghcr.io/acme/billing:sha-4d8e1b2 .\n\n# 2. Generate a standalone CycloneDX JSON SBOM for an existing image with Syft\nsyft ghcr.io/acme/billing:sha-4d8e1b2 \\\n  -o cyclonedx-json=billing-sbom.cdx.json\n\n# 3. Scan the archived SBOM offline later without re-pulling the image\ngrype sbom:./billing-sbom.cdx.json --fail-on high\n\n# 4. Inspect attached BuildKit SBOM attestation from the registry\ndocker buildx imagetools inspect ghcr.io/acme/billing:sha-4d8e1b2 --format '{{json .SBOM}}'",
      "productionUseCase": "An enterprise SaaS vendor selling to healthcare and government customers attaches BuildKit SPDX SBOMs to every release image and ingests them into Dependency-Track. When a critical vulnerability is announced in an obscure transitive npm or Go package, security engineers query Dependency-Track and produce an exact blast-radius inventory across 1,200 container images in under 10 seconds.",
      "pitfalls": [
        "Generating an SBOM only by scanning the final distroless or static-binary image can miss C/C++ libraries statically linked at compile time unless you capture build-time SBOMs via BuildKit or compiler metadata.",
        "Pushing BuildKit SBOM attestations to legacy registries that do not understand OCI Image Indexes or unknown/unknown attestation platforms can break older deployment tools that expect a single flat manifest.",
        "Generating SBOMs and dumping them as ephemeral CI build artifacts without ingesting them into a searchable store or attaching them to the OCI registry makes them useless during an active incident."
      ],
      "whenToUse": "Enable --sbom=true in Buildx CI pipelines for all production services to decouple vulnerability scanning from image pulling, satisfy enterprise compliance (EO 14028, EU CRA), and enable instant zero-day blast-radius queries.",
      "whenNotToUse": "Do not generate multi-megabyte full-file-hash SPDX SBOMs on local developer inner-loop builds where they add unnecessary build latency and nobody consumes the output.",
      "relatedTerms": [
        {
          "label": "Automated Image Vulnerability Scanning (Trivy, Grype & Docker Scout)",
          "href": "#docker-083",
          "relation": "Prerequisite"
        },
        {
          "label": "SLSA Build Provenance Attestations & Cryptographic Image Signing (Cosign)",
          "href": "#docker-086",
          "relation": "Next"
        },
        {
          "label": "Managing Database Migrations, Lockfiles & Generated Code in Git",
          "href": "git.html#git-097",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 86,
      "id": "docker-086",
      "term": "SLSA Build Provenance Attestations & Cryptographic Image Signing (Cosign)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "A container image digest proves what bytes you are running, but not who built them or from which Git commit. Cryptographic signing with Sigstore Cosign and SLSA provenance attestations act like a tamper-proof notarized receipt: your cluster can cryptographically prove that an image was compiled by your trusted CI workflow from a specific signed Git commit, rather than pushed by a compromised developer laptop.",
      "underTheHood": "Traditional signing required managing long-lived private keys that were frequently leaked or rotated poorly. Sigstore keyless signing eliminates static keys: the CI runner (e.g., GitHub Actions) requests a short-lived OIDC JWT asserting its exact repo, workflow ref, and commit SHA, sends it with an ephemeral ECDSA public key to Fulcio (a certificate authority), and receives a 10-minute X.509 signing certificate. Cosign signs the image digest (never a mutable tag) and in-toto SLSA v1.0 provenance predicate, records the signature and certificate in the Rekor append-only Merkle transparency log for timestamp verification after cert expiry, and pushes the signature artifact to the OCI registry.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Keyless-sign an immutable image digest in GitHub Actions (uses OIDC + Fulcio + Rekor)\ncosign sign --yes \\\n  ghcr.io/acme/checkout@sha256:7a9b3c4d5e6f...\n\n# 2. Attach and sign a SLSA v1.0 provenance attestation predicate\ncosign attest --yes \\\n  --predicate provenance.slsa.json \\\n  --type slsaprovenance1 \\\n  ghcr.io/acme/checkout@sha256:7a9b3c4d5e6f...\n\n# 3. Verify image signature strictly matches expected CI workflow & OIDC issuer\ncosign verify \\\n  --certificate-identity-regexp \"^https://github.com/acme/checkout/.github/workflows/release.yml@refs/tags/v.*\" \\\n  --certificate-oidc-issuer \"https://token.actions.githubusercontent.com\" \\\n  ghcr.io/acme/checkout@sha256:7a9b3c4d5e6f...",
      "productionUseCase": "A cloud payments provider enforces SLSA Level 3 provenance across all production namespaces using Kyverno. Even if an attacker steals registry push credentials and overwrites an image tag, the cluster admission controller rejects the deployment immediately because the digest lacks a Rekor-logged Cosign signature issued to the official GitHub Actions release workflow.",
      "pitfalls": [
        "Signing a mutable tag (app:v1.2) instead of the resolved @sha256:... digest creates a Time-of-Check to Time-of-Use (TOCTOU) race where an attacker can swap the tag between build and signing.",
        "Verifying only that an image has a valid Cosign signature without constraining --certificate-identity and --certificate-oidc-issuer allows anyone with a public GitHub account to sign a malicious image and pass verification.",
        "Forgetting that public Sigstore Rekor logs are globally readable: signing internal private image names with public Rekor leaks repository names and workflow paths unless you run a private Sigstore instance or use key-based KMS signing."
      ],
      "whenToUse": "Use Cosign keyless signing and SLSA provenance attestations on every production build pipeline to close supply-chain tampering vectors between Git, CI, and container registries.",
      "whenNotToUse": "Do not use the public Sigstore Fulcio/Rekor infrastructure if your organization's threat model prohibits leaking internal image names or email identities to a public transparency log; deploy private Sigstore or AWS KMS / GCP KMS keys instead.",
      "relatedTerms": [
        {
          "label": "Generating Software Bills of Materials (SBOM: SPDX & CycloneDX)",
          "href": "#docker-085",
          "relation": "Prerequisite"
        },
        {
          "label": "Admission Controllers & Policy-as-Code Gates (OPA Gatekeeper / Kyverno)",
          "href": "#docker-099",
          "relation": "Next"
        },
        {
          "label": "Cryptographic Commit & Tag Signing (SSH Keys, GPG & Sigstore Gitsign)",
          "href": "git.html#git-090",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 87,
      "id": "docker-087",
      "term": "Distributed CI Build Caching (Registry Cache & GitHub Actions Cache Backends)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Ephemeral CI runners start every job with a blank disk, throwing away Docker's local layer cache and forcing full 10-minute dependency rebuilds on every commit. Distributed BuildKit cache backends externalize those cached layers and intermediate build stages into a container registry, GitHub Actions Cache, or S3 bucket so any stateless runner in the fleet can warm its build graph in seconds.",
      "underTheHood": "BuildKit represents every Dockerfile as a Low-Level Builder (LLB) DAG where each vertex has a content-based cache key derived from inputs, commands, and parent digests. With --cache-from and --cache-to, BuildKit exports this DAG metadata and layer blobs to an external backend: type=registry stores cache layers as a dedicated OCI manifest in your registry; type=gha uses the GitHub Actions Cache HTTP API; type=s3 writes blobs directly to object storage. Crucially, mode=min exports only layers present in the final runtime image, whereas mode=max exports all intermediate builder-stage layers (including compilers and package caches), which is essential for multi-stage Dockerfiles.",
      "exampleLabel": "Docker CLI",
      "example": "# Multi-stage CI build using Registry Cache with mode=max & zstd compression\ndocker buildx build \\\n  --builder ci-container-builder \\\n  --platform linux/amd64 \\\n  --cache-from type=registry,ref=ghcr.io/acme/api:buildcache \\\n  --cache-to type=registry,ref=ghcr.io/acme/api:buildcache,mode=max,compression=zstd,oci-mediatypes=true \\\n  --push \\\n  -t ghcr.io/acme/api:sha-8b1e9c2 .\n\n# Alternative for GitHub Actions (fast intra-region cache, 10 GB repo cap)\ndocker buildx build \\\n  --cache-from type=gha,scope=api-main \\\n  --cache-to type=gha,scope=api-main,mode=max \\\n  -t ghcr.io/acme/api:pr-412 .",
      "productionUseCase": "A monorepo running 1,500 daily GitHub Actions builds saw Rust and Node.js multi-stage Docker builds averaging 14 minutes on ephemeral runners. Switching to Buildx with --cache-to type=registry,mode=max and dedicated per-branch cache scopes dropped median CI build duration to 1 minute 40 seconds while keeping pull requests isolated from polluting the main branch cache.",
      "pitfalls": [
        "Using the default mode=min (or inline cache) on multi-stage Dockerfiles fails to cache the builder stage entirely, causing npm ci, cargo build, or go build to re-run from scratch on every CI job.",
        "Overwriting a single shared buildcache tag from feature branches causes cache thrashing where experimental dependency edits evict the main branch cache for every other developer.",
        "Enabling mode=max with type=gha on large monorepos quickly exhausts GitHub's 10 GB per-repository cache limit, triggering constant LRU evictions that make builds slower than using type=registry or type=s3."
      ],
      "whenToUse": "Always configure remote BuildKit cache backends (type=registry or type=s3 with mode=max) on ephemeral CI runners for any multi-stage image that takes longer than 60 seconds to build.",
      "whenNotToUse": "Avoid remote registry caching when the network transfer time to upload/download multi-gigabyte cache layers exceeds the time to rebuild locally on persistent stateful CI runners with attached NVMe volumes.",
      "relatedTerms": [
        {
          "label": "BuildKit Architecture & Parallel Build Graph Execution",
          "href": "#docker-050",
          "relation": "Prerequisite"
        },
        {
          "label": "Custom Buildx Builders (docker-container Driver) & Bake Files (docker buildx bake)",
          "href": "#docker-078",
          "relation": "Related"
        },
        {
          "label": "High-Availability Git Hosting, Geo-Mirrors & CI Cache Mirrors",
          "href": "git.html#git-098",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 88,
      "id": "docker-088",
      "term": "CI Container Builds: Docker-in-Docker (DinD) vs. Docker-outside-of-Docker vs. Kaniko/BuildKit",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Building a container image from inside a containerized CI runner creates a chicken-and-egg dilemma: how do you build containers without handing the CI job root access to the host node? You have three distinct architectures—mounting the host socket (DooD), running a nested privileged daemon (DinD), or using daemonless/rootless builders (rootless BuildKit, Kaniko)—each trading build speed and compatibility against blast radius.",
      "underTheHood": "Docker-outside-of-Docker (DooD) bind-mounts /var/run/docker.sock into the CI pod, which grants instant host cache reuse but gives any untrusted PR script full root control over the host node and sibling jobs. Docker-in-Docker (DinD) runs a nested dockerd sidecar with privileged: true so it can create cgroups and overlay2 mounts inside the pod—isolating the host daemon's state while still risking container escape via the privileged flag. Rootless BuildKit (moby/buildkit:rootless) uses Linux user namespaces and fuse-overlayfs (or kernel 5.11+ unprivileged overlayfs) to build OCI images without privileged mode, while Kaniko unpacks base layers in userspace and snapshots filesystem diffs without any daemon or namespaces at all.",
      "exampleLabel": "Config",
      "example": "# Kubernetes CI Pod running rootless BuildKit (no privileged: true, no docker.sock)\napiVersion: v1\nkind: Pod\nmetadata:\n  name: ci-buildkit-rootless\nspec:\n  containers:\n    - name: buildkit\n      image: moby/buildkit:v0.16.0-rootless\n      args: [\"--oci-worker-no-process-sandbox\"] # When seccomp blocks nested clone()\n      securityContext:\n        runAsUser: 1000\n        runAsGroup: 1000\n        allowPrivilegeEscalation: false\n      command: [\"buildctl-daemonless.sh\"]\n      # Run: buildctl build --frontend dockerfile.v0 --output type=image,name=...,push=true",
      "productionUseCase": "A multi-tenant SaaS engineering org running GitLab Runners on EKS migrated away from DooD after a red-team exercise showed a compromised npm postinstall script could mount the host root filesystem via /var/run/docker.sock and steal node IAM credentials. Adopting a dedicated fleet of rootless BuildKit pods with remote registry caching eliminated privileged containers while preserving full Dockerfile BuildKit features like --mount=type=cache and --mount=type=secret.",
      "pitfalls": [
        "Using Docker-outside-of-Docker (DooD) on shared Kubernetes CI nodes allows any build job to inspect environment variables, secrets, and filesystems of every other pod scheduled on that node.",
        "Running Kaniko on huge images with thousands of small files (like node_modules) suffers severe userspace filesystem snapshotting overhead and lacks full support for advanced BuildKit syntax such as --mount=type=cache.",
        "Assuming rootless BuildKit works out of the box under strict default seccomp and AppArmor profiles without configuring either user-namespace delegation or --oci-worker-no-process-sandbox."
      ],
      "whenToUse": "Default to rootless BuildKit (or managed remote BuildKit pools) for Kubernetes-based CI because it delivers full BuildKit speed, caching, and secret mounts without requiring privileged pods or host socket exposure.",
      "whenNotToUse": "Avoid DinD and DooD on multi-tenant or untrusted-PR CI clusters; only use DinD inside ephemeral, single-tenant microVMs (like GitHub-hosted runners or Firecracker VMs) where the VM boundary contains the privileged daemon.",
      "relatedTerms": [
        {
          "label": "The /var/run/docker.sock Root-Equivalence Hazard & Safer Proxies",
          "href": "#docker-057",
          "relation": "Prerequisite"
        },
        {
          "label": "Distributed CI Build Caching (Registry Cache & GitHub Actions Cache Backends)",
          "href": "#docker-087",
          "relation": "Related"
        },
        {
          "label": "User Namespaces (userns-remap) & Rootless Docker Execution",
          "href": "#docker-065",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 89,
      "id": "docker-089",
      "term": "Lazy Image Pulling & Startup Acceleration (eStargz & AWS SOCI)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Traditional container startup is bottlenecked by downloading and decompressing 100% of an image's layers before PID 1 can even execute, even though typical services read less than 6% of their files during boot. Lazy pulling turns image layers into remote on-demand filesystems: the container starts in milliseconds while individual files are fetched over HTTP Range requests only when the application actually opens them.",
      "underTheHood": "Standard gzip tarballs cannot be randomly sought because decompression depends on every preceding byte. eStargz (extended Seekable tar.gz) repacks layers into independently compressed chunks with a footer Table of Contents (TOC) JSON so the stargz-snapshotter FUSE filesystem in containerd can fetch exact byte ranges via HTTP Range requests, optionally prefetching hot startup files listed in a landmark manifest. AWS SOCI (Seekable OCI) avoids modifying or re-digesting the original image at all: it generates an external zstd/gzip checkpoint index stored as an OCI 1.1 referrer artifact alongside the standard image, letting the soci-snapshotter mount layers lazily while preserving original image signatures.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Build an eStargz-formatted image using Buildx (modifies layer compression format)\ndocker buildx build \\\n  --output type=image,name=ghcr.io/acme/ml-inference:v2,push=true,compression=estargz,oci-mediatypes=true,force-compression=true .\n\n# 2. Alternatively, generate a non-invasive AWS SOCI index without altering image digests\nsoci create --min-layer-size 10485760 \\\n  123456789012.dkr.ecr.us-east-1.amazonaws.com/ml-inference:v2\n\n# 3. Push the SOCI index as an OCI referrer artifact alongside the original image\nsoci push 123456789012.dkr.ecr.us-east-1.amazonaws.com/ml-inference:v2\n\n# Result: containerd with soci-snapshotter starts the 4.5 GB PyTorch container in ~4s instead of ~75s",
      "productionUseCase": "An AI inference platform serving 6 GB CUDA and Python container images on AWS Fargate and EKS struggled with 90-second autoscaling cold starts during traffic spikes. Generating AWS SOCI indexes in CI cut container boot latency to 11 seconds without touching Dockerfiles or invalidating existing Cosign image signatures.",
      "pitfalls": [
        "Expecting eStargz or SOCI to eliminate total I/O: if your application scans the entire filesystem or imports hundreds of Python packages spread across layers at boot, thousands of small HTTP Range round-trips can actually be slower than a sequential pull.",
        "Using eStargz without realizing it re-compresses layers and changes the image SHA256 digest, which breaks workflows that require preserving upstream vendor image digests and signatures (where SOCI is superior).",
        "Relying on lazy pulling over high-latency or unreliable registry links causes runtime I/O stalls or SIGBUS errors mid-request when an uncached shared library is paged in for the first time."
      ],
      "whenToUse": "Use SOCI or eStargz for large (>500 MB) ML, JVM, or Python images that scale rapidly on cold nodes (serverless containers, spot-instance autoscaling) where download-and-extract dominates startup time.",
      "whenNotToUse": "Do not add lazy-pulling snapshotter complexity for small (<100 MB) static Go/Rust distroless images where standard parallel layer pulls already finish in under two seconds.",
      "relatedTerms": [
        {
          "label": "containerd, containerd-shim & Daemonless Container Persistence",
          "href": "#docker-072",
          "relation": "Prerequisite"
        },
        {
          "label": "Horizontal Pod/Container Autoscaling & Cold-Start Image Pull Bottlenecks",
          "href": "#docker-097",
          "relation": "Next"
        },
        {
          "label": "Capacity Planning, Auto-Scaling Lag & Cost-Performance Architecture",
          "href": "system-design.html#system-design-100",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 90,
      "id": "docker-090",
      "term": "Immutable Release Tagging (Git Commit SHA vs. SemVer Tag Promotion)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Mutable tags like :latest, :prod, or even :v1.4 are pointers that can silently move beneath a running cluster, leaving Node A running yesterday's code and Node B running today's code under the exact same label. Immutable release tagging builds an artifact once, identifies it permanently by its Git commit SHA and OCI SHA256 digest, and promotes that exact digest across staging and production without ever rebuilding.",
      "underTheHood": "In an immutable promotion pipeline, CI compiles the image once on merge to main, tags it with the full or short Git SHA (e.g., sha-9f4c2a1), and captures the registry-returned immutable digest (@sha256:...). Promoting to staging or production never runs docker build again; instead, it either updates a GitOps manifest to reference the exact @sha256:... digest or uses an OCI registry alias command (crane tag) to attach a SemVer tag (v2.3.1) to the already-verified digest. Registries like ECR and Artifact Registry also support tag-immutability policies that return HTTP 400 if any client attempts to overwrite an existing tag.",
      "exampleLabel": "Docker CLI",
      "example": "# 1. Build once in CI and capture the immutable OCI digest\nGIT_SHA=$(git rev-parse --short=12 HEAD)\ndocker buildx build --push \\\n  --iidfile /tmp/iid.txt \\\n  --metadata-file /tmp/meta.json \\\n  -t ghcr.io/acme/orders:sha-${GIT_SHA} .\n\nDIGEST=$(jq -r '.\"containerimage.digest\"' /tmp/meta.json)\nIMMUTABLE_REF=\"ghcr.io/acme/orders:sha-${GIT_SHA}@${DIGEST}\"\n\n# 2. Promote the EXACT tested bytes to SemVer release without rebuilding\ncrane tag \"ghcr.io/acme/orders@${DIGEST}\" v2.4.0\n\n# 3. Deploy by pinned digest in GitOps manifests (zero tag-mutation drift)\necho \"image: ${IMMUTABLE_REF}\"",
      "productionUseCase": "After an incident where rebuilding an image for production pulled a newly broken minor npm dependency that was not present in staging, a fintech team enforces ECR Tag Immutability and digest-pinned GitOps manifests. Every production pod traces deterministically back to the exact Git commit SHA, CI run, SBOM, and staging test suite that validated those exact bytes.",
      "pitfalls": [
        "Rebuilding the Dockerfile separately for dev, staging, and prod (e.g., baking environment variables via ARG into the image) destroys build-once-deploy-many guarantees and introduces unverified dependency drift between environments.",
        "Deploying with a Git SHA tag alone without enforcing registry-level tag immutability still permits a malicious actor or misconfigured CI re-run to overwrite that tag unless manifests pin the @sha256:... digest.",
        "Creating floating major/minor convenience tags (:v2, :stable) without documenting that production clusters must never deploy them leads teams to accidentally couple autoscaling events to unannounced upstream updates."
      ],
      "whenToUse": "Always build once, tag with the Git commit SHA, enable registry tag immutability, and deploy by @sha256:... digest (or immutable SHA tag) for every production workload.",
      "whenNotToUse": "Mutable convenience tags (:v2, :main) are acceptable only for developer documentation, local sandbox tooling, or base-image consumption pipelines that resolve and pin the underlying digest via Renovate.",
      "relatedTerms": [
        {
          "label": "Tagging Strategies & Pinning Base Images by Immutable SHA256 Digest",
          "href": "#docker-037",
          "relation": "Prerequisite"
        },
        {
          "label": "Release Branching, Hotfix Backporting & Tag Immutability Hygiene",
          "href": "git.html#git-060",
          "relation": "Cross-Track"
        },
        {
          "label": "Conventional Commits & Automated Changelog / SemVer Tooling",
          "href": "git.html#git-054",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 91,
      "id": "docker-091",
      "term": "From Docker Compose to Production Orchestration (Why Orchestrators Exist)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Docker Compose excels at declaring a multi-container stack on a single host, but it has no concept of what happens when that host dies at 3 AM, runs out of RAM, or needs a zero-downtime rolling deploy across three availability zones. Production orchestrators (Kubernetes, ECS, Nomad) replace single-host imperative commands with a distributed control plane that continuously schedules, heals, scales, and networks containers across a fleet of machines.",
      "underTheHood": "Docker Compose is a client-side CLI that translates compose.yaml into imperative Docker Engine API calls against one dockerd socket; once compose up finishes, nothing monitors cluster-wide state if the VM crashes. An orchestrator introduces a consensus-backed state store (such as etcd in Kubernetes), a scheduler that bin-packs workloads across nodes based on CPU/memory/affinity constraints, node agents (kubelet) that enforce local container state via CRI/containerd, and distributed controllers that detect node heartbeats timing out and reschedule evicted replicas onto healthy hosts automatically.",
      "exampleLabel": "Architecture",
      "example": "# Architectural Evolution: Single-Host Compose vs. Multi-Node Orchestrator\n# -----------------------------------------------------------------------\n# Docker Compose (Single Host)\n#   compose.yaml -> dockerd (1 VM) -> [api, worker, redis]\n#   Failure mode: VM dies = 100% outage; deploy = brief downtime or manual blue/green\n#\n# Production Orchestrator (Kubernetes / ECS / Nomad)\n#   Declarative Spec -> Control Plane (API Server + etcd + Scheduler + Controllers)\n#                         |--> Node A (AZ-1): kubelet -> containerd -> [api-1, worker-1]\n#                         |--> Node B (AZ-2): kubelet -> containerd -> [api-2, worker-2]\n#                         |--> Node C (AZ-3): kubelet -> containerd -> [api-3]\n#   Self-healing: Node A lost -> Controller reschedules api-1 onto Node C automatically",
      "productionUseCase": "A fast-growing startup ran its core API on a single large EC2 instance with Docker Compose until an AWS hardware retirement rebooted the host during peak traffic, causing a 14-minute outage. Moving to managed ECS/EKS across three availability zones gave them automated node replacement, rolling deployments, and horizontal autoscaling without manual SSH intervention.",
      "pitfalls": [
        "Jumping straight to self-managed Kubernetes for a 2-engineer team with three low-traffic services creates massive operational overhead compared to managed ECS Fargate, Cloud Run, or Nomad.",
        "Attempting to stretch Docker Compose into a multi-host production platform with fragile SSH/Ansible wrapper scripts inevitably re-invents a brittle, poorly tested orchestrator without consensus or automated failover.",
        "Assuming an orchestrator automatically makes stateful databases highly available: rescheduling a database container onto another node still fails unless storage volumes are replicated or externalized to a managed database."
      ],
      "whenToUse": "Adopt a container orchestrator (Kubernetes, AWS ECS, Nomad, or Cloud Run) when you need multi-AZ high availability, zero-downtime rolling deploys, automated failure recovery, or horizontal autoscaling across multiple hosts.",
      "whenNotToUse": "Stick with Docker Compose (or a single-host systemd + container setup) for local development environments, internal CI test harnesses, or tiny non-critical edge appliances where multi-node HA is unnecessary.",
      "relatedTerms": [
        {
          "label": "Docker Compose Fundamentals (compose.yaml Services, Networks & Volumes)",
          "href": "#docker-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Orchestration Core Model: Pods, Sidecars & Shared Namespace Co-Location",
          "href": "#docker-092",
          "relation": "Next"
        },
        {
          "label": "Distributed Coordination Services (etcd / ZooKeeper) & Lease Mechanics",
          "href": "system-design.html#system-design-085",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 92,
      "id": "docker-092",
      "term": "Orchestration Core Model: Pods, Sidecars & Shared Namespace Co-Location",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Rather than cramming an application server, TLS proxy, and log forwarder into a single bloated container managed by supervisord, orchestrators introduce the Pod: a tightly coupled group of containers scheduled onto the same host that share a single network identity and local storage. This lets each container stay focused on one process while communicating with its helper sidecars over 127.0.0.1 with near-zero latency.",
      "underTheHood": "When kubelet launches a Pod, it first creates a minimal infra container (the pause container) whose sole job is to hold open the Pod's Linux Network (netns), IPC, and UTS namespaces and reap zombies if PID namespace sharing is enabled. Every application and sidecar container in the Pod is then spawned by containerd/runc joining that pause container's network namespace—so they share one IP address, port space, and loopback interface—while keeping separate Mount (mnt) namespaces (rootfs) and separate cgroups for independent CPU/memory limits. Native Sidecar Containers (initContainers with restartPolicy: Always in Kubernetes 1.29+) start before app containers and terminate cleanly after app containers exit.",
      "exampleLabel": "Config",
      "example": "# Pod with a Native Sidecar (Envoy mTLS proxy) sharing localhost & volume\napiVersion: v1\nkind: Pod\nmetadata: { name: checkout-api }\nspec:\n  initContainers:\n    - name: envoy-sidecar\n      image: envoyproxy/envoy:v1.31-latest\n      restartPolicy: Always        # Native sidecar: starts first, stops last\n      ports: [{ containerPort: 8443 }]\n      volumeMounts: [{ name: certs, mountPath: /etc/envoy/certs, readOnly: true }]\n  containers:\n    - name: app\n      image: ghcr.io/acme/checkout@sha256:7a9b3c4d...\n      env: [{ name: UPSTREAM_PROXY, value: \"http://127.0.0.1:15001\" }] # Shared netns\n  volumes: [{ name: certs, emptyDir: { medium: Memory } }]",
      "productionUseCase": "A security team mandates mutual TLS (mTLS) and OpenTelemetry trace forwarding across 80 polyglot services written in Go, Node.js, and Python. Instead of maintaining three language-specific TLS rotation libraries, they inject an Envoy sidecar and OTel collector into every Pod so all services offload mTLS and telemetry over localhost uniformly.",
      "pitfalls": [
        "Co-locating two independent services (such as an API server and a Redis cache) in the same Pod prevents them from scaling independently and turns a restart or OOM in one into a disruption for the other.",
        "Running legacy sidecars as regular containers alongside short-lived batch Jobs leaves the Job stuck in Running forever because the sidecar never exits after the main container completes; use native sidecars (initContainers with restartPolicy: Always).",
        "Forgetting that containers in a Pod share one port space causes bind-address collisions if two containers both try to listen on port 8080 or expose Prometheus metrics on 9090."
      ],
      "whenToUse": "Use multi-container Pods with sidecars for tightly coupled cross-cutting helpers that must share fate, localhost networking, or local volumes with the main app (service mesh proxies, secret-fetching agents, log tailers).",
      "whenNotToUse": "Do not bundle loosely coupled microservices or stateful datastores into the same Pod when they have different scaling curves, release cadences, or failure domains.",
      "relatedTerms": [
        {
          "label": "PID, Mount (mnt), UTS & IPC Namespaces Deep Dive",
          "href": "#docker-062",
          "relation": "Prerequisite"
        },
        {
          "label": "Cluster Service Discovery, Virtual IPs & Ingress Reverse-Proxy Routing",
          "href": "#docker-093",
          "relation": "Next"
        },
        {
          "label": "Service Discovery & Service Mesh (Sidecar Proxies vs. Proxyless)",
          "href": "system-design.html#system-design-059",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 93,
      "id": "docker-093",
      "term": "Cluster Service Discovery, Virtual IPs & Ingress Reverse-Proxy Routing",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Because orchestrated containers are ephemeral and get a brand-new IP every time they restart or reschedule, hardcoding container IPs breaks within minutes. Clusters solve this with two abstraction layers: internal Services give a dynamic set of healthy pods a stable DNS name and Virtual IP (VIP) for east-west traffic, while an Ingress or Gateway reverse proxy terminates TLS and routes external north-south HTTP traffic by hostname and path.",
      "underTheHood": "When a Service selects pods via label selectors, the control plane continuously maintains EndpointSlices containing only pod IPs whose readiness probes pass. CoreDNS serves A/AAAA and SRV records mapping <service>.<ns>.svc.cluster.local to the Service's stable ClusterIP. On every node, kube-proxy (or eBPF dataplanes like Cilium) programs iptables, IPVS, or eBPF socket-LB maps to DNAT traffic destined for that Virtual IP directly to a healthy backend pod IP. For external traffic, an Ingress Controller (Envoy, NGINX, HAProxy) watches Ingress/HTTPRoute CRDs and EndpointSlices directly, routing L7 HTTP/gRPC requests straight to pod IPs without an extra kube-proxy hop.",
      "exampleLabel": "Config",
      "example": "# Stable internal Virtual IP (Service) + external L7 Gateway HTTPRoute\napiVersion: v1\nkind: Service\nmetadata: { name: payments-svc }\nspec:\n  selector: { app: payments }     # Dynamically tracks Ready pods only\n  ports: [{ port: 80, targetPort: 8080 }]\n---\napiVersion: gateway.networking.k8s.io/v1\nkind: HTTPRoute\nmetadata: { name: payments-route }\nspec:\n  parentRefs: [{ name: prod-gateway }]\n  hostnames: [\"api.acme.corp\"]\n  rules: [{ matches: [{ path: { type: PathPrefix, value: \"/v1/payments\" } }], backendRefs: [{ name: payments-svc, port: 80 }] }]",
      "productionUseCase": "During a rolling deployment of a gRPC payments service, standard L4 ClusterIP load balancing pinned all long-lived HTTP/2 connections to old pods until they drained, starving newly scaled pods of traffic. Switching internal service-to-service routing to an L7 Gateway/Envoy proxy (or headless Service with client-side gRPC round-robin) balanced individual RPC streams evenly across all new replicas immediately.",
      "pitfalls": [
        "Using L4 Virtual IP load balancing (default ClusterIP) for persistent gRPC or HTTP/2 connections pins all multiplexed requests onto the single pod that accepted the TCP handshake, causing severe load skew during autoscaling.",
        "Relying on legacy kube-proxy iptables mode in clusters with thousands of Services creates O(N) linear rule-traversal latency on every new packet; migrate to IPVS or eBPF (Cilium) dataplanes at scale.",
        "Neglecting DNS ndots:5 search-path behavior in Linux /etc/resolv.conf causes every external hostname lookup (like api.stripe.com) to fire up to four wasted internal cluster DNS queries before resolving externally."
      ],
      "whenToUse": "Use ClusterIP Services + CoreDNS for standard internal east-west traffic, Headless Services (clusterIP: None) for stateful clusters or client-side gRPC load balancing, and Gateway API / Ingress controllers for L7 TLS termination and path/host routing.",
      "whenNotToUse": "Do not expose internal microservices directly via public cloud LoadBalancer Services per app—this wastes cloud IPs, fragments TLS/WAF policy, and increases attack surface compared to a shared Ingress/Gateway.",
      "relatedTerms": [
        {
          "label": "Network Namespaces (netns), Virtual Ethernet (veth) Pairs & Linux Bridge",
          "href": "#docker-063",
          "relation": "Prerequisite"
        },
        {
          "label": "Declarative Reconciliation Loops, Rolling Updates & Automated Rollbacks",
          "href": "#docker-094",
          "relation": "Next"
        },
        {
          "label": "API Gateway (Routing, Auth Offload & Protocol Translation)",
          "href": "system-design.html#system-design-016",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 94,
      "id": "docker-094",
      "term": "Declarative Reconciliation Loops, Rolling Updates & Automated Rollbacks",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Imperative deployment scripts say 'run step 1, then step 2' and leave your fleet half-broken if step 2 fails midway. Orchestrators operate like a thermostat using a continuous reconciliation loop: you declare the desired state (6 healthy replicas of digest B), and level-triggered controllers constantly observe actual state and converge it step-by-step via rolling updates, halting or rolling back automatically if new replicas fail readiness.",
      "underTheHood": "Controllers watch the API server via informer caches and enqueue work on any drift between spec (desired state) and status (observed state). During a Deployment rolling update, the Deployment controller creates a new ReplicaSet for the updated Pod template and incrementally scales it up while scaling the old ReplicaSet down, governed strictly by maxSurge (extra pods allowed above desired count) and maxUnavailable (minimum pods kept Ready). If a new pod fails its readinessProbe or enters CrashLoopBackOff, the controller pauses progression at maxUnavailable—preserving the remaining healthy old replicas—until progressDeadlineSeconds expires or a progressive delivery controller (Argo Rollouts/Flagger) triggers an automated rollback based on Prometheus error-rate SLIs.",
      "exampleLabel": "Config",
      "example": "# Zero-downtime RollingUpdate Deployment with strict surge/availability bounds\napiVersion: apps/v1\nkind: Deployment\nmetadata: { name: catalog-api }\nspec:\n  replicas: 6\n  revisionHistoryLimit: 5           # Retain last 5 ReplicaSets for instant rollback\n  progressDeadlineSeconds: 300      # Mark rollout Failed if stuck > 5m\n  strategy:\n    type: RollingUpdate\n    rollingUpdate:\n      maxSurge: 25%                 # Bring up 2 new pods before terminating old ones\n      maxUnavailable: 0             # Never drop below 6 Ready pods during deploy\n  template:\n    spec:\n      terminationGracePeriodSeconds: 45 # Match app SIGTERM drain budget",
      "productionUseCase": "A bad feature flag config pushed to production caused new checkout pods to panic on boot and fail readiness checks. Because the Deployment enforced maxUnavailable: 0 and Argo Rollouts monitored 5xx rates during the 10% canary step, the reconciliation loop halted the rollout immediately and rolled back to the prior ReplicaSet in 25 seconds with zero customer-facing downtime.",
      "pitfalls": [
        "Removing a pod from Service endpoints happens asynchronously in parallel with sending SIGTERM; without a short preStop sleep (5-10s), kube-proxy/Ingress still routes in-flight requests to a terminating pod, causing 502 spikes during every rolling deploy.",
        "Setting maxUnavailable: 0 alongside a PodDisruptionBudget or tight node capacity without cluster autoscaling headroom can deadlock a rollout if the scheduler has no free room to place the surge pod.",
        "Assuming Kubernetes Deployment controllers automatically roll back on HTTP 500 runtime errors: built-in rolling updates only check pod readiness, so you need progressive delivery (Argo Rollouts/Flagger) or CI smoke checks to roll back on application-level regressions."
      ],
      "whenToUse": "Always use declarative rolling updates with maxUnavailable: 0 for stateless APIs, and layer automated canary metric analysis (Argo Rollouts or Flagger) for high-impact revenue-critical services.",
      "whenNotToUse": "Do not use default rolling updates for breaking database schema changes or single-writer stateful processes that cannot tolerate two incompatible versions running concurrently; use expand-and-contract migrations or Recreate strategy with maintenance windows.",
      "relatedTerms": [
        {
          "label": "PID 1 Signal Handling, SIGTERM Traps & Graceful Shutdown",
          "href": "#docker-048",
          "relation": "Prerequisite"
        },
        {
          "label": "Liveness vs. Readiness vs. Startup Probes in Orchestrated Clusters",
          "href": "#docker-095",
          "relation": "Next"
        },
        {
          "label": "Graceful Shutdown, Load-Balancer Deregistration & Connection Draining",
          "href": "system-design.html#system-design-057",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 95,
      "id": "docker-095",
      "term": "Liveness vs. Readiness vs. Startup Probes in Orchestrated Clusters",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "A running process is not necessarily a healthy one, and a temporarily overloaded process should not always be killed. Orchestrators split health into three distinct questions: Startup asks 'have you finished slow initialization yet?', Readiness asks 'can you safely receive user traffic right now?', and Liveness asks 'are you permanently deadlocked and in need of a hard restart?'",
      "underTheHood": "The node agent (kubelet) executes probes locally on configured periodSeconds via HTTP GET, TCP socket connect, gRPC health check, or exec command. While a startupProbe is configured, kubelet disables both liveness and readiness checks until startup succeeds—preventing slow JVM or cache-warming boots from being killed prematurely. Once started, a failing readinessProbe removes the pod's IP from Service EndpointSlices (halting new traffic without killing the process), whereas a failing livenessProbe exceeding failureThreshold triggers kubelet to send SIGTERM and restart the container (incrementing CrashLoopBackOff delays).",
      "exampleLabel": "Config",
      "example": "# Production probe trio separating slow boot, traffic gating, and deadlock recovery\nstartupProbe:\n  httpGet: { path: /healthz/startup, port: 8080 }\n  failureThreshold: 30        # Allow up to 30 * 5s = 150s for slow warm-up\n  periodSeconds: 5\nreadinessProbe:\n  httpGet: { path: /healthz/ready, port: 8080 }\n  periodSeconds: 5\n  failureThreshold: 2         # Pull out of load balancer after 10s of failure\n  timeoutSeconds: 2\nlivenessProbe:\n  httpGet: { path: /healthz/live, port: 8080 }\n  periodSeconds: 10\n  failureThreshold: 3         # Restart only if process event-loop/threads deadlock\n  timeoutSeconds: 2",
      "productionUseCase": "An e-commerce API suffered a cascading outage when a 20-second primary database failover caused every pod's livenessProbe (which ran SELECT 1 against Postgres) to fail simultaneously. Every pod restarted in unison, triggering a massive cold-start storm when Postgres recovered; moving the DB check strictly to readinessProbe and keeping livenessProbe purely process-local prevented future cascades.",
      "pitfalls": [
        "Checking external dependencies (databases, Redis, downstream APIs) inside a livenessProbe turns a brief downstream hiccup into a self-inflicted fleet-wide restart storm.",
        "Using exec probes (e.g., shelling out to curl or python) every few seconds creates heavy fork/exec CPU spikes and can leave zombie processes or fail silently under memory pressure; prefer lightweight HTTP or gRPC probes.",
        "Setting livenessProbe initialDelaySeconds too tight without a startupProbe causes slow-starting services to enter an infinite kill loop during traffic spikes when CPU contention slows boot time."
      ],
      "whenToUse": "Always define a readinessProbe for every networked service to guarantee zero-downtime deploys, add a startupProbe for workloads taking >10 seconds to initialize, and keep livenessProbe strictly scoped to unrecoverable internal deadlocks.",
      "whenNotToUse": "Do not configure a livenessProbe if your process already crashes cleanly on fatal errors and has no deadlock failure mode, or if restarting the pod causes expensive state rebuilds that make transient stalls worse.",
      "relatedTerms": [
        {
          "label": "Container HEALTHCHECK Directives & Failure Threshold Tuning",
          "href": "#docker-047",
          "relation": "Prerequisite"
        },
        {
          "label": "Liveness, Readiness & Startup Health Probes",
          "href": "system-design.html#system-design-056",
          "relation": "Cross-Track"
        },
        {
          "label": "Liveness, Readiness & Startup Health Check Endpoints",
          "href": "nodejs-patterns.html#nodejs-patterns-098",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 96,
      "id": "docker-096",
      "term": "Resource Requests vs. Limits, QoS Classes & Right-Sizing Workloads",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Resource requests are what the scheduler reserves to guarantee your container a seat on a node; resource limits are the hard cgroup ceiling enforced by the Linux kernel at runtime. Because CPU is compressible (exceeding it causes throttling) while memory is incompressible (exceeding it triggers an instant OOM Kill), setting requests and limits poorly causes either severe p99 latency spikes or surprise pod evictions.",
      "underTheHood": "The scheduler sums container requests (never limits) to decide whether a pod fits on a node. At runtime, containerd translates CPU requests into cgroups v2 cpu.weight (proportional shares under contention) and CPU limits into cpu.max (CFS quota/period, e.g., 100ms per 100ms), while memory limits map to memory.max (triggering OOM Kill Exit 137). Kubernetes assigns each Pod a Quality of Service (QoS) class that sets its Linux oom_score_adj: Guaranteed (requests == limits for all containers, lowest kill priority), Burstable (requests < limits), and BestEffort (no requests or limits set, first to be evicted under node memory pressure).",
      "exampleLabel": "Config",
      "example": "# Production sizing: Memory Guaranteed (request == limit), CPU unthrottled or generous\nresources:\n  requests:\n    cpu: \"500m\"          # Guarantees 0.5 vCPU share for scheduling & HPA baseline\n    memory: \"512Mi\"      # Scheduler reserves 512Mi; avoids memory overcommit\n  limits:\n    memory: \"512Mi\"      # Equal to request -> prevents surprise node OOM evictions\n    # Note: Many staff teams omit CPU limits on latency-sensitive Go/Node APIs\n    # to prevent Linux CFS 100ms quota throttling on short bursty traffic\n    # while keeping CPU requests accurate for fair cgroup cpu.weight sharing.",
      "productionUseCase": "A Go microservice fleet experienced mysterious 150ms p99 latency spikes despite average CPU utilization sitting at 18%. Profiling revealed cgroup nr_throttled counters spiking every 100ms CFS period because a tight 200m CPU limit starved brief GC and JSON-parsing bursts; removing the arbitrary CPU limit while setting accurate CPU requests and matching memory requests to limits cut p99 latency by 65%.",
      "pitfalls": [
        "Setting low CPU limits on multi-threaded runtimes (Go, JVM, Node.js worker threads) causes premature Linux CFS throttling when all threads consume the 100ms quota in the first 15ms and stall for the remaining 85ms.",
        "Overcommitting memory (memory request << memory limit) lets the scheduler pack too many Burstable pods onto a node; when several burst simultaneously, the node kernel OOM-kills healthy containers even below their own limits.",
        "Forgetting to align runtime memory budgets (Go GOMEMLIMIT, Node.js --max-old-space-size, JVM -XX:MaxRAMPercentage) to ~80% of the cgroup memory limit causes the runtime GC to wait too long and get killed with Exit 137."
      ],
      "whenToUse": "Always set memory requests equal to memory limits for predictable production workloads, set realistic CPU requests based on p95 steady-state load (using VPA recommendations), and use Guaranteed QoS for stateful or critical control-plane pods.",
      "whenNotToUse": "Avoid tight CPU limits on latency-sensitive services running on dedicated or trusted nodes where spare node CPU can safely absorb short bursts; only enforce strict CPU limits on untrusted multi-tenant workloads or noisy batch jobs.",
      "relatedTerms": [
        {
          "label": "Control Groups (cgroups v2): Memory, CPU, I/O & PIDs Controllers",
          "href": "#docker-066",
          "relation": "Prerequisite"
        },
        {
          "label": "Container-Aware GOMAXPROCS & Linux CFS CPU Throttling",
          "href": "golang.html#golang-081",
          "relation": "Cross-Track"
        },
        {
          "label": "V8 Heap Sizing (--max-old-space-size) Inside Containers",
          "href": "nodejs-patterns.html#nodejs-patterns-075",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 97,
      "id": "docker-097",
      "term": "Horizontal Pod/Container Autoscaling & Cold-Start Image Pull Bottlenecks",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Horizontal autoscaling promises elastic capacity, but adding replicas is never instantaneous—it is a serial chain of metric lag, node provisioning, container image pulling, and application warm-up. If a 2 GB image takes 90 seconds to pull onto a fresh node during a flash-sale spike, your existing pods will melt from overload long before the new replicas ever become Ready.",
      "underTheHood": "The Horizontal Pod Autoscaler (HPA) control loop queries metrics-server or custom Prometheus/KEDA adapters every 15 seconds and computes desiredReplicas = ceil(currentReplicas * (currentMetric / targetMetric)). When desiredReplicas exceeds cluster capacity, pending pods trigger a node provisioner (Karpenter or Cluster Autoscaler) to launch a fresh VM, boot kubelet, pull the container image over the network, decompress layers onto overlay2, and wait for startupProbe/readinessProbe. Stabilization windows (stabilizationWindowSeconds) prevent flapping by dampening scale-down decisions after transient dips.",
      "exampleLabel": "Config",
      "example": "# HPA v2 with aggressive scale-up and conservative scale-down stabilization\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata: { name: storefront-api-hpa }\nspec:\n  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: storefront-api }\n  minReplicas: 4\n  maxReplicas: 40\n  metrics:\n    - type: Resource\n      resource: { name: cpu, target: { type: Utilization, averageUtilization: 60 } }\n  behavior:\n    scaleUp:\n      stabilizationWindowSeconds: 0       # React immediately to traffic surges\n      policies: [{ type: Percent, value: 100, periodSeconds: 30 }]\n    scaleDown: { stabilizationWindowSeconds: 300 } # Wait 5m before removing pods",
      "productionUseCase": "A ticketing platform faced 503 errors at the start of every concert drop because HPA scaled on CPU at 80% utilization while 1.4 GB Node.js images took 70 seconds to pull onto newly provisioned nodes. Trimming the image to 140 MB via multi-stage builds, lowering the HPA target to 55%, pre-warming nodes with low-priority pause-pod headroom, and switching to Karpenter dropped total scale-out latency from 2.5 minutes to 18 seconds.",
      "pitfalls": [
        "Scaling strictly on CPU utilization for I/O-bound services (like API gateways or queue consumers) fails to trigger scale-out when connection pools or event loops saturate at only 25% CPU; scale on request concurrency, queue depth (KEDA), or event-loop lag instead.",
        "Setting an HPA target too high (85-90% CPU) leaves zero headroom to absorb traffic during the 60-120 second node-provision and image-pull window.",
        "Using imagePullPolicy: Always on large images forces a registry manifest round-trip (and risks failure during registry outages) on every scale-out event even when the immutable digest is already cached on the node."
      ],
      "whenToUse": "Use HPA (or KEDA for event/queue-driven workloads) paired with lean distroless images, regional pull-through caches, and Karpenter/over-provisioned headroom pods for bursty stateless workloads.",
      "whenNotToUse": "Do not rely purely on reactive autoscaling for predictable, instantaneous 10x traffic cliffs (like scheduled marketing pushes or market opens); pre-scale via scheduled scaling or maintain warm buffer capacity.",
      "relatedTerms": [
        {
          "label": "Lazy Image Pulling & Startup Acceleration (eStargz & AWS SOCI)",
          "href": "#docker-089",
          "relation": "Prerequisite"
        },
        {
          "label": "Resource Requests vs. Limits, QoS Classes & Right-Sizing Workloads",
          "href": "#docker-096",
          "relation": "Related"
        },
        {
          "label": "Capacity Planning, Auto-Scaling Lag & Cost-Performance Architecture",
          "href": "system-design.html#system-design-100",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 98,
      "id": "docker-098",
      "term": "Ephemeral Disk Exhaustion, EmptyDir Evictions & Node Pressure",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Every container shares its host node's root disk for writable overlay2 layers, container stdout/stderr JSON logs, and EmptyDir scratch volumes. When a single misbehaving container writes gigabytes of temporary files or runaway debug logs without an ephemeral-storage limit, it fills the host disk, triggers DiskPressure, and causes kubelet to evict innocent neighbor pods across the entire node.",
      "underTheHood": "Unlike memory, Linux cgroups do not strictly hard-cap overlay2 writable layer usage on every filesystem without project quotas (xfs pquota). Instead, kubelet periodically polls disk usage across container writable layers, /var/log/pods logs, and EmptyDir volumes. If a pod exceeds its declared resources.limits.ephemeral-storage (or an EmptyDir sizeLimit), kubelet evicts that specific pod immediately. If no limits are set and node available disk drops below evictionHard (typically nodefs.available < 10% or imagefs.available < 15%), kubelet taints the node with DiskPressure, runs image/container garbage collection, and evicts pods to reclaim disk.",
      "exampleLabel": "Config",
      "example": "# Protect nodes from noisy-neighbor disk exhaustion with explicit caps\nspec:\n  containers:\n    - name: media-transcoder\n      image: ghcr.io/acme/transcoder@sha256:3c9a1f...\n      resources:\n        requests: { ephemeral-storage: \"1Gi\" }\n        limits: { ephemeral-storage: \"2Gi\" } # Kubelet evicts ONLY this pod if exceeded\n      volumeMounts:\n        - { name: scratch, mountPath: /tmp }\n  volumes:\n    - name: scratch\n      emptyDir:\n        sizeLimit: 1Gi                       # Hard cap on scratch volume usage\n        # Use medium: Memory only if RAM budget accounts for tmpfs files",
      "productionUseCase": "A PDF-rendering microservice leaked temporary files into /tmp on every failed render. Because the pod lacked readOnlyRootFilesystem and ephemeral-storage limits, three worker nodes hit 95% disk utilization simultaneously, triggering DiskPressure evictions that knocked co-located payment APIs offline until the platform team enforced Kyverno policies requiring ephemeral-storage limits and EmptyDir sizeLimits cluster-wide.",
      "pitfalls": [
        "Mounting emptyDir with medium: Memory (tmpfs) counts every written byte directly against the container's cgroup memory.max limit, causing sudden OOM Kill (Exit 137) crashes when temporary files grow.",
        "Disabling container log rotation (containerLogMaxSize / containerLogMaxFiles in kubelet or max-size/max-file in dockerd) allows a chatty crash-looping app to fill /var/log and crash the entire host node.",
        "Assuming ephemeral-storage limits stop a runaway write instantaneously: because kubelet polls disk usage asynchronously (every 10-60 seconds), a fast dd or dump loop can still exhaust a small node disk between polling intervals unless backed by filesystem quotas."
      ],
      "whenToUse": "Always combine readOnlyRootFilesystem: true with explicit emptyDir sizeLimits and resources.limits.ephemeral-storage on every workload that writes scratch files, caches, or media buffers.",
      "whenNotToUse": "Do not store durable state, database files, or upload queues in EmptyDir or the container writable layer; use PersistentVolumeClaims (block/network storage) or object storage (S3/GCS) instead.",
      "relatedTerms": [
        {
          "label": "Logging Drivers (json-file, local, fluentd) & Log Rotation Prevention",
          "href": "#docker-055",
          "relation": "Prerequisite"
        },
        {
          "label": "Immutable Runtime Hardening (--read-only Root Filesystem + tmpfs)",
          "href": "#docker-044",
          "relation": "Related"
        },
        {
          "label": "OverlayFS / overlay2 Internals (lowerdir, upperdir, workdir & merged)",
          "href": "#docker-067",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 99,
      "id": "docker-099",
      "term": "Admission Controllers & Policy-as-Code Gates (OPA Gatekeeper / Kyverno)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Security guidelines written in a wiki are broken the first time an engineer rushes a hotfix at midnight. Admission controllers act as automated bouncers inside the orchestrator's API server: every single Pod or Deployment request is intercepted before it is persisted to etcd, and policy-as-code engines like OPA Gatekeeper or Kyverno automatically mutate defaults or reject non-compliant manifests.",
      "underTheHood": "When a client submits a manifest to kube-apiserver, it passes through authentication, authorization (RBAC), MutatingAdmissionWebhooks, schema validation, and ValidatingAdmissionWebhooks (plus Kubernetes native CEL-based ValidatingAdmissionPolicy) before being written to etcd. OPA Gatekeeper evaluates constraints written in Rego against the incoming JSON AdmissionReview object, while Kyverno uses declarative YAML ClusterPolicy resources that can validate, mutate (e.g., inject labels or default seccompProfile), generate resources, and verify OCI Cosign signatures/SBOM attestations against the registry before allowing a container to schedule.",
      "exampleLabel": "Config",
      "example": "# Kyverno ClusterPolicy: Require Cosign-signed images & block :latest tags\napiVersion: kyverno.io/v1\nkind: ClusterPolicy\nmetadata: { name: require-signed-hardened-images }\nspec:\n  validationFailureAction: Enforce         # Roll out in Audit mode first\n  rules:\n    - name: check-cosign-signature\n      match: { any: [{ resources: { kinds: [\"Pod\"] } }] }\n      verifyImages:\n        - imageReferences: [\"ghcr.io/acme/*\"]\n          attestors:\n            - entries: [{ keyless: { issuer: \"https://token.actions.githubusercontent.com\", subject: \"https://github.com/acme/*\" } }]\n    - name: disallow-latest-tag\n      match: { any: [{ resources: { kinds: [\"Pod\"] } }] }\n      validate: { message: \"Pin immutable digests\", pattern: { spec: { containers: [{ image: \"!*:*latest\" }] } } }",
      "productionUseCase": "A regulated SaaS platform rolls out Kyverno policies in Audit mode for two weeks to surface non-compliant teams, then flips to Enforce mode to block privileged pods, unsigned images, hostPath mounts, and missing memory limits. Combined with identical policy checks in CI via kyverno apply, developers catch policy violations in pull requests rather than during production deploys.",
      "pitfalls": [
        "Configuring a ValidatingAdmissionWebhook with failurePolicy: Fail and no namespaceSelector excluding kube-system can deadlock the entire cluster during an outage if the webhook pods themselves crash and cannot be recreated.",
        "Enabling Enforce mode on a new policy without an Audit burn-in phase immediately breaks existing CronJobs, HPA scale-ups, and automated rollbacks for legacy services that were already running.",
        "Performing slow external registry lookups inside a synchronous admission webhook without caching or tight timeouts causes kube-apiserver request timeouts and stalls pod scheduling cluster-wide."
      ],
      "whenToUse": "Deploy admission policy engines (Kyverno, OPA Gatekeeper, or native CEL ValidatingAdmissionPolicy) on every shared or production cluster to enforce non-root execution, immutable digests, Cosign signatures, and resource limits mechanically.",
      "whenNotToUse": "Do not put heavy, slow, or non-deterministic external API calls inside synchronous admission webhooks; run expensive vulnerability deep-scans in CI or asynchronously in background policy reports instead.",
      "relatedTerms": [
        {
          "label": "SLSA Build Provenance Attestations & Cryptographic Image Signing (Cosign)",
          "href": "#docker-086",
          "relation": "Prerequisite"
        },
        {
          "label": "Staff-Level Container Hardening & Production Incident War Stories",
          "href": "#docker-100",
          "relation": "Next"
        },
        {
          "label": "Server-Side Hooks (pre-receive, update, post-receive) & Push Policy Gates",
          "href": "git.html#git-092",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 100,
      "id": "docker-100",
      "term": "Staff-Level Container Hardening & Production Incident War Stories",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Staff-level container engineering is defense-in-depth combined with operational humility: every layer—from the Dockerfile and CI provenance to Linux kernel capabilities, cgroup limits, probes, and admission gates—assumes the layer above it will eventually fail. Real production mastery comes from recognizing the classic failure patterns before they page you at 3 AM.",
      "underTheHood": "A production-hardened container enforces layered isolation across build, supply chain, and kernel runtime: multi-stage distroless or minimal base images pinned by @sha256 digest; Cosign keyless signing + SBOM + SLSA provenance verified by admission controllers; non-root UID (>10000), readOnlyRootFilesystem, allowPrivilegeEscalation: false, --cap-drop ALL, RuntimeDefault seccomp, and explicit memory/ephemeral-storage bounds. Operationally, PID 1 handles SIGTERM gracefully after load-balancer drain (preStop sleep), runtime memory/CPU settings match cgroups v2, and DNS/conntrack/MTU defaults are validated under load.",
      "exampleLabel": "Config",
      "example": "# Staff-Level Hardened Pod Security & Lifecycle Baseline\nsecurityContext:\n  runAsNonRoot: true\n  runAsUser: 65532                 # Distroless nonroot UID\n  seccompProfile: { type: RuntimeDefault }\ncontainers:\n  - name: service\n    image: ghcr.io/acme/api@sha256:9f4c2a1... # Digest-pinned & Cosign-verified\n    securityContext:\n      allowPrivilegeEscalation: false\n      readOnlyRootFilesystem: true\n      capabilities: { drop: [\"ALL\"] }\n    lifecycle: { preStop: { exec: { command: [\"/bin/sleep\", \"5\"] } } } # Drain LB\n    resources:\n      requests: { cpu: \"500m\", memory: \"512Mi\", ephemeral-storage: \"512Mi\" }\n      limits:   { memory: \"512Mi\", ephemeral-storage: \"1Gi\" }",
      "productionUseCase": "Three recurring fleet war stories illustrate why every piece matters: (1) A Go API leaked 502 errors on every deploy because PID 1 exited on SIGTERM before kube-proxy updated iptables—fixed by a 5s preStop hook and graceful HTTP drain; (2) A Node.js worker suffered silent OOM Kills because V8 saw host RAM (64 GB) instead of the 1 GB cgroup limit—fixed by --max-old-space-size=768; (3) A DNS outage hit 5-second spikes due to conntrack SNAT races on Alpine musl—fixed by NodeLocal DNSCache and single-request-reopen.",
      "pitfalls": [
        "Treating container hardening as a one-time Dockerfile audit rather than a continuous system of admission policies, automated base-image patching, and runtime telemetry.",
        "Copying a hardened securityContext (like readOnlyRootFilesystem: true) onto legacy apps without verifying where they write temp files, Unix sockets, or OpenSSL caches causes immediate crash loops in production.",
        "Over-optimizing container image size by stripping CA certificates or timezone data (tzdata) breaks outbound HTTPS calls and cron schedules silently once deployed."
      ],
      "whenToUse": "Apply this full staff-level hardening baseline as the default golden template for all internet-facing, multi-tenant, or regulated production container workloads.",
      "whenNotToUse": "Relax specific controls (such as readOnlyRootFilesystem or strict seccomp) only with documented, scoped exceptions for specialized system daemons (CNI plugins, eBPF observability agents, storage CSI drivers) that legitimately require kernel privileges.",
      "relatedTerms": [
        {
          "label": "Admission Controllers & Policy-as-Code Gates (OPA Gatekeeper / Kyverno)",
          "href": "#docker-099",
          "relation": "Prerequisite"
        },
        {
          "label": "Diagnosing DNS Timeouts, conntrack Races & MTU Packet Drops in Containers",
          "href": "#docker-080",
          "relation": "Related"
        },
        {
          "label": "Cell-Based Architecture & Fault-Domain Blast Radius Containment",
          "href": "system-design.html#system-design-092",
          "relation": "Cross-Track"
        }
      ]
    }
  ]
};
