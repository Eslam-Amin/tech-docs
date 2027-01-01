window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS["git"] = {
  "id": "git",
  "title": "Git",
  "shortTitle": "Git",
  "href": "git.html",
  "tagline": "Complete beginner-to-staff version control engineering guide: the Three Trees, daily CLI workflows, branching/merging vs. rebasing, conflict mastery, reset/revert/reflog recovery, .git object internals, and monorepo/team governance.",
  "tiers": [
    {
      "id": "tier-1",
      "number": 1,
      "level": "Foundations",
      "title": "Snapshots, The Three Trees & Essential Daily Git Commands",
      "range": "#001–#020",
      "summary": "True beginner mental model of Git as a content-addressed snapshot graph (not a diff list), the Three Trees (Working Directory, Staging Index, HEAD), and core daily commands: init, clone, status, add, commit, diff, log, restore, stash, and .gitignore.",
      "prerequisites": "Basic terminal navigation and editing plain-text files.",
      "nextStep": "Tier 2: Core Mechanics — lightweight branches, detached HEAD, fast-forward/3-way/no-ff/squash merges, conflict resolution, reset vs. revert, tags, and remotes (fetch vs. pull, tracking branches, refspecs).",
      "crossTrack": "Foundation for Docker (#007, #090) reproducible source builds and Golang (#002) / Node.js (#008) dependency versioning."
    },
    {
      "id": "tier-2",
      "number": 2,
      "level": "Core Mechanics",
      "title": "Branching, Merging, Reset vs. Revert & Remote Collaboration",
      "range": "#021–#040",
      "summary": "The 80/20 collaboration mechanics: branch pointers, switch & detached HEAD, fast-forward vs. 3-way vs. --no-ff vs. squash merges, conflict markers, reset (--soft/--mixed/--hard) vs. revert, tags, fetch vs. pull, upstream tracking, force-with-lease, and refspecs.",
      "prerequisites": "Tier 1 Foundations (#001–#020): Three-Tree staging flow, commits, diffs, and git log.",
      "nextStep": "Tier 3: Production Patterns — interactive rebase, --onto, autosquash, rerere, reflog recovery, bisect, blame, worktrees, hooks, Conventional Commits, and Trunk-Based vs. GitFlow/GitHub Flow.",
      "crossTrack": "Connects to Docker (#088, #090) CI branch builds and System Design (#060) safe deployment promotion."
    },
    {
      "id": "tier-3",
      "number": 3,
      "level": "Production Patterns",
      "title": "Rebase Mastery, Forensics, Recovery & Team Release Workflows",
      "range": "#041–#060",
      "summary": "High-velocity team engineering: merge vs. rebase trade-offs, interactive rebase, rebase --onto, autosquash, cherry-pick, rerere, reflog safety net, bisect bug hunting, blame/pickaxe forensics, worktrees, hooks, Conventional Commits, and Trunk-Based vs. GitHub Flow vs. GitFlow.",
      "prerequisites": "Tier 2 Core Mechanics (#021–#040): branching, 3-way merges, conflict markers, reset/revert, and remote tracking.",
      "nextStep": "Tier 4: Internals & Edge Cases — .git layout, blob/tree/commit/tag objects, SHA-1/SHA-256 hashes, packfiles, delta compression, plumbing commands, index binary format, and gc.",
      "crossTrack": "Connects directly to Docker (#090) & System Design (#060) deterministic CI releases, automated rollbacks, and incident root-cause bisecting."
    },
    {
      "id": "tier-4",
      "number": 4,
      "level": "Internals & Edge Cases",
      "title": ".git Object Model, Packfiles, Plumbing & Storage Internals",
      "range": "#061–#080",
      "summary": "Demystifying Git from the inside out: content-addressable storage, blob/tree/commit/tag binary headers, SHA-1 vs. SHA-256, loose objects vs. packfiles & delta chains, commit-graph & bitmaps, index staging internals, cat-file/hash-object/update-ref plumbing, gc, fsck, and Wire Protocol v2.",
      "prerequisites": "Tier 3 Production Patterns (#041–#060): rebasing, reflog, commits/trees mental model, and advanced history operations.",
      "nextStep": "Tier 5: Scale & Mastery — submodules, LFS, filter-repo history surgery, partial/shallow clones, sparse-checkout monorepos, cryptographic signing, and enterprise governance.",
      "crossTrack": "Shares identical Content-Addressable Merkle DAG principles with Docker (#069) OCI image layers and System Design (#074) Merkle trees."
    },
    {
      "id": "tier-5",
      "number": 5,
      "level": "Scale & Mastery",
      "title": "Monorepo Scale, Submodules, LFS, History Surgery & Governance",
      "range": "#081–#100",
      "summary": "Operating Git across massive repositories and regulated orgs: submodules vs. subtrees, Git LFS, git-filter-repo secret purging, shallow/partial clones, sparse-checkout & FSMonitor, GPG/SSH commit signing, server-side hooks, merge queues, and monorepo vs. polyrepo architecture.",
      "prerequisites": "Tier 4 Internals (#061–#080): Git object graph, packfiles, refs, reachability, and wire transfer mechanics.",
      "nextStep": "Integrate with Docker Tier 5 (#085–#092) supply-chain attestations and System Design (#060) fleet deployment pipelines.",
      "crossTrack": "Connects to Golang (#059) multi-module repos, Node.js (#060) workspace boundaries, and Docker (#086, #090) signed provenance."
    }
  ],
  "terms": [
  ]
};
