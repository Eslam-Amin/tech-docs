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
    {
      index: 21,
      id: 'git-021',
      term: 'Branch',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A branch is simply a lightweight, movable 41-byte file under `.git/refs/heads/` containing the commit hash of its tip. Creating or switching branches is near-instant because Git never copies source directories per branch.',
      exampleLabel: 'Git CLI',
      example: 'git branch -vv\ncat .git/refs/heads/main\ngit branch -d feat/old-cleanup',
      pitfall: 'Using `git branch -D` (force delete) instead of `-d` skips the merged-check safeguard and can orphan unmerged commits until reflog expiry.'
    },
    {
      index: 22,
      id: 'git-022',
      term: 'Detached HEAD',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A detached HEAD occurs when `.git/HEAD` points directly to a commit SHA rather than a branch ref, typically after checking out a tag, commit hash, or remote-tracking branch. You can inspect, build, and even commit there, but switching away leaves those commits unreachable by any branch.',
      exampleLabel: 'Git CLI',
      example: 'git switch --detach v1.8.0\n# If you made commits you want to keep:\ngit switch -c hotfix/v1.8.1',
      pitfall: 'Switching back to `main` from a detached HEAD without creating a branch orphans your new commits, requiring `git reflog` recovery before garbage collection prunes them.'
    },
    {
      index: 23,
      id: 'git-023',
      term: 'Switch (git switch)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: '`git switch` is the dedicated command for changing branches and creating new ones (`-c`), separating branch navigation from file restoration (`git restore`). Passing `git switch -` toggles back to your previous branch immediately.',
      exampleLabel: 'Git CLI',
      example: 'git switch -c feat/idempotency-key\ngit switch main\ngit switch -   # jump back to previous branch',
      pitfall: 'Still using `git checkout` for everything invites accidental file overwrites when a branch name and a file path collide.'
    },
    {
      index: 24,
      id: 'git-024',
      term: 'Fast-Forward Merge',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'When the target branch has no new commits since the feature branch diverged, Git performs a fast-forward merge by simply advancing the target branch pointer forward with zero merge commit. Use `--ff-only` to guarantee no accidental merge commits during pulls, or `--no-ff` to preserve feature-branch grouping.',
      exampleLabel: 'Git CLI',
      example: 'git switch main\ngit merge --ff-only feat/metrics\ngit merge --no-ff feat/metrics  # force merge commit',
      pitfall: 'Leaving default merge behavior on `git pull` creates noisy "Merge branch \'main\' of ..." commits whenever local and remote histories diverge.'
    },
    {
      index: 25,
      id: 'git-025',
      term: 'Three-Way Merge (Merge Commit)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'When two branches have diverged, Git locates their common ancestor (the merge base) and combines changes from both tips relative to that base into a new merge commit with two parents. Modern Git uses the `ort` (Ostensibly Recursive\'s Twin) merge strategy for faster, cleaner rename handling.',
      exampleLabel: 'Git CLI',
      example: 'git merge-base main feat/payments\ngit merge feat/payments\ngit log --merges -n 5',
      pitfall: 'Reverting a merge commit later requires specifying `-m 1` (the mainline parent), and re-merging the same branch afterward will silently omit previously reverted changes unless you revert the revert.'
    },
    {
      index: 26,
      id: 'git-026',
      term: 'Merge Conflict & Conflict Markers',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A merge conflict occurs when both sides modify the same lines (or one side deletes a file the other modifies) and Git cannot auto-resolve the intent. Git pauses the merge, writes `<<<<<<<`, `=======`, and `>>>>>>>` markers into affected files, and waits for you to resolve, `git add`, and commit.',
      exampleLabel: 'Git CLI',
      example: 'git status --short | grep "^UU"\n# Edit file to resolve markers, then:\ngit add src/config.go\ngit merge --continue   # or git merge --abort',
      pitfall: 'Staging a file without removing every conflict marker commits broken syntax straight into the codebase; run tests or `git diff --check` before continuing.'
    },
    {
      index: 27,
      id: 'git-027',
      term: 'Squash Merge',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A squash merge (`git merge --squash`) collapses all changes from a feature branch into staged edits on the target branch so they land as a single clean commit without a second parent pointer. It keeps `main` linear and readable while letting developers commit freely on feature branches.',
      exampleLabel: 'Git CLI',
      example: 'git switch main\ngit merge --squash feat/cache-layer\ngit commit -m "Add Redis read-through cache (#412)"',
      pitfall: 'Continuing to work on a feature branch after it was squash-merged into `main` causes duplicate conflicts on the next merge because Git sees no shared merge parent.'
    },
    {
      index: 28,
      id: 'git-028',
      term: 'Remote',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A remote is a named alias (commonly `origin` or `upstream`) stored in `.git/config` that maps to a URL and refspecs for fetching and pushing objects. Repositories can configure multiple remotes, such as a fork (`origin`) and the canonical repo (`upstream`).',
      exampleLabel: 'Git CLI',
      example: 'git remote -v\ngit remote add upstream git@github.com:org/service.git\ngit remote set-url origin git@github.com:me/service.git',
      pitfall: 'Cloning over HTTPS when your team enforces SSH keys or hardware tokens causes repeated credential failures; inspect `git remote -v` to verify the transport protocol.'
    },
    {
      index: 29,
      id: 'git-029',
      term: 'Remote-Tracking Branch',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A remote-tracking branch (such as `refs/remotes/origin/main`) is a read-only local cache recording where a branch pointed on the remote during your last `git fetch`. It lets you diff, log, and merge against remote state offline.',
      exampleLabel: 'Git CLI',
      example: 'git fetch --prune origin\ngit branch -r\ngit log HEAD..origin/main --oneline',
      pitfall: 'Forgetting to run `git fetch` first and comparing against a stale `origin/main` gives a false sense that your branch is up to date.'
    },
    {
      index: 30,
      id: 'git-030',
      term: 'Upstream Branch',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'An upstream branch links a local branch to a corresponding remote-tracking branch so `git status`, `git pull`, and `git push` know the target without extra arguments. Set it once with `git push -u` or `git branch --set-upstream-to`.',
      exampleLabel: 'Git CLI',
      example: 'git push -u origin feat/oauth-pkce\ngit branch --set-upstream-to=origin/main main\ngit status -sb',
      pitfall: 'Tracking `origin/main` directly from a feature branch can cause an accidental push straight to `main` if `push.default` is misconfigured; enable `push.autoSetupRemote = true` instead.'
    },
    {
      index: 31,
      id: 'git-031',
      term: 'Fetch (git fetch)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: '`git fetch` downloads new objects and updates remote-tracking refs from a remote repository without modifying your working tree or local branches. It is completely safe to run at any time to inspect incoming changes before integrating them.',
      exampleLabel: 'Git CLI',
      example: 'git fetch origin --prune\ngit diff main...origin/main --stat',
      pitfall: 'Running `git fetch` without `--prune` (or `fetch.prune = true`) leaves dead `origin/*` refs around forever after branches are deleted on the server.'
    },
    {
      index: 32,
      id: 'git-032',
      term: 'Pull (git pull)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: '`git pull` is a two-step shorthand that runs `git fetch` followed by either `git merge` or `git rebase` into the current branch. Configuring `pull.ff = only` or `pull.rebase = true` makes integration explicit and predictable.',
      exampleLabel: 'Git Config',
      example: 'git config --global pull.ff only\n# Or rebase local commits on top of upstream:\ngit pull --rebase origin main',
      pitfall: 'Running `git pull` on a dirty working tree without `--autostash` either aborts mid-integration or tangles uncommitted edits into merge conflict resolution.'
    },
    {
      index: 33,
      id: 'git-033',
      term: 'Push (git push)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: '`git push` uploads local commit objects missing from the remote and updates the target remote refs. By default, Git rejects non-fast-forward pushes so you cannot silently overwrite another engineer\'s commits.',
      exampleLabel: 'Git CLI',
      example: 'git push origin feat/rate-limit\ngit push origin --delete feat/old-branch\ngit push origin v2.1.0',
      pitfall: 'Running `git push --tags` pushes every local scratch tag in your repo; push specific release tags explicitly or use `--follow-tags` for annotated tags only.'
    },
    {
      index: 34,
      id: 'git-034',
      term: 'Refspec',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A refspec (`[+]<src>:<dst>`) maps source references to destination references during `fetch` and `push`. The optional leading `+` allows non-fast-forward updates, while an empty `<src>` (`:branch`) deletes the destination ref.',
      exampleLabel: 'Git Config',
      example: '# Default fetch refspec in .git/config\nfetch = +refs/heads/*:refs/remotes/origin/*\n# Fetch a GitHub PR locally:\ngit fetch origin pull/412/head:pr-412',
      pitfall: 'Misreading `<src>:<dst>` order during a push can accidentally push a local branch onto `main` or delete a remote branch if `<src>` is left blank.'
    },
    {
      index: 35,
      id: 'git-035',
      term: 'Lightweight vs Annotated Tag',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A lightweight tag is just a static ref pointing to a commit SHA, whereas an annotated tag (`-a`) is a full Git object storing tagger identity, timestamp, release notes, and an optional cryptographic signature. Always use annotated tags for releases and deployments.',
      exampleLabel: 'Git CLI',
      example: 'git tag -a v1.12.0 -m "Release v1.12.0: gRPC keepalive"\ngit push origin v1.12.0\ngit describe --tags --always',
      pitfall: 'Commands like `git describe` and `git push --follow-tags` ignore lightweight tags by default, breaking automated version derivation in CI.'
    },
    {
      index: 36,
      id: 'git-036',
      term: 'Ancestor Syntax (~ vs ^)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Tilde (`~N`) walks backward `N` generations strictly along the first-parent chain, while caret (`^N`) selects the `N`th immediate parent of a merge commit. `HEAD~1` and `HEAD^1` are identical, but `HEAD^2` jumps into the merged feature branch.',
      exampleLabel: 'Git CLI',
      example: 'git show HEAD~3      # 3 commits back along first parent\ngit show HEAD^2      # 2nd parent of a merge commit\ngit show HEAD~1^2~2  # combined traversal',
      pitfall: 'Confusing `HEAD^2` (second parent of a merge) with `HEAD~2` (grandparent commit) inspects the wrong commit entirely on non-linear histories.'
    },
    {
      index: 37,
      id: 'git-037',
      term: 'Revision Ranges (.. vs ...)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'In `git log`, `A..B` lists commits reachable from `B` but not `A`, while `A...B` lists commits reachable from either `A` or `B` excluding their shared ancestry. In `git diff`, `A...B` has a distinct meaning: it diffs `B` against the merge-base of `A` and `B` (exactly what a pull request shows).',
      exampleLabel: 'Git CLI',
      example: 'git log main..HEAD --oneline   # commits unique to branch\ngit diff main...HEAD           # PR diff since merge-base\ngit log --left-right main...HEAD',
      pitfall: 'Running `git diff main..HEAD` instead of `main...HEAD` includes every new commit on `main` as reverse deletions, confusing code review.'
    },
    {
      index: 38,
      id: 'git-038',
      term: 'Reset (--soft, --mixed, --hard)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: '`git reset` moves the current branch pointer to a target commit and optionally updates the index and working tree. `--soft` preserves both staged and working changes, `--mixed` (default) unstages changes into the working tree, and `--hard` discards both index and working-tree edits.',
      exampleLabel: 'Git CLI',
      example: 'git reset --soft HEAD~2   # combine last 2 commits into staged edits\ngit reset --mixed HEAD~1  # undo commit and unstage\ngit reset --hard origin/main',
      pitfall: 'Running `git reset --hard` permanently destroys uncommitted working-tree changes that were never staged or committed, since the reflog only tracks commits.'
    },
    {
      index: 39,
      id: 'git-039',
      term: 'Revert (git revert)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: '`git revert` creates a new commit that applies the inverse diff of one or more past commits, safely undoing bad changes on shared branches without rewriting history. Use `-m 1` when reverting a merge commit to specify the mainline parent.',
      exampleLabel: 'Git CLI',
      example: 'git revert a1b2c3d\ngit revert -m 1 <merge-sha>\ngit revert --no-commit HEAD~3..HEAD',
      pitfall: 'Using `git reset` instead of `git revert` on `main` breaks every downstream clone and CI build; always revert on public branches.'
    },
    {
      index: 40,
      id: 'git-040',
      term: 'Reflog (git reflog)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'The reflog is a local, append-only journal of every position `HEAD` and branch refs have pointed to over the last 30-90 days. It is your primary safety net for recovering commits after a bad reset, rebase, or branch deletion.',
      exampleLabel: 'Git CLI',
      example: 'git reflog -n 10\n# Recover state from before a bad rebase:\ngit reset --hard HEAD@{3}',
      pitfall: 'Reflogs are strictly local and never pushed to remotes—and they only record committed states, never uncommitted working-tree edits.'
    },

    // =========================================================================
    // TIER 3: Production Patterns (#041–#060)
    // =========================================================================
    {
      index: 41,
      id: 'git-041',
      term: 'Rebase (git rebase)',
      tier: 3,
      difficulty: 'Production',
      definition: '`git rebase` replays a sequence of commits onto a new base commit, generating new commit SHAs and producing a clean, linear history without merge bubbles. Teams use it to bring feature branches up to date with `main` before opening a pull request.',
      exampleLabel: 'Git CLI',
      example: 'git fetch origin\ngit rebase origin/main\n# If conflicts occur: resolve, git add, then:\ngit rebase --continue',
      pitfall: 'Rebasing commits that teammates have already based work on violates the Golden Rule of Rebasing and forces painful duplicate-commit resolution.'
    },
    {
      index: 42,
      id: 'git-042',
      term: 'Interactive Rebase (git rebase -i)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Interactive rebase opens a todo list of commits so you can reorder (`pick`), combine (`squash` / `fixup`), rewrite messages (`reword`), pause to split (`edit`), or remove (`drop`) commits before review. It turns messy local experimentation into a crisp narrative of atomic commits.',
      exampleLabel: 'Git CLI',
      example: 'git rebase -i origin/main\n# pick 9f2a1b Add cache interface\n# fixup 4c8e0d Fix typo in cache interface\n# reword 7d1a3e Wire Redis client',
      pitfall: 'Squashing unrelated concerns into a giant monolithic commit makes code review harder and breaks targeted reverts; keep distinct logical changes separate.'
    },
    {
      index: 43,
      id: 'git-043',
      term: 'Rebase --onto',
      tier: 3,
      difficulty: 'Production',
      definition: '`git rebase --onto <newbase> <upstream> <branch>` transplants an exact slice of commits (`<upstream>..<branch>`) onto `<newbase>`. It is indispensable for stacked PRs when the parent branch was squash-merged into `main` or when moving a branch onto a release line.',
      exampleLabel: 'Git CLI',
      example: '# Move feat-b (branched off feat-a) directly onto origin/main:\ngit rebase --onto origin/main feat-a feat-b',
      pitfall: 'Running plain `git rebase origin/main` on a stacked branch after its parent was squash-merged replays already-landed commits and triggers needless conflicts.'
    },
    {
      index: 44,
      id: 'git-044',
      term: 'Autosquash (fixup! / squash!)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Committing review tweaks with `git commit --fixup <sha>` prefixes the subject with `fixup!`, allowing `git rebase -i --autosquash` to automatically reorder and fold each fix into its target commit. Enable `rebase.autoSquash = true` globally to make PR cleanup effortless.',
      exampleLabel: 'Git CLI',
      example: 'git commit --fixup 8a3f12c\ngit rebase -i --autosquash origin/main',
      pitfall: 'Leaving `fixup!` commits un-squashed when merging a non-squashed PR pollutes `main` history with meaningless messages.'
    },
    {
      index: 45,
      id: 'git-045',
      term: 'Force Push With Lease (--force-with-lease)',
      tier: 3,
      difficulty: 'Production',
      definition: '`--force-with-lease` updates a rebased remote branch only if the remote ref still matches your local remote-tracking ref, preventing you from clobbering commits someone else pushed since your last fetch. Pair with `--force-if-includes` for even stricter protection.',
      exampleLabel: 'Git CLI',
      example: 'git push --force-with-lease --force-if-includes origin feat/auth',
      pitfall: 'Running raw `git push --force` (or running a background IDE auto-fetch right before `--force-with-lease` without `--force-if-includes`) can silently wipe a colleague\'s pushed commits.'
    },
    {
      index: 46,
      id: 'git-046',
      term: 'Cherry-Pick (git cherry-pick)',
      tier: 3,
      difficulty: 'Production',
      definition: '`git cherry-pick` copies the patch of one or more specific commits onto the current branch as new commits. It is the standard mechanism for backporting critical security hotfixes from `main` to a release branch; pass `-x` to record the source SHA in the commit message.',
      exampleLabel: 'Git CLI',
      example: 'git switch release/2.4\ngit cherry-pick -x 7e91c4a\ngit cherry-pick a1b2c3d^..f4e5d6c',
      pitfall: 'Overusing cherry-pick between long-lived branches creates duplicate commits with different SHAs that later collide during merges.'
    },
    {
      index: 47,
      id: 'git-047',
      term: 'Rerere (Reuse Recorded Resolution)',
      tier: 3,
      difficulty: 'Production',
      definition: 'When `rerere.enabled = true`, Git records how you resolve each conflict hunk in `.git/rr-cache` and automatically reapplies the same resolution if that exact conflict recurs during rebases, merges, or bisect runs.',
      exampleLabel: 'Git Config',
      example: 'git config --global rerere.enabled true\ngit config --global rerere.autoupdate true\ngit rerere status',
      pitfall: 'If you record an incorrect conflict resolution once, rerere will keep reapplying it until you clear that entry with `git rerere forget <path>`.'
    },
    {
      index: 48,
      id: 'git-048',
      term: 'Bisect (git bisect)',
      tier: 3,
      difficulty: 'Production',
      definition: '`git bisect` performs binary search across commit history to pinpoint the exact commit that introduced a regression in O(log N) steps. With `git bisect run <script>`, Git automates the entire search using a unit test or reproducer script returning exit code 0 (good) or 1-124 (bad).',
      exampleLabel: 'Git CLI',
      example: 'git bisect start HEAD v2.3.0\ngit bisect run go test ./pkg/parser -run TestEdgeCase\ngit bisect reset',
      pitfall: 'Forgetting `git bisect reset` leaves you in detached HEAD state, and non-compiling historical commits need exit code 125 (`git bisect skip`) so they don\'t skew the search.'
    },
    {
      index: 49,
      id: 'git-049',
      term: 'Blame (git blame)',
      tier: 3,
      difficulty: 'Production',
      definition: '`git blame` annotates every line of a file with the commit SHA, author, and timestamp that last modified it. Pass `-w` to ignore whitespace, `-M` / `-C` to follow moved or copied lines across files, and `-L start,end` to scope to a specific function.',
      exampleLabel: 'Git CLI',
      example: 'git blame -w -C -L 40,85 internal/scheduler/queue.go',
      pitfall: 'Taking `git blame` at face value after a mass formatting commit hides the true origin of a bug unless you configure `--ignore-revs-file`.'
    },
    {
      index: 50,
      id: 'git-050',
      term: 'Pickaxe Search (git log -S / -G)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Pickaxe search finds commits that changed the history of a specific symbol or pattern. `-S <string>` finds commits where the occurrence count of `<string>` changed (added or removed), while `-G <regex>` matches any commit whose diff hunk contains the regex.',
      exampleLabel: 'Git CLI',
      example: 'git log -S "MaxIdleConns" --oneline\ngit log -G "timeout\\s*=\\s*[0-9]+" -p -- config/',
      pitfall: 'Using `-S` when a line was only modified (not added or deleted) returns zero results because the occurrence count stayed constant; switch to `-G` for in-place edits.'
    },
    {
      index: 51,
      id: 'git-051',
      term: 'Git Worktree (git worktree)',
      tier: 3,
      difficulty: 'Production',
      definition: '`git worktree` attaches multiple separate working directories to a single shared `.git` object database, letting you check out a hotfix branch or review a PR in parallel without stashing, recloning, or invalidating build caches.',
      exampleLabel: 'Git CLI',
      example: 'git worktree add ../repo-hotfix release/2.4\ngit worktree list\ngit worktree remove ../repo-hotfix',
      pitfall: 'Git prevents checking out the same branch in two worktrees simultaneously, and deleting a worktree directory with `rm -rf` instead of `git worktree remove` leaves stale metadata until `git worktree prune` runs.'
    },
    {
      index: 52,
      id: 'git-052',
      term: 'Client-Side Git Hooks',
      tier: 3,
      difficulty: 'Production',
      definition: 'Client-side hooks are executable scripts (such as `pre-commit`, `commit-msg`, and `pre-push`) that run automatically around local Git lifecycle events to enforce linting, formatting, or secret checks. Teams version them in-repo and point `core.hooksPath` to that directory.',
      exampleLabel: 'Git Config',
      example: 'git config core.hooksPath .githooks\nchmod +x .githooks/pre-commit\n# Bypass only when justified:\ngit commit --no-verify -m "wip"',
      pitfall: 'Client-side hooks are trivially bypassed with `--no-verify` and are never a security boundary; always mirror critical checks in CI or server-side hooks.'
    },
    {
      index: 53,
      id: 'git-053',
      term: 'Conventional Commits',
      tier: 3,
      difficulty: 'Production',
      definition: 'Conventional Commits is a structured commit message specification (`type(scope): description`, e.g., `feat:`, `fix:`, `feat!:`) that makes commit history machine-parseable for automated changelog generation and Semantic Versioning bumps.',
      exampleLabel: 'Git CLI',
      example: 'git commit -m "feat(auth)!: drop legacy SHA-1 session tokens" \\\n  -m "BREAKING CHANGE: clients must re-authenticate."',
      pitfall: 'Enforcing Conventional Commits on every intermediate WIP commit slows developers down; enforce it on PR titles when using squash merges instead.'
    },
    {
      index: 54,
      id: 'git-054',
      term: 'Semantic Versioning Tags',
      tier: 3,
      difficulty: 'Production',
      definition: 'Semantic Versioning (`MAJOR.MINOR.PATCH`, e.g., `v2.4.1`) encodes API compatibility guarantees into annotated Git tags so package managers (like Go modules and npm) and container build pipelines can resolve deterministic releases.',
      exampleLabel: 'Git CLI',
      example: 'git tag -a v2.4.1 -m "Fix connection leak in pool"\ngit push origin v2.4.1\ngit tag --list "v2.*" --sort=-v:refname',
      pitfall: 'Moving or deleting a published SemVer tag breaks Go module checksum databases (`sum.golang.org`) and causes non-reproducible Docker builds.'
    },
    {
      index: 55,
      id: 'git-055',
      term: 'Trunk-Based Development',
      tier: 3,
      difficulty: 'Production',
      definition: 'Trunk-Based Development is a branching model where all engineers integrate small, short-lived branches into a single always-releasable `main` branch daily, using feature flags rather than long-lived feature branches to hide incomplete work.',
      exampleLabel: 'Git CLI',
      example: 'git switch -c feat/checkout-v2 origin/main\n# Keep PRs small (< 400 LOC), merge same day:\ngit push -u origin feat/checkout-v2',
      pitfall: 'Adopting trunk-based development without fast CI, feature flags, and automated tests turns `main` into a broken integration bottleneck.'
    },
    {
      index: 56,
      id: 'git-056',
      term: 'Merge Queue',
      tier: 3,
      difficulty: 'Production',
      definition: 'A merge queue serializes approved pull requests by speculatively rebasing or merging each PR onto the latest queued `main` state and running CI before landing it. It eliminates "semantic merge conflicts" where two green PRs break `main` when combined.',
      exampleLabel: 'Git Config',
      example: '# Typical merge queue flow (GitHub / Mergify):\n# 1. PR approved + checks green -> enters queue\n# 2. Queue creates temporary merge group branch\n# 3. CI passes on combined state -> fast-forwards main',
      pitfall: 'Running slow, flaky 45-minute test suites inside a merge queue causes queue starvation; split fast blocking checks from nightly soak tests.'
    },
    {
      index: 57,
      id: 'git-057',
      term: 'Diff3 Conflict Style (zdiff3)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Setting `merge.conflictStyle = zdiff3` adds a third `|||||||` section inside conflict markers showing the original common-ancestor code alongside both sides, while trimming matching prefix/suffix lines. Seeing the base version turns guesswork conflict resolution into an obvious three-way comparison.',
      exampleLabel: 'Git Config',
      example: 'git config --global merge.conflictStyle zdiff3\n# Conflict block now shows:\n# <<<<<<< HEAD ... ||||||| base ... ======= ... >>>>>>> branch',
      pitfall: 'Sticking with the default two-way conflict style hides whether a line was added by one side or deleted by the other, leading to silent regressions.'
    },
    {
      index: 58,
      id: 'git-058',
      term: '.git-blame-ignore-revs',
      tier: 3,
      difficulty: 'Production',
      definition: '`.git-blame-ignore-revs` is a versioned file listing full 40-character SHAs of noisy bulk-formatting or lint-migration commits so `git blame` skips over them and attributes each line to the last substantive author.',
      exampleLabel: 'Git Config',
      example: '# .git-blame-ignore-revs\n# Run prettier across src/\n4f8c2e91b3a0d7f6e5c4b3a29182736455667788\n\ngit config blame.ignoreRevsFile .git-blame-ignore-revs',
      pitfall: 'Mixing functional logic changes into a bulk formatting commit listed in `.git-blame-ignore-revs` hides real behavior changes from future investigators.'
    },
    {
      index: 59,
      id: 'git-059',
      term: 'Patch Files (format-patch / git am)',
      tier: 3,
      difficulty: 'Production',
      definition: '`git format-patch` exports commits as mbox-formatted patch files preserving author, date, and message, while `git am` ("apply mailbox") replays them cleanly onto another repository. This workflow powers kernel development, air-gapped transfers, and cross-repo migrations.',
      exampleLabel: 'Git CLI',
      example: 'git format-patch -3 -o patches/ HEAD\ngit am --3way patches/*.patch',
      pitfall: 'Using `git apply` instead of `git am` only modifies the working tree and drops all commit metadata, author attribution, and commit boundaries.'
    },
    {
      index: 60,
      id: 'git-060',
      term: 'Submodule vs Subtree',
      tier: 3,
      difficulty: 'Production',
      definition: 'A Git submodule embeds a separate repository pinned to an exact commit SHA via a gitlink entry and `.gitmodules`, while `git subtree` merges an external repo\'s files directly into a subdirectory of the parent repo. Submodules keep histories isolated; subtrees keep clones simple at the cost of repo size.',
      exampleLabel: 'Git CLI',
      example: 'git submodule add https://github.com/org/proto.git proto\ngit submodule update --init --recursive\ngit subtree pull --prefix=vendor/lib repo main --squash',
      pitfall: 'Forgetting to push a submodule\'s new commit before pushing the parent repo leaves CI and teammates pointing at a nonexistent commit SHA.'
    },

    // =========================================================================
    // TIER 4: Internals & Edge Cases (#061–#080)
    // =========================================================================
    {
      index: 61,
      id: 'git-061',
      term: 'Content-Addressable Filesystem',
      tier: 4,
      difficulty: 'Internals',
      definition: 'At its core, Git is a key-value object store where the key is the cryptographic hash of the object\'s header (`<type> <size>\\0`) plus its content. Identical file contents stored anywhere in the repository or across history automatically deduplicate to a single object.',
      exampleLabel: 'Plumbing',
      example: 'printf "hello\\n" | git hash-object --stdin\n# ce013625030ba8dba906f756967f9e9ca394464a',
      pitfall: 'Modifying even a single byte of a file or commit metadata changes its hash and cascades upward through every parent tree and descendant commit.'
    },
    {
      index: 62,
      id: 'git-062',
      term: 'Object Model (Blob, Tree, Commit, Tag)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Git\'s entire data model consists of four immutable object types: blobs (raw file bytes without filenames), trees (directory listings mapping modes and names to blobs/subtrees), commits (tree pointer, parents, metadata), and annotated tags (signed/annotated pointers to other objects).',
      exampleLabel: 'Plumbing',
      example: 'git cat-file -t HEAD           # commit\ngit cat-file -p HEAD^{tree}    # list root tree entries\ngit cat-file -p HEAD:README.md # print blob content',
      pitfall: 'Assuming blobs store filenames or permissions causes confusion—file names and executable bits (`100644` vs `100755`) live exclusively inside tree objects.'
    },
    {
      index: 63,
      id: 'git-063',
      term: 'SHA-1 vs SHA-256 Object Format',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Git historically identified objects using 40-hex-character SHA-1 digests (hardened with SHA-1DC collision detection), and modern Git supports 64-hex-character SHA-256 repositories via `--object-format=sha256` for stronger collision resistance.',
      exampleLabel: 'Plumbing',
      example: 'git init --object-format=sha256 secure-repo\ngit rev-parse --show-object-format',
      pitfall: 'SHA-1 and SHA-256 repositories are not directly interoperable on most hosted Git forges yet; verify forge and CI support before migrating.'
    },
    {
      index: 64,
      id: 'git-064',
      term: 'Loose Objects',
      tier: 4,
      difficulty: 'Internals',
      definition: 'When Git first writes a new object, it compresses it with zlib and stores it as a standalone file under `.git/objects/<first-2-hex>/<remaining-38-hex>`. Sharding by the first two hex characters prevents a single directory from holding millions of files.',
      exampleLabel: 'Plumbing',
      example: 'git count-objects -vH\nls .git/objects/ce/\n# 013625030ba8dba906f756967f9e9ca394464a',
      pitfall: 'Accumulating tens of thousands of loose objects without repacking degrades filesystem I/O and wastes disk space because loose objects are never delta-compressed.'
    },
    {
      index: 65,
      id: 'git-065',
      term: 'Packfiles (.pack & .idx)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'During `git gc`, `git repack`, or network transfers, Git bundles loose objects into a binary `.pack` file paired with a `.idx` index file that maps object hashes to byte offsets for O(log N) lookup. Packfiles shrink repository storage dramatically.',
      exampleLabel: 'Plumbing',
      example: 'git verify-pack -v .git/objects/pack/pack-*.idx | head -n 10\ngit repack -a -d --depth=250 --window=250',
      pitfall: 'Having dozens of unmerged small packfiles (packfile explosion) forces Git to binary-search every `.idx` on lookups unless consolidated via `git gc` or a Multi-Pack Index.'
    },
    {
      index: 66,
      id: 'git-066',
      term: 'Delta Compression',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Inside packfiles, Git sorts similar objects by path and size, storing the newest version whole and older versions as compact binary deltas (`OBJ_OFS_DELTA` / `OBJ_REF_DELTA`) against a base object. Because newer snapshots are stored full, checking out `HEAD` stays fast.',
      exampleLabel: 'Plumbing',
      example: 'git rev-list --objects --all | \\\n  git cat-file --batch-check="%(objecttype) %(objectsize:disk) %(rest)" | \\\n  sort -k2 -nr | head -n 10',
      pitfall: 'Committing pre-compressed binary archives (`.zip`, `.mp4`, `.jar`) defeats delta compression because small edits scramble the entire compressed stream, bloating every clone.'
    },
    {
      index: 67,
      id: 'git-067',
      term: 'Commit-Graph File',
      tier: 4,
      difficulty: 'Internals',
      definition: 'The commit-graph file (`.git/objects/info/commit-graph`) is a binary cache of commit parent pointers, root tree IDs, and topological generation numbers. It accelerates `git log --graph`, `git merge-base`, and `git push` negotiation by orders of magnitude in large repos.',
      exampleLabel: 'Plumbing',
      example: 'git commit-graph write --reachable --changed-paths\ngit commit-graph verify',
      pitfall: 'Disabling `core.commitGraph` or never regenerating the commit-graph in a repo with 100k+ commits forces Git to decompress commit objects from packfiles on every walk.'
    },
    {
      index: 68,
      id: 'git-068',
      term: 'Multi-Pack Index (MIDX)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'A Multi-Pack Index (`.git/objects/pack/multi-pack-index`) indexes objects across multiple packfiles in a single sorted lookup table, avoiding O(P * log N) searches across dozens of `.idx` files without having to rewrite gigabytes of existing packs.',
      exampleLabel: 'Plumbing',
      example: 'git multi-pack-index write --bitmap\ngit multi-pack-index verify',
      pitfall: 'Manually deleting a `.pack` file without running `git multi-pack-index expire` or `repack` corrupts the MIDX until rebuilt.'
    },
    {
      index: 69,
      id: 'git-069',
      term: 'Reachability Bitmaps',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Reachability bitmaps (`.bitmap` files) store EWAH-compressed bitsets recording which objects are reachable from selected commits. On Git servers, bitmaps turn expensive object-graph walks during `git clone` and `git fetch` into fast bitwise operations.',
      exampleLabel: 'Plumbing',
      example: 'git repack -adb\n# Or with MIDX:\ngit multi-pack-index write --bitmap',
      pitfall: 'Generating bitmaps on repositories with aggressive shallow/partial clone patterns requires careful tuning, as stale bitmaps increase memory usage without accelerating fetches.'
    },
    {
      index: 70,
      id: 'git-070',
      term: 'Plumbing vs Porcelain Commands',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Git splits its CLI into human-friendly "porcelain" commands (`status`, `commit`, `switch`) whose output format may evolve, and low-level "plumbing" commands (`rev-parse`, `for-each-ref`, `update-index`, `ls-tree`) designed for stable, scriptable automation.',
      exampleLabel: 'Plumbing',
      example: 'git for-each-ref --format="%(refname:short) %(objectname:short)" refs/heads/\ngit status --porcelain=v2 --branch',
      pitfall: 'Parsing human-readable `git branch` or `git status` output in CI scripts breaks across Git upgrades or localized user configs; always use plumbing or `--porcelain`.'
    },
    {
      index: 71,
      id: 'git-071',
      term: 'git cat-file & git hash-object',
      tier: 4,
      difficulty: 'Internals',
      definition: '`git cat-file` inspects raw object types (`-t`), sizes (`-s`), and pretty-printed contents (`-p`), while `git hash-object -w` computes the hash and writes a new blob directly into `.git/objects`. Together they let you debug or construct objects programmatically.',
      exampleLabel: 'Plumbing',
      example: 'SHA=$(printf "v1\\n" | git hash-object -w --stdin)\ngit cat-file -t "$SHA"\ngit cat-file -p "$SHA"',
      pitfall: 'Using `git cat-file -p` inside a tight shell loop spawns thousands of processes; use `git cat-file --batch` to stream millions of object queries in one process.'
    },
    {
      index: 72,
      id: 'git-072',
      term: 'git rev-parse',
      tier: 4,
      difficulty: 'Internals',
      definition: '`git rev-parse` translates human revision expressions (`HEAD~2`, `v1.0^{commit}`, `@{upstream}`) into full canonical SHAs and exposes repository layout paths (`--show-toplevel`, `--git-dir`, `--is-inside-work-tree`) for scripts.',
      exampleLabel: 'Plumbing',
      example: 'git rev-parse --show-toplevel\ngit rev-parse --short=12 HEAD\ngit rev-parse --verify --quiet refs/heads/release/2.4',
      pitfall: 'Using `git rev-parse --git-dir` inside a linked worktree returns the worktree\'s private git dir rather than the shared repo dir; use `--git-common-dir` when targeting shared hooks or config.'
    },
    {
      index: 73,
      id: 'git-073',
      term: 'git update-ref & Symbolic Refs',
      tier: 4,
      difficulty: 'Internals',
      definition: '`git update-ref` atomically updates or deletes references using lockfiles (`.lock`) and compare-and-swap (`<newvalue> <oldvalue>`), while `git symbolic-ref` reads or writes indirections like `HEAD -> refs/heads/main`.',
      exampleLabel: 'Plumbing',
      example: 'git symbolic-ref HEAD\ngit update-ref refs/heads/deploy <new-sha> <expected-old-sha>\ngit update-ref --stdin < batch-updates.txt',
      pitfall: 'Editing files under `.git/refs/` directly with `echo` bypasses lockfiles, reflogs, and packed-refs, risking silent race conditions or corrupted refs.'
    },
    {
      index: 74,
      id: 'git-074',
      term: 'Packed Refs (packed-refs)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'To avoid thousands of tiny files under `.git/refs/`, `git pack-refs` consolidates static branches and tags into a single sorted `.git/packed-refs` file. When a packed ref is updated, Git writes a loose ref that shadows the packed entry until the next pack.',
      exampleLabel: 'Plumbing',
      example: 'git pack-refs --all\nhead -n 10 .git/packed-refs',
      pitfall: 'Scripts that list branches by globbing `.git/refs/heads/*` miss packed branches completely; always query refs via `git for-each-ref` or `git show-ref`.'
    },
    {
      index: 75,
      id: 'git-075',
      term: 'Reftable Backend',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Reftable is Git\'s modern binary, log-structured reference storage backend (`--ref-format=reftable`) that replaces loose ref files and `packed-refs`. It provides atomic multi-ref transactions, prefix compression, case-insensitive filesystem safety, and fast lookups at millions of refs.',
      exampleLabel: 'Plumbing',
      example: 'git init --ref-format=reftable my-repo\ngit refs migrate --ref-format=reftable\ngit rev-parse --show-ref-format',
      pitfall: 'Legacy third-party tools or custom scripts that read `.git/refs/` directly fail on reftable repos; ensure tooling uses Git CLI plumbing or libgit2 with reftable support.'
    },
    {
      index: 76,
      id: 'git-076',
      term: 'Index File Format (.git/index)',
      tier: 4,
      difficulty: 'Internals',
      definition: '`.git/index` is a sorted binary table mapping every tracked path to its blob SHA, file mode, and filesystem `stat` metadata (`mtime`, `ctime`, size, inode). Caching `stat` info lets `git status` skip hashing unchanged files, while conflict entries occupy stages 1 (base), 2 (ours), and 3 (theirs).',
      exampleLabel: 'Plumbing',
      example: 'git ls-files --stage | head -n 10\ngit ls-files --unmerged',
      pitfall: 'Touching file timestamps en masse (e.g., via recursive `chmod` or container volume remounts) invalidates the index stat cache and forces Git to re-hash the entire tree ("racy git" / slow `status`).'
    },
    {
      index: 77,
      id: 'git-077',
      term: 'Tree-ish & Commit-ish',
      tier: 4,
      difficulty: 'Internals',
      definition: 'A commit-ish is any reference that resolves to a commit object (a commit SHA, branch, or annotated tag pointing to a commit), while a tree-ish resolves to a tree object (any commit-ish, a tree SHA, or `HEAD:subdir`). Commands like `git archive` and `git diff` accept tree-ishes directly.',
      exampleLabel: 'Plumbing',
      example: 'git rev-parse v2.0.0^{commit}   # peel annotated tag to commit\ngit archive --format=tar.gz v2.0.0:cmd/api -o api.tar.gz',
      pitfall: 'Passing an annotated tag SHA where a commit SHA is strictly required fails unless you peel it with `^{commit}`.'
    },
    {
      index: 78,
      id: 'git-078',
      term: 'Garbage Collection (git gc & git prune)',
      tier: 4,
      difficulty: 'Internals',
      definition: '`git gc` packs loose objects, consolidates packfiles, packs refs, updates commit-graphs, and prunes unreachable objects older than `gc.pruneExpire` (default 2 weeks). Unreachable objects referenced only by recent reflogs remain protected until reflog expiration.',
      exampleLabel: 'Plumbing',
      example: 'git gc --auto\ngit gc --aggressive --prune=now',
      pitfall: 'Running `git gc --prune=now` on an active shared repository while another process is writing objects can delete newly written unreferenced objects mid-push.'
    },
    {
      index: 79,
      id: 'git-079',
      term: 'Repository Integrity (git fsck)',
      tier: 4,
      difficulty: 'Internals',
      definition: '`git fsck` verifies the cryptographic hashes, structural validity, and connectivity of every object in the database, reporting missing, corrupt, or dangling objects. Passing `--lost-found` writes dangling blobs and commits to `.git/lost-found/` for forensic recovery.',
      exampleLabel: 'Plumbing',
      example: 'git fsck --full --strict\ngit fsck --lost-found',
      pitfall: 'Panicking over "dangling commit" or "dangling blob" messages—dangling objects are normal leftovers from amends, rebases, and dropped stashes, not repository corruption.'
    },
    {
      index: 80,
      id: 'git-080',
      term: 'Git Wire Protocol v2',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Wire Protocol v2 redesigns Git\'s fetch/clone negotiation so servers no longer dump all refs upfront; instead, clients send `ls-refs` with prefix filters and negotiate capabilities cleanly. In repositories with 100k+ refs, v2 slashes fetch latency and bandwidth dramatically.',
      exampleLabel: 'Git Config',
      example: 'git config --global protocol.version 2\nGIT_TRACE_PACKET=1 git ls-remote origin refs/heads/main',
      pitfall: 'Corporate SSH proxies or older HTTP reverse proxies that strip `Git-Protocol: version=2` headers silently downgrade clients to v0, causing sluggish fetches.'
    },

    // =========================================================================
    // TIER 5: Scale & Distributed Trade-offs (#081–#100)
    // =========================================================================
    {
      index: 81,
      id: 'git-081',
      term: 'Shallow Clone (--depth)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'A shallow clone (`git clone --depth 1`) downloads only the latest `N` commits of a branch rather than the entire history, cutting CI checkout time and disk usage from minutes to seconds. Add `--single-branch` to avoid fetching other branches.',
      exampleLabel: 'Git CLI',
      example: 'git clone --depth 1 --single-branch --branch main https://github.com/org/app.git\n# Expand history later if needed:\ngit fetch --unshallow',
      pitfall: 'Running `git describe`, `git merge-base`, or Sonar/linter diff checks in a `--depth 1` CI runner fails when the base commit is outside the shallow boundary.'
    },
    {
      index: 82,
      id: 'git-082',
      term: 'Partial Clone (--filter=blob:none)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Partial clone downloads the full commit and tree graph immediately while omitting file blobs (`--filter=blob:none`, blobless) or trees (`--filter=tree:0`, treeless) until they are actually needed. Blobless clones keep `git log` fast locally while avoiding gigabytes of historical file payloads.',
      exampleLabel: 'Git CLI',
      example: 'git clone --filter=blob:none https://github.com/org/monorepo.git\n# For ephemeral CI builds:\ngit clone --filter=tree:0 --no-checkout https://github.com/org/monorepo.git',
      pitfall: 'Running `git log -S` or `git grep` across history in a blobless clone triggers thousands of on-demand network fetches unless scoped to a path or recent range.'
    },
    {
      index: 83,
      id: 'git-083',
      term: 'Promisor Remote',
      tier: 5,
      difficulty: 'Scale',
      definition: 'A promisor remote is the server configured to lazily supply missing objects omitted during a partial clone. Git marks packfiles from a promisor remote with a `.promisor` file so `git fsck` and `git gc` know missing referenced objects can be fetched on demand.',
      exampleLabel: 'Git Config',
      example: '# .git/config in a partial clone\n[remote "origin"]\n  promisor = true\n  partialclonefilter = blob:none',
      pitfall: 'Going offline with a partial clone breaks operations that touch uncached historical blobs because the promisor remote is unreachable.'
    },
    {
      index: 84,
      id: 'git-084',
      term: 'Sparse Checkout (Cone Mode)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Sparse checkout populates your working tree with only the specific directories you need in a monorepo, leaving everything else absent from disk. Cone mode (`--cone`) restricts patterns to directory prefixes rather than arbitrary globs, enabling O(1) path matching.',
      exampleLabel: 'Git CLI',
      example: 'git clone --filter=blob:none --sparse https://github.com/org/monorepo.git\ncd monorepo\ngit sparse-checkout set --cone services/billing libs/auth',
      pitfall: 'Using non-cone gitignore-style patterns disables the sparse index optimization and forces Git to evaluate expensive regexes against every tracked path.'
    },
    {
      index: 85,
      id: 'git-085',
      term: 'Sparse Index',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Sparse index (`index.sparse = true`) collapses out-of-cone directories in `.git/index` into single tree entries instead of listing every file inside them. In a 1M-file monorepo, this shrinks the index from hundreds of megabytes to a few kilobytes, keeping `git status` sub-second.',
      exampleLabel: 'Git CLI',
      example: 'git sparse-checkout init --cone --sparse-index\ngit config index.sparse true\ngit status',
      pitfall: 'Running third-party Git wrappers or old Git versions that do not understand sparse index entries forces Git to expand the full index back onto disk.'
    },
    {
      index: 86,
      id: 'git-086',
      term: 'FSMonitor & Untracked Cache',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Git\'s built-in FSMonitor daemon (`core.fsmonitor = true`) subscribes to OS filesystem events so `git status` only inspects files that actually changed instead of calling `lstat()` across the entire working tree. Paired with `core.untrackedCache`, status stays fast on huge trees.',
      exampleLabel: 'Git Config',
      example: 'git config core.fsmonitor true\ngit config core.untrackedCache true\ngit fsmonitor--daemon status',
      pitfall: 'Enabling FSMonitor on network-mounted filesystems (NFS/SMB) or inside minimal containers without OS watch support can silently miss changes or fail to start.'
    },
    {
      index: 87,
      id: 'git-087',
      term: 'Background Maintenance (git maintenance)',
      tier: 5,
      difficulty: 'Scale',
      definition: '`git maintenance start` schedules periodic OS background tasks (hourly prefetch, daily commit-graph and loose-object packing, weekly incremental repack) so repositories stay fast without ever pausing your terminal for a foreground `git gc`.',
      exampleLabel: 'Git CLI',
      example: 'git maintenance start\ngit maintenance run --task=commit-graph\ngit config --global --get-all maintenance.repo',
      pitfall: 'Background `prefetch` updates refs under `refs/prefetch/` rather than `refs/remotes/origin/`, so you still run `git fetch` to advance remote-tracking branches (which then completes almost instantly).'
    },
    {
      index: 88,
      id: 'git-088',
      term: 'Scalar CLI',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Scalar is a companion CLI bundled with modern Git that configures all monorepo scaling features in a single command: partial clone (`blob:none`), cone-mode sparse checkout, sparse index, FSMonitor, commit-graph, and background maintenance.',
      exampleLabel: 'Git CLI',
      example: 'scalar clone https://github.com/org/monorepo.git\ncd monorepo/src\ngit sparse-checkout add services/orders\nscalar diagnose',
      pitfall: 'Assuming Scalar requires a proprietary server—Scalar works with any standard Git host that supports Wire Protocol v2 and partial clone.'
    },
    {
      index: 89,
      id: 'git-089',
      term: 'Git LFS (Large File Storage)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Git LFS replaces large binary assets (ML weights, media, datasets) in the Git object database with tiny text pointer files while storing the actual binary blobs on an external LFS server. Clean/smudge filters transparently swap pointers for binaries on checkout.',
      exampleLabel: 'Git CLI',
      example: 'git lfs install\ngit lfs track "*.onnx" "*.parquet"\ngit add .gitattributes model.onnx',
      pitfall: 'Tracking a file type in LFS *after* large binaries were already committed does not shrink existing history; you must migrate history with `git lfs migrate import`.'
    },
    {
      index: 90,
      id: 'git-090',
      term: 'History Rewriting (git-filter-repo)',
      tier: 5,
      difficulty: 'Scale',
      definition: '`git-filter-repo` is the modern, fast replacement for `git filter-branch` used to purge leaked secrets, strip oversized binaries, or split a subdirectory into its own repository with full history preserved.',
      exampleLabel: 'Git CLI',
      example: 'git filter-repo --invert-paths --path secrets/prod.key\n# Or extract a service into a standalone repo:\ngit filter-repo --subdirectory-filter services/billing/',
      pitfall: 'Purging a secret from Git history is never sufficient on its own—rotate and revoke the exposed credential immediately, and assume forks or CI caches already fetched it.'
    },
    {
      index: 91,
      id: 'git-091',
      term: 'Commit & Tag Signing (GPG / SSH)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Cryptographic signing embeds a GPG, SSH, or X.509 signature inside commit and annotated tag objects so consumers can verify author authenticity independently of spoofable `user.name` / `user.email` headers. SSH signing (`gpg.format = ssh`) eliminates GPG keyring overhead.',
      exampleLabel: 'Git Config',
      example: 'git config --global gpg.format ssh\ngit config --global user.signingkey ~/.ssh/id_ed25519.pub\ngit config --global commit.gpgsign true\ngit config --global tag.gpgsign true',
      pitfall: 'Unsigned commits can impersonate any teammate\'s email trivially; enforce signature verification on release tags and protected branches in CI.'
    },
    {
      index: 92,
      id: 'git-092',
      term: 'allowedSignersFile Verification',
      tier: 5,
      difficulty: 'Scale',
      definition: 'When using SSH commit signing, `gpg.ssh.allowedSignersFile` maps trusted email principals to their public SSH keys so `git log --show-signature` and `git verify-commit` can cryptographically validate signatures locally and in CI.',
      exampleLabel: 'Git Config',
      example: '# ~/.ssh/allowed_signers\nalice@company.com namespaces="git" ssh-ed25519 AAAAC3Nza...\n\ngit config gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers\ngit verify-tag v2.4.0',
      pitfall: 'Checking only that a signature *exists* without pinning trusted keys in an `allowedSignersFile` lets any attacker sign commits with their own self-generated key.'
    },
    {
      index: 93,
      id: 'git-093',
      term: 'Server-Side Hooks (pre-receive / update)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Server-side hooks execute on the remote Git host during a push: `pre-receive` inspects all ref updates atomically (rejecting the entire push on non-zero exit), while `update` runs once per branch. Unlike client hooks, they cannot be bypassed by contributors.',
      exampleLabel: 'Plumbing',
      example: '#!/usr/bin/env bash\n# hooks/pre-receive: block pushes containing .pem files\nwhile read oldrev newrev refname; do\n  git diff --name-only "$oldrev" "$newrev" | grep -q "\\.pem$" && exit 1\ndone',
      pitfall: 'Running slow external API calls or full builds inside `pre-receive` blocks push connections and triggers client timeouts; keep server hooks fast and deterministic.'
    },
    {
      index: 94,
      id: 'git-094',
      term: 'Branch Protection & Rulesets',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Branch protection and repository rulesets enforce server-side invariants on critical refs (`main`, `release/*`): blocking force pushes and deletions, requiring signed commits, enforcing linear history, and mandating passing CI status checks plus reviewer approvals.',
      exampleLabel: 'Git Config',
      example: '# Typical production ruleset for refs/heads/main:\n# - Restrict direct pushes (PR + merge queue only)\n# - Require 2 approvals + CODEOWNERS review\n# - Require signed commits + status checks',
      pitfall: 'Protecting `main` while leaving `release/*` or `refs/tags/v*` unprotected allows an attacker or misconfigured script to overwrite release tags feeding production Docker builds.'
    },
    {
      index: 95,
      id: 'git-095',
      term: 'CODEOWNERS Governance',
      tier: 5,
      difficulty: 'Scale',
      definition: 'A `CODEOWNERS` file maps directory and glob patterns to owning teams or individuals so pull requests touching sensitive paths (such as `infra/`, `auth/`, or `Dockerfile`) automatically require approval from the domain owners.',
      exampleLabel: 'Git Config',
      example: '# .github/CODEOWNERS\n*                  @org/platform-eng\n/services/billing/ @org/payments-team\n/migrations/       @org/dba-reviewers\nDockerfile         @org/security-eng',
      pitfall: 'Assigning individual engineers instead of GitHub/GitLab teams in `CODEOWNERS` creates single points of failure whenever someone is on vacation or changes teams.'
    },
    {
      index: 96,
      id: 'git-096',
      term: 'Bare & Mirror Repositories',
      tier: 5,
      difficulty: 'Scale',
      definition: 'A bare repository (`git init --bare`) contains only the `.git` database with no working tree, making it safe to receive pushes as a remote server. A mirror clone (`git clone --mirror`) is a bare repo configured to replicate every ref (branches, tags, notes) 1:1 for backups or host migrations.',
      exampleLabel: 'Git CLI',
      example: 'git clone --mirror git@old-host:org/repo.git\ncd repo.git\ngit push --mirror git@new-host:org/repo.git',
      pitfall: 'Running `git push --mirror` to a repository that has read-only forge refs (like `refs/pull/*`) fails unless you prune or filter those refs first.'
    },
    {
      index: 97,
      id: 'git-097',
      term: 'Git Bundle (git bundle)',
      tier: 5,
      difficulty: 'Scale',
      definition: '`git bundle` packages objects and refs into a single self-contained binary file that acts as an offline remote for `clone` and `fetch`. Teams use bundles for air-gapped deployments, disaster recovery backups, and CDN-hosted clone acceleration (bundle URIs).',
      exampleLabel: 'Git CLI',
      example: 'git bundle create release-2.4.bundle main ^v2.3.0\ngit bundle verify release-2.4.bundle\ngit fetch release-2.4.bundle main:refs/heads/imported',
      pitfall: 'Creating an incremental bundle without verifying that the target repo already has the prerequisite base commits causes `git bundle verify` to fail on the receiving side.'
    },
    {
      index: 98,
      id: 'git-098',
      term: 'Secret Scanning & Push Protection',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Secret scanning inspects commits and diffs for API keys, private keys, and cloud tokens using high-entropy and provider-specific patterns. Push protection blocks leaked credentials at the remote before the commit ever enters shared history.',
      exampleLabel: 'Git CLI',
      example: '# Local pre-push check with gitleaks:\ngitleaks detect --source . --log-opts="origin/main..HEAD"',
      pitfall: 'Assuming deleting a secret in a follow-up commit removes it—every prior commit remains reachable in the Git object database and visible to anyone who clones.'
    },
    {
      index: 99,
      id: 'git-099',
      term: 'Transfer Integrity (transfer.fsckObjects)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Enabling `transfer.fsckObjects = true` (plus `fetch.fsckObjects` and `receive.fsckObjects`) forces Git to validate every incoming object\'s hash, tree sorting, and structural integrity during `fetch` and `push`, blocking malformed or maliciously crafted packfiles.',
      exampleLabel: 'Git Config',
      example: 'git config --global transfer.fsckObjects true\ngit config --global fetch.fsckObjects true\ngit config --global receive.fsckObjects true',
      pitfall: 'Very old legacy repositories sometimes contain minor historical quirks (like invalid timezone offsets) that require targeted `fsck.<msg-id> = warn` overrides rather than disabling fsck globally.'
    },
    {
      index: 100,
      id: 'git-100',
      term: 'Monorepo vs Polyrepo Trade-offs',
      tier: 5,
      difficulty: 'Scale',
      definition: 'A monorepo co-locates multiple services and shared libraries in one Git repository for atomic cross-service refactors and unified tooling, while polyrepos isolate blast radius, permissions, and release cadences per service. Monorepos require investment in sparse checkout, affected-target CI, and build caching to stay fast.',
      exampleLabel: 'Git CLI',
      example: '# Inspect changed services in a monorepo for affected-target CI:\ngit diff --name-only origin/main...HEAD | cut -d/ -f1-2 | sort -u',
      pitfall: 'Migrating to a monorepo without affected-target CI and sparse-checkout tooling turns every single-line change into a full-org rebuild and merge-queue bottleneck.'
    }
  ]
};
