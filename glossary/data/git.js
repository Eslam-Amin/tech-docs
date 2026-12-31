window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS['git'] = {
  id: 'git',
  title: 'Git',
  shortTitle: 'Git',
  href: 'git.html',
  tagline: 'Content-addressed version control from daily branching to object-database internals, release hygiene, and monorepo scale.',
  tiers: [
    {
      id: 'tier-1',
      number: 1,
      level: 'Foundations',
      title: 'Working Tree, Staging & Daily Commits',
      range: '#001–#020',
      summary: 'Master Git\'s three-state local model — working tree, staging index, and commit history — so every commit is intentional, reviewable, and reversible.',
      prerequisites: 'Basic terminal navigation and familiarity with editing source files in a local project directory.',
      nextStep: 'Move to Tier 2 (Core Mechanics) to branch, merge, collaborate over remotes, and navigate commit graphs.',
      crossTrack: 'Clean `.gitignore` rules and line-ending normalization mirror `.dockerignore` build hygiene in Docker and prevent stray build artifacts from polluting Golang or Node.js container contexts.'
    },
    {
      id: 'tier-2',
      number: 2,
      level: 'Core Mechanics',
      title: 'Branching, Merging, Remotes & History Navigation',
      range: '#021–#040',
      summary: 'Understand pointers, merge strategies, remote-tracking refs, and revision syntax so you can synchronize work across teams and recover cleanly from mistakes.',
      prerequisites: 'Tier 1 mastery of staging, commits, `HEAD`, and local diff inspection.',
      nextStep: 'Advance to Tier 3 (Production Patterns) for rebasing workflows, automated regression hunting, and release discipline.',
      crossTrack: 'Annotated tags and immutable commit SHAs pin reproducible Golang module versions, Node.js release builds, and Docker image tags in CI pipelines.'
    },
    {
      id: 'tier-3',
      number: 3,
      level: 'Production Patterns',
      title: 'Rebase Workflows, Debugging & Team Release Hygiene',
      range: '#041–#060',
      summary: 'Adopt senior-level collaboration practices — linear history shaping, `git bisect` debugging, worktrees, and merge queues — that keep high-velocity teams unblocked.',
      prerequisites: 'Tier 2 fluency with branching, three-way merges, reflog recovery, and remote synchronization.',
      nextStep: 'Dive into Tier 4 (Internals & Edge Cases) to see how Git stores objects, compresses packfiles, and resolves refs under the hood.',
      crossTrack: 'Linear rebasing, `git bisect`, and Semantic Versioning tags directly support deterministic Docker/CI release pipelines and rapid incident rollback in System Design.'
    },
    {
      id: 'tier-4',
      number: 4,
      level: 'Internals & Edge Cases',
      title: 'Object Database, Packfiles & Plumbing Internals',
      range: '#061–#080',
      summary: 'Look beneath porcelain commands into Git\'s content-addressed object store, delta-compressed packfiles, commit-graphs, and wire protocol v2.',
      prerequisites: 'Tier 3 command of rebasing, history traversal, and conflict resolution.',
      nextStep: 'Finish with Tier 5 (Scale & Distributed Trade-offs) to operate massive monorepos, cryptographic verification, and enterprise governance.',
      crossTrack: 'Content-addressed blobs, Merkle trees, and packfile delta compression parallel Docker content-addressable image layers and immutable storage engines in System Design.'
    },
    {
      id: 'tier-5',
      number: 5,
      level: 'Scale & Distributed Trade-offs',
      title: 'Monorepo Scaling, Security & Enterprise Governance',
      range: '#081–#100',
      summary: 'Operate Git at organizational scale using partial clones, cone-mode sparse checkouts, cryptographic commit signing, and server-side policy enforcement.',
      prerequisites: 'Tier 4 understanding of packfiles, reachability, object integrity, and wire protocol negotiation.',
      nextStep: 'Apply these patterns to design CI/CD release architectures, build-cache invalidation, and multi-service repository layouts.',
      crossTrack: 'Sparse checkout and partial clones enable multi-service Golang and Node.js monorepos, while signed tags and pinned SHAs harden Docker supply-chain provenance and System Design deployment pipelines.'
    }
  ],
  terms: [
  ]
};
