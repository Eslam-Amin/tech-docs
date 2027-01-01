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
    {
      "index": 1,
      "id": "git-001",
      "term": "Snapshots, Not Diffs: How Git Actually Models History",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Unlike legacy version control systems (CVS, Subversion) that store a base file plus a sequential chain of line-by-line delta patches, Git models every commit as a complete, immutable photograph of your entire project directory tree at a single moment in time. If a file did not change between commits, Git does not duplicate its bytes; instead, the new snapshot simply points back to the identical previously stored file object. Think of your repository history as a linked photo album where unchanged pages are shared by reference, making branch switching and historical inspection instantaneous.",
      "underTheHood": "Every file version is hashed with SHA-1 (or SHA-256 in modern object-format repos) over a header and its raw content to create a content-addressed blob object stored under .git/objects/. Directory listings are stored as tree objects that map filenames and file modes to blob or nested tree SHAs, and each commit object records a single root tree SHA, zero or more parent commit SHAs, author/committer metadata, and the commit message. Because identical file contents always hash to the exact same blob SHA, Git achieves automatic deduplication across the entire DAG without computing diffs at commit time. Diffs are calculated on the fly only when you run commands like git diff or git show, and delta compression is deferred to background packfile generation (.pack/.idx) inside git gc.",
      "exampleLabel": "Git CLI",
      "example": "# Create a fresh repo and inspect the snapshot objects directly\ngit init snapshot-demo && cd snapshot-demo\nprintf 'hello v1\\n' > app.txt\ngit add app.txt && git commit -m \"Initial snapshot\"\n# Inspect the commit object to see its root tree SHA (not a diff)\ngit cat-file -p HEAD\n# List the exact blob SHA referenced by that commit's root tree\ngit ls-tree -r HEAD\n# Add a second file without modifying app.txt\nprintf 'config=prod\\n' > env.txt\ngit add env.txt && git commit -m \"Add env config\"\n# Notice app.txt keeps the exact same blob SHA in the new snapshot\ngit ls-tree -r HEAD",
      "productionUseCase": "Understanding the snapshot model explains why switching branches in a 50,000-file enterprise repository takes milliseconds instead of replaying thousands of historical patches. When a production incident forces you to jump from an active feature branch to a release tag from six months ago, Git simply reads that commit's root tree object and materializes the exact files into your working directory.",
      "pitfalls": [
        "Assuming Git stores diffs per commit leads engineers to commit large binary files (videos, compiled artifacts, SQLite dumps) thinking small edits only add tiny deltas; in reality every modified binary writes a full new uncompressed blob until repacked, permanently bloating clone sizes.",
        "Confusing the diff output of git show or git log -p with Git's underlying storage format causes confusion during merges and rebases, where Git actually compares three full snapshots rather than blindly replaying text patches.",
        "Deleting a secret file in a follow-up commit does not erase it from Git history because earlier snapshot trees still reference the original blob SHA, leaving leaked credentials intact in .git/objects/."
      ],
      "whenToUse": "Apply this mental model whenever you reason about branching, merging, cherry-picking, rebasing, or repository disk usage so every Git command maps cleanly to tree pointers and immutable objects.",
      "whenNotToUse": "Do not assume Git stores loose snapshots uncompressed forever on disk or over the wire; when optimizing multi-gigabyte monorepos or network fetches, account for packfile delta compression and Git LFS pointers.",
      "relatedTerms": [
        {
          "label": "The .git Directory Anatomy",
          "href": "#git-003",
          "relation": "Next"
        },
        {
          "label": "Git as a Content-Addressable Merkle DAG Filesystem",
          "href": "#git-061",
          "relation": "Related"
        },
        {
          "label": "Docker CAS, Merkle DAGs & Layer SHA256 DiffIDs",
          "href": "docker.html#docker-069",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 2,
      "id": "git-002",
      "term": "Initializing & Cloning Repositories (git init vs. git clone)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Every Git workflow starts in one of two ways: creating a brand-new empty repository on your machine with git init, or copying an existing repository along with its complete commit history and remote link using git clone. While git init only creates a hidden .git database with no commits and no remote server configured, git clone downloads the full object database, sets up a default remote named origin, and checks out the default branch into your working directory in one step.",
      "underTheHood": "Running git init creates the .git/ directory structure, populates default templates (hooks, info/exclude), sets .git/HEAD to a symbolic reference (typically ref: refs/heads/main when init.defaultBranch is configured), and leaves the repository in an unborn-branch state until the first commit creates the branch ref file. Running git clone executes an automated sequence: it initializes .git/, adds [remote \"origin\"] and fetch refspecs to .git/config, negotiates and downloads packfiles over HTTPS or SSH via the Git wire protocol, populates refs/remotes/origin/* tracking refs, creates a local branch tracking origin/HEAD, and populates both .git/index and the working directory.",
      "exampleLabel": "Git CLI",
      "example": "# Scenario 1: Start a new local project with an explicit default branch\nmkdir billing-service && cd billing-service\ngit init -b main\ngit remote add origin git@github.com:acme/billing-service.git\n\n# Scenario 2: Clone an existing repository into a custom folder\ngit clone git@github.com:acme/payments-api.git ./payments\ncd ./payments\n# Verify the remote URL and tracking branch automatically wired by clone\ngit remote -v\ngit branch -vv",
      "productionUseCase": "Onboarding onto an existing microservice always starts with git clone so developers inherit the complete commit history, tags, and origin remote configuration immediately. Conversely, scaffolding a greenfield internal tool or Infrastructure-as-Code module starts with git init -b main followed by an initial commit before linking an empty remote repository.",
      "pitfalls": [
        "Running git init inside a parent directory like $HOME or C:\\Users\\name accidentally turns your entire home directory into a Git repository, causing every nested folder to show thousands of untracked files in git status.",
        "Re-running git init inside an existing cloned repository does not wipe history, but it can silently overwrite custom configuration or re-apply template hooks if not understood; never use git init to 'reset' a broken clone.",
        "Cloning over HTTPS without a credential helper instead of SSH keys repeatedly prompts for tokens or fails in automated scripts, whereas cloning with --depth 1 without realizing it creates a shallow repo breaks git log and merge-base operations."
      ],
      "whenToUse": "Use git init -b main when starting a brand-new local project from scratch; use git clone when joining an existing codebase or copying a template repository with its history and remote already intact.",
      "whenNotToUse": "Do not use git clone to grab a second copy of a repository just to work on two branches simultaneously on the same machine; use git worktree instead to share one .git object database without duplicating gigabytes of history.",
      "relatedTerms": [
        {
          "label": "The .git Directory Anatomy",
          "href": "#git-003",
          "relation": "Next"
        },
        {
          "label": "Remotes, Remote-Tracking Branches & Upstream Links",
          "href": "#git-034",
          "relation": "Related"
        },
        {
          "label": "Go Modules & Dependency Manifests (go.mod & go.sum)",
          "href": "golang.html#golang-002",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 3,
      "id": "git-003",
      "term": "The .git Directory Anatomy (HEAD, config, objects, refs, index)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "The hidden .git directory at the root of your project is the entire Git repository; everything outside it is just a temporary checkout of files you edit. Inside .git live five core components: HEAD (which branch or commit you are currently standing on), config (repository-specific settings and remotes), objects (the immutable database of all file blobs, trees, and commits), refs (human-readable branch and tag pointers), and index (the binary staging area holding your next commit).",
      "underTheHood": ".git/HEAD is a plain-text file containing either a symbolic ref like 'ref: refs/heads/main' or a raw 40-character commit SHA when in detached HEAD state. .git/objects/ stores zlib-compressed loose objects sharded into 256 two-hex-character subdirectories (e.g., .git/objects/ab/cdef...) alongside consolidated packfiles in .git/objects/pack/. .git/refs/heads/ and .git/refs/tags/ hold 41-byte files (40 hex chars plus newline) pointing to commit or tag SHAs, while .git/index is a binary cache storing sorted path entries, file stat metadata (mtime, size, inode), and staged blob SHAs so Git can detect edits without rehashing every file.",
      "exampleLabel": "Git CLI",
      "example": "# Inspect the top-level layout of the hidden .git database\nls -la .git\n# Read .git/HEAD to see which branch ref is currently active\ncat .git/HEAD\n# Read the exact commit SHA stored in the active local branch ref\ncat .git/refs/heads/main\n# Inspect repository-local configuration (remotes, branch tracking)\ncat .git/config\n# Count loose object files vs packed objects in .git/objects\ngit count-objects -vH",
      "productionUseCase": "When a developer hits a mysterious lock error ('Unable to create .git/index.lock: File exists') or suspects a corrupted remote URL or hook in CI, knowing the exact anatomy of .git lets you diagnose the issue in seconds by inspecting .git/HEAD, .git/config, and .git/hooks without guessing or re-cloning a multi-gigabyte repository.",
      "pitfalls": [
        "Copying a project folder into a Docker build context without excluding .git in .dockerignore leaks the entire repository history, internal commit messages, and potentially old secrets directly into production container images.",
        "Manually editing or deleting files inside .git/objects/ or truncating .git/index corrupts the repository database and can permanently destroy unpushed commits; always inspect .git read-only and mutate via Git plumbing or porcelain commands.",
        "Deleting a stale .git/index.lock file while another Git process (such as an IDE background fetch or pre-commit hook) is still actively writing to the index can corrupt the staging file."
      ],
      "whenToUse": "Inspect .git files directly (read-only) when debugging detached HEAD states, verifying active remote URLs, auditing local Git hooks, or checking object storage bloat with git count-objects.",
      "whenNotToUse": "Never hand-edit .git/refs/, .git/HEAD, or .git/objects/ in normal development; use standard Git commands (git switch, git update-ref, git config, git gc) that enforce atomic locking and reflog recording.",
      "relatedTerms": [
        {
          "label": "Snapshots, Not Diffs: How Git Actually Models History",
          "href": "#git-001",
          "relation": "Prerequisite"
        },
        {
          "label": "The Three Trees Architecture",
          "href": "#git-004",
          "relation": "Next"
        },
        {
          "label": "Build Context & Preventing Context Bloat with .dockerignore",
          "href": "docker.html#docker-007",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 4,
      "id": "git-004",
      "term": "The Three Trees Architecture (Working Directory, Staging Index & HEAD)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Git does not jump directly from editing a file to saving a commit; instead, it manages three distinct file trees at all times. The Working Directory is your sandbox on disk where you edit files; the Staging Index (cache) is your draft blueprint of the exact snapshot you plan to commit next; and HEAD is the immutable tree of your last recorded commit. Almost every daily Git command simply copies files or compares differences between these three trees.",
      "underTheHood": "HEAD resolves through .git/HEAD to a commit object and its immutable root tree SHA inside .git/objects/. The Staging Index is persisted in .git/index as a flat sorted list of pathname-to-blob-SHA mappings plus filesystem stat caches. Running git add hashes modified working-directory files into new blobs in .git/objects/ and updates their entries in .git/index. Running git commit converts the flat .git/index into nested tree objects, creates a commit object pointing to the previous HEAD as parent, and advances the current branch ref so HEAD now matches the Index. Commands like git diff compare Working Directory vs. Index, git diff --staged compares Index vs. HEAD, and git restore copies snapshots back from Index or HEAD.",
      "exampleLabel": "Git CLI",
      "example": "# 1. HEAD, Index, and Working Directory start identical\nprintf 'v1\\n' > service.go\ngit add service.go && git commit -m \"Add service v1\"\n# 2. Edit Working Directory only (WD=v2, Index=v1, HEAD=v1)\nprintf 'v2\\n' > service.go\ngit diff                  # Compares Working Directory against Index\n# 3. Stage the edit into Index (WD=v2, Index=v2, HEAD=v1)\ngit add service.go\ngit diff --staged         # Compares Index against HEAD\n# 4. Edit again without staging (WD=v3, Index=v2, HEAD=v1)\nprintf 'v3\\n' > service.go\ngit status -s             # Shows 'MM service.go' (staged AND unstaged edits)",
      "productionUseCase": "The Three-Tree model empowers engineers to work on a messy debugging session—adding temporary print statements alongside a genuine bug fix—and stage only the clean bug fix into the Index for commit while keeping diagnostic edits safely in the Working Directory.",
      "pitfalls": [
        "Editing a file after running git add and then immediately running git commit without re-staging commits only the older version captured in the Index, leaving your latest Working Directory fix behind in an uncommitted state.",
        "Treating the Staging Index as a temporary holding pen for 'only changed files' rather than a full snapshot of the next commit leads to confusion when git rm or git restore --staged modifies Index entries.",
        "Running git commit -a blindly bypasses the Staging Index for all modified tracked files, frequently sweeping debug logs, temporary config tweaks, or half-finished edits into shared commits."
      ],
      "whenToUse": "Use the Three-Tree model as your mental map before running any state-changing command (add, diff, restore, reset, commit) so you know exactly which tree is being read and which tree is being overwritten.",
      "whenNotToUse": "Do not confuse untracked files with being part of the Three Trees; until you run git add on a new file, it exists solely in the Working Directory and is invisible to Index and HEAD comparisons.",
      "relatedTerms": [
        {
          "label": "The .git Directory Anatomy",
          "href": "#git-003",
          "relation": "Prerequisite"
        },
        {
          "label": "Checking Repository State (git status)",
          "href": "#git-005",
          "relation": "Next"
        },
        {
          "label": "The Binary Staging Index Format (.git/index)",
          "href": "#git-067",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 5,
      "id": "git-005",
      "term": "Checking Repository State (git status & File Lifecycle States)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git status is your repository's live dashboard, showing where your current branch sits relative to its remote upstream and classifying every file in your workspace into four lifecycle states: Untracked (new to Git), Unmodified (matches HEAD and Index), Modified (changed in Working Directory), or Staged (changed in Index, ready for commit). Running git status before and after major operations prevents accidental commits and clarifies exactly what Git will do next.",
      "underTheHood": "When you run git status, Git performs two fast tree comparisons: first it compares the HEAD commit's tree against .git/index to populate 'Changes to be committed', and second it compares .git/index against the Working Directory using cached stat metadata (mtime, ctime, file size, inode) to detect 'Changes not staged for commit' without reading unchanged files from disk. Simultaneously, it scans directories while evaluating .gitignore rules to list Untracked files, and checks the upstream tracking ref in .git/refs/remotes/ to report ahead/behind commit counts. Adding -sb (--short --branch) renders a two-column XY status code where column X is Index vs. HEAD and column Y is Working Directory vs. Index.",
      "exampleLabel": "Git CLI",
      "example": "# Full human-readable status with actionable hints\ngit status\n# Compact two-column status plus branch ahead/behind summary\ngit status -sb\n# Example output interpretation:\n# ## main...origin/main [ahead 1]\n# M  src/auth.ts    (Staged in Index, clean in Working Directory)\n#  M src/db.ts      (Modified in Working Directory, not staged)\n# MM src/api.ts     (Staged edits AND newer unstaged edits)\n# ?? notes.tmp      (Untracked file not matched by .gitignore)\n# Show ignored files as well when debugging .gitignore rules\ngit status --ignored -s",
      "productionUseCase": "Before opening a pull request or switching branches during an urgent hotfix, engineers run git status -sb to verify there are no stray untracked artifacts, half-staged files, or unpushed commits that could contaminate the build or block a branch switch.",
      "pitfalls": [
        "Ignoring the 'Untracked files' section at the bottom of git status causes newly created source files or migrations to be omitted from commits, resulting in 'works on my machine' CI failures.",
        "Parsing default human-readable git status output inside shell scripts breaks across Git upgrades and user locales; automation must always use git status --porcelain=v2 -z for stable machine-readable output.",
        "Assuming git status shows up-to-date remote ahead/behind counts without running git fetch first is misleading because status only compares your local branch against the last locally cached origin/* ref."
      ],
      "whenToUse": "Run git status or git status -sb routinely before staging, committing, switching branches, merging, or rebasing to confirm the exact state of all Three Trees.",
      "whenNotToUse": "Do not use git status to inspect line-by-line code changes (use git diff) or inside CI/automation scripts without the --porcelain flag.",
      "relatedTerms": [
        {
          "label": "The Three Trees Architecture",
          "href": "#git-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Staging Changes Precisely (git add & git add -p)",
          "href": "#git-006",
          "relation": "Next"
        },
        {
          "label": "Inspecting Unstaged vs. Staged Changes (git diff)",
          "href": "#git-009",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 6,
      "id": "git-006",
      "term": "Staging Changes Precisely (git add & Interactive Hunk Staging git add -p)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git add copies snapshots of specific files—or even individual code blocks (hunks) inside a single file—from your Working Directory into the Staging Index. Rather than dumping every edit into one giant commit, interactive patch staging (git add -p) walks you through each changed hunk one by one so you can craft clean, focused, atomic commits and catch leftover debug statements before they ever enter history.",
      "underTheHood": "When you execute git add <path>, Git compresses the file content with zlib, prepends the 'blob <size>\\0' header, computes its SHA hash, writes the loose object into .git/objects/, and updates the path's entry and stat cache in .git/index. With git add -p (--patch), Git computes the diff between the current Index blob and the Working Directory file, splits the diff into contiguous hunks, prompts you to accept (y), skip (n), split (s), or manually edit (e) each hunk, applies only the accepted hunks in memory to produce a synthetic intermediate blob, writes that blob to .git/objects/, and points .git/index to it while leaving the Working Directory untouched.",
      "exampleLabel": "Git CLI",
      "example": "# Stage a single specific file cleanly\ngit add internal/auth/token.go\n# Stage only modifications/deletions to already-tracked files (ignores untracked)\ngit add -u\n# Interactively stage individual hunks across all modified tracked files\ngit add -p\n# Interactive prompts during git add -p:\n# y = stage this hunk | n = skip | s = split into smaller hunks\n# e = manually edit hunk lines | q = quit and keep staged hunks\n# Stage an untracked file's intent so git add -p can inspect it\ngit add -N internal/auth/refresh.go && git add -p internal/auth/refresh.go",
      "productionUseCase": "During a feature implementation, a developer fixes an unrelated typo and adds temporary console.log probes in the same file. Using git add -p, they stage only the typo fix for a tiny cleanup commit, then stage the feature hunks for the main commit, leaving the debug probes unstaged in the working tree.",
      "pitfalls": [
        "Running git add . or git add -A out of habit sweeps untracked .env secrets, IDE scratch files, and temporary test dumps straight into the Index without review.",
        "Forgetting that git add -p only inspects tracked files leads to missing brand-new files unless you first run git add -N (intent-to-add) or stage new files explicitly.",
        "Running git add . from a subdirectory in older mental models or misunderstanding pathspecs can accidentally stage deletions and unrelated edits across the entire repository tree."
      ],
      "whenToUse": "Use git add <file> for targeted new files and git add -p as your default daily staging workflow to review every changed line and split mixed edits into atomic commits.",
      "whenNotToUse": "Avoid git add -A or git add . blindly in repositories with generated build output or local secret files; also avoid manual hunk editing (e) in git add -p when simple file-level staging suffices, as malformed patch edits will fail to apply.",
      "relatedTerms": [
        {
          "label": "Checking Repository State (git status)",
          "href": "#git-005",
          "relation": "Prerequisite"
        },
        {
          "label": "Recording Atomic Snapshots (git commit)",
          "href": "#git-007",
          "relation": "Next"
        },
        {
          "label": "Discarding Working & Staged Edits Safely (git restore)",
          "href": "#git-013",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 7,
      "id": "git-007",
      "term": "Recording Atomic Snapshots (git commit & Commit Metadata)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git commit takes whatever snapshot is currently prepared in your Staging Index and permanently seals it into the repository's history as a new commit node. Each commit should be atomic—meaning it represents one complete, self-contained logical change (such as a single bug fix or feature step) that compiles and passes tests on its own—so teammates can review, cherry-pick, or revert it cleanly without collateral damage.",
      "underTheHood": "When git commit runs, Git executes pre-commit and commit-msg hooks (if present), converts the flat .git/index into a hierarchy of immutable tree objects in .git/objects/, and builds a commit object containing the root tree SHA, the current HEAD SHA as its parent, separate Author (who wrote the code and when) and Committer (who recorded/replayed the commit and when) identity lines, and the UTF-8 commit message. Git hashes that commit object to produce its unique commit SHA, atomically updates the branch file pointed to by .git/HEAD (e.g., .git/refs/heads/main) to the new SHA, and appends a recovery entry to .git/logs/HEAD and the branch reflog.",
      "exampleLabel": "Git CLI",
      "example": "# Verify exactly what is staged before recording the snapshot\ngit diff --staged --stat\n# Open your configured editor with the full staged diff shown below the fold\ngit commit -v\n# Record a quick single-line commit when no detailed body is needed\ngit commit -m \"Fix nil pointer dereference in token parser\"\n# Record an empty commit (useful to re-trigger a CI pipeline cleanly)\ngit commit --allow-empty -m \"chore: trigger CI rebuild for base image\"\n# Inspect the newly recorded commit's author, committer, and parent metadata\ngit log -1 --format=fuller",
      "productionUseCase": "Keeping commits atomic allows an on-call engineer to run git revert on a single broken commit during a production outage without accidentally rolling back an unrelated database migration or security patch that was bundled into the same commit.",
      "pitfalls": [
        "Using git commit -am routinely skips the Staging Index review and ignores newly created untracked files, frequently producing broken commits that fail to compile in CI.",
        "Passing --no-verify (-n) casually to bypass slow pre-commit linters or secret scanners allows formatting regressions and hardcoded API keys to enter the permanent commit graph.",
        "Committing with an unconfigured or personal user.email embeds the wrong identity into immutable commit metadata, breaking corporate CLA checks and contribution attribution."
      ],
      "whenToUse": "Run git commit (ideally with -v to review the exact staged diff) whenever a logical unit of work is staged, compiles cleanly, and passes local unit tests.",
      "whenNotToUse": "Do not commit half-broken work onto shared branches just to switch contexts or back up edits; use git stash or a private WIP branch that you clean up before merging.",
      "relatedTerms": [
        {
          "label": "Staging Changes Precisely (git add & git add -p)",
          "href": "#git-006",
          "relation": "Prerequisite"
        },
        {
          "label": "Writing High-Signal Commit Messages",
          "href": "#git-008",
          "relation": "Next"
        },
        {
          "label": "Modifying the Latest Commit (git commit --amend)",
          "href": "#git-017",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 8,
      "id": "git-008",
      "term": "Writing High-Signal Commit Messages (Subject, Body & Trailers)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "A commit diff already tells future engineers what lines changed; a high-signal commit message explains why the change was necessary, what trade-offs were considered, and what constraints applied. Structuring messages with a concise 50-character imperative subject line, a blank separator line, a wrapped explanatory body (72 chars), and structured key-value trailers turns git log into a searchable engineering decision log.",
      "underTheHood": "Git itself treats the first line of a commit message up to the first blank line as the subject (%s in git log --format and the Subject header in git format-patch), and everything after the blank line as the body (%b). At the end of the body, Git natively parses RFC-822-style trailers (e.g., Co-authored-by:, Signed-off-by:, Fixes:, Reviewed-by:) via git interpret-trailers and exposes them to log filters (--grep, %(trailers)) and hosting platforms that automatically close issues or credit co-authors. Writing subjects in imperative mood ('Fix race condition' rather than 'Fixed race condition') matches Git's own generated messages ('Merge branch...', 'Revert ...').",
      "exampleLabel": "Git CLI",
      "example": "# Multi-paragraph commit message with structured trailers via editor or -m\ngit commit -m \"Prevent connection leak on upstream HTTP timeout\" \\\n  -m \"Previously, non-2xx responses returned early without draining and closing\nthe response body, exhausting the transport pool under retry spikes.\n\nEnsure defer resp.Body.Close() runs immediately after error checking and\ndrain remaining bytes before returning the connection to the idle pool.\" \\\n  -m \"Fixes: #482\nCo-authored-by: Maya Lin <maya@acme.dev>\"\n# Query commits by trailer metadata later\ngit log --grep=\"Fixes: #482\" --oneline",
      "productionUseCase": "Six months after a subtle timeout value or lock ordering change was shipped, an engineer investigating a production regression runs git blame and reads the commit body to discover the exact incident and edge case that motivated the code, preventing them from reintroducing an old outage.",
      "pitfalls": [
        "Writing vague single-word messages like 'fix', 'wip', or 'update' destroys the forensic value of git log and git blame, forcing future maintainers to reverse-engineer intent from code alone.",
        "Omitting the blank line between the subject and the body causes git log --oneline and pull request UIs to mash the entire paragraph into a single truncated subject line.",
        "Relying exclusively on pull request descriptions in GitHub or GitLab instead of commit messages leaves local git log and offline history devoid of context if the hosting platform changes."
      ],
      "whenToUse": "Write a structured subject, explanatory body, and issue/co-author trailers for every non-trivial bug fix, architectural change, performance tweak, or security patch.",
      "whenNotToUse": "Do not write multi-paragraph essays for trivial mechanical changes (like fixing a comment typo or bumping a dev linter); a clear, specific 50-character imperative subject line is sufficient.",
      "relatedTerms": [
        {
          "label": "Recording Atomic Snapshots (git commit)",
          "href": "#git-007",
          "relation": "Prerequisite"
        },
        {
          "label": "Navigating Commit History (git log)",
          "href": "#git-010",
          "relation": "Next"
        },
        {
          "label": "Conventional Commits & Automated Changelog / SemVer Tooling",
          "href": "#git-054",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 9,
      "id": "git-009",
      "term": "Inspecting Unstaged vs. Staged Changes (git diff & git diff --staged)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git diff lets you inspect exact line-by-line differences between any two trees before you stage or commit them. By default, plain git diff shows only unstaged changes (Working Directory compared to the Staging Index), whereas git diff --staged (synonym --cached) shows what is queued for your next commit (Staging Index compared to HEAD). Understanding which pair of trees each flag compares eliminates the common shock of running git diff after git add and seeing empty output.",
      "underTheHood": "Git generates diffs dynamically by feeding two blob byte streams into its diff algorithm (Myers by default, or Histogram/Patience when configured via diff.algorithm) and printing unified diff hunks marked with @@ -oldStart,oldCount +newStart,newCount @@ headers. Plain git diff hashes or reads modified Working Directory files against their .git/index blob SHAs; git diff --staged compares .git/index entries against the HEAD commit tree; and git diff HEAD compares Working Directory directly against HEAD (combining both staged and unstaged edits). Because untracked files have no Index entry, git diff intentionally excludes them.",
      "exampleLabel": "Git CLI",
      "example": "# Compare Working Directory against Staging Index (unstaged edits only)\ngit diff\n# Compare Staging Index against HEAD (exact changes queued for next commit)\ngit diff --staged\n# Compare Working Directory directly against HEAD (staged + unstaged)\ngit diff HEAD\n# Show a compact file-level summary of insertions and deletions\ngit diff --stat main...HEAD\n# Highlight inline word-level changes (ideal for prose, JSON, or SQL)\ngit diff --word-diff --staged\n# Restrict diff to a specific directory and ignore whitespace-only noise\ngit diff -w -- src/payments/",
      "productionUseCase": "Before every commit, senior engineers run git diff --staged to perform a personal code review of the exact lines entering history, catching accidental secret keys, commented-out tests, or unintended formatting churn before pushing to a pull request.",
      "pitfalls": [
        "Running plain git diff after git add and seeing blank output often tricks beginners into thinking their edits were lost, when in fact the changes moved into the Index and require git diff --staged to view.",
        "Forgetting that git diff never displays newly created untracked files can cause you to miss an entire new file during pre-commit review; always pair git diff with git status.",
        "Comparing two branches with git diff main..feature (two dots) shows all differences including unrelated commits added to main since branching, whereas git diff main...feature (three dots) shows only what your branch changed since its merge base."
      ],
      "whenToUse": "Use git diff to review unstaged edits, git diff --staged to audit your upcoming commit, git diff --stat for quick PR scope checks, and git diff --word-diff for long lines or documentation.",
      "whenNotToUse": "Do not use git diff to inspect an already-recorded single commit (use git show <sha> instead) or to find which commit introduced a bug across history (use git log -S or git bisect).",
      "relatedTerms": [
        {
          "label": "The Three Trees Architecture",
          "href": "#git-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Navigating Commit History (git log)",
          "href": "#git-010",
          "relation": "Next"
        },
        {
          "label": "Inspecting Single Commits & Objects (git show)",
          "href": "#git-011",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 10,
      "id": "git-010",
      "term": "Navigating Commit History (git log --oneline --graph & Filtering)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git log walks backward from your current HEAD (or any specified branch/commit) through parent pointers to display the project's timeline. While bare git log dumps verbose multi-line blocks that quickly flood your terminal, combining --oneline, --graph, --decorate, and targeted filters by author, date, message, or file path transforms git log into a fast visual map of branches, merges, and code evolution.",
      "underTheHood": "git log traverses the commit DAG starting from one or more revision tips by reading parent SHAs from each commit object (accelerated by the .git/objects/info/commit-graph binary cache when present) and emitting commits in reverse chronological order (or strict parent-before-child topological order with --topo-order). Path-filtered queries like git log -- src/auth.go perform history simplification, pruning commits whose root tree SHA for that path matches their parent's tree SHA so only commits that actually altered the target path are displayed.",
      "exampleLabel": "Git CLI",
      "example": "# Compact ASCII branch/merge topology across all local and remote refs\ngit log --oneline --graph --decorate --all -n 20\n# View commit history with file change counts for a specific file (follows renames)\ngit log --follow --stat -- internal/billing/invoice.go\n# Filter commits by author, date window, and commit message keyword\ngit log --author=\"Alex\" --since=\"2 weeks ago\" --grep=\"retry\" --oneline\n# List only commits on the current branch not yet merged into origin/main\ngit log origin/main..HEAD --oneline\n# Inspect only merge commits that landed on main\ngit log --merges --first-parent main -n 10 --oneline",
      "productionUseCase": "During an incident triage, an on-call engineer runs git log --oneline --since='24 hours ago' -- services/checkout/ to isolate the exact three commits deployed to the failing service in the last day, narrowing the root-cause search in seconds.",
      "pitfalls": [
        "Omitting --follow when running git log on a single file causes history to abruptly stop at the commit where the file was renamed or moved to a new directory.",
        "Forgetting the double-dash separator (--) between revisions and file paths causes Git to fail with an ambiguous argument error when a branch name collides with a filename or when a file was deleted.",
        "Running unfiltered git log --all in a large monorepo without -n <limit> walks tens of thousands of commits and stalls terminal output unnecessarily."
      ],
      "whenToUse": "Use git log --oneline --graph --decorate for daily branch orientation, --follow -- <path> to trace a file's history, and range filters (origin/main..HEAD) to audit outgoing commits before pushing.",
      "whenNotToUse": "Do not use plain git log to inspect the full patch of one specific commit (use git show <sha>) or to recover commits you accidentally reset away (use git reflog, since unreachable commits disappear from git log).",
      "relatedTerms": [
        {
          "label": "Writing High-Signal Commit Messages",
          "href": "#git-008",
          "relation": "Prerequisite"
        },
        {
          "label": "Inspecting Single Commits & Objects (git show)",
          "href": "#git-011",
          "relation": "Next"
        },
        {
          "label": "Pickaxe History Archaeology (git log -S, -G & -L)",
          "href": "#git-051",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 11,
      "id": "git-011",
      "term": "Inspecting Single Commits & Objects (git show)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Whereas git log streams a sequence of commits, git show is a magnifying glass for a single Git object—most commonly one commit, an annotated release tag, or the exact contents of a specific file at an older revision. Running git show <commit> prints the commit's metadata, full message, and the computed diff against its parent in one concise view.",
      "underTheHood": "git show resolves any revision expression (HEAD, a short SHA, a tag name, or a <rev>:<path> object specifier) via git rev-parse and renders it according to its underlying object type in .git/objects/. For a commit object, Git displays header metadata plus the diff between the commit's root tree and its parent's tree (or a combined diff for merge commits showing conflict resolutions). For a tag object, it prints the tagger metadata, GPG/SSH signature block, tag message, and the target commit; for a blob specifier like main:go.mod, it streams the raw blob bytes directly to stdout without touching the Working Directory or Index.",
      "exampleLabel": "Git CLI",
      "example": "# Inspect the latest commit's metadata, message, and full patch\ngit show HEAD\n# Show only the list of files touched by a specific commit (no patch body)\ngit show --stat 4a9c2f1\n# Inspect only one file's diff inside a large historical commit\ngit show 4a9c2f1 -- cmd/server/main.go\n# Read a file's exact contents from another branch without switching branches\ngit show origin/main:config/production.yaml\n# Inspect an annotated release tag's message and signature metadata\ngit show v2.4.0 --no-patch",
      "productionUseCase": "When comparing a broken local configuration against the known-good version on origin/main, an engineer runs git show origin/main:docker-compose.yml > /tmp/main-compose.yml to inspect or diff the production file immediately without stashing work or switching branches.",
      "pitfalls": [
        "Using a leading slash or wrong relative path in git show HEAD:/src/app.ts fails because object paths are always relative to the repository root (HEAD:src/app.ts) unless prefixed with ./ for the current subdirectory.",
        "Inspecting a merge commit with plain git show only displays a 'combined diff' for files that differed from BOTH parents (conflict resolutions), making clean merged changes appear invisible unless you pass -m or --first-parent.",
        "Running git show on a commit that modified a large minified bundle or lockfile floods the terminal unless you pass --stat first or restrict output with -- <path>."
      ],
      "whenToUse": "Use git show to inspect a single commit's full patch, verify annotated tag metadata, or read an old file version from any commit or branch without altering your Working Directory.",
      "whenNotToUse": "Do not use git show when you want to restore an old file into your working tree (use git restore --source=<rev> -- <path>) or inspect raw uncompressed Git object headers (use plumbing git cat-file -p).",
      "relatedTerms": [
        {
          "label": "Navigating Commit History (git log)",
          "href": "#git-010",
          "relation": "Prerequisite"
        },
        {
          "label": "Ignoring Generated & Secret Files (.gitignore)",
          "href": "#git-012",
          "relation": "Next"
        },
        {
          "label": "Plumbing vs. Porcelain (cat-file, hash-object)",
          "href": "#git-064",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 12,
      "id": "git-012",
      "term": "Ignoring Generated & Secret Files (.gitignore Precedence & Negation)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": ".gitignore tells Git which untracked files and directories—such as build outputs, node_modules, OS thumbnails, and local .env secrets—should stay invisible to git status and git add. Rules are evaluated in a clear precedence hierarchy from repository-level .gitignore files down to personal global ignore files, and you can carve out exceptions with a leading exclamation mark (!) negation pattern.",
      "underTheHood": "Git evaluates ignore patterns only for untracked paths (files not already present in .git/index) in descending precedence order: (1) command-line patterns, (2) .gitignore in the same directory and walking up to the repo root, (3) .git/info/exclude (private per-repo rules not committed), and (4) the global file configured by core.excludesFile (typically ~/.config/git/ignore). Within a file, later lines override earlier lines, a trailing slash (build/) matches directories only, a leading slash (/dist) anchors to that .gitignore's directory, and a negated pattern (!important.log) re-includes a file—except Git will never descend into an already-ignored parent directory to re-include a nested file.",
      "exampleLabel": "Git Config",
      "example": "# .gitignore — Project-wide build, dependency, and secret exclusions\nnode_modules/\ndist/\n*.log\n\n# Exclude all .env files, but explicitly keep the committed template\n.env\n.env.*\n!.env.example\n\n# Anchor rule to repo root only (ignores /tmp/ but not src/tmp/)\n/tmp/\n\n# Debug which exact file and line is ignoring a path:\n# git check-ignore -v .env.local",
      "productionUseCase": "Every production repository commits a curated .gitignore at its root to keep compiled binaries, dependency caches, and local secret files out of commits, while engineers keep personal IDE files (.idea/, .vscode/settings.json) in their global ~/.config/git/ignore so they do not clutter the shared repo config.",
      "pitfalls": [
        "Adding a file to .gitignore after it has already been committed does NOT stop Git from tracking future edits to it because .gitignore only applies to untracked files; you must first untrack it with git rm --cached <file>.",
        "Attempting to un-ignore a nested file with !logs/keep.txt after ignoring its parent directory with logs/ fails silently because Git skips scanning ignored directories entirely; you must ignore logs/* instead of logs/.",
        "Committing personal editor or OS rules (.DS_Store, Thumbs.db, .vscode/) repeatedly into every project's .gitignore instead of configuring a global core.excludesFile creates noisy PR diffs across teams."
      ],
      "whenToUse": "Put build artifacts, dependency folders, and secret file patterns shared by the whole team into the committed .gitignore; put personal OS/IDE patterns into core.excludesFile and one-off local exclusions into .git/info/exclude.",
      "whenNotToUse": "Do not rely on .gitignore alone as a security boundary against secret leaks; pair it with pre-commit secret scanners and server-side push protection because git add -f can override .gitignore.",
      "relatedTerms": [
        {
          "label": "Checking Repository State (git status)",
          "href": "#git-005",
          "relation": "Prerequisite"
        },
        {
          "label": "Removing Untracked Files & Build Artifacts (git clean)",
          "href": "#git-014",
          "relation": "Next"
        },
        {
          "label": "Build Context & Preventing Context Bloat with .dockerignore",
          "href": "docker.html#docker-007",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 13,
      "id": "git-013",
      "term": "Discarding Working & Staged Edits Safely (git restore)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Introduced in Git 2.23 to replace the overloaded and error-prone git checkout command, git restore does one job clearly: it copies file contents from a chosen source tree back into your Working Directory, your Staging Index, or both. By default, git restore <file> discards unstaged edits in your Working Directory, while git restore --staged <file> unstages a file without losing your edits on disk.",
      "underTheHood": "git restore explicitly separates the source tree (--source, defaulting to Index for working-tree restores and HEAD for --staged restores) from the target tree (--worktree by default, --staged for .git/index, or -SW for both). Running git restore --staged app.go copies the blob SHA for app.go from HEAD's tree back into .git/index while leaving the Working Directory file untouched. Running git restore app.go overwrites the file on disk with the blob currently referenced in .git/index—which is a destructive operation for uncommitted Working Directory edits because those bytes were never written to .git/objects/.",
      "exampleLabel": "Git CLI",
      "example": "# Unstage a file (Index <- HEAD) while keeping your edits in Working Directory\ngit restore --staged src/payment.ts\n# Discard unstaged edits in Working Directory (WD <- Index) — destructive!\ngit restore src/payment.ts\n# Discard BOTH staged and unstaged edits for a file (Index & WD <- HEAD)\ngit restore --staged --worktree src/payment.ts\n# Interactively discard individual unwanted hunks from a modified file\ngit restore -p src/payment.ts\n# Copy a file's exact state from an older commit into Working Directory\ngit restore --source=HEAD~2 -- config/limits.json",
      "productionUseCase": "After an exploratory debugging session leaves temporary logging statements scattered across three files, an engineer runs git restore -p to surgically discard only the debug hunks while keeping the genuine bug fix intact in the working directory.",
      "pitfalls": [
        "Running git restore <file> on uncommitted edits permanently destroys those changes with no reflog entry because Git never created a commit or blob for unstaged Working Directory bytes.",
        "Forgetting the --staged flag when intending to unstage a file silently wipes out the unstaged edits in the Working Directory instead of moving them out of the Index.",
        "Assuming git restore deletes untracked files causes confusion; git restore only operates on tracked files present in the source tree, whereas untracked files require git clean."
      ],
      "whenToUse": "Use git restore --staged to unstage files safely, git restore <file> or git restore -p to discard unwanted local edits, and git restore --source=<rev> to pull a historical version of a file.",
      "whenNotToUse": "Do not use git restore to switch branches (use git switch) or to undo already-committed changes on a shared branch (use git revert) or move branch pointers (use git reset).",
      "relatedTerms": [
        {
          "label": "The Three Trees Architecture",
          "href": "#git-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Removing Untracked Files & Build Artifacts (git clean)",
          "href": "#git-014",
          "relation": "Next"
        },
        {
          "label": "Choosing Reset vs. Revert vs. Restore vs. Checkout",
          "href": "#git-040",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 14,
      "id": "git-014",
      "term": "Removing Untracked Files & Build Artifacts (git clean -fdn / -fd)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "While git restore resets tracked files, it never touches brand-new untracked files or leftover build directories. git clean sweeps those untracked files out of your Working Directory to return it to a pristine state—and because deleted untracked files are gone forever, you should always run a dry-run preview (-n) before executing the actual deletion (-f).",
      "underTheHood": "git clean walks the Working Directory and identifies every filesystem entry that has no corresponding path in .git/index. By default, Git refuses to run git clean unless clean.requireForce is disabled or you pass -f (--force), -i (--interactive), or -n (--dry-run). Adding -d recurses into untracked directories, -x additionally removes files matched by .gitignore (such as compiled binaries, .env files, or node_modules), and -X removes ONLY ignored files while preserving non-ignored untracked work. Because untracked files have no blobs in .git/objects/, git clean calls OS unlink/rmdir directly and leaves zero recovery trail in Git.",
      "exampleLabel": "Git CLI",
      "example": "# ALWAYS preview first: dry-run showing untracked files and directories\ngit clean -fdn\n# Delete untracked files and directories after verifying the dry-run list\ngit clean -fd\n# Preview deleting ONLY gitignored build artifacts (keeps new untracked code)\ngit clean -fdXn\ngit clean -fdX\n# Nuclear reset of all untracked AND ignored files (caution: deletes .env!)\ngit clean -fdxn\n# Interactive menu to selectively clean specific untracked files\ngit clean -di",
      "productionUseCase": "When switching between major feature branches or troubleshooting a stale code-generation cache in CI, engineers run git clean -fdX to wipe gitignored build artifacts cleanly without risking newly written untracked source files.",
      "pitfalls": [
        "Running git clean -fdx without a dry run (-n) permanently deletes gitignored local .env secrets, SQLite dev databases, and SSH keys stored inside the repo with zero possibility of Git recovery.",
        "Running git clean -fd when you forgot to git add a brand-new source file you spent hours writing irreversibly unlinks the file from disk because it was never stored as a Git blob.",
        "Expecting git clean -f without -d to remove untracked subdirectories fails silently; directories require -d, and nested Git repositories require -ff."
      ],
      "whenToUse": "Use git clean -fdn followed by git clean -fd to clear untracked scratch files, or git clean -fdX to wipe gitignored build caches cleanly.",
      "whenNotToUse": "Never run git clean -fdx casually on a developer workstation containing local .env files or uncommitted untracked code; use git stash push -u if you might need those untracked files back later.",
      "relatedTerms": [
        {
          "label": "Ignoring Generated & Secret Files (.gitignore)",
          "href": "#git-012",
          "relation": "Prerequisite"
        },
        {
          "label": "Shelving Work-in-Progress Temporarily (git stash)",
          "href": "#git-016",
          "relation": "Related"
        },
        {
          "label": "Fail-Fast Environment & Schema Configuration Pattern",
          "href": "nodejs-patterns.html#nodejs-patterns-020",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 15,
      "id": "git-015",
      "term": "Moving, Renaming & Deleting Tracked Files (git mv & git rm)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Git does not explicitly record 'rename' operations in its object database; instead, it detects renames dynamically by comparing file content similarity between snapshots. Using git mv and git rm is a convenient, atomic shortcut that updates both your Working Directory and Staging Index in a single command—and git rm --cached uniquely lets you stop tracking an accidentally committed file without deleting it from your local disk.",
      "underTheHood": "git mv old.go new.go is mechanically equivalent to moving the file on disk (mv old.go new.go), removing the old path entry from .git/index, and inserting the new path entry pointing to the same blob SHA in .git/index. When you later run git status, git diff, or git log --follow, Git's rename-detection engine pairs deleted and added paths whose blob similarity exceeds the threshold (50% by default, controlled by diff.renames). Similarly, git rm <file> removes the entry from .git/index and unlinks the file from the Working Directory, whereas git rm --cached <file> removes only the .git/index entry so the next commit drops the file from HEAD while preserving the local copy.",
      "exampleLabel": "Git CLI",
      "example": "# Rename a tracked file and stage the rename atomically\ngit mv src/legacy_auth.ts src/auth_service.ts\ngit status -s\n# Output: R  src/legacy_auth.ts -> src/auth_service.ts\n\n# Delete a tracked file from both disk and the Staging Index\ngit rm docs/deprecated-api.md\n\n# Untrack an accidentally committed .env file WITHOUT deleting it locally\ngit rm --cached .env\necho '.env' >> .gitignore\ngit add .gitignore && git commit -m \"Stop tracking local .env file\"",
      "productionUseCase": "When a developer accidentally commits a local .env or IDE config file, running git rm --cached .env followed by adding .env to .gitignore removes the file from future commits while keeping the developer's local environment variables intact on disk.",
      "pitfalls": [
        "Renaming a file AND heavily rewriting its contents in the exact same commit can drop content similarity below Git's 50% threshold, causing Git to treat it as a delete plus add and breaking git log --follow history continuity.",
        "Running git rm --cached on a committed secret removes it from HEAD going forward, but the secret still lives in all previous commits and must be rotated immediately and purged with git-filter-repo if required.",
        "Running plain git rm on a file that has unstaged modifications fails as a safety guard unless you explicitly pass -f, preventing accidental loss of unrecorded work."
      ],
      "whenToUse": "Use git mv for clean, isolated file renames and git rm --cached to untrack already-committed files (like .env or generated artifacts) while keeping your local copy on disk.",
      "whenNotToUse": "Do not combine a large directory refactor (git mv) with major logic edits in one commit if you want clean code reviews and seamless git log --follow rename tracking; separate the pure move into its own commit.",
      "relatedTerms": [
        {
          "label": "Ignoring Generated & Secret Files (.gitignore)",
          "href": "#git-012",
          "relation": "Prerequisite"
        },
        {
          "label": "Tracking Empty Directories (.gitkeep) & Case-Sensitivity",
          "href": "#git-020",
          "relation": "Next"
        },
        {
          "label": "Purging Secrets & Bloated Files from History (git-filter-repo)",
          "href": "#git-084",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 16,
      "id": "git-016",
      "term": "Shelving Work-in-Progress Temporarily (git stash push, pop & apply)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git stash acts like a temporary clipboard stack for unfinished edits: it sweeps your uncommitted Working Directory and Staging Index changes off the desk and resets your workspace to a clean HEAD so you can switch branches or pull urgent updates. Later, you can restore those shelved edits with git stash pop (apply and remove from the stack) or git stash apply (apply while keeping a backup copy on the stack).",
      "underTheHood": "Internally, git stash push creates a special merge-like commit object stored under the single ref .git/refs/stash (with older stashes preserved in the stash reflog .git/logs/refs/stash as stash@{0}, stash@{1}, etc.). The stash commit records two parents by default: parent 1 is the HEAD commit you stashed from, and parent 2 is a commit capturing your exact Staging Index state; if you pass -u (--include-untracked), Git creates a third parent commit holding all untracked non-ignored files. After recording the stash commit, Git resets your Index and Working Directory to HEAD. Running git stash pop merges the stash trees back into your current workspace and drops stash@{0} only if the merge succeeds without conflicts.",
      "exampleLabel": "Git CLI",
      "example": "# Always name your stashes and include untracked files with -u\ngit stash push -u -m \"wip: webhook signature validation\"\n# List all saved stashes with their branch origin and message\ngit stash list\n# Preview the exact diff inside the latest stash before restoring it\ngit stash show -p stash@{0}\n# Restore edits and keep the stash entry as a safety backup\ngit stash apply stash@{0}\n# Or restore and remove from the stack in one step (preserves staged state)\ngit stash pop --index\n# Delete a specific obsolete stash entry\ngit stash drop stash@{1}",
      "productionUseCase": "When an on-call alert arrives while you are mid-way through refactoring a controller, git stash push -u -m 'wip: refactor auth' cleanly shelves both modified and newly created files so you can switch to main, ship the hotfix, and resume your refactor without making messy temporary commits.",
      "pitfalls": [
        "Running bare git stash without -u leaves newly created untracked files behind in the Working Directory, where they can accidentally pollute another branch or cause checkout collisions.",
        "Piling up dozens of unnamed stashes ('WIP on main: 8f3a1c2...') across weeks makes it impossible to remember what each entry contains, often leading to merge conflicts or lost work when stashes are dropped.",
        "Running git stash pop without --index flattens previously staged changes back into unstaged Working Directory edits, losing your carefully prepared hunk staging."
      ],
      "whenToUse": "Use git stash push -u -m '<desc>' for short-lived, minutes-to-hours context switches when you need a clean working tree to pull, rebase, or handle a quick hotfix.",
      "whenNotToUse": "Do not use git stash as long-term storage across days or for complex parallel features; commit to a dedicated feature branch or use git worktree instead so your work is versioned, backed up, and conflict-free.",
      "relatedTerms": [
        {
          "label": "Discarding Working & Staged Edits Safely (git restore)",
          "href": "#git-013",
          "relation": "Prerequisite"
        },
        {
          "label": "Modifying the Latest Commit (git commit --amend)",
          "href": "#git-017",
          "relation": "Next"
        },
        {
          "label": "Parallel Checkouts Without Cloning Twice (git worktree)",
          "href": "#git-052",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 17,
      "id": "git-017",
      "term": "Modifying the Latest Commit (git commit --amend)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "git commit --amend lets you fix a typo in your most recent commit message or fold a forgotten file edit into the latest commit so your history stays clean instead of cluttered with 'oops, forgot a semicolon' follow-ups. Crucially, amend does not edit the old commit in place—commits in Git are immutable—so it actually constructs a brand-new replacement commit with a new SHA and moves your current branch pointer onto it.",
      "underTheHood": "When you run git commit --amend, Git builds a new tree from your current .git/index (combining the previous commit's tree with any newly staged changes), sets the new commit's parent to HEAD^ (the previous commit's parent rather than HEAD itself), updates the Committer timestamp, and writes a brand-new commit object with a completely different SHA. It then updates the current branch ref in .git/refs/heads/ to point to the new SHA while recording the previous commit SHA in .git/logs/HEAD (the reflog), leaving the old commit orphaned until garbage collection.",
      "exampleLabel": "Git CLI",
      "example": "# Scenario 1: Fix a typo in the latest commit message without changing files\ngit commit --amend -m \"Fix retry backoff jitter calculation\"\n\n# Scenario 2: Fold a forgotten file into the latest commit, keeping its message\ngit add internal/retry/backoff_test.go\ngit commit --amend --no-edit\n\n# Notice the commit SHA changed even though the message stayed identical\ngit log -1 --oneline\n# If you amended by mistake, inspect the old SHA in the reflog to recover\ngit reflog -n 3",
      "productionUseCase": "Right after committing a bug fix locally, running go test or npm test reveals a missed edge-case test or a lint issue. Instead of creating a noisy second 'fix lint' commit, the engineer stages the fix and runs git commit --amend --no-edit before pushing the branch for review.",
      "pitfalls": [
        "Amending a commit that has already been pushed to a shared branch (like main or a collaborative feature branch) rewrites its SHA and causes history divergence, forcing teammates to reconcile duplicated commits or broken pulls.",
        "Running git commit --amend while unrelated changes are accidentally sitting in the Staging Index silently absorbs those edits into the previous commit without warning.",
        "Force-pushing an amended private PR branch with bare git push --force instead of git push --force-with-lease risks silently overwriting commits pushed by a CI bot or pair-programming teammate."
      ],
      "whenToUse": "Use git commit --amend freely on local, unpushed commits (or private single-author PR branches with --force-with-lease) to fix commit messages, add forgotten tests, or apply linter fixes.",
      "whenNotToUse": "Never amend commits already merged into main or shared with other engineers; instead create a new forward commit or use git revert to preserve shared history integrity.",
      "relatedTerms": [
        {
          "label": "Recording Atomic Snapshots (git commit)",
          "href": "#git-007",
          "relation": "Prerequisite"
        },
        {
          "label": "Safe History Updates with --force-with-lease",
          "href": "#git-037",
          "relation": "Next"
        },
        {
          "label": "Recovering Lost Commits with git reflog",
          "href": "#git-048",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 18,
      "id": "git-018",
      "term": "Git Configuration Scopes (system, global, local, worktree) & Aliases",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Git reads its settings from a layered cascade of INI-style config files—System (machine-wide), Global (your user account), Local (a single repository), and Worktree (one linked checkout)—where narrower scopes override broader ones. Mastering scopes lets you keep personal aliases and default settings in your global ~/.gitconfig while cleanly isolating work versus open-source email identities per directory via conditional includes (includeIf).",
      "underTheHood": "On every command, Git loads configuration in ascending precedence: system (/etc/gitconfig), global (~/.gitconfig or $XDG_CONFIG_HOME/git/config), local (.git/config), worktree (.git/config.worktree when extensions.worktreeConfig is enabled), and finally command-line -c key=value overrides. Directives like [includeIf \"gitdir:~/work/\"] dynamically merge extra config files based on the repository's filesystem path. Aliases defined under [alias] expand either as Git subcommands (st = status -sb) or as arbitrary shell commands when prefixed with an exclamation mark (!).",
      "exampleLabel": "Git Config",
      "example": "# ~/.gitconfig — High-leverage global defaults and aliases\n[user]\n  name = Jordan Reyes\n  email = jordan@personal.dev\n[init]\n  defaultBranch = main\n[pull]\n  ff = only\n[fetch]\n  prune = true\n[diff]\n  algorithm = histogram\n[alias]\n  st = status -sb\n  lg = log --oneline --graph --decorate -n 20\n[includeIf \"gitdir:~/work/\"]\n  path = ~/.gitconfig-work\n# Audit where every active setting came from:\n# git config --list --show-origin",
      "productionUseCase": "Engineers working across corporate and open-source repositories use [includeIf \"gitdir:~/work/\"] in ~/.gitconfig to automatically switch user.email and SSH signing keys inside work directories, eliminating the risk of pushing commits with the wrong corporate or personal identity.",
      "pitfalls": [
        "Setting user.email or credential helpers only at --global scope causes engineers to accidentally author corporate commits with personal emails (or vice versa) when cloning into mixed directories.",
        "Forgetting to inspect effective settings with git config --list --show-origin wastes hours debugging why a local .git/config override (like core.autocrlf or pull.rebase) is silently ignoring a global change.",
        "Writing complex shell aliases (!...) in ~/.gitconfig and then relying on them inside team documentation or CI scripts breaks reproducibility for anyone without those personal aliases."
      ],
      "whenToUse": "Use --global for universal workflow defaults (init.defaultBranch, fetch.prune, diff.algorithm, aliases), --local for repo-specific remotes or identities, and includeIf for directory-based work/personal profiles.",
      "whenNotToUse": "Do not put security-critical repository policies (like required hooks or line-ending normalization) solely in personal ~/.gitconfig files where teammates will not inherit them; commit .gitattributes or team tooling instead.",
      "relatedTerms": [
        {
          "label": "The .git Directory Anatomy",
          "href": "#git-003",
          "relation": "Prerequisite"
        },
        {
          "label": "Cross-Platform Line Endings & Attributes (.gitattributes)",
          "href": "#git-019",
          "relation": "Next"
        },
        {
          "label": "Essential Go Tooling (go fmt, go vet & Compiler Checks)",
          "href": "golang.html#golang-020",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 19,
      "id": "git-019",
      "term": "Cross-Platform Line Endings & Attributes (.gitattributes & core.autocrlf)",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Windows historically ends text lines with CRLF (\\r\\n) while Linux and macOS use LF (\\n). Without explicit normalization, a single Windows contributor opening a file can trigger a fake diff showing every line in the file modified—or break Linux shell scripts inside Docker containers with cryptic '/bin/sh^M: bad interpreter' errors. Committing a .gitattributes file enforces deterministic line endings and binary detection for every contributor regardless of their local OS or core.autocrlf setting.",
      "underTheHood": "When Git stages a file (clean filter) or checks it out (smudge filter), it consults .gitattributes rules before falling back to local core.autocrlf / core.eol config. Setting '* text=auto' instructs Git to heuristically detect text files and normalize their stored blob objects in .git/objects/ to LF on commit. Explicit overrides like '*.sh text eol=lf' force LF even on Windows checkouts so Linux containers and WSL execute scripts cleanly, while '*.png binary' disables both line-ending conversion and text diffing. After adding or changing .gitattributes, running git add --renormalize . re-hashes all tracked blobs into canonical LF form.",
      "exampleLabel": "Git Config",
      "example": "# .gitattributes — Committed at repo root for deterministic cross-OS behavior\n* text=auto eol=lf\n\n# Always preserve LF for Linux shell scripts, Makefiles, and Dockerfiles\n*.sh text eol=lf\nDockerfile text eol=lf\nMakefile text eol=lf\n\n# Preserve CRLF strictly for Windows batch/PowerShell legacy scripts\n*.bat text eol=crlf\n*.cmd text eol=crlf\n\n# Mark binary assets explicitly so Git never corrupts bytes or diffs them\n*.png binary\n*.pdf binary\n*.woff2 binary",
      "productionUseCase": "In a mixed macOS/Windows/Linux team building Dockerized Go and Node.js services, committing '* text=auto eol=lf' and '*.sh text eol=lf' in .gitattributes prevents Windows developers from breaking container entrypoint scripts with invisible \\r carriage returns.",
      "pitfalls": [
        "Relying on every developer manually configuring core.autocrlf=true or input inevitably fails when a new hire or CI runner has a mismatched default, producing massive whitespace-only PR diffs.",
        "Checking out a Linux entrypoint.sh script with CRLF on Windows and copying it into a Docker image causes the container to crash immediately at startup with 'exec /entrypoint.sh: no such file or directory'.",
        "Adding .gitattributes to an existing repository without running git add --renormalize . leaves legacy CRLF blobs stored inside Git's index until each file is touched later."
      ],
      "whenToUse": "Commit a .gitattributes file at the root of every repository on day one to standardize LF/CRLF rules, binary file handling, and custom diff/merge attributes for all contributors and CI runners.",
      "whenNotToUse": "Do not rely on global core.autocrlf alone to coordinate line endings across a multi-OS engineering team, and never apply text normalization to binary formats (images, archives, compiled assets).",
      "relatedTerms": [
        {
          "label": "Git Configuration Scopes & Aliases",
          "href": "#git-018",
          "relation": "Prerequisite"
        },
        {
          "label": "Custom Merge Drivers & Diff Textconv Filters (.gitattributes)",
          "href": "#git-077",
          "relation": "Related"
        },
        {
          "label": "Dockerfile Fundamentals & FROM Base Image",
          "href": "docker.html#docker-006",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 20,
      "id": "git-020",
      "term": "Tracking Empty Directories Convention (.gitkeep) & Path Case-Sensitivity",
      "tier": 1,
      "difficulty": "Tier 1 · Foundations",
      "mentalModel": "Git tracks files (content blobs) and their paths, not empty folders; if a directory contains zero tracked files, Git simply omits it from tree objects and will not recreate it on clone. Teams conventionally place an empty placeholder file named .gitkeep inside an empty directory to preserve its structure. Equally subtle is path case-sensitivity: Git itself is case-sensitive, but default macOS (APFS) and Windows (NTFS) filesystems are case-insensitive, which can silently break Linux CI builds if a filename's casing is changed carelessly.",
      "underTheHood": "Because .git/index only stores file entries (never standalone directory entries), an empty directory has no representation in any tree object inside .git/objects/; .gitkeep is not a built-in Git feature—it is simply an ordinary zero-byte tracked file (blob SHA e69de29bb2d1d6434b8b29ae775ad8c2e48c5391) that forces Git to emit the parent tree object. On macOS and Windows, Git automatically sets core.ignorecase=true in .git/config at init/clone time; consequently, renaming Utils.ts to utils.ts with the OS mv command goes completely undetected by git status, whereas git mv -f Utils.ts utils.ts (or a two-step rename via a temp name) forces .git/index to update the exact path casing.",
      "exampleLabel": "Git CLI",
      "example": "# Preserve an otherwise empty uploads/ directory in Git using .gitkeep\nmkdir -p storage/uploads\ntouch storage/uploads/.gitkeep\ngit add storage/uploads/.gitkeep\ngit commit -m \"Keep empty storage/uploads directory in repository\"\n\n# Safely perform a case-only rename on macOS/Windows (ignorecase=true)\ngit mv -f src/UserCard.tsx src/userCard.tsx\n# Portable two-step alternative guaranteed across all Git versions & OSes\ngit mv src/Auth.ts src/Auth.ts.tmp && git mv src/Auth.ts.tmp src/auth.ts\ngit status -s   # Verifies: R  src/Auth.ts -> src/auth.ts",
      "productionUseCase": "A developer on macOS renames components/Header.tsx to components/header.tsx via their IDE, and their local TypeScript build succeeds because APFS is case-insensitive—but the Linux CI container immediately fails with 'Cannot find module ./header'. Using git mv cleanly updates the index entry and prevents the broken Linux build.",
      "pitfalls": [
        "Assuming .gitkeep is a special Git keyword that auto-ignores other files inside the folder is false; if you want a folder tracked while ignoring its runtime contents, commit a .gitignore inside it containing '*' and '!.gitignore' instead.",
        "Setting core.ignorecase=false manually on a case-insensitive Windows or macOS filesystem does not make the OS case-sensitive and instead causes duplicate tracked entries (File.txt and file.txt) that corrupt working-tree checkouts.",
        "Performing case-only renames with OS mv or Finder on macOS/Windows leaves the old casing stuck in .git/index, creating subtle 'works on macOS, fails on Linux CI' import errors."
      ],
      "whenToUse": "Use a .gitkeep file (or a self-ignoring .gitignore) when build tools or runtime frameworks require a pre-existing empty directory on fresh clones, and always use git mv for case-only renames.",
      "whenNotToUse": "Do not litter repositories with .gitkeep files for directories that your application should lazily create at startup (via os.MkdirAll or fs.mkdir with recursive: true), and never disable core.ignorecase on case-insensitive filesystems.",
      "relatedTerms": [
        {
          "label": "Moving, Renaming & Deleting Tracked Files (git mv & git rm)",
          "href": "#git-015",
          "relation": "Prerequisite"
        },
        {
          "label": "What a Branch Really Is (41-Byte Movable Commit Pointer)",
          "href": "#git-021",
          "relation": "Next"
        },
        {
          "label": "Package Exports Map & Dual CJS/ESM Publishing",
          "href": "nodejs-patterns.html#nodejs-patterns-008",
          "relation": "Cross-Track"
        }
      ]
    }
  ]
};
