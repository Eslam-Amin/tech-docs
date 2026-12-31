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
    // =========================================================================
    // TIER 1: Foundations (#001–#020)
    // =========================================================================
    {
      index: 1,
      id: 'git-001',
      term: 'Repository (.git Directory)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A Git repository is the `.git` directory that stores the entire object database, refs, index, hooks, and local configuration. Because Git is distributed, every clone carries a full, self-contained repository rather than relying on a central server for history or diffs.',
      exampleLabel: 'Git CLI',
      example: 'git init -b main\nls -la .git\n# HEAD, config, hooks/, index, objects/, refs/',
      pitfall: 'Copying or archiving a repository directory without `.git` strips all history, while accidentally baking `.git` into a Docker image leaks commit history and credentials.'
    },
    {
      index: 2,
      id: 'git-002',
      term: 'Working Tree',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The working tree is the checked-out directory of files on disk that you edit, compile, and run. It reflects a single commit snapshot plus any uncommitted local modifications or untracked files.',
      exampleLabel: 'Git CLI',
      example: 'git status -sb\n# ## main...origin/main\n#  M cmd/server/main.go\n# ?? tmp.log',
      pitfall: 'Switching branches or running hard resets overwrites or aborts on dirty working-tree changes; always inspect `git status` before destructive operations.'
    },
    {
      index: 3,
      id: 'git-003',
      term: 'Staging Area (Index)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The staging area (also called the index) is an intermediate binary snapshot in `.git/index` that defines the exact tree for your next commit. It decouples editing files from crafting atomic, reviewable commits.',
      exampleLabel: 'Git CLI',
      example: 'git add internal/auth/token.go\ngit diff --staged --stat\ngit commit -m "Validate token expiry before refresh"',
      pitfall: 'Running `git commit -a` blindly stages every modified tracked file and skips the deliberate curation that makes commits easy to review and revert.'
    },
    {
      index: 4,
      id: 'git-004',
      term: 'Commit',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A commit is an immutable snapshot of the entire repository tree, together with parent commit hashes, author/committer metadata, timestamps, and a message. Git does not store commits as file diffs; diffs are computed on demand between commit snapshots.',
      exampleLabel: 'Git CLI',
      example: 'git commit -m "Add rate limiter middleware"\ngit log -1 --stat',
      pitfall: 'Treating commits as mere "save points" bundles unrelated refactors and bug fixes together, making `git revert` and `git bisect` painful later.'
    },
    {
      index: 5,
      id: 'git-005',
      term: 'HEAD',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`HEAD` is a special pointer stored in `.git/HEAD` that identifies your current checkout position. Normally it is a symbolic reference pointing to a branch (such as `ref: refs/heads/main`), which advances automatically when you create a new commit.',
      exampleLabel: 'Git CLI',
      example: 'cat .git/HEAD\n# ref: refs/heads/main\ngit rev-parse HEAD',
      pitfall: 'Assuming `HEAD` always points to a branch causes lost commits when operating in detached HEAD state without creating a branch first.'
    },
    {
      index: 6,
      id: 'git-006',
      term: 'Diff (git diff)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git diff` computes line-by-line or word-level changes between two trees, commits, the index, or the working tree. Plain `git diff` compares working tree against the index, while `git diff --staged` compares the index against `HEAD`.',
      exampleLabel: 'Git CLI',
      example: 'git diff                    # unstaged changes\ngit diff --staged           # staged changes vs HEAD\ngit diff --word-diff HEAD~1 # word-level diff',
      pitfall: 'Running plain `git diff` after `git add` produces empty output because the working tree now matches the index; pass `--staged` (or `--cached`) to inspect staged edits.'
    },
    {
      index: 7,
      id: 'git-007',
      term: 'Patch Staging (git add -p)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Interactive patch staging walks through each changed hunk in your working tree and lets you stage (`y`), skip (`n`), split (`s`), or manually edit (`e`) hunks before committing. It is the fastest way to separate a bug fix from an incidental refactor inside the same file.',
      exampleLabel: 'Git CLI',
      example: 'git add -p src/api/handler.ts\n# Stage this hunk [y,n,q,a,d,s,e,?]? s',
      pitfall: 'Using `git add .` when debug logs or unrelated formatting edits live in the same file leaks noise into production pull requests.'
    },
    {
      index: 8,
      id: 'git-008',
      term: 'Untracked vs Tracked Files',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Tracked files exist in the index or the last commit snapshot, so Git monitors them for modifications and deletions. Untracked files exist only in the working tree and are invisible to commits until explicitly staged with `git add`.',
      exampleLabel: 'Git CLI',
      example: 'git ls-files                 # list all tracked files\ngit status --untracked-files=all',
      pitfall: 'Adding a file to `.gitignore` does not stop Git from tracking it if it was already committed; you must remove it from the index with `git rm --cached`.'
    },
    {
      index: 9,
      id: 'git-009',
      term: '.gitignore',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`.gitignore` specifies glob patterns for untracked files—such as build outputs, `node_modules/`, and `.env` files—that Git should omit from `status` and `add`. Ignore rules apply hierarchically from repository `.gitignore`, `.git/info/exclude`, and the user\'s global excludes file.',
      exampleLabel: 'Git Config',
      example: '# .gitignore\ndist/\nnode_modules/\n.env*.local\n!config/.env.example',
      pitfall: 'Putting editor-specific or OS-specific files (like `.DS_Store`) into a shared repo `.gitignore` instead of `~/.config/git/ignore` clutters every team project.'
    },
    {
      index: 10,
      id: 'git-010',
      term: '.gitattributes',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`.gitattributes` attaches per-path rules to files in the repository, controlling line-ending normalization, binary diff handling, merge drivers, and export exclusions. Unlike local config, it is versioned in Git so every contributor and CI runner applies identical rules.',
      exampleLabel: 'Git Config',
      example: '# .gitattributes\n* text=auto eol=lf\n*.sh text eol=lf\n*.png binary\npackage-lock.json linguist-generated=true',
      pitfall: 'Relying on each developer\'s local `core.autocrlf` setting instead of `.gitattributes` causes cross-platform CRLF churn and broken shell scripts inside Linux containers.'
    },
    {
      index: 11,
      id: 'git-011',
      term: 'Commit Message Structure',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A well-structured commit message uses a concise imperative subject line (<= 50-72 chars), a blank line, and a body explaining *why* the change was made and what trade-offs were accepted. The diff already shows *what* changed; the message preserves context for future incident responders.',
      exampleLabel: 'Git CLI',
      example: 'git commit -m "Cap worker pool concurrency to 32" \\\n  -m "Unbounded goroutines exhausted DB connections during traffic spikes."',
      pitfall: 'Writing vague subjects like "fix bug" or "WIP" destroys the value of `git log --oneline` and `git blame` during production outages.'
    },
    {
      index: 12,
      id: 'git-012',
      term: 'Amending a Commit (git commit --amend)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git commit --amend` replaces the tip commit on the current branch with a brand-new commit containing the current staged changes and an updated message. Pass `--no-edit` to fold forgotten staged edits into the previous commit without changing its message.',
      exampleLabel: 'Git CLI',
      example: 'git add missed_test.go\ngit commit --amend --no-edit',
      pitfall: 'Amending a commit that has already been pushed to a shared branch rewrites its SHA and forces collaborators to reconcile diverged history.'
    },
    {
      index: 13,
      id: 'git-013',
      term: 'Restore (git restore)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git restore` is the modern, focused command for discarding working-tree edits or unstaging files from the index without the overloaded behavior of `git checkout`. Use `--staged` to unstage and `--source=<ref>` to pull a file version from another commit.',
      exampleLabel: 'Git CLI',
      example: 'git restore src/app.js                  # discard working tree edits\ngit restore --staged src/app.js         # unstage, keep file edits\ngit restore --source=HEAD~2 config.yaml',
      pitfall: 'Running `git restore <file>` without `--staged` permanently overwrites uncommitted local modifications that cannot be recovered from the reflog.'
    },
    {
      index: 14,
      id: 'git-014',
      term: 'Clean (git clean)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git clean` deletes untracked files and directories from the working tree to return it to a pristine build state. Always preview deletions with `-n` (`--dry-run`) before passing `-f` (`--force`), `-d` (directories), or `-x` (ignored files).',
      exampleLabel: 'Git CLI',
      example: 'git clean -nd    # dry-run preview of untracked files & dirs\ngit clean -fd    # delete untracked files & dirs\ngit clean -fdx   # also delete ignored build artifacts',
      pitfall: 'Running `git clean -fdx` deletes ignored local `.env` secrets and unpushed scratch files irreversibly because Git never stored them in the object database.'
    },
    {
      index: 15,
      id: 'git-015',
      term: 'Stash (git stash)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git stash` temporarily shelves uncommitted tracked changes (and untracked files with `-u`) onto a stack of stash commits so you can switch branches or pull cleanly. Use `git stash push -m "..."` for descriptive entries and `apply` or `pop` to restore them.',
      exampleLabel: 'Git CLI',
      example: 'git stash push -u -m "wip: retry backoff"\ngit stash list\ngit stash pop stash@{0}',
      pitfall: 'Treating the stash stack as long-term storage leads to forgotten work and painful conflicts weeks later; prefer a WIP branch or worktree for anything lasting more than an hour.'
    },
    {
      index: 16,
      id: 'git-016',
      term: 'Log Inspection (git log)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git log` walks the commit graph backward from `HEAD` (or any given ref) and supports powerful formatting, graph rendering, path filtering, and date or author queries. Combining `--oneline --graph --decorate` gives an instant visual map of branch topology.',
      exampleLabel: 'Git CLI',
      example: 'git log --oneline --graph --decorate -n 15\ngit log --stat --follow -- src/router.ts',
      pitfall: 'Omitting `--follow` when inspecting a renamed file truncates history at the rename commit, hiding earlier context.'
    },
    {
      index: 17,
      id: 'git-017',
      term: 'Show (git show)',
      tier: 1,
      difficulty: 'Foundations',
      definition: '`git show` displays the metadata and diff of a commit, tag, tree, or blob in a single command. Passing `<rev>:<path>` prints the exact contents of a file at any historical commit without modifying your working tree.',
      exampleLabel: 'Git CLI',
      example: 'git show --stat v2.4.0\ngit show HEAD~3:Dockerfile',
      pitfall: 'Running `git show` on a merge commit displays a combined diff that hides changes matching either parent; pass `-m` or `--first-parent` to see the full diff against a specific parent.'
    },
    {
      index: 18,
      id: 'git-018',
      term: 'Git Config Hierarchy',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Git resolves configuration in ascending precedence: system (`/etc/gitconfig`), global (`~/.gitconfig`), local (`.git/config`), and worktree-specific config, with CLI `-c key=value` flags overriding all of them. Conditional `includeIf` blocks let you switch email identities automatically per workspace directory.',
      exampleLabel: 'Git Config',
      example: 'git config --list --show-origin\n# ~/.gitconfig\n[includeIf "gitdir:~/work/"]\n  path = ~/.gitconfig-work',
      pitfall: 'Committing under a personal email in a corporate repository because global config wasn\'t overridden locally or via `includeIf` triggers commit-verification failures.'
    },
    {
      index: 19,
      id: 'git-019',
      term: 'Line Ending Normalization (core.autocrlf)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Line-ending normalization converts between Windows CRLF (`\\r\\n`) and Unix LF (`\\n`) on checkout and commit so repositories store consistent LF endings internally. Modern teams set `core.autocrlf=input` (or `false`) and enforce exact behavior in `.gitattributes`.',
      exampleLabel: 'Git Config',
      example: 'git config --global core.autocrlf input\ngit add --renormalize .\ngit status',
      pitfall: 'Checking out shell scripts with CRLF on Windows and copying them into a Linux Docker container causes `exec /entrypoint.sh: no such file or directory` runtime crashes.'
    },
    {
      index: 20,
      id: 'git-020',
      term: 'Empty Directory Tracking (.gitkeep)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Git tracks file blobs and the tree paths leading to them, not empty directories. When a project requires an empty directory structure to exist on clone (such as `logs/` or `tmp/`), teams place a zero-byte `.gitkeep` file or a local `.gitignore` inside it.',
      exampleLabel: 'Git CLI',
      example: 'mkdir -p var/cache\ntouch var/cache/.gitkeep\ngit add var/cache/.gitkeep',
      pitfall: 'Assuming `.gitkeep` is a special Git keyword—it is purely a convention, and if a parent `.gitignore` ignores everything in that folder you must negate it with `!.gitkeep`.'
    },

    // =========================================================================
    // TIER 2: Core Mechanics (#021–#040)
    // =========================================================================
  ]
};
