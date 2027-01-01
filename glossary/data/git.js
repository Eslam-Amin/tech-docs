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
    },
    {
      "index": 21,
      "id": "git-021",
      "term": "What a Branch Really Is (41-Byte Movable Commit Pointer)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Unlike legacy version control systems that copy entire directory trees when branching, a Git branch is nothing more than a tiny, movable label pointing to a single commit hash. Creating a branch does not duplicate files or history; it simply writes a 40-character hexadecimal SHA-1 commit ID plus a trailing newline (41 bytes total) into a plain text file. As you record new commits on that branch, Git advances only that pointer forward while leaving all other branch pointers untouched.",
      "underTheHood": "Every local branch lives as a loose reference file under .git/refs/heads/<branch-name> (or packed inside .git/packed-refs after garbage collection) containing the 40-byte hex SHA-1 (or 64-byte SHA-256) of its tip commit plus a newline. The special symbolic reference .git/HEAD stores 'ref: refs/heads/<active-branch>' so Git knows which branch pointer to rewrite when git commit creates a new commit object whose parent is the previous tip. Because commits are immutable nodes in a Directed Acyclic Graph (DAG), creating, renaming, or deleting a branch is an O(1) filesystem metadata update that takes milliseconds regardless of repository size.",
      "exampleLabel": "Git CLI",
      "example": "# Create a new branch pointer at the current commit without switching\ngit branch feature/billing-webhooks\n\n# Inspect the raw 41-byte ref file on disk (40 hex chars + newline)\ncat .git/refs/heads/feature/billing-webhooks\nwc -c .git/refs/heads/feature/billing-webhooks\n\n# See how HEAD symbolically points to the currently active branch\ncat .git/HEAD\n\n# List all local branches with their tip SHA and upstream tracking info\ngit branch -vv",
      "productionUseCase": "Backend teams isolate every Jira ticket, bugfix, and schema migration on a short-lived feature branch off main so work-in-progress never destabilizes the shared integration line. Because branches cost 41 bytes, CI pipelines and engineers can spin up dozens of experimental spikes per day, run automated test suites per branch, and delete merged branch pointers immediately without bloating repository storage.",
      "pitfalls": [
        "Assuming deleting a merged branch deletes its commits: git branch -d only removes the 41-byte ref file, while the commits remain reachable via the merge commit on main (and unmerged commits remain recoverable via git reflog until GC expires them).",
        "Using slash-prefixed branch names that collide with existing branch names: because loose refs map to directories under .git/refs/heads/, you cannot have both a branch named 'release' (a file) and 'release/v2' (a file inside directory 'release').",
        "Forgetting that git branch <name> only creates the pointer and does not switch HEAD to it, causing engineers to accidentally commit subsequent work onto main instead of the new branch."
      ],
      "whenToUse": "Create a dedicated branch before starting any feature, refactor, experiment, or hotfix so your commits stay isolated from main and can be reviewed, tested, or discarded independently.",
      "whenNotToUse": "Avoid creating long-lived, diverging branches for static environment configuration (such as permanent dev/staging/prod branches); use immutable build artifacts and environment config injection instead to prevent perpetual merge drift.",
      "relatedTerms": [
        {
          "label": "The .git Directory Anatomy",
          "href": "#git-003",
          "relation": "Prerequisite"
        },
        {
          "label": "Creating & Switching Branches Safely (git switch)",
          "href": "#git-022",
          "relation": "Next"
        },
        {
          "label": "Reference Storage Backends (Loose, packed-refs & Reftable)",
          "href": "#git-072",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 22,
      "id": "git-022",
      "term": "Creating & Switching Branches Safely (git switch vs. Legacy checkout)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Historically, git checkout was overloaded to both switch branches and discard uncommitted file changes, leading to accidental data loss when a filename matched a branch name. Modern Git (2.23+) splits those responsibilities cleanly: git switch exclusively manages branch pointers and HEAD, while git restore exclusively modifies files in the Working Directory and Staging Index. Using git switch makes branch navigation explicit and eliminates the ambiguity of legacy checkout.",
      "underTheHood": "When you run git switch <branch>, Git updates .git/HEAD to point to refs/heads/<branch>, compares the target branch's root tree against both HEAD and the Staging Index, and updates the Working Directory to match the target snapshot. If uncommitted local edits touch files that differ between the current commit and the target branch, Git aborts the switch to prevent overwriting your work unless you pass --merge (3-way merge of dirty changes) or --discard-changes. Passing -c <new-branch> atomically creates the new ref file under .git/refs/heads/ and updates HEAD in one transaction.",
      "exampleLabel": "Git CLI",
      "example": "# Create and immediately switch to a new branch from current HEAD\ngit switch -c feat/oauth-pkce\n\n# Create a branch starting from a specific remote ref or tag\ngit switch -c hotfix/token-expiry origin/main\n\n# Switch back to the previously checked-out branch (toggles like cd -)\ngit switch -\n\n# Switch to a remote branch automatically (DWIM creates local tracking branch)\ngit switch release/2.4\n\n# Carry uncommitted edits across branches via a 3-way merge if safe\ngit switch --merge main",
      "productionUseCase": "During an active production incident, an engineer working on a multi-file refactor can switch cleanly to a fresh hotfix branch based on origin/main without risking accidental file overwrites from a mistyped checkout path. Teams standardize on git switch and git restore in onboarding docs so junior developers never accidentally wipe unstaged work with git checkout -- .",
      "pitfalls": [
        "Expecting git switch to accept a raw commit SHA or tag directly: by default git switch refuses to detach HEAD and requires the explicit --detach (-d) flag, which is a safety feature rather than a bug.",
        "Switching branches with uncommitted edits to files that are identical on both branches: Git silently carries those dirty modifications over to the new branch, where they can be accidentally staged and committed onto the wrong feature.",
        "Running legacy git checkout <name> when a file and a branch share the same name, causing Git to error out or behave unexpectedly without a '--' path disambiguator."
      ],
      "whenToUse": "Use git switch for all everyday branch creation (-c), branch toggling (-), and local-tracking checkout of remote branches in Git 2.23 and newer.",
      "whenNotToUse": "Do not use git switch to discard edits in specific files or restore a file from another commit; use git restore (--staged / --source) for file-level operations, or git worktree when you need two branches checked out simultaneously.",
      "relatedTerms": [
        {
          "label": "What a Branch Really Is (41-Byte Pointer)",
          "href": "#git-021",
          "relation": "Prerequisite"
        },
        {
          "label": "Detached HEAD State",
          "href": "#git-023",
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
      "index": 23,
      "id": "git-023",
      "term": "Detached HEAD State (Inspecting Commits & Rescuing Orphaned Work)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Normally, HEAD points indirectly to a commit by naming a branch (a symbolic reference). In a detached HEAD state, HEAD points directly to a raw 40-character commit SHA instead of any branch name—which happens whenever you check out a tag, a remote-tracking ref like origin/main, or a historical commit hash. Detached HEAD is completely safe for read-only inspection, testing, or bisecting, but any new commits made while detached are not referenced by any branch and will become orphaned the moment you switch away.",
      "underTheHood": "Instead of containing 'ref: refs/heads/main', the .git/HEAD file stores the literal 40-byte commit hash (e.g., 9f3a1c...). When you run git commit while detached, Git creates a valid commit object whose parent is the previous SHA and overwrites .git/HEAD with the new SHA, without updating any file under .git/refs/heads/. If you subsequently switch back to a named branch, those commits become unreachable from refs/heads/*, though Git still records their hashes in .git/logs/HEAD (the reflog) for at least 30 days by default (gc.reflogExpireUnreachable) before garbage collection prunes them.",
      "exampleLabel": "Git CLI",
      "example": "# Intentionally enter detached HEAD to test a tagged release snapshot\ngit switch --detach v2.8.0\n\n# Verify HEAD points to a raw SHA rather than a symbolic ref\ncat .git/HEAD\n\n# Suppose you made experimental commits while detached—rescue them right now!\ngit switch -c rescue/v2.8-patch\n\n# If you ALREADY switched away and lost detached commits, find the SHA in reflog\ngit reflog -n 10\ngit branch rescue/orphaned-work HEAD@{2}",
      "productionUseCase": "CI/CD runners almost always check out repositories in a detached HEAD state at the exact commit SHA triggered by a pull request or release tag so builds are strictly deterministic. Engineers also use detached HEAD locally to compile and reproduce a customer bug against a historical release tag without cluttering the repository with throwaway branches.",
      "pitfalls": [
        "Making several commits while in detached HEAD and then switching back to main without creating a branch first, leaving the work invisible in git log until recovered via git reflog.",
        "Panicking and running git reset --hard or re-cloning the repository when seeing the 'You are in detached HEAD state' warning, which destroys the local reflog needed for instant recovery.",
        "Checking out origin/main directly (git checkout origin/main) expecting to work on main, when remote-tracking refs are read-only snapshots that always place HEAD in detached state."
      ],
      "whenToUse": "Use detached HEAD (via git switch --detach <rev>) for read-only archaeology, reproducing regressions at a specific tag or commit, running git bisect, or deterministic CI build checkouts.",
      "whenNotToUse": "Do not author new feature commits in detached HEAD; if you decide to keep changes started while detached, immediately anchor them to a named branch with git switch -c <branch-name>.",
      "relatedTerms": [
        {
          "label": "Creating & Switching Branches Safely (git switch)",
          "href": "#git-022",
          "relation": "Prerequisite"
        },
        {
          "label": "Recovering Lost Commits with git reflog",
          "href": "#git-048",
          "relation": "Next"
        },
        {
          "label": "Automated Binary-Search Bug Hunting (git bisect)",
          "href": "#git-049",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 24,
      "id": "git-024",
      "term": "Fast-Forward Merge vs. Explicit Merge Commit (git merge --no-ff)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "When merging branch B into branch A, if A has not received any new commits since B branched off, Git does not need to combine divergent histories—it can simply slide A's 41-byte pointer forward to B's tip commit. This is a fast-forward merge, producing a completely linear history with zero merge commits. Passing --no-ff forces Git to create a true two-parent merge commit even when a fast-forward was possible, permanently preserving the historical boundary of the feature branch.",
      "underTheHood": "During git merge <target>, Git computes the merge base between HEAD and <target>; if merge-base(HEAD, target) equals HEAD, the merge is a fast-forward candidate. By default (merge.ff = true), Git skips creating a commit object and directly updates refs/heads/<current> to <target>'s SHA while syncing the Index and Working Directory. With --no-ff, Git constructs a new commit object whose tree equals <target>'s tree, whose first parent (^1) is the old HEAD, and whose second parent (^2) is <target>, recording the exact grouping of commits introduced by the branch.",
      "exampleLabel": "Git CLI",
      "example": "# Default fast-forward merge (fails only if diverged? No, falls back to 3-way)\ngit switch main\ngit merge feature/small-typo\n\n# Enforce fast-forward ONLY (abort safely if main has diverged)\ngit merge --ff-only origin/main\n\n# Force an explicit 2-parent merge commit to preserve feature grouping\ngit merge --no-ff feature/payment-retries -m \"Merge feature/payment-retries (#412)\"\n\n# Visualize the difference with first-parent history (one line per merged feature)\ngit log --oneline --graph --first-parent -n 10",
      "productionUseCase": "Teams using explicit merge commits (--no-ff) can run git log --first-parent main to view a clean high-level changelog where every entry is a single merged pull request, and can revert an entire multi-commit feature with a single git revert -m 1 command. Conversely, teams pulling upstream updates locally enforce --ff-only (via git config --global pull.ff only) so local branches never accumulate accidental noise merge commits.",
      "pitfalls": [
        "Allowing default git merge on a local branch when syncing with origin/main: if both sides diverged, Git silently creates an unintended reverse merge commit ('Merge branch main of ... into main') that pollutes PR history.",
        "Using fast-forward merges for multi-commit features and later trying to roll back the entire feature in production, forcing engineers to hunt down and revert 5–10 individual commits instead of one merge commit.",
        "Forgetting that --no-ff merge commits require --first-parent in git log and -m 1 in git revert to navigate the mainline cleanly."
      ],
      "whenToUse": "Use --ff-only when updating local tracking branches from a remote or integrating trivial single-commit updates; use --no-ff when merging multi-commit feature branches into main if your team values grouping commits by PR and single-commit feature rollbacks.",
      "whenNotToUse": "Avoid --no-ff if your repository enforces a strictly linear history (e.g., via squash-and-merge or rebase-and-merge GitHub rulesets), where merge commits are rejected by branch protection.",
      "relatedTerms": [
        {
          "label": "Three-Way Merge Algorithm & Merge Base",
          "href": "#git-025",
          "relation": "Next"
        },
        {
          "label": "Squash Merging (git merge --squash)",
          "href": "#git-026",
          "relation": "Related"
        },
        {
          "label": "Ancestry References (HEAD~N vs. HEAD^N)",
          "href": "#git-029",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 25,
      "id": "git-025",
      "term": "Three-Way Merge Algorithm & Lowest Common Ancestor (Merge Base)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "When two branches have both moved forward with new commits since they diverged, Git cannot just compare the two branch tips—knowing two files differ does not tell you which side changed a line and which side left it untouched. Instead, Git locates the Lowest Common Ancestor (the merge base) where the branches split, then compares both tips against that shared ancestor. Any change made on only one branch is accepted automatically; a conflict occurs only when both branches modified the exact same region (or deleted/modified the same file) differently.",
      "underTheHood": "Git executes a breadth-first DAG traversal (exposed via git merge-base A B) to find the common ancestor commit O. Modern Git defaults to the ORT (Ostensibly Recursive's Twin) merge strategy, which computes two tree diffs (O->A and O->B), detects renames via similarity scoring, merges non-overlapping hunks in memory, and writes a new commit object with two parents (A as ^1, B as ^2). In criss-cross merge topologies where multiple lowest common ancestors exist, ORT recursively synthesizes a virtual merge-base tree from those ancestors before performing the outer three-way merge.",
      "exampleLabel": "Git CLI",
      "example": "# Find the exact Lowest Common Ancestor (merge base) of two branches\ngit merge-base main feature/rate-limiter\n\n# Inspect all common ancestors (reveals criss-cross merges if >1 SHA)\ngit merge-base --all main feature/rate-limiter\n\n# Preview what a 3-way merge would change without touching working tree (Git 2.38+)\ngit merge-tree --write-tree main feature/rate-limiter\n\n# Perform the 3-way merge on main using the default ORT strategy\ngit switch main\ngit merge feature/rate-limiter",
      "productionUseCase": "Understanding the merge base explains why GitHub Pull Requests show only your feature's changes even when main has advanced by 50 commits: the PR diff is computed against merge-base(main, feature). Server-side mergeability checks also use git merge-tree --write-tree to perform in-memory 3-way merges without needing a working directory checkout.",
      "pitfalls": [
        "Assuming a clean 3-way merge with zero conflicts guarantees working code: semantic conflicts (such as branch A renaming a function signature while branch B adds a new call site in another file) merge cleanly at the text level and only fail in CI compilation or tests.",
        "Misinterpreting why a previously deleted line reappears after a complex merge: if a branch was merged, reverted, and later re-merged, the merge base shifts to the first merge commit so Git treats the original branch commits as already integrated.",
        "Ignoring criss-cross merges created by repeatedly merging two long-lived branches back and forth, which produces multiple merge bases and confusing conflict resolutions."
      ],
      "whenToUse": "Use 3-way merges whenever integrating diverged branches where preserving true commit timestamps, parent topology, and cryptographic commit signatures matters.",
      "whenNotToUse": "Avoid 3-way merge commits if your team requires a strictly linear commit history on main for simplified git bisecting; use rebase or squash-merge instead.",
      "relatedTerms": [
        {
          "label": "Fast-Forward Merge vs. Explicit Merge Commit",
          "href": "#git-024",
          "relation": "Prerequisite"
        },
        {
          "label": "Anatomy of a Merge Conflict & Conflict Markers",
          "href": "#git-027",
          "relation": "Next"
        },
        {
          "label": "Revision Ranges: A..B vs. A...B",
          "href": "#git-030",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 26,
      "id": "git-026",
      "term": "Squash Merging (git merge --squash) & PR History Trade-offs",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A squash merge takes the net diff of an entire feature branch—whether it has 3 commits or 40 work-in-progress 'fix typo' commits—and stages all of those changes onto the target branch so you can record them as a single, atomic commit. Crucially, git merge --squash does not record the feature branch as a second parent in the commit graph. Main gets a spotless linear history where one commit equals one PR, at the cost of severing the parent link back to the original feature branch.",
      "underTheHood": "When you run git merge --squash <branch>, Git executes the exact same 3-way ORT merge algorithm against the merge base to compute the combined tree and updates the Staging Index and Working Directory. However, unlike a normal merge, it intentionally omits writing .git/MERGE_HEAD and does not auto-commit; instead it writes a summary of the squashed commit messages into .git/SQUASH_MSG. When you run git commit, Git creates an ordinary single-parent commit whose sole parent is HEAD, leaving the source branch's commits unmerged in the DAG.",
      "exampleLabel": "Git CLI",
      "example": "# Switch to main and stage the net diff of the feature branch without committing\ngit switch main\ngit merge --squash feature/search-filters\n\n# Review the combined staged changes before creating the single atomic commit\ngit diff --staged --stat\n\n# Commit with a clean Conventional Commit title (overrides verbose SQUASH_MSG)\ngit commit -m \"feat(search): add faceted price and category filters (#518)\"\n\n# Delete the feature branch using -D (because -d sees it as unmerged in the DAG!)\ngit branch -D feature/search-filters",
      "productionUseCase": "High-velocity product teams configure GitHub and GitLab repositories to enforce 'Squash and Merge' on pull requests so every commit on main compiles, passes CI, corresponds 1-to-1 with a reviewed PR, and can be reverted cleanly with a single git revert <sha> without dealing with -m parent numbers.",
      "pitfalls": [
        "Continuing to commit on a feature branch after it was squash-merged into main and later trying to merge it again: because no merge parent link was recorded, Git replays already-applied hunks and triggers massive duplicate conflicts.",
        "Running git branch -d <feature> after a squash merge and getting 'error: The branch is not fully merged'—Git cannot tell via the DAG that the branch's tree was already landed, requiring git branch -D after verifying the PR landed.",
        "Squashing a massive multi-week branch that mixes unrelated refactors and bugfixes into one giant 3,000-line commit, which ruins git blame granularity and makes git bisect pinpoint an entire sprint instead of one small change."
      ],
      "whenToUse": "Use squash merging for small-to-medium feature PRs whose intermediate commits are noisy WIP checkpoints, especially when your team wants a clean linear main history and effortless single-commit reverts.",
      "whenNotToUse": "Do not squash-merge long-lived shared branches that other developers are branching off of, or stacked PRs where downstream branches depend on the parent SHAs of the merged branch.",
      "relatedTerms": [
        {
          "label": "Three-Way Merge Algorithm & Merge Base",
          "href": "#git-025",
          "relation": "Prerequisite"
        },
        {
          "label": "Interactive Rebase (git rebase -i)",
          "href": "#git-043",
          "relation": "Related"
        },
        {
          "label": "Conventional Commits & Automated Changelog",
          "href": "#git-054",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 27,
      "id": "git-027",
      "term": "Anatomy of a Merge Conflict & Resolving Conflict Markers (diff3 / zdiff3)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A merge conflict is not an error—it is Git pausing to ask a human engineer to make a judgment call because both branches edited the same lines differently and no algorithm can safely guess intent. By default, Git inserts two-way markers showing only 'ours' (HEAD) and 'theirs' (incoming), which hides what the code looked like before either branch touched it. Enabling the zdiff3 conflict style adds the original merge-base section between them, making it immediately obvious what each side actually changed.",
      "underTheHood": "When a conflict occurs during a merge, Git leaves the repository in an in-progress merge state (.git/MERGE_HEAD exists) and stores up to three versions of each conflicted file in the binary Staging Index (.git/index): stage 1 is the common ancestor (base), stage 2 is ours (HEAD), and stage 3 is theirs (MERGE_HEAD). In the Working Directory, Git writes the merged file with conflict markers (<<<<<<< HEAD, ||||||| base, =======, >>>>>>> branch). Running git add <file> collapses stages 1–3 back into a single resolved stage 0 entry, signaling to Git that the file is ready to commit.",
      "exampleLabel": "Git Config",
      "example": "# Enable zealous diff3 globally so every conflict shows the original base code\ngit config --global merge.conflictStyle zdiff3\n\n# Inspect all unmerged paths and their index stages (1=base, 2=ours, 3=theirs)\ngit ls-files -u\n\n# Example zdiff3 conflict block in a conflicted file:\n# <<<<<<< HEAD\n# timeoutMs = 5000\n# ||||||| merged common ancestors\n# timeoutMs = 3000\n# =======\n# timeoutMs = 10000\n# >>>>>>> feature/slow-report-timeout\n\n# After editing and removing all markers, verify no stray markers remain, then stage\ngit diff --check\ngit add config/timeouts.ts\ngit commit",
      "productionUseCase": "During high-concurrency releases where multiple engineers edit shared routing tables, dependency manifests, or schema files, configuring merge.conflictStyle = zdiff3 cuts conflict resolution errors dramatically because engineers can immediately see whether a line was added by branch A or deleted by branch B rather than guessing from two conflicting blocks.",
      "pitfalls": [
        "Accidentally committing unresolved conflict markers (<<<<<<<, =======, >>>>>>>) into source files or YAML manifests because the engineer staged the file without running git diff --check or linting.",
        "Blindly running git checkout --ours or --theirs across an entire conflicted file, silently discarding unrelated non-conflicting fixes that the other branch made elsewhere in the same file.",
        "Confusing 'ours' and 'theirs' during a rebase versus a merge: during git merge, ours (stage 2) is your current branch; during git rebase, Git checks out the upstream target first, so ours and theirs are flipped!"
      ],
      "whenToUse": "Enable merge.conflictStyle = zdiff3 globally on every developer workstation and inspect git diff --check before staging any manually resolved file.",
      "whenNotToUse": "Do not manually resolve conflicts in auto-generated lockfiles (package-lock.json, go.sum, pnpm-lock.yaml); instead accept one side (git checkout --ours) and regenerate the lockfile with the package manager so cryptographic hashes stay valid.",
      "relatedTerms": [
        {
          "label": "Three-Way Merge Algorithm & Merge Base",
          "href": "#git-025",
          "relation": "Prerequisite"
        },
        {
          "label": "Aborting, Continuing & Auditing Merges",
          "href": "#git-028",
          "relation": "Next"
        },
        {
          "label": "The Binary Staging Index Format (Merge Stages 0–3)",
          "href": "#git-067",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 28,
      "id": "git-028",
      "term": "Aborting, Continuing & Auditing Merges (git merge --abort & git log --merge)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "While a merge is paused on conflicts, Git enters a dedicated transactional state where you can inspect exactly which commits caused the collision, resolve files incrementally, or bail out cleanly as if the merge never started. Knowing how to abort safely, resume cleanly, and audit how a past merge was resolved prevents half-finished merges and 'evil merges' from sneaking into production.",
      "underTheHood": "An active conflicted merge is tracked by state files in .git/: MERGE_HEAD (the incoming commit SHA), ORIG_HEAD (the pre-merge HEAD), MERGE_MODE, and MERGE_MSG. Running git merge --abort reconstructs the pre-merge state via an internal reset to ORIG_HEAD while preserving any unrelated untracked files (unlike git reset --hard HEAD if dirty changes existed before the merge, though starting a merge with a clean working tree is always safest). Running git merge --continue verifies that no unmerged stage 1–3 entries remain in .git/index and delegates to git commit using MERGE_MSG.",
      "exampleLabel": "Git CLI",
      "example": "# While paused in a conflict, inspect ONLY commits touching conflicted files\ngit log --merge --oneline --left-right -p\n\n# Inspect the combined diff of your conflict resolutions so far\ngit diff\n\n# Option A: Abort the merge completely and restore pre-merge state\ngit merge --abort\n\n# Option B: After resolving and staging all files, finalize the merge commit\ngit add -u\ngit merge --continue\n\n# Audit a completed merge commit for manual changes ('evil merge' check)\ngit show --cc <merge-commit-sha>",
      "productionUseCase": "During code review of a complex release merge, staff engineers run git show --cc <merge-sha> (combined diff) to audit only lines that differ from BOTH parents—instantly surfacing manual conflict-resolution edits or unintended 'evil merge' logic changes without wading through thousands of cleanly merged lines.",
      "pitfalls": [
        "Starting a merge with uncommitted changes in the Working Directory and then running git merge --abort: Git warns that it may be unable to perfectly reconstruct pre-merge unstaged edits, risking data loss.",
        "Introducing unrelated feature edits or bugfixes inside a merge commit during conflict resolution (an 'evil merge'), which makes git log -p hide those changes by default and breaks git bisect assumptions.",
        "Running git merge --quit instead of --abort by mistake: --quit removes .git/MERGE_HEAD but leaves all conflicted markers and staged files dirty in the Working Directory."
      ],
      "whenToUse": "Use git log --merge during complex conflicts to see the exact commits from both sides that touched the conflicting lines, git merge --abort whenever a merge turns out to target the wrong branch, and git show --cc to audit merge commits.",
      "whenNotToUse": "Do not run git merge --abort after you have already run git merge --continue or git commit; once the merge commit is recorded, MERGE_HEAD is gone and you must undo it with git reset (if unpushed) or git revert -m 1 (if pushed).",
      "relatedTerms": [
        {
          "label": "Anatomy of a Merge Conflict & Conflict Markers",
          "href": "#git-027",
          "relation": "Prerequisite"
        },
        {
          "label": "Automating Repeated Conflict Resolutions with git rerere",
          "href": "#git-047",
          "relation": "Next"
        },
        {
          "label": "Safe Public Undo with git revert",
          "href": "#git-032",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 29,
      "id": "git-029",
      "term": "Ancestry References (HEAD~N vs. HEAD^N on Merge Commits)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Git lets you navigate the commit graph relative to any ref using two similar-looking operators that mean very different things: tilde (~) walks vertically back along the first-parent lineage, while caret (^) selects horizontally among a merge commit's multiple parents. On linear commits, HEAD~1 and HEAD^1 are identical, so many developers assume they are interchangeable—until they hit a merge commit and accidentally select the wrong parent.",
      "underTheHood": "Every commit object stores an ordered list of zero or more parent headers. The expression <rev>~N follows the first parent (^1) N times in succession, so HEAD~3 is strictly equivalent to HEAD^1^1^1 (three generations back along the mainline). In contrast, <rev>^N selects the Nth parent of <rev> directly: on a two-parent merge commit M, M^1 is the branch you were on when you ran git merge (main), and M^2 is the tip of the branch that was merged in. These operators compose left-to-right, so HEAD~1^2 means 'go one commit back along the first parent, then take its second parent'.",
      "exampleLabel": "Git CLI",
      "example": "# Inspect parent commit hashes of the latest merge commit\ngit rev-parse HEAD^1 HEAD^2\n\n# Compare the merged feature's tip (^2) against the mainline before merge (^1)\ngit diff HEAD^1 HEAD^2 --stat\n\n# Walk 3 generations back along mainline (first-parent chain)\ngit log --oneline -n 1 HEAD~3\n\n# Combine operators: 1 step back on mainline, then follow merged branch's parent\ngit show --stat HEAD~1^2~2\n\n# Note: In PowerShell/cmd on Windows, quote caret expressions like \"HEAD^2\"\ngit show --no-patch \"HEAD^2\"",
      "productionUseCase": "Engineers use HEAD~N and HEAD^N daily when running interactive rebases (git rebase -i HEAD~5), auditing what a merged PR brought in (git diff M^1 M^2), or specifying the mainline parent when reverting a merge commit in production.",
      "pitfalls": [
        "Typing HEAD^2 expecting 'two commits ago' instead of 'the second parent of a merge commit': on a normal single-parent commit, HEAD^2 fails with 'ambiguous argument', and on a merge commit it jumps onto the side branch instead of two commits back.",
        "Forgetting to quote caret (^) expressions in Windows Command Prompt (where ^ is the line-continuation escape character) or zsh with extended globbing, causing HEAD^2 to be mangled before Git receives it.",
        "Assuming HEAD^1 is always main: if someone merged main into a feature branch and then fast-forwarded main onto the feature branch (a 'foxtrot merge'), ^1 and ^2 are swapped, breaking --first-parent history."
      ],
      "whenToUse": "Use ~N whenever you want to walk N commits back along the primary branch history (e.g., HEAD~3), and use ^2 (or ^N) specifically when inspecting or referencing the merged-in side parent of a merge commit.",
      "whenNotToUse": "Avoid deeply chained relative expressions like HEAD~4^2~3 in automated scripts or incident runbooks; resolve them to explicit commit SHAs with git rev-parse so the reference cannot shift if HEAD moves.",
      "relatedTerms": [
        {
          "label": "Fast-Forward Merge vs. Explicit Merge Commit",
          "href": "#git-024",
          "relation": "Prerequisite"
        },
        {
          "label": "Revision Ranges: Double-Dot (A..B) vs. Symmetric Difference (A...B)",
          "href": "#git-030",
          "relation": "Next"
        },
        {
          "label": "How git rev-parse Resolves Symbolic Refs & Commit-ishes",
          "href": "#git-066",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 30,
      "id": "git-030",
      "term": "Revision Ranges: Double-Dot (A..B) vs. Symmetric Difference (A...B)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Git's two-dot (A..B) and three-dot (A...B) range notations are powerful set operations over the commit graph, yet they carry a notorious twist: they mean different things in git log versus git diff. In git log, A..B lists commits reachable from B that are not in A, while A...B lists commits reachable from either A or B but not both (symmetric difference). In git diff, A..B compares the two endpoints directly, whereas A...B compares B against the merge base of A and B—which is exactly how GitHub Pull Request diffs work.",
      "underTheHood": "For commit-walking commands (git log, git rev-list), A..B is syntactic sugar for ^A B (exclude all commits reachable from A, include all reachable from B), and A...B excludes all commits reachable from any merge base of A and B (optionally annotated with --left-right to show < or > origin). For git diff, which operates on two tree snapshots rather than commit sets, git diff A..B is identical to git diff A B (raw tree comparison), while git diff A...B invokes git merge-base A B internally and runs git diff $(git merge-base A B) B.",
      "exampleLabel": "Git CLI",
      "example": "# LOG: Commits on feature branch that are NOT yet in main (what PR will add)\ngit log --oneline main..feature/billing\n\n# LOG: Commits unique to EITHER branch, tagged with < (main) or > (feature)\ngit log --oneline --left-right main...feature/billing\n\n# DIFF: Exact GitHub PR diff (changes on feature since it branched from main)\ngit diff main...feature/billing\n\n# DIFF: Raw endpoint snapshot comparison (includes unrelated main changes too!)\ngit diff main..feature/billing\n\n# Count ahead/behind commits between local branch and upstream\ngit rev-list --left-right --count origin/main...HEAD",
      "productionUseCase": "CI pipelines run git diff --name-only origin/main...HEAD to detect which microservices or packages were modified by a pull request so only affected test suites and Docker builds execute—without falsely triggering builds for files changed on main after the PR branched.",
      "pitfalls": [
        "Running git diff main..feature to review a pull request when main has moved ahead: two-dot diff includes the reverse of every commit added to main since branching, flooding the diff with unrelated deletions.",
        "Reversing the order in git log main..HEAD vs. git log HEAD..main: main..HEAD shows unpushed/unmerged local commits, whereas HEAD..main shows commits on main that your branch is missing.",
        "Assuming git diff A...B works when A and B share multiple merge bases (criss-cross merge): Git picks one merge base arbitrarily and warns, which can slightly skew the diff compared to a full 3-way merge preview."
      ],
      "whenToUse": "Use git log A..B to inspect commits one branch is ahead of another, git log --left-right A...B to inspect divergence on both sides, and git diff main...feature to preview exact pull request changes since branching.",
      "whenNotToUse": "Do not use git diff main...feature when you want to see the literal difference between two release tags or verify whether two branches have identical final file contents; use two-argument git diff v1.0 v2.0 for endpoint comparisons.",
      "relatedTerms": [
        {
          "label": "Ancestry References (HEAD~N vs. HEAD^N)",
          "href": "#git-029",
          "relation": "Prerequisite"
        },
        {
          "label": "Three-Way Merge Algorithm & Merge Base",
          "href": "#git-025",
          "relation": "Related"
        },
        {
          "label": "Inspecting Unstaged vs. Staged Changes (git diff)",
          "href": "#git-009",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 31,
      "id": "git-031",
      "term": "git reset Demystified (--soft vs. --mixed vs. --hard)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "The cleanest way to master git reset is through the Three Trees model: HEAD (last commit), the Staging Index, and the Working Directory. Every form of git reset moves the current branch pointer (and HEAD) to the target commit; the three flags simply control how many of the remaining trees are also overwritten to match that commit. --soft stops after moving HEAD (keeping changes staged), --mixed (the default) also resets the Index (leaving changes unstaged in your files), and --hard overwrites all three trees including your Working Directory.",
      "underTheHood": "When invoked with a commit reference, git reset first rewrites the active branch ref in .git/refs/heads/<branch> to the target SHA and records the previous SHA in .git/ORIG_HEAD and the reflog. Under --soft, .git/index and the Working Directory are untouched, so the diff between the new HEAD and Index equals the undone commits' staged changes. Under --mixed, Git repopulates .git/index from the target commit's tree object while leaving working files intact. Under --hard, Git overwrites both .git/index and every tracked file in the Working Directory—permanently destroying uncommitted edits to tracked files because they were never hashed into .git/objects/.",
      "exampleLabel": "Git CLI",
      "example": "# SOFT: Undo the last 3 local commits, keeping all changes staged to re-commit as 1\ngit reset --soft HEAD~3\ngit commit -m \"feat(api): consolidate pagination endpoints\"\n\n# MIXED (default): Undo the last commit and unstage changes so you can re-stage selectively\ngit reset HEAD~1\ngit add -p\n\n# HARD: Discard the last commit AND wipe all uncommitted tracked edits (DESTRUCTIVE)\ngit reset --hard origin/main\n\n# Emergency undo of a bad reset (recovers committed snapshots, NOT uncommitted edits)\ngit reset --hard ORIG_HEAD",
      "productionUseCase": "Before opening a pull request, engineers often run git reset --soft $(git merge-base main HEAD) on a messy local feature branch to collapse 12 incremental checkpoints into one or two clean, logically staged commits without invoking an interactive rebase.",
      "pitfalls": [
        "Running git reset --hard when you have uncommitted local edits: because uncommitted changes were never stored as Git blob objects, neither git reflog nor ORIG_HEAD can recover them.",
        "Running git reset on a branch that has already been pushed and pulled by teammates: rewriting shared history forces a divergent graph and causes teammates' next git pull to duplicate or conflict with the reset commits.",
        "Forgetting that git reset --hard does NOT delete untracked files (such as newly created source files or build outputs); you must pair it with git clean -fd (after checking -fdn) to achieve a truly clean working tree."
      ],
      "whenToUse": "Use --soft to re-package local commits into cleaner commits, --mixed to unstage and re-slice changes, and --hard only when you are 100% certain you want to discard uncommitted tracked changes on a local/private branch.",
      "whenNotToUse": "Never use git reset to undo commits that have already been pushed to main or a shared team branch; use git revert instead so history only moves forward.",
      "relatedTerms": [
        {
          "label": "The Three Trees Architecture",
          "href": "#git-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Safe Public Undo with git revert",
          "href": "#git-032",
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
      "index": 32,
      "id": "git-032",
      "term": "Safe Public Undo with git revert (Standard & Merge-Commit -m Reverts)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Unlike git reset, which erases history by moving a branch pointer backward, git revert undoes a past commit by creating a brand-new commit that applies the exact inverse diff. Because it only appends to the commit graph without rewriting any existing commit SHAs, git revert is completely safe on shared branches like main and preserves a full audit trail of both the bug and its rollback. When reverting a merge commit, you must tell Git which parent represents the mainline (-m 1) so Git knows which side's changes to invert.",
      "underTheHood": "To revert commit C, Git performs a 3-way merge where C itself acts as the synthetic merge base, C's parent (C^1) acts as the incoming target tree, and current HEAD acts as ours—effectively computing the inverse patch of C->C^1 and applying it onto HEAD. For a merge commit M with two parents, Git refuses to guess which parent was the mainline and aborts until you pass -m <parent-number> (almost always -m 1 for the branch you merged into). Re-introducing a reverted feature later requires reverting the revert commit itself, because the original feature commits remain ancestors in the DAG.",
      "exampleLabel": "Git CLI",
      "example": "# Revert a single faulty commit on main cleanly (creates a new inverse commit)\ngit revert 7c4b91e\n\n# Revert a range of commits without auto-committing, then record 1 rollback commit\ngit revert --no-commit HEAD~3..HEAD\ngit commit -m \"revert: roll back checkout latency experiment\"\n\n# Revert a merged pull request (merge commit) keeping mainline parent 1\ngit revert -m 1 a82f01d\n\n# Push the forward-only rollback safely to trigger CI/CD redeployment\ngit push origin main",
      "productionUseCase": "During a production outage triggered by a bad deploy, on-call engineers run git revert -m 1 <merge-sha> on main and push normally—triggering the standard CI/CD pipeline to build and deploy a clean rollback artifact without disabling branch protection or force-pushing.",
      "pitfalls": [
        "Forgetting -m 1 when reverting a merge commit, or passing -m 2 by mistake: passing -m 2 keeps the feature branch side and wipes out everything that was on main before the merge!",
        "Trying to re-merge the original feature branch after fixing a bug post-revert: because Git sees the original commits as already merged in the DAG, it silently ignores them unless you first revert the revert commit or rebase the feature branch onto new commit SHAs.",
        "Reverting a database schema migration commit without accounting for irreversible destructive SQL (like DROP COLUMN), which reverts the application code while leaving production tables out of sync."
      ],
      "whenToUse": "Always use git revert to undo commits that have already been pushed to main, release branches, or any branch shared with other engineers.",
      "whenNotToUse": "Avoid git revert for cleaning up messy, unpushed local work-in-progress commits on a private feature branch—use git reset or git rebase -i locally instead so you do not clutter PR history with undo noise.",
      "relatedTerms": [
        {
          "label": "git reset Demystified (--soft / --mixed / --hard)",
          "href": "#git-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Choosing Reset vs. Revert vs. Restore vs. Checkout",
          "href": "#git-040",
          "relation": "Related"
        },
        {
          "label": "Zero-Downtime Deployments (Canary & Rollback)",
          "href": "system-design.html#system-design-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 33,
      "id": "git-033",
      "term": "Lightweight Tags vs. Annotated Release Tags (git tag -a)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "While branches are movable pointers that advance as you commit, tags are fixed bookmarks meant to permanently mark milestones like production releases (v1.4.0). Git supports two distinct tag kinds: a lightweight tag is just a bare 41-byte ref file pointing directly to a commit (like an immobile branch), whereas an annotated tag (git tag -a) creates a full first-class Git object in the database storing the tagger's name, email, timestamp, release notes, and an optional cryptographic signature.",
      "underTheHood": "A lightweight tag writes only a 41-byte commit SHA into .git/refs/tags/<name> with no object in .git/objects/. An annotated tag hashes a dedicated 'tag' object (containing object, type, tag, tagger, and message headers) into .git/objects/ and stores that tag object's SHA in .git/refs/tags/<name>. Crucially, git push does not transmit tags by default; teams must explicitly push a specific tag or pass --follow-tags, which pushes only annotated tags reachable from the pushed commits while keeping private lightweight tags local.",
      "exampleLabel": "Git CLI",
      "example": "# Create an annotated release tag with metadata and release message (recommended)\ngit tag -a v2.4.0 -m \"Release v2.4.0: add Redis cluster failover\"\n\n# Create a cryptographically signed annotated tag (GPG or SSH)\ngit tag -s v2.4.1 -m \"Release v2.4.1: security patch\"\n\n# Inspect full tagger metadata and target commit\ngit show v2.4.0\n\n# Push commits along with reachable annotated tags only (ignores lightweight tags)\ngit push origin main --follow-tags\n\n# Or push a single explicit release tag to trigger CI release pipelines\ngit push origin refs/tags/v2.4.0",
      "productionUseCase": "Release automation pipelines in GitHub Actions, Go module proxies (proxy.golang.org), and Docker CI workflows trigger on pushed annotated SemVer tags (v1.x.y) to compile binaries, generate changelogs via git describe, and publish immutable container images tied to the exact tagged commit.",
      "pitfalls": [
        "Running git push --tags blindly in a team repository, which pushes every private lightweight bookmark tag on your workstation to the shared remote and can accidentally trigger CI release pipelines.",
        "Moving or force-pushing an already-published SemVer tag (git tag -f v1.2.0) to sneak in a last-minute fix: git fetch does not overwrite existing local tags by default, and Go's checksum database (sum.golang.org) permanently rejects mutated tags.",
        "Creating lightweight tags for production releases and then wondering why git describe (without --tags) ignores them or why release audits cannot identify who cut the release and when."
      ],
      "whenToUse": "Always use annotated tags (git tag -a or signed git tag -s) for all shared releases, milestones, and CI-triggered versions, and push them with --follow-tags or explicit tag refs.",
      "whenNotToUse": "Never reuse or force-move a published release tag; if a release has a bug, cut a new patch tag (v2.4.1). Reserve lightweight tags strictly for temporary local bookmarks that are never pushed.",
      "relatedTerms": [
        {
          "label": "The Four Git Object Types (blob, tree, commit, tag)",
          "href": "#git-062",
          "relation": "Related"
        },
        {
          "label": "Cryptographic Commit & Tag Signing",
          "href": "#git-090",
          "relation": "Next"
        },
        {
          "label": "Immutable Release Tagging (Git SHA vs. SemVer)",
          "href": "docker.html#docker-090",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 34,
      "id": "git-034",
      "term": "Remotes, Remote-Tracking Branches (origin/main) & Upstream Links",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Git is distributed, meaning your local repository never directly edits branches on GitHub or GitLab. Instead, a remote (conventionally named origin) is a saved URL bookmark, and remote-tracking branches (like origin/main) are read-only local snapshots recording where the remote's branches pointed the last time you contacted the server. An upstream link pairs your local branch with one of those remote-tracking branches so git status can report 'ahead by 2, behind by 1' and plain git pull/push know their default target.",
      "underTheHood": "Remote definitions live in .git/config under [remote \"<name>\"] with a url and fetch refspec. Remote-tracking refs are stored locally under .git/refs/remotes/<remote>/<branch> (e.g., .git/refs/remotes/origin/main) and are updated exclusively by network commands like git fetch and git push—never by local commits. Upstream tracking relationships are persisted in .git/config under [branch \"<local>\"] via two keys: remote = origin and merge = refs/heads/<remote-branch>, which Git resolves through the special @{upstream} (or @{u}) revision syntax.",
      "exampleLabel": "Git CLI",
      "example": "# List configured remotes with their fetch and push URLs\ngit remote -v\n\n# Add a second remote (common when working on an open-source fork)\ngit remote add upstream git@github.com:org/core-service.git\n\n# Inspect local branches, their tip SHAs, and linked upstream tracking status\ngit branch -vv\n\n# Compare your current branch against its configured upstream using @{u}\ngit log --oneline @{u}..HEAD\n\n# Inspect full remote configuration, tracked branches, and push targets\ngit remote show origin",
      "productionUseCase": "Engineers contributing to forked repositories or mirrored enterprise Git servers configure both origin (their personal fork) and upstream (the canonical organization repo) so they can fetch upstream/main cleanly while pushing feature branches exclusively to origin.",
      "pitfalls": [
        "Assuming origin/main reflects live commits on GitHub right now: origin/main is purely a local cached pointer that stays frozen until you run git fetch or git pull.",
        "Confusing the remote name 'upstream' (a convention for the original repo of a fork) with a branch's 'upstream tracking branch' (the remote-tracking ref linked to a local branch via git branch -u).",
        "Leaving stale HTTPS credentials or wrong push URLs in .git/config after migrating an org to SSH keys, causing pushes to fail or target an archived mirror."
      ],
      "whenToUse": "Always inspect git branch -vv and configure explicit upstream links whenever working with forks, multiple remotes, or feature branches whose local name differs from the remote branch name.",
      "whenNotToUse": "Do not manually edit files inside .git/refs/remotes/ or attempt to commit directly onto origin/main; remote-tracking branches are managed solely by Git's network transport commands.",
      "relatedTerms": [
        {
          "label": "What a Branch Really Is (41-Byte Pointer)",
          "href": "#git-021",
          "relation": "Prerequisite"
        },
        {
          "label": "git fetch vs. git pull (Fetch-First Workflow)",
          "href": "#git-035",
          "relation": "Next"
        },
        {
          "label": "Refspecs & Remote Branch Deletion",
          "href": "#git-038",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 35,
      "id": "git-035",
      "term": "git fetch vs. git pull (Why Fetch-First Prevents Surprise Merges)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "git fetch is a completely safe, read-only network synchronization: it downloads new commit objects from the remote and updates your remote-tracking refs (origin/*) without ever touching your Working Directory, Staging Index, or local branch pointers. git pull is simply a convenience macro that runs git fetch immediately followed by either git merge or git rebase into your currently checked-out branch. Adopting a fetch-first habit lets you inspect incoming team changes before deciding how to integrate them.",
      "underTheHood": "During git fetch, Git negotiates missing commit/tree/blob objects over Wire Protocol v2, unpacks them into .git/objects/, and updates refs/remotes/<remote>/* according to the remote's fetch refspec, leaving refs/heads/* and HEAD untouched. When git pull runs, it invokes git fetch and then integrates FETCH_HEAD into the current branch using the strategy defined by pull.rebase or pull.ff (historically defaulting to a 3-way merge, though modern Git prompts you to explicitly configure merge, rebase, or ff-only on divergence).",
      "exampleLabel": "Git CLI",
      "example": "# Safe fetch-first workflow: download all remote updates without altering local work\ngit fetch origin\n\n# Inspect incoming commits on origin/main before integrating them\ngit log --oneline HEAD..origin/main\ngit diff HEAD...origin/main --stat\n\n# Integrate cleanly once inspected (fail safely if local branch diverged)\ngit merge --ff-only origin/main\n\n# Configure git pull globally to NEVER create accidental surprise merge commits\ngit config --global pull.ff only",
      "productionUseCase": "Senior engineers run git fetch --all --prune throughout the day to stay aware of schema changes, hotfixes, and teammate PRs landing on origin/main—without interrupting their in-progress feature branch or triggering mid-task merge conflicts.",
      "pitfalls": [
        "Running bare git pull on a feature branch with uncommitted or diverged commits, resulting in an unexpected conflict explosion or an unwanted 'Merge branch main of github.com:...' commit inside a PR.",
        "Running git pull while checked out on the wrong branch (e.g., pulling origin/main while accidentally on a release branch), immediately tangling two unrelated release lines.",
        "Configuring pull.rebase = true globally without realizing that pulling onto a branch containing local merge commits flattens those merge commits unless pull.rebase = merges is used."
      ],
      "whenToUse": "Use git fetch whenever you want to inspect remote changes safely, update origin/main before rebasing a feature branch, or check divergence; use git pull with pull.ff = only (or --rebase) only when you explicitly intend to update the currently checked-out branch.",
      "whenNotToUse": "Do not run bare git pull when your Working Directory has uncommitted changes or when you are unsure whether your local branch has diverged from upstream.",
      "relatedTerms": [
        {
          "label": "Remotes, Remote-Tracking Branches & Upstream Links",
          "href": "#git-034",
          "relation": "Prerequisite"
        },
        {
          "label": "Publishing Branches & Setting Upstreams (git push -u)",
          "href": "#git-036",
          "relation": "Next"
        },
        {
          "label": "Pruning Stale Remote-Tracking References",
          "href": "#git-039",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 36,
      "id": "git-036",
      "term": "Publishing Branches & Setting Upstreams (git push -u)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "When you create a brand-new local branch, it exists solely on your machine and has no counterpart on the remote server. Running git push -u origin HEAD uploads your commits, creates the matching branch on origin, and simultaneously records the upstream tracking link (-u / --set-upstream) in your local config. Once that link is established, subsequent pushes and pulls on that branch require only a bare git push or git pull.",
      "underTheHood": "git push computes the set of commits reachable from your local branch tip that the remote does not advertise, packs the missing objects into a delta-compressed packfile, and sends a ref-update request (old-oid -> new-oid) over HTTPS or SSH. If the server accepts the update (requiring a fast-forward unless forced), Git updates your local refs/remotes/origin/<branch> optimistically and—when -u is supplied—writes branch.<name>.remote and branch.<name>.merge into .git/config. Since Git 2.37, setting push.autoSetupRemote = true automates -u for newly pushed branches under push.default = simple.",
      "exampleLabel": "Git CLI",
      "example": "# Create a local feature branch and record a commit\ngit switch -c feat/webhook-retries\ngit commit --allow-empty -m \"feat(webhooks): scaffold retry worker\"\n\n# First push: publish branch to origin AND link upstream tracking\ngit push -u origin HEAD\n\n# Modern Git (2.37+) shortcut: auto-link upstreams on every first git push\ngit config --global push.autoSetupRemote true\n\n# Later pushes on this branch need no arguments\ngit push",
      "productionUseCase": "Developers push work-in-progress feature branches early via git push -u origin HEAD to trigger remote CI lint/test matrices, back up work off their laptop, and open Draft Pull Requests for early architectural feedback.",
      "pitfalls": [
        "Receiving 'fatal: The current branch has no upstream branch' repeatedly on every new branch because push.autoSetupRemote is unset and -u was omitted on the initial push.",
        "Accidentally pushing to the wrong remote branch name when local and remote branch names differ under legacy push.default settings (always keep push.default = simple, the modern default).",
        "Forgetting that git push rejects non-fast-forward updates when a teammate pushed to the same branch first, and reflexively reaching for --force instead of fetching and integrating their commits."
      ],
      "whenToUse": "Use git push -u origin HEAD (or enable push.autoSetupRemote = true) on the first push of every new feature branch so upstream tracking and git status ahead/behind counts work immediately.",
      "whenNotToUse": "Do not push directly to protected branches like main or release/*; push to a feature branch and integrate through a reviewed pull request and CI status checks.",
      "relatedTerms": [
        {
          "label": "Remotes, Remote-Tracking Branches & Upstream Links",
          "href": "#git-034",
          "relation": "Prerequisite"
        },
        {
          "label": "Safe History Updates (--force-with-lease)",
          "href": "#git-037",
          "relation": "Next"
        },
        {
          "label": "CI Container Builds (DinD vs. Kaniko/BuildKit)",
          "href": "docker.html#docker-088",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 37,
      "id": "git-037",
      "term": "Safe History Updates with git push --force-with-lease & --force-if-includes",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "After rebasing or amending a pushed feature branch, your local history diverges from the remote, so a normal git push is rejected. Blind git push --force is dangerous because it unconditionally overwrites the remote branch—silently destroying any commits a teammate or CI bot pushed while you were rebasing. --force-with-lease acts like an atomic compare-and-swap: it succeeds only if the remote branch still points to the exact commit your local origin/<branch> expects, and --force-if-includes adds a second guard verifying that commit was actually integrated into your local reflog.",
      "underTheHood": "With --force-with-lease, the Git client sends the expected current remote OID (read from refs/remotes/origin/<branch>) alongside the new OID in the push protocol's compare-and-swap check; if the server's actual ref differs, the server rejects the push with '[rejected] (stale info)'. However, if a background IDE auto-fetch silently updated refs/remotes/origin/<branch> without you merging those commits, --force-with-lease alone could still overwrite them. Adding --force-if-includes (Git 2.30+) inspects your local branch's reflog (.git/logs/refs/heads/<branch>) to verify that the remote tip was previously reachable in your local history before permitting the lease.",
      "exampleLabel": "Git CLI",
      "example": "# After rebasing your PR branch onto latest origin/main:\ngit fetch origin\ngit rebase origin/main\n\n# Safe force-push with compare-and-swap AND reflog inclusion verification\ngit push --force-with-lease --force-if-includes origin HEAD\n\n# Create a short global alias so safe force-pushing is effortless\ngit config --global alias.pushf \"push --force-with-lease --force-if-includes\"\n\n# Verify the remote branch was updated cleanly\ngit log --oneline -n 5 --decorate",
      "productionUseCase": "Teams using rebase-based Pull Request workflows rely on --force-with-lease --force-if-includes when addressing code review feedback or rebasing PR branches onto main—preventing engineers from accidentally clobbering co-author commits or automated formatter commits pushed by GitHub Actions.",
      "pitfalls": [
        "Using plain git push --force (-f) out of habit on a shared PR branch, silently erasing a teammate's bugfix commit or a CI bot's changelog commit with no warning.",
        "Relying solely on --force-with-lease while running an IDE (like VS Code or JetBrains) with background git.autofetch enabled: the IDE silently advances origin/<branch>, fooling --force-with-lease unless --force-if-includes is also passed.",
        "Force-pushing to main or any shared integration branch even with --force-with-lease: compare-and-swap only prevents race conditions at push time; it still breaks every teammate's local clone that already pulled the old commits."
      ],
      "whenToUse": "Always use --force-with-lease --force-if-includes whenever you must update a remote feature or PR branch after a local rebase, amend, or interactive history cleanup.",
      "whenNotToUse": "Never force-push (with or without lease) to shared integration branches like main, develop, or published release branches; use forward-only git revert commits instead.",
      "relatedTerms": [
        {
          "label": "Publishing Branches & Setting Upstreams (git push -u)",
          "href": "#git-036",
          "relation": "Prerequisite"
        },
        {
          "label": "Merge vs. Rebase Golden Rule",
          "href": "#git-042",
          "relation": "Next"
        },
        {
          "label": "Branch Protection Rulesets & Status Checks",
          "href": "#git-094",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 38,
      "id": "git-038",
      "term": "Refspecs (+refs/heads/*:refs/remotes/origin/*) & Remote Branch Deletion",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "A refspec is the mapping rule that tells Git how branch and tag names on a remote server correspond to reference paths in your local repository (and vice versa). It follows the pattern [+]<src>:<dst>, where the optional leading plus (+) permits non-fast-forward updates, <src> is the source ref, and <dst> is the destination ref. Mastering refspecs demystifies how git fetch populates origin/*, how to fetch GitHub pull requests directly without adding remotes, and how remote branch deletion actually works.",
      "underTheHood": "When you clone a repository, Git writes 'fetch = +refs/heads/*:refs/remotes/origin/*' into .git/config, instructing git fetch to map every branch under refs/heads/ on the server to refs/remotes/origin/ locally, with '+' allowing remote-tracking refs to update even after a force-push. On git push, omitting <src> (e.g., git push origin :old-branch) sends an all-zero OID as the target update, instructing the server to delete refs/heads/old-branch—which is the exact low-level operation behind git push origin --delete old-branch.",
      "exampleLabel": "Git CLI",
      "example": "# Inspect the default fetch refspec configured for origin\ngit config --get-all remote.origin.fetch\n\n# Delete a merged remote branch cleanly (modern syntax)\ngit push origin --delete feature/old-experiment\n\n# Equivalent raw refspec syntax (empty <src> deletes <dst>)\ngit push origin :feature/old-experiment\n\n# Fetch a GitHub Pull Request (#412) directly into a local branch via refspec\ngit fetch origin pull/412/head:pr-412\ngit switch pr-412\n\n# Push a local branch to a differently named remote branch\ngit push origin local-spike:refs/heads/team/spike-v2",
      "productionUseCase": "Code reviewers and CI automation scripts use explicit refspecs like git fetch origin refs/pull/412/head:pr-412 to test contributor pull requests from external forks locally without needing to add and clean up dozens of fork remotes.",
      "pitfalls": [
        "Passing a leading '+' in a push refspec (+HEAD:main) without realizing it has the exact same destructive effect as git push --force.",
        "Deleting a branch locally with git branch -d and assuming it was removed from GitHub, leaving hundreds of stale remote branches unless deleted with git push origin --delete or auto-deleted on PR merge.",
        "Configuring a single-branch clone (git clone --single-branch) and wondering why git fetch never sees other remote branches—because .git/config only contains a narrow refspec for that single branch instead of the wildcard '*'."
      ],
      "whenToUse": "Use explicit refspecs when fetching non-standard server namespaces (such as GitHub pull/<id>/head or Gerrit refs/for/main), pushing to mismatched branch names, or deleting remote refs cleanly.",
      "whenNotToUse": "Do not hand-edit wildcard refspecs in .git/config to map remote branches directly into local refs/heads/* (as in --mirror clones) on a normal working repository, because every fetch would overwrite your local branches.",
      "relatedTerms": [
        {
          "label": "Remotes, Remote-Tracking Branches & Upstream Links",
          "href": "#git-034",
          "relation": "Prerequisite"
        },
        {
          "label": "Pruning Stale Remote-Tracking References",
          "href": "#git-039",
          "relation": "Next"
        },
        {
          "label": "Git Transport & Wire Protocol v2",
          "href": "#git-075",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 39,
      "id": "git-039",
      "term": "Pruning Stale Remote-Tracking References (git fetch --prune)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "When a teammate merges a Pull Request and deletes the branch on GitHub, your local repository does not automatically erase its cached origin/<branch> pointer during a standard git fetch. Over months of active development, hundreds of ghost remote-tracking refs accumulate, cluttering tab-completion, git branch -a output, and IDE branch pickers. Running git fetch --prune (or enabling fetch.prune = true globally) removes any local refs/remotes/origin/* pointers that no longer exist on the remote server.",
      "underTheHood": "During git fetch --prune, Git compares the full list of refs advertised by the remote server against the local refs matching the destination side of the remote's fetch refspec (.git/refs/remotes/<remote>/* and entries in .git/packed-refs). Any remote-tracking ref present locally that is absent from the server's advertisement is unlinked (deleted). Pruning strictly deletes remote-tracking refs—it never deletes your local branches under .git/refs/heads/*, though git branch -vv will then mark those local branches as '[origin/<name>: gone]' so you can clean them up safely.",
      "exampleLabel": "Git CLI",
      "example": "# Fetch updates and remove stale remote-tracking refs in one step\ngit fetch --prune origin\n\n# Enable automatic pruning on every git fetch and git pull globally (best practice)\ngit config --global fetch.prune true\n\n# Optionally also prune remote tags deleted on the server (use with care)\ngit config --global fetch.pruneTags false\n\n# Find local branches whose upstream remote branch is now marked ': gone]'\ngit branch -vv\n\n# Clean up local branches that are already merged into main\ngit branch --merged main",
      "productionUseCase": "In busy monorepos where hundreds of PR branches are created and auto-deleted every week, enabling fetch.prune = true keeps local ref directories small, accelerates git status and tab-completion, and immediately flags local branches whose PRs have already been merged on the server.",
      "pitfalls": [
        "Expecting git fetch --prune to delete local branches under refs/heads/: it only cleans up remote-tracking refs (origin/*), so you still need to delete your own merged local branches explicitly.",
        "Enabling fetch.pruneTags = true blindly when you keep unpushed local lightweight tags: pruning tags deletes any local tag not present on the remote server, wiping out local bookmarks.",
        "Deleting local ': gone]' branches with git branch -D without verifying first that the PR was actually merged rather than closed or abandoned with unmerged work you still need."
      ],
      "whenToUse": "Enable git config --global fetch.prune true on every developer machine so stale remote-tracking references are cleaned up automatically on every fetch and pull.",
      "whenNotToUse": "Do not enable fetch.pruneTags = true if you rely on local-only tags that are intentionally never pushed to the remote repository.",
      "relatedTerms": [
        {
          "label": "Refspecs & Remote Branch Deletion",
          "href": "#git-038",
          "relation": "Prerequisite"
        },
        {
          "label": "git fetch vs. git pull (Fetch-First Workflow)",
          "href": "#git-035",
          "relation": "Related"
        },
        {
          "label": "Garbage Collection & Maintenance (git gc)",
          "href": "#git-074",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 40,
      "id": "git-040",
      "term": "Choosing Reset vs. Revert vs. Restore vs. Checkout (Decision Matrix)",
      "tier": 2,
      "difficulty": "Tier 2 · Core Mechanics",
      "mentalModel": "Most Git anxiety comes from reaching for the wrong undo command because reset, revert, restore, and checkout all appear to 'go back in time'. A crisp decision matrix removes all guesswork by asking two questions: are you undoing whole commits or just specific files, and has the history already been shared with teammates? Use git restore for uncommitted file edits, git switch for changing branches, git reset for rewriting private local commits, and git revert for safely undoing pushed public commits.",
      "underTheHood": "Each command operates on a distinct subset of Git's Three Trees and ref pointers: git restore mutates only the Working Directory and/or Staging Index without ever moving HEAD or branch refs. git switch moves HEAD to a different branch (or detached commit) while guarding uncommitted work. git reset rewrites the active branch ref in .git/refs/heads/ backward (optionally resetting Index and Working Directory). git revert preserves all existing refs and commits, appending a brand-new inverse commit onto HEAD so the DAG remains strictly monotonic.",
      "exampleLabel": "Git CLI",
      "example": "# 1. Discard unstaged edits in one file (Working Directory only, HEAD untouched)\ngit restore src/auth.go\n\n# 2. Unstage a file without losing edits (Staging Index only, HEAD untouched)\ngit restore --staged src/auth.go\n\n# 3. Undo last 2 PRIVATE unpushed commits, keeping edits staged\ngit reset --soft HEAD~2\n\n# 4. Undo a PUBLIC pushed commit on main safely (appends inverse commit)\ngit revert 9a4f2c1\n\n# 5. Switch branches cleanly without file-overwrite ambiguity (replaces checkout)\ngit switch feature/audit-log",
      "productionUseCase": "Engineering teams print this four-command matrix in their onboarding playbooks and incident runbooks so on-call responders immediately choose git revert for live production rollbacks, git restore for local workspace cleanup, and git reset solely for private pre-PR commit hygiene.",
      "pitfalls": [
        "Using git reset --hard to discard edits in a single file instead of git restore <file>, which accidentally wipes uncommitted edits across every other modified file in the repository.",
        "Using git revert on a messy local unpushed branch instead of git reset, leaving embarrassing 'add bug' + 'revert add bug' commit pairs in a pull request.",
        "Using legacy git checkout <sha> <file> without realizing it overwrites BOTH the Staging Index and the Working Directory simultaneously, unlike git restore --source=<sha> <file> which defaults to the Working Directory only."
      ],
      "whenToUse": "Consult this matrix before any undo operation: restore for files, switch for branches, reset for private local commits, and revert for any commit already pushed to a shared branch.",
      "whenNotToUse": "Avoid legacy git checkout in modern workflows whenever git switch or git restore expresses your intent more safely and explicitly without risking accidental file destruction.",
      "relatedTerms": [
        {
          "label": "git reset Demystified (--soft / --mixed / --hard)",
          "href": "#git-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Safe Public Undo with git revert",
          "href": "#git-032",
          "relation": "Prerequisite"
        },
        {
          "label": "git rebase Mechanics (Replaying Commits)",
          "href": "#git-041",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 41,
      "id": "git-041",
      "term": "git rebase Mechanics (Replaying Commits onto a New Base)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Rebasing lifts your branch's unique commits off their original parent and replays them sequentially on top of a new target commit, creating a clean linear history. Unlike a three-way merge that ties two diverging timelines together with a two-parent merge commit, rebase makes it look as if you wrote your feature starting from the latest main commit. Because every replayed commit gets a new parent hash and committer timestamp, rebasing always produces brand-new commit SHAs.",
      "underTheHood": "When you run `git rebase main` on a feature branch, Git computes the commit list `main..HEAD` (every commit reachable from `HEAD` but not from `main`), detaches `HEAD` onto `main`, and applies each commit in chronological order using the `ort` merge machinery (a three-way merge between each commit's original parent, the commit itself, and the current `HEAD`). Each replayed step writes a new commit object with the original author name, author date, and message, but a new parent pointer, updated committer timestamp, and recalculated tree hash. While in progress, Git tracks the todo list and remaining patches inside `.git/rebase-merge/`; if a conflict halts replay, resolving it and running `git rebase --continue` resumes the sequence, and once complete Git atomically updates the original branch ref to the final new SHA and reattaches `HEAD`.",
      "exampleLabel": "Git CLI",
      "example": "# Fetch the latest remote commits without modifying local branches\ngit fetch origin\n\n# Switch to your local feature branch\ngit switch feat/payment-webhooks\n\n# Replay local commits on top of the updated origin/main tip\ngit rebase origin/main\n\n# If a conflict pauses replay, resolve files, stage them, then continue\ngit add internal/webhook/handler.go\ngit rebase --continue\n\n# Safely update your personal PR branch on the remote\ngit push --force-with-lease origin feat/payment-webhooks",
      "productionUseCase": "During a high-velocity sprint where `main` receives 40 commits per day, rebasing your feature branch onto `origin/main` before opening a pull request ensures your CI test suite runs against the exact production baseline rather than a week-old fork point. It also keeps `git log --first-parent` linear so on-call engineers can scan recent deployments and bisect regressions without wading through tangled foxtrot merge graphs.",
      "pitfalls": [
        "Rebasing a long-lived feature branch with 15 commits over a heavily modified file can force you to resolve the same conflict repeatedly commit by commit unless you enable `git rerere` or squash first.",
        "Running `git pull` with `pull.rebase = true` without inspecting `git fetch` first can silently replay local commits and pause mid-rebase on an unexpected conflict right before a deploy."
      ],
      "whenToUse": "Use `git rebase` to catch up a private or single-author feature branch with `origin/main` before code review, and whenever your team enforces a linear commit history for cleaner `git log` and `git bisect` ergonomics.",
      "whenNotToUse": "Do not rebase commits that have already been merged into shared branches (`main`, `release/*`) or pulled by teammates, and avoid rebasing when compliance policies require preserving exact historical branch topology via `--no-ff` merge commits.",
      "relatedTerms": [
        {
          "label": "Three-Way Merge & Merge Base",
          "href": "#git-025",
          "relation": "Prerequisite"
        },
        {
          "label": "Merge vs. Rebase Golden Rule",
          "href": "#git-042",
          "relation": "Next"
        },
        {
          "label": "Force-With-Lease Safe Pushes",
          "href": "#git-037",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 42,
      "id": "git-042",
      "term": "Merge vs. Rebase Golden Rule (Never Rebase Shared Public History)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "The Golden Rule of Rebasing states that you must never rebase commits that exist outside your local repository and that other engineers may have based work on. Because rebasing rewrites commit SHAs, rewriting a shared branch forces every collaborator's local clone to diverge from the remote, turning routine pulls into duplicate-commit messes and broken merges. Rebase locally for clarity; merge or revert publicly for safety.",
      "underTheHood": "Git identifies commits solely by their cryptographic hash, which commits to the tree hash, parent SHAs, author metadata, and committer metadata. When someone rebases a shared branch `release/2.4` and force-pushes it, the remote ref moves to a new DAG lineage whose commits carry identical patches to the old commits but completely different SHAs. When a teammate subsequently runs `git pull`, Git finds a much older merge-base and performs a three-way merge that re-introduces every rewritten commit as a duplicate alongside the original commits, inflating history and triggering phantom conflicts on lines that were already resolved.",
      "exampleLabel": "Git CLI",
      "example": "# SAFE: Rebase your private local commits before sharing or on a solo PR branch\ngit switch feat/idempotency-key\ngit fetch origin\ngit rebase origin/main\ngit push --force-with-lease\n\n# SAFE ON SHARED BRANCHES: Never rewrite main; undo a bad commit with revert\ngit switch main\ngit pull --ff-only origin main\ngit revert a1b2c3d4 --no-edit\ngit push origin main\n\n# Server/repo hygiene: verify branch protection rejects non-fast-forward pushes\ngit config --local branch.main.pushRemote origin",
      "productionUseCase": "During a coordinated multi-engineer launch on a shared integration branch `epic/v3-billing`, three developers branch off the same tip. Enforcing the Golden Rule—rebasing only personal sub-branches while integrating into `epic/v3-billing` via merge commits or a merge queue—prevents a single force-push from corrupting everyone's open PRs and stalling a release cut.",
      "pitfalls": [
        "Assuming a branch is private when a reviewer or CI release job has already checked it out or tagged a commit on it causes broken CI provenance links and diverged local checkouts.",
        "Using plain `git push --force` after rebasing a collaboratively edited PR branch silently overwrites commits a teammate pushed seconds earlier; always require `--force-with-lease --force-if-includes`."
      ],
      "whenToUse": "Apply the Golden Rule universally: use rebase on local unpushed commits and solo PR branches (with `--force-with-lease`), and strictly use fast-forward merges, merge commits, or `git revert` on shared long-lived branches.",
      "whenNotToUse": "The only controlled exception to rewriting shared history is an emergency secret-purge incident using `git-filter-repo` where every collaborator is explicitly coordinated to re-clone or hard-reset after credentials are rotated.",
      "relatedTerms": [
        {
          "label": "git rebase Mechanics",
          "href": "#git-041",
          "relation": "Prerequisite"
        },
        {
          "label": "Safe Public Undo with git revert",
          "href": "#git-032",
          "relation": "Related"
        },
        {
          "label": "Immutable Release Tagging (Docker)",
          "href": "docker.html#docker-090",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 43,
      "id": "git-043",
      "term": "Interactive Rebase (git rebase -i: reword, edit, squash, fixup, drop)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Interactive rebase (`git rebase -i`) opens a text-based instruction sheet of your branch's commits so you can reshape messy work-in-progress snapshots into a clean, reviewable story before opening a PR. You can reorder commits, combine noisy \"fix typo\" commits into their logical parent (`squash` or `fixup`), rewrite unclear commit messages (`reword`), pause to split a bloated commit (`edit`), or delete dead experiments (`drop`).",
      "underTheHood": "Running `git rebase -i <base>` writes the chronological commit list into `.git/rebase-merge/git-rebase-todo` with default `pick` directives and launches your configured `sequence.editor`. Once you save and close the editor, Git's sequencer executes each instruction sequentially: `pick` cherry-picks the commit, `reword` invokes the commit-message editor, `squash` folds the tree diff into the preceding commit and concatenates both messages, `fixup` folds the diff while discarding the folded commit's message (or `fixup -C` to replace the parent message), `edit` stops immediately after applying the commit so you can run `git reset HEAD~1` and re-stage into multiple atomic commits, and `exec <cmd>` runs a shell command (such as `go test ./...`) after each commit to verify every intermediate snapshot compiles and passes tests.",
      "exampleLabel": "Git CLI",
      "example": "# Open interactive rebase for all commits since branching from origin/main\ngit rebase -i --exec \"go test ./...\" origin/main\n\n# Inside the editor, transform raw WIP history into atomic commits:\n# pick   9f2c1a0 feat(auth): add JWT refresh token parser\n# fixup  4d8e3b1 wip fix nil pointer in parser\n# reword 7a1b5c2 refactor middleware\n# drop   2c0e9f8 debug print statements\n\n# If you chose 'edit' to split a commit, unstage it and re-commit in two pieces\ngit reset HEAD~1\ngit add -p internal/auth/jwt.go && git commit -m \"feat(auth): validate leeway\"\ngit add -p internal/auth/jwt_test.go && git commit -m \"test(auth): cover skew\"\ngit rebase --continue",
      "productionUseCase": "Before requesting a staff review on a 900-line database migration and service refactor, an engineer uses `git rebase -i --exec \"npm test\" origin/main` to separate the mechanical refactor, schema migration, and behavioral change into three self-contained, green commits. Reviewers can then inspect each commit in isolation and later `git revert` only the behavioral change if production latency regresses.",
      "pitfalls": [
        "Reordering two commits that touch adjacent lines in the same file frequently triggers unnecessary merge conflicts mid-rebase; inspect `git log --stat` before rearranging commit order.",
        "Forgetting to run `git rebase --continue` after finishing an `edit` pause leaves the repository in a detached-HEAD rebase state, causing subsequent commands to behave unexpectedly."
      ],
      "whenToUse": "Use `git rebase -i` right before opening a pull request or merging a personal branch to turn exploratory WIP commits into atomic, bisectable, test-verified commits.",
      "whenNotToUse": "Avoid interactive rebasing on shared branches or when your team exclusively squash-merges every PR into a single commit on `main` and reviewers prefer seeing incremental review-response commits during the PR lifecycle.",
      "relatedTerms": [
        {
          "label": "git rebase Mechanics",
          "href": "#git-041",
          "relation": "Prerequisite"
        },
        {
          "label": "Fixup Commits & Autosquash",
          "href": "#git-044",
          "relation": "Next"
        },
        {
          "label": "Recovering Bad Rebases with Reflog",
          "href": "#git-048",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 44,
      "id": "git-044",
      "term": "Fixup Commits & Automated History Cleanup (--fixup & --autosquash)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Instead of manually hunting for commit hashes and dragging lines around inside `git rebase -i`, `git commit --fixup=<sha>` tags a small patch with the exact earlier commit it belongs to. Later, running `git rebase -i --autosquash` automatically moves every `fixup!` commit directly beneath its target commit and marks it as `fixup`, collapsing review fixes in one keystroke.",
      "underTheHood": "When you run `git commit --fixup=<target>`, Git looks up the subject line of `<target>` and writes a normal commit whose subject is prefixed with `fixup! <original-subject>` (or `squash! <original-subject>` for `--squash`, and `amend! <original-subject>` for `--fixup=amend:<target>`). When `git rebase -i --autosquash` (or permanent config `rebase.autoSquash = true`) constructs `.git/rebase-merge/git-rebase-todo`, it scans the commit range for those exact prefixes, matches the remaining subject text against earlier commits in the todo list, reorders the `fixup!` entries immediately beneath their matched targets, and changes their action from `pick` to `fixup`. Modern Git also supports `--autosquash` with non-interactive rebases (`GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash`) for zero-editor cleanup.",
      "exampleLabel": "Git CLI",
      "example": "# Enable autosquash by default across all repositories\ngit config --global rebase.autoSquash true\n\n# During PR review, stage a bugfix for earlier commit 9f2c1a0\ngit add internal/cache/lru.go\ngit commit --fixup=9f2c1a0\n\n# Push the fixup commit so reviewers see ONLY the new delta in the PR UI\ngit push\n\n# Once approved, auto-fold all fixup! commits cleanly without manual editing\nGIT_SEQUENCE_EDITOR=: git rebase -i --autosquash origin/main\n\n# Push the polished atomic commit stack to the PR branch\ngit push --force-with-lease",
      "productionUseCase": "During multi-round code review of a 4-commit stacked PR, posting `fixup!` commits lets reviewers verify incremental review feedback without losing GitHub's \"changes since last review\" diff tracking. Right before final approval and merge, a single `--autosquash` pass folds every review fix into its owning commit so `main` stays pristine and bisectable.",
      "pitfalls": [
        "Having two commits in the same branch with identical subject lines (such as \"fix tests\") causes `--autosquash` to match the first commit with that subject, potentially folding your fix into the wrong commit.",
        "Merging a PR while un-squashed `fixup! ...` commits remain in the branch pollutes `main` history and breaks Conventional Commit changelog parsers; add a CI check that rejects `fixup!` or `squash!` prefixes."
      ],
      "whenToUse": "Use `--fixup` and `--autosquash` during PR review cycles and multi-commit feature work whenever you want clean incremental review diffs followed by effortless final history compaction.",
      "whenNotToUse": "Skip `--fixup` if your repository enforces GitHub's \"Squash and merge\" button for all PRs, where individual commit polish inside a PR branch is discarded upon merge anyway.",
      "relatedTerms": [
        {
          "label": "Interactive Rebase (git rebase -i)",
          "href": "#git-043",
          "relation": "Prerequisite"
        },
        {
          "label": "Conventional Commits & SemVer",
          "href": "#git-054",
          "relation": "Related"
        },
        {
          "label": "Stacked Pull Requests Workflow",
          "href": "#git-056",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 45,
      "id": "git-045",
      "term": "Surgical Branch Transplanting with git rebase --onto",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "A standard `git rebase <target>` assumes you want to move every commit since your branch diverged from `<target>`, which fails when your branch was cut off another feature branch that was later squashed, dropped, or superseded. `git rebase --onto <new-base> <old-base> <branch>` gives you surgical precision: it takes strictly the commit range `<old-base>..<branch>` and transplants only those commits onto `<new-base>`.",
      "underTheHood": "The three-argument form `git rebase --onto NEW OLD BRANCH` evaluates the revision range `OLD..BRANCH` (all commits reachable from `BRANCH` excluding everything reachable from `OLD` and its ancestors), checks out `NEW` in detached `HEAD` state, and replays only that exact slice onto `NEW` before moving the `BRANCH` ref pointer to the resulting tip. This decouples the \"where to start copying\" boundary (`OLD`) from the \"where to land\" destination (`NEW`). You can also use the two-argument shorthand `git rebase --onto NEW OLD` when `BRANCH` is already checked out, or pass a commit hash inside the same branch to surgically excise an unwanted range of commits from history.",
      "exampleLabel": "Git CLI",
      "example": "# Scenario: feat-B was branched off feat-A, then feat-A was squash-merged into main.\n# A plain 'git rebase origin/main' would replay feat-A's old commits and conflict.\n\ngit fetch origin\n\n# Inspect the exact commit where feat-A ended (old base of feat-B)\ngit log --oneline --graph origin/main feat-A feat-B -n 12\n\n# Transplant ONLY commits in feat-A..feat-B directly onto origin/main\ngit rebase --onto origin/main feat-A feat-B\n\n# Verify feat-B now contains only its own commits directly atop origin/main\ngit log --oneline origin/main..feat-B\ngit push --force-with-lease origin feat-B",
      "productionUseCase": "When an engineer builds a dependent payment-retry branch (`feat/retry`) on top of a teammate's unmerged SDK refactor (`feat/sdk-v2`), and `feat/sdk-v2` gets squash-merged into `main`, `git rebase --onto origin/main feat/sdk-v2 feat/retry` cleanly detaches the old pre-squash SDK commits and replays only the retry commits onto `origin/main` without a single redundant conflict.",
      "pitfalls": [
        "Swapping the `<new-base>` and `<old-base>` argument order transplants the wrong range or wipes your branch back to an old commit; remember the mnemonic: \"onto NEW, from OLD, moving BRANCH\".",
        "Using a branch name for `<old-base>` after that branch has already been deleted or rewritten on the remote fails or selects the wrong boundary; pass the exact commit SHA from `git log` or `git reflog` instead."
      ],
      "whenToUse": "Use `git rebase --onto` whenever a parent feature branch was squash-merged or abandoned, when moving a topic branch from `develop` to `release/v2`, or when excising a contiguous block of commits from a private branch.",
      "whenNotToUse": "Avoid `--onto` when a normal `git rebase origin/main` suffices or when `git rebase --update-refs` can automatically keep a live local stack aligned without manual SHA arithmetic.",
      "relatedTerms": [
        {
          "label": "Revision Ranges (A..B vs. A...B)",
          "href": "#git-030",
          "relation": "Prerequisite"
        },
        {
          "label": "Stacked Conflict Rebasing (--update-refs)",
          "href": "#git-059",
          "relation": "Next"
        },
        {
          "label": "Selective Commit Porting (cherry-pick)",
          "href": "#git-046",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 46,
      "id": "git-046",
      "term": "Selective Commit Porting with git cherry-pick",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "`git cherry-pick` extracts the changes introduced by one or more specific commits from anywhere in the repository and applies them as brand-new commits on your current branch. Think of it as copy-pasting a single surgical fix across divergent timelines—such as backporting a security patch from `main` to a live `release/3.2` branch—without merging unrelated work.",
      "underTheHood": "For each target commit `C`, Git performs a three-way merge using `C^` (the commit's parent) as the merge base, `C` as the \"theirs\" tree, and your current `HEAD` as the \"ours\" tree, applying only the delta `C^ -> C` onto `HEAD`. Because the new commit has a different parent and committer timestamp, it receives a new SHA; passing `-x` appends `(cherry picked from commit <sha>)` to the commit message for audit traceability. Cherry-picking a merge commit requires `-m 1` (or `-m 2`) to declare which parent forms the baseline diff, while `--no-commit` (`-n`) applies multiple commits into your staging index so you can test and combine them into one commit.",
      "exampleLabel": "Git CLI",
      "example": "# Backport a critical null-dereference fix from main onto release/3.2\ngit fetch origin\ngit switch release/3.2\n\n# Apply commit with -x to record the original main SHA in the commit body\ngit cherry-pick -x 8c4f1e2a\n\n# Port a contiguous range of commits (exclusive of start, inclusive of end)\ngit cherry-pick -x 3a1b9c0^..7d2e4f1\n\n# If a conflict occurs, resolve, stage, and continue (or --abort to cancel)\ngit status\ngit add pkg/auth/session.go\ngit cherry-pick --continue",
      "productionUseCase": "After a P1 production outage caused by a connection-pool leak is fixed on `main`, the release manager cuts an emergency patch release for enterprise customers pinned to `release/2.14` by cherry-picking that exact commit with `-x`, running the release test suite, and tagging `v2.14.8` without dragging weeks of unreleased `main` features into the patch.",
      "pitfalls": [
        "Cherry-picking commits between two branches that will later be merged back into each other creates duplicate patches with different SHAs, increasing future merge conflicts and complicating `git log` audits.",
        "Omitting `-x` when backporting to release branches strips the link to the original `main` commit, making security compliance audits and \"is this CVE fixed in 2.14?\" checks slow and error-prone."
      ],
      "whenToUse": "Use `git cherry-pick -x` to backport targeted hotfixes or security patches from `main` to long-lived maintenance/release branches, or to rescue a single commit from an abandoned prototype branch.",
      "whenNotToUse": "Do not use `git cherry-pick` as a substitute for merging or rebasing whole feature branches between active integration branches, where duplicate SHAs obscure branch ancestry.",
      "relatedTerms": [
        {
          "label": "Release Branching & Hotfix Backporting",
          "href": "#git-060",
          "relation": "Next"
        },
        {
          "label": "Surgical Transplanting (rebase --onto)",
          "href": "#git-045",
          "relation": "Related"
        },
        {
          "label": "Zero-Downtime Deployments (Systems)",
          "href": "system-design.html#system-design-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 47,
      "id": "git-047",
      "term": "Automating Repeated Conflict Resolutions with git rerere",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "`git rerere` stands for \"Reuse Recorded Resolution\": it remembers how you resolved a specific merge conflict hunk once and automatically reapplies that exact resolution if Git encounters the same conflict again. This turns painful repeated conflicts during long rebases, topic-branch re-merges, or multi-release cherry-picks into a one-time manual fix.",
      "underTheHood": "When `rerere.enabled = true` is set, every time a merge, rebase, or cherry-pick stops with conflicts, Git normalizes the conflict markers (stripping branch labels and sorting sides) and computes a SHA hash of each conflicted hunk's \"preimage\", storing it under `.git/rr-cache/<hash>/preimage`. After you resolve the conflict and commit (or continue the rebase), Git saves your final resolved text as `.git/rr-cache/<hash>/postimage`. On any future operation that produces an identical normalized preimage hash, Git automatically substitutes the recorded postimage into the working tree (and stages it immediately if `rerere.autoUpdate = true`), expiring unused entries via `gc.rerereResolved` (default 60 days) and `gc.rerereUnresolved` (default 15 days).",
      "exampleLabel": "Git CLI",
      "example": "# Enable rerere globally and optionally auto-stage reapplied resolutions\ngit config --global rerere.enabled true\ngit config --global rerere.autoUpdate true\n\n# First time a conflict hits during rebase: resolve normally and continue\ngit rebase origin/main\n# ... edit conflicted file, then:\ngit add api/routes.go && git rebase --continue\n# Output: Recorded resolution for 'api/routes.go'.\n\n# Inspect recorded resolutions or inspect what rerere auto-applied\ngit rerere status\ngit rerere diff\n\n# If a bad resolution was accidentally cached, forget it for a file\ngit rerere forget api/routes.go",
      "productionUseCase": "A platform team maintaining three concurrent release branches (`release/4.0`, `release/4.1`, `release/4.2`) alongside a daily-rebased integration branch enables `rerere.enabled = true` so that once a conflict in a shared protobuf or configuration file is resolved on the first rebase or backport, every subsequent rebase automatically reuses that verified resolution.",
      "pitfalls": [
        "Enabling `rerere.autoUpdate = true` blindly stages auto-resolved files without forcing you to review them, which can silently propagate a stale resolution if surrounding business logic changed; always inspect `git diff --staged`.",
        "Accidentally recording a broken conflict resolution causes Git to keep reapplying the bug on future rebases until you explicitly clear it with `git rerere forget <path>`."
      ],
      "whenToUse": "Enable `rerere.enabled = true` globally for everyday engineering, especially when rebasing multi-commit feature branches, maintaining stacked PRs, or backporting fixes across multiple release branches.",
      "whenNotToUse": "Avoid `rerere.autoUpdate = true` in high-risk security or financial transaction files where every conflict resolution should remain unstaged until a human visually verifies the surrounding context.",
      "relatedTerms": [
        {
          "label": "Anatomy of a Merge Conflict",
          "href": "#git-027",
          "relation": "Prerequisite"
        },
        {
          "label": "git rebase Mechanics",
          "href": "#git-041",
          "relation": "Related"
        },
        {
          "label": "Stacked Conflict Rebasing (--update-refs)",
          "href": "#git-059",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 48,
      "id": "git-048",
      "term": "The Safety Net: Recovering \"Lost\" Commits & Bad Rebases with git reflog",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "In Git, committed work is almost never truly lost—even after a botched `git reset --hard`, a disastrous interactive rebase, or an accidentally deleted branch. `git reflog` is your local, append-only flight recorder that logs every position `HEAD` and each branch pointer has ever pointed to, allowing you to jump back to any previous state in seconds.",
      "underTheHood": "Whenever `HEAD` or a branch ref moves locally (via commit, checkout, switch, merge, rebase, reset, or pull), Git appends a timestamped line containing `<old-sha> <new-sha> <committer> <reason>` to `.git/logs/HEAD` and `.git/logs/refs/heads/<branch>`. Because Git objects are immutable and never deleted immediately when a ref moves, the \"lost\" commits remain intact in `.git/objects/` as unreachable objects protected by reflog retention: `gc.reflogExpire` keeps reachable reflog entries for 90 days by default, while `gc.reflogExpireUnreachable` preserves unreachable (rewritten/reset) entries for 30 days before `git gc` can prune them. Reflogs are strictly local to your clone and are never pushed or fetched over the network.",
      "exampleLabel": "Git CLI",
      "example": "# View the chronological movement of HEAD with human-readable timestamps\ngit reflog show --date=iso HEAD -n 15\n\n# Inspect a pre-rebase state (e.g., HEAD@{4}) before modifying anything\ngit show --stat HEAD@{4}\n\n# Undo a botched rebase on the current branch by resetting to its pre-rebase tip\ngit reset --hard HEAD@{4}\n\n# Alternatively, use the branch-specific reflog syntax\ngit reset --hard feat/billing@{1}\n\n# Rescue an accidentally deleted branch by recreating it at its last recorded SHA\ngit branch feat/deleted-work 6e9a4b2",
      "productionUseCase": "During a stressful hotfix, an engineer accidentally runs `git reset --hard origin/main` on a branch containing four hours of unpushed committed work. By running `git reflog -n 10`, locating the commit SHA immediately preceding the `reset: moving to origin/main` entry, and running `git reset --hard <sha>`, the entire branch is restored losslessly in under 15 seconds.",
      "pitfalls": [
        "Assuming `git reflog` recovers uncommitted working-directory edits or untracked files: reflog only tracks commits (and `git stash` entries), so running `git reset --hard` on never-committed edits genuinely destroys them.",
        "Expecting a teammate to see your reflog on GitHub/GitLab fails because reflogs live exclusively in each developer's local `.git/logs/` directory and are never transmitted during push or fetch."
      ],
      "whenToUse": "Use `git reflog` immediately after any destructive local history mistake—such as a bad rebase, mistaken `git reset --hard`, dropped stash, or prematurely deleted local branch—before running `git gc`.",
      "whenNotToUse": "Do not rely on `git reflog` as a long-term backup mechanism across months or across machines; push important work to a remote WIP branch or tag instead.",
      "relatedTerms": [
        {
          "label": "git reset Demystified",
          "href": "#git-031",
          "relation": "Prerequisite"
        },
        {
          "label": "Garbage Collection & Prune Grace Periods",
          "href": "#git-074",
          "relation": "Next"
        },
        {
          "label": "Dangling Objects & git fsck",
          "href": "#git-073",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 49,
      "id": "git-049",
      "term": "Automated Binary-Search Bug Hunting (git bisect & git bisect run)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "`git bisect` turns bug hunting across hundreds or thousands of commits into an O(log N) binary search over the commit graph. You give Git one known-good commit and one known-bad commit, and it automatically checks out the midpoint commit, asks whether the bug reproduces, and narrows the search space by half each step—finding the exact culprit out of 1,024 commits in just 10 steps, or completely unattended with `git bisect run`.",
      "underTheHood": "Git computes the topological DAG subgraph between the `good` ancestor(s) and the `bad` commit, assigns each candidate commit a weight based on how evenly it splits the remaining reachable commits (accounting for merge branches), and checks out the optimal midpoint in detached `HEAD` state while persisting state in `.git/BISECT_START`, `BISECT_LOG`, and `refs/bisect/*`. When you invoke `git bisect run <script>`, Git executes `<script>` at every midpoint and interprets its Unix exit code: `0` marks the commit `good`, `1`–`127` (except `125`) marks it `bad`, `125` tells Git to `skip` an unbuildable commit, and `>127` (or a signal) aborts the bisect immediately. Once narrowed to a single first-bad commit, `git bisect reset` restores your original branch.",
      "exampleLabel": "Git CLI",
      "example": "# Start bisect with current HEAD as bad and last week's release tag as good\ngit bisect start HEAD v2.18.0\n\n# Option A (automated): run a regression test script until culprit is found\ngit bisect run sh -c 'go test ./internal/pricing -run TestDiscountRounding'\n\n# Option B (skip unbuildable commits with exit 125 in a custom test script)\n# if ! go build ./...; then exit 125; fi\n# go test ./internal/pricing -run TestDiscountRounding\n\n# Inspect the exact culprit commit Git isolated\ngit bisect log\n\n# Always exit bisect mode to return HEAD to your original branch\ngit bisect reset",
      "productionUseCase": "When p99 checkout latency silently doubles somewhere between `v4.12.0` and `v4.13.0` across 380 commits, an SRE writes a 10-line reproduction benchmark script and runs `git bisect run ./check_latency.sh`. In 9 unattended iterations taking four minutes total, Git pinpoints the exact commit that accidentally removed a composite database index hint.",
      "pitfalls": [
        "Running `git bisect run` with a flaky test or a script that fails to compile without returning exit code `125` misclassifies good commits as bad and leads binary search down the wrong half of history.",
        "Allowing squash-merges or broken intermediate WIP commits onto `main` degrades bisect precision, forcing engineers to debug a massive 2,000-line commit instead of a 20-line atomic change."
      ],
      "whenToUse": "Use `git bisect` and `git bisect run` whenever a deterministic regression (test failure, crash, build error, or latency spike) appeared between a known-good release and the current tip.",
      "whenNotToUse": "Avoid `git bisect` for non-deterministic Heisenbugs, external environment/infrastructure regressions (such as a changed third-party API or cloud config), or when the commit range is only 2–3 commits that you can inspect directly.",
      "relatedTerms": [
        {
          "label": "Table-Driven Unit Tests (Go)",
          "href": "golang.html#golang-053",
          "relation": "Cross-Track"
        },
        {
          "label": "Pickaxe History Archaeology",
          "href": "#git-051",
          "relation": "Next"
        },
        {
          "label": "Observability Pillars (Systems)",
          "href": "system-design.html#system-design-055",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 50,
      "id": "git-050",
      "term": "Code Forensics: git blame (-w, -M, -C) & .git-blame-ignore-revs",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "`git blame` annotates every line of a file with the commit SHA, author, and timestamp that last modified it—not to assign fault, but to uncover the original engineering context and PR rationale behind mysterious code. Adding `-w` (ignore whitespace), `-M` (detect moved lines within a file), `-C` (detect lines copied from other files), and `.git-blame-ignore-revs` lets you pierce straight through noisy formatting or linting sweeps to the real behavioral commit.",
      "underTheHood": "Git constructs blame annotations by walking backward from the target commit through the parent DAG, diffing each commit against its parent(s) to attribute surviving lines to the earliest commit where their content originated. With `-M`, Git runs similarity heuristics on deleted and added blocks within the same file; with `-C -C -C`, it extends that search across other files modified in the same commit and eventually the whole tree at creation time. When `blame.ignoreRevsFile` points to a `.git-blame-ignore-revs` file containing full 40-character SHAs of mass-reformat commits (such as Prettier or `gofmt` runs), Git maps line spans across those ignored diffs using line-offset heuristics so attribution continues backward to the prior semantic commit.",
      "exampleLabel": "Git CLI",
      "example": "# Inspect lines 120-165 ignoring whitespace and tracking code moved across files\ngit blame -w -M -C -C -L 120,165 internal/ledger/reconcile.go\n\n# Record a repo-wide formatting commit so blame skips right past it\ncat << 'EOF' >> .git-blame-ignore-revs\n# Run gofmt -s across entire repository\n4f9c2a1b8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a\nEOF\n\n# Configure Git locally to honor the repository's ignore-revs file by default\ngit config blame.ignoreRevsFile .git-blame-ignore-revs\n\n# Jump directly to the full commit message and diff of a blamed SHA\ngit show 9a3e7c1",
      "productionUseCase": "Before removing a seemingly redundant retry guard in a payment settlement service during an incident, an engineer runs `git blame -w -C -L 80,115` with `.git-blame-ignore-revs` enabled. Skipping past last quarter's mass ESLint migration, `git blame` reveals a two-year-old commit explaining a subtle third-party gateway timeout quirk—preventing a repeat outage.",
      "pitfalls": [
        "Running bare `git blame` after a codebase-wide formatter migration attributes every line to the engineer who ran the formatter, hiding the real commit unless `.git-blame-ignore-revs` is maintained and configured.",
        "Using abbreviated 7-character SHAs inside `.git-blame-ignore-revs` causes Git to reject the file with an invalid object error; always record full 40-character commit hashes."
      ],
      "whenToUse": "Use `git blame -w -M -C` alongside a tracked `.git-blame-ignore-revs` file whenever you need to understand why a specific line or invariant exists before refactoring or deleting it.",
      "whenNotToUse": "Do not use `git blame` to find when a line was *deleted* or when a symbol was removed from the codebase—`git blame` only annotates currently surviving lines; use pickaxe (`git log -S` / `-G`) instead.",
      "relatedTerms": [
        {
          "label": "Navigating History (git log)",
          "href": "#git-010",
          "relation": "Prerequisite"
        },
        {
          "label": "Pickaxe History Archaeology",
          "href": "#git-051",
          "relation": "Next"
        },
        {
          "label": "Essential Go Tooling (go fmt)",
          "href": "golang.html#golang-020",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 51,
      "id": "git-051",
      "term": "Pickaxe History Archaeology (git log -S, -G & -L Line Evolution)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "When a function, feature flag, or error message vanished months ago, `git blame` cannot help because the lines are gone. Git's pickaxe flags let you search across the entire historical diff stream: `-S` finds commits that changed the occurrence count of an exact string (introductions and deletions), `-G` finds any commit whose diff patch matches a regex, and `-L` traces the complete life story of a single function or line range over time.",
      "underTheHood": "`git log -S <string>` counts how many times `<string>` appears in each file's pre-image blob versus post-image blob for every commit and emits the commit only when those counts differ—making it fast and laser-focused on when a symbol was added or removed, while ignoring commits that merely moved the string within the same file. By contrast, `git log -G <regex>` generates the textual diff for every touched file and matches `<regex>` against added or removed diff lines, catching modifications where the count stayed constant. `git log -L :<funcname>:<file>` uses Git's language-aware hunk-header drivers (configured via `.gitattributes` `diff=<lang>`) to locate the function boundaries and walk backward through every patch that intersected that range.",
      "exampleLabel": "Git CLI",
      "example": "# Find commits that added or removed the exact feature flag string\ngit log -S \"ENABLE_STRICT_WEBHOOK_HMAC\" --oneline -p\n\n# Find any commit whose diff lines touched a regex pattern (including edits)\ngit log -G \"maxOpenConns\\s*[:=]\" --stat -- internal/db/\n\n# Trace the complete evolution of a single function across all historical commits\ngit log -L :VerifySignature:internal/webhook/hmac.go\n\n# Trace a specific line range (lines 45-70) in a config file\ngit log -L 45,70:deploy/production.yaml",
      "productionUseCase": "During a postmortem on a silent rate-limit bypass, an engineer needs to know when the `X-Forwarded-For` trust check disappeared from the gateway. Running `git log -S \"trustedProxyCIDRs\" -p` immediately surfaces the exact commit from five months ago that accidentally dropped the check during a middleware refactor.",
      "pitfalls": [
        "Using `-S` when searching for a line that was merely refactored (e.g., changing `timeout = 5` to `timeout = 30`) misses the commit because the occurrence count of `timeout` did not change; use `-G` for value edits.",
        "Running `-G` across a 200,000-commit monorepo without scoping to a pathspec (`-- services/billing/`) or date window (`--since=\"1 year ago\"`) forces Git to compute diffs for every commit and can take minutes."
      ],
      "whenToUse": "Use `-S` to find when a symbol, config key, or error string was introduced or deleted; use `-G` to find any diff modifying a pattern; and use `-L :func:file` to audit the full evolution of a critical function.",
      "whenNotToUse": "Do not use pickaxe flags to search the *current* working tree (use `git grep` instead, which is orders of magnitude faster) or to find which commit broke a test when you don't know which symbol changed (use `git bisect`).",
      "relatedTerms": [
        {
          "label": "Code Forensics: git blame",
          "href": "#git-050",
          "relation": "Prerequisite"
        },
        {
          "label": "Automated Bug Hunting (git bisect)",
          "href": "#git-049",
          "relation": "Related"
        },
        {
          "label": "Pathspecs & Glob Magic Signatures",
          "href": "#git-076",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 52,
      "id": "git-052",
      "term": "Parallel Checkouts Without Cloning Twice (git worktree)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "`git worktree` lets you check out multiple branches simultaneously in separate sibling directories while sharing a single `.git` object database. Instead of stashing half-finished work, breaking IDE caches, or rebuilding `node_modules` and Go build caches just to review a colleague's PR or ship an urgent production hotfix, you spin up an isolated worktree in seconds and delete it when done.",
      "underTheHood": "The primary repository holds the shared object store (`.git/objects`), refs (`.git/refs`), and config, while each linked worktree directory contains a tiny plain-text `.git` file containing `gitdir: /path/to/main-repo/.git/worktrees/<name>`. Inside `.git/worktrees/<name>/`, Git maintains a completely independent `HEAD`, staging `index`, `MERGE_HEAD`/`REBASE_HEAD` state, and optional worktree-specific config (`extensions.worktreeConfig`). To prevent two directories from corrupting the same branch pointer concurrently, Git enforces an invariant that a given local branch can only be checked out in one worktree at a time (though detached `HEAD` checkouts are allowed anywhere).",
      "exampleLabel": "Git CLI",
      "example": "# While deep in a refactor on feat/v2-api, create a sibling worktree for a hotfix\ngit worktree add ../api-hotfix -b hotfix/null-header origin/main\n\n# Spin up a detached worktree to run benchmarks or review a PR commit\ngit worktree add --detach ../api-pr-review origin/feat/new-cache\n\n# List all active worktrees, their checked-out branches, and HEAD SHAs\ngit worktree list\n\n# Remove the hotfix directory cleanly once merged and pushed\ngit worktree remove ../api-hotfix\n\n# Prune stale metadata if a worktree folder was manually deleted\ngit worktree prune",
      "productionUseCase": "An engineer running a 15-minute Docker integration test suite on a large feature branch gets paged for a P1 hotfix. Rather than killing the test run and stashing 25 dirty files, they run `git worktree add ../svc-hotfix -b hotfix/timeout origin/main`, fix and ship the hotfix from the sibling folder, and return to their original terminal with zero lost state.",
      "pitfalls": [
        "Creating a linked worktree *inside* the main repository directory without ignoring it causes `git status` in the main repo to treat the nested worktree as a massive untracked directory; always place worktrees in a sibling folder (`../repo-wt`).",
        "Deleting a worktree directory with `rm -rf` instead of `git worktree remove` leaves stale lock metadata under `.git/worktrees/`, blocking you from checking out that branch elsewhere until you run `git worktree prune`."
      ],
      "whenToUse": "Use `git worktree` whenever you need to handle urgent hotfixes, review PRs locally, run side-by-side benchmarks of two branches, or keep a long-running build/test loop undisturbed.",
      "whenNotToUse": "Avoid `git worktree` when a repository relies heavily on nested Git submodules (where submodule worktree support has historical edge cases) or when a simple `git stash` suffices for a two-minute check.",
      "relatedTerms": [
        {
          "label": "Shelving Work with git stash",
          "href": "#git-016",
          "relation": "Prerequisite"
        },
        {
          "label": "Git Configuration Scopes",
          "href": "#git-018",
          "relation": "Related"
        },
        {
          "label": "Modular Monolith Architecture (Node.js)",
          "href": "nodejs-patterns.html#nodejs-patterns-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 53,
      "id": "git-053",
      "term": "Client-Side Git Hooks (pre-commit, commit-msg, pre-push)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Client-side Git hooks are executable scripts triggered automatically by local Git lifecycle events—such as formatting staged files before a commit (`pre-commit`), validating Conventional Commit syntax (`commit-msg`), or running fast unit tests before pushing (`pre-push`). They shorten developer feedback loops from minutes in CI to milliseconds on the laptop, though they are strictly advisory because any user can bypass them with `--no-verify`.",
      "underTheHood": "By default, Git looks for executable files matching fixed hook names inside `.git/hooks/` (which is not version-controlled and not copied on `git clone`). When a hook exits with a non-zero status code, Git aborts the triggering operation (`commit`, `push`, `merge`, etc.). Because `.git/hooks/` cannot be committed directly, production teams either version a `.githooks/` directory and configure `git config core.hooksPath .githooks` or manage hooks declaratively via tools like `pre-commit` (Python/polyglot) or `husky` + `lint-staged` (Node.js), which inspect only staged blobs (`git diff --cached --name-only`) so unstaged working-tree edits do not pollute checks.",
      "exampleLabel": "Git CLI",
      "example": "# Point Git to a version-controlled hooks directory in the repository\ngit config core.hooksPath .githooks\n\n# Example .githooks/pre-commit: lint only staged Go files and block secrets\ncat << 'EOF' > .githooks/pre-commit\n#!/usr/bin/env sh\nset -e\nSTAGED_GO=$(git diff --cached --name-only --diff-filter=ACM -- '*.go')\n[ -n \"$STAGED_GO\" ] && gofmt -l $STAGED_GO | grep . && echo \"Run gofmt\" && exit 1\ngitleaks protect --staged --no-banner\nEOF\nchmod +x .githooks/pre-commit\n\n# Emergency bypass when intentionally committing WIP to a local branch\ngit commit --no-verify -m \"wip: checkpoint before rebase\"",
      "productionUseCase": "A 60-engineer monorepo runs `gitleaks protect --staged`, `commitlint`, and staged-file formatters in `.githooks/` via `pre-commit`, catching 95% of accidental AWS keys, lint failures, and malformed commit messages locally before they ever burn CI runner minutes or leak credentials to a remote.",
      "pitfalls": [
        "Running a 4-minute full test suite inside `pre-commit` trains developers to reflexively pass `--no-verify` on every commit, defeating the entire hook suite; keep `pre-commit` under 3 seconds and defer heavy checks to `pre-push` or CI.",
        "Treating client-side hooks as a security boundary is a critical mistake: any developer or compromised script can bypass them with `--no-verify` or unset `core.hooksPath`, so every security policy must be re-enforced in CI or server-side hooks."
      ],
      "whenToUse": "Use client-side hooks for fast, deterministic local guardrails—formatting, linting staged files, secret scanning, and commit-message format validation—to speed up the developer inner loop.",
      "whenNotToUse": "Never rely on client-side hooks alone for compliance, security gates, or slow integration tests; enforce mandatory policies in server-side `pre-receive` hooks and protected-branch CI checks.",
      "relatedTerms": [
        {
          "label": "Conventional Commits & SemVer",
          "href": "#git-054",
          "relation": "Next"
        },
        {
          "label": "Server-Side Hooks & Policy Gates",
          "href": "#git-092",
          "relation": "Next"
        },
        {
          "label": "Production Dockerfile Linting (Docker)",
          "href": "docker.html#docker-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 54,
      "id": "git-054",
      "term": "Conventional Commits & Automated Changelog / SemVer Tooling",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Conventional Commits is a lightweight machine-readable specification (`<type>(<scope>)!: <description>`) layered on top of Git commit messages so both humans and CI pipelines can infer the exact semantic impact of every change. By mapping `fix:` to PATCH, `feat:` to MINOR, and `BREAKING CHANGE:` (or `!`) to MAJOR, teams eliminate manual version bumping and generate accurate `CHANGELOG.md` release notes automatically.",
      "underTheHood": "Release automation tools (`semantic-release`, `release-please`, `changesets`, or `git-cliff`) inspect the commit range `<last-semver-tag>..HEAD` using Git's commit message parser and trailer rules (`git interpret-trailers`). Each commit header is parsed against the grammar `<type>[optional (scope)][optional !]: <description>`, while footer tokens such as `BREAKING CHANGE:`, `Refs:`, or `Reviewed-by:` are extracted as structured metadata. The highest-precedence bump across the unreleased commit range determines the next SemVer version (`MAJOR.MINOR.PATCH`), after which CI creates an annotated Git tag, updates package manifests, publishes artifacts/Docker images, and generates categorized release notes.",
      "exampleLabel": "Git CLI",
      "example": "# PATCH bump (1.4.2 -> 1.4.3): bug fix scoped to auth\ngit commit -m \"fix(auth): reject expired JWTs with clock skew > 30s\"\n\n# MINOR bump (1.4.3 -> 1.5.0): backward-compatible feature\ngit commit -m \"feat(webhooks): add HMAC-SHA256 signature verification\"\n\n# MAJOR bump (1.5.0 -> 2.0.0): breaking change using '!' and footer trailer\ngit commit -m \"feat(api)!: remove legacy v1 XML billing endpoints\" \\\n  -m \"BREAKING CHANGE: Clients must migrate to /v2/billing JSON endpoints.\"\n\n# Preview unreleased commits since the last SemVer tag\ngit log \"$(git describe --tags --abbrev=0)\"..HEAD --oneline",
      "productionUseCase": "An internal SDK team publishing Go and Node.js packages uses `release-please` triggered by Conventional Commits on `main`. Every merged PR automatically updates a rolling release PR with the computed SemVer bump and categorized changelog; merging that release PR cuts the annotated Git tag and publishes versioned npm/Go packages and matching Docker images with zero manual release toil.",
      "pitfalls": [
        "Squash-merging a pull request with a sloppy GitHub PR title like \"Address comments\" wipes out the carefully formatted Conventional Commits inside the branch and causes release automation to skip the change entirely.",
        "Using `feat!:` casually for internal refactors that do not break public consumers triggers unnecessary MAJOR version churn and forces downstream teams through painful dependency upgrades."
      ],
      "whenToUse": "Use Conventional Commits on shared libraries, APIs, CLI tools, and services where automated SemVer calculation, structured changelogs, and scannable release histories reduce release friction.",
      "whenNotToUse": "Avoid strict Conventional Commit enforcement on every intermediate WIP commit in solo branches if your team squash-merges PRs—instead, validate only the PR title (which becomes the squash commit subject on `main`).",
      "relatedTerms": [
        {
          "label": "High-Signal Commit Messages",
          "href": "#git-008",
          "relation": "Prerequisite"
        },
        {
          "label": "Client-Side Git Hooks",
          "href": "#git-053",
          "relation": "Prerequisite"
        },
        {
          "label": "API Versioning & Compatibility (Systems)",
          "href": "system-design.html#system-design-026",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 55,
      "id": "git-055",
      "term": "Branching Workflows Compared: Trunk-Based vs. GitHub Flow vs. GitFlow",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "A branching strategy defines how long code lives outside the shared integration line and how releases are promoted to production. Trunk-Based Development merges tiny, short-lived branches (< 1–2 days) directly into `main` behind feature flags for continuous delivery; GitHub Flow pairs `main` with PR-reviewed feature branches deployed continuously; GitFlow introduces long-lived `develop`, `release/*`, and `hotfix/*` branches suited only for scheduled, multi-version boxed software.",
      "underTheHood": "From a DAG perspective, integration risk grows super-linearly with branch lifetime and active branch count: long-lived branches like GitFlow's `develop` accumulate semantic drift, causing large merge commits that break `git bisect` and hide merge-interaction bugs until release week. Trunk-Based Development minimizes divergence by keeping `main` continuously green via fast CI, short-lived branches (or stacked PRs), and runtime feature flags that decouple *code deployment* from *feature release*. When supporting multiple deployed customer versions (such as mobile apps or on-prem appliances), teams pair Trunk-Based `main` with thin, short-lived `release/X.Y` branches that receive cherry-picked fixes from `main` rather than maintaining a permanent `develop` branch.",
      "exampleLabel": "Git CLI",
      "example": "# Trunk-Based Development (short-lived branch + feature flag, merged same day)\ngit fetch origin\ngit switch -c feat/checkout-v2-flag origin/main\n# ... implement small slice behind flag, run tests, commit ...\ngit push -u origin feat/checkout-v2-flag\n\n# GitHub Flow: deploy from main (or preview env) immediately after PR approval\ngit switch main && git pull --ff-only origin main\n\n# Release-from-Trunk (only when supporting pinned versions): cut release branch\ngit switch -c release/2.5 origin/main\ngit tag -a v2.5.0 -m \"Release v2.5.0\"\ngit push origin release/2.5 v2.5.0",
      "productionUseCase": "A SaaS platform team migrating off GitFlow eliminates its permanent `develop` branch—which regularly caused two-day merge freezes before releases—and adopts Trunk-Based Development with feature flags and canary rollouts. Deployment frequency rises from bi-weekly to 15 times per day, and mean time to recovery drops because every production deploy contains only a few small commits.",
      "pitfalls": [
        "Adopting GitFlow for a continuously deployed SaaS web service creates artificial merge bottlenecks, duplicate `develop`/`main` drift, and painful back-merges with zero benefit over Trunk-Based Development.",
        "Attempting Trunk-Based Development without automated CI tests, fast PR reviews, and feature flags leads to broken `main` builds and half-finished features leaking into production."
      ],
      "whenToUse": "Default to Trunk-Based Development (or GitHub Flow) for SaaS APIs, web apps, and microservices; add thin release branches cut from `main` only when you must support multiple concurrent versions in the field.",
      "whenNotToUse": "Do not use classic GitFlow (with a permanent `develop` branch) for continuously deployed cloud services; reserve multi-branch release workflows strictly for regulated or shrink-wrapped software with formal versioned release trains.",
      "relatedTerms": [
        {
          "label": "Zero-Downtime Deployments (Systems)",
          "href": "system-design.html#system-design-060",
          "relation": "Cross-Track"
        },
        {
          "label": "Merge Queues at Team Scale",
          "href": "#git-058",
          "relation": "Next"
        },
        {
          "label": "Release Branching & Tag Hygiene",
          "href": "#git-060",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 56,
      "id": "git-056",
      "term": "Stacked Pull Requests / Stacked Branches Workflow",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Stacked Pull Requests break a large feature into a chain of small, dependent branches (`main <- pr-1-schema <- pr-2-repo <- pr-3-api`) where each PR targets the previous branch in the stack. Instead of stalling while waiting for a 1,500-line monolith PR to be reviewed, you keep shipping forward on `pr-2` and `pr-3` while teammates review `pr-1` in 10 minutes—maximizing review quality and engineering velocity.",
      "underTheHood": "Each branch in a stack is simply a Git ref pointing to a progressively deeper commit along a shared linear lineage, with the hosting platform's PR base branch set to the parent branch (`pr-2` base = `pr-1`) so the UI renders only the incremental diff `pr-1..pr-2`. When review feedback modifies `pr-1`, every downstream branch (`pr-2`, `pr-3`) must be rebased onto the updated `pr-1` tip—handled natively in Git 2.38+ via `git rebase --update-refs` or via stack CLI tools (Graphite, ghstack, git-branchless, Jujutsu). As `pr-1` merges into `main`, `pr-2`'s PR base retargets to `main` (automatically on GitHub when `pr-1`'s branch is deleted) and the remaining stack rebases cleanly onto `origin/main`.",
      "exampleLabel": "Git CLI",
      "example": "# Stack PR 1: database schema migration off main\ngit switch -c stack/1-schema origin/main\ngit commit -m \"feat(db): add invoice_events table\"\ngit push -u origin stack/1-schema\n\n# Stack PR 2: repository layer branched off stack/1-schema\ngit switch -c stack/2-repo stack/1-schema\ngit commit -m \"feat(billing): implement InvoiceEventRepository\"\ngit push -u origin stack/2-repo\n\n# Stack PR 3: HTTP handler branched off stack/2-repo\ngit switch -c stack/3-api stack/2-repo\ngit commit -m \"feat(api): expose POST /v2/invoices/events\"\ngit push -u origin stack/3-api",
      "productionUseCase": "When implementing an end-to-end distributed tracing migration across shared middleware, gRPC interceptors, and 12 service entrypoints, a staff engineer submits four 200-line stacked PRs. Reviewers approve the core library PR in an hour while the engineer finishes the service wiring downstream, cutting total lead time from two weeks to two days.",
      "pitfalls": [
        "Accidentally merging `pr-2` into `main` before `pr-1` is approved drags unreviewed `pr-1` commits into production unless PRs are properly base-targeted or gated by stack tooling.",
        "Squash-merging `pr-1` into `main` changes its commit SHA, so rebasing `pr-2` naively without `--onto` or `--update-refs` replays `pr-1`'s old commits and causes spurious conflicts."
      ],
      "whenToUse": "Use stacked PRs whenever a cohesive feature exceeds ~300–400 lines of diff or naturally decomposes into sequential layers (schema -> domain logic -> API -> UI) so you stay unblocked during code review.",
      "whenNotToUse": "Avoid stacking for tiny standalone changes that fit cleanly in a single PR, or on teams whose CI/merge policies prohibit force-pushing updated branches during review.",
      "relatedTerms": [
        {
          "label": "Branching Workflows Compared",
          "href": "#git-055",
          "relation": "Prerequisite"
        },
        {
          "label": "Stacked Conflict Rebasing (--update-refs)",
          "href": "#git-059",
          "relation": "Next"
        },
        {
          "label": "Surgical Transplanting (rebase --onto)",
          "href": "#git-045",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 57,
      "id": "git-057",
      "term": "Email & Offline Patch Workflows (git format-patch & git am)",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Before web-based pull requests existed, Git was built for decentralized patch exchange over email—and that workflow remains essential for open-source infrastructure (Linux kernel, Git itself) and air-gapped enterprise environments. `git format-patch` serializes a range of commits into numbered `.patch` files preserving full author metadata and commit messages, and `git am` (apply mailbox) replays those patches cleanly into another repository as real commits.",
      "underTheHood": "Unlike `git diff > fix.patch` + `git apply`, which only transfers raw unified diffs and strips authorship, dates, and commit messages, `git format-patch` emits RFC 2822 Unix mbox files containing `From:`, `Date:`, `Subject:`, the full commit message body, a `---` diffstat separator, and the exact unified diff (including binary deltas with `--binary`). When the recipient runs `git am`, Git parses each mbox message, applies the patch to the index and working tree, and creates a commit preserving original author identity. Passing `-3` (`--3way`) tells `git am` to fall back to a three-way merge using the blob object IDs recorded in each patch's `index <old>..<new>` header when context lines have drifted.",
      "exampleLabel": "Git CLI",
      "example": "# Export the last 3 commits as numbered patch files plus a cover letter\ngit format-patch -3 --cover-letter -o ./patches/ origin/main\n\n# Generate a single combined mbox file for offline transfer (USB / air-gap)\ngit format-patch --stdout origin/main..HEAD > release-hotfix.mbox\n\n# On the target repository, apply patches with 3-way fallback enabled\ngit am -3 ./patches/*.patch\n\n# If a patch conflicts, resolve files, stage them, and continue applying\ngit add internal/net/tls.go\ngit am --continue\n\n# Or abort cleanly and restore the branch to its pre-am state\ngit am --abort",
      "productionUseCase": "A defense-sector engineering team deploying into an air-gapped classified network without Git server connectivity exports audited security hotfixes with `git format-patch --stdout`, transfers the signed text file across the security boundary for inspection, and applies it cleanly on the isolated repository with `git am -3` while preserving full commit authorship.",
      "pitfalls": [
        "Sending patch files through email clients or chat tools that wrap lines at 72 characters or convert tabs to spaces corrupts diff hunks and causes `git am` to reject the patch with `corrupt patch` errors; use `git send-email` or attach raw files.",
        "Forgetting `--3way` (`-3`) causes `git am` to fail immediately on minor context drift instead of giving you standard three-way conflict markers you can resolve cleanly."
      ],
      "whenToUse": "Use `git format-patch` and `git am -3` when contributing to mailing-list-driven open-source projects, transferring audited diffs across air-gapped networks, or sharing commits without a shared remote.",
      "whenNotToUse": "Do not use patch files when both repositories can exchange full Git object graphs directly via a shared remote or when transferring large binary histories offline (use `git bundle` instead).",
      "relatedTerms": [
        {
          "label": "Offline Transport with git bundle",
          "href": "#git-079",
          "relation": "Next"
        },
        {
          "label": "Selective Commit Porting (cherry-pick)",
          "href": "#git-046",
          "relation": "Related"
        },
        {
          "label": "Air-Gapped Image Tarballs (Docker)",
          "href": "docker.html#docker-038",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 58,
      "id": "git-058",
      "term": "Merge Queues & Keeping Main Always Green at Team Scale",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "At 20+ engineers merging into `main`, two PRs that each pass CI independently against an older `main` can silently break production when combined (a semantic merge conflict). A Merge Queue serializes approved PRs into temporary speculative merge commits atop the latest `main`, runs required CI checks on that exact combined state, and fast-forwards `main` only after the queued commit passes—guaranteeing `main` never breaks.",
      "underTheHood": "When an engineer clicks \"Merge when ready\", the merge queue (GitHub Merge Queue, GitLab Merge Trains, or Mergify) does not merge directly into `main`. Instead, it creates an ephemeral queue branch (e.g., `gh-readonly-queue/main/pr-412-<sha>`) merging `PR-A` atop current `main`, and speculatively chains `PR-B` atop `PR-A` so CI runs in parallel across a batch or train. If `PR-A` passes, `main` advances to `PR-A` and `PR-B` is already tested against it; if `PR-A` fails, the queue evicts `PR-A`, rebuilds `PR-B` directly on `main`, and re-runs CI automatically without blocking the rest of the organization.",
      "exampleLabel": "Git CLI",
      "example": "# Local pre-queue verification: ensure your PR branch passes atop latest main\ngit fetch origin\ngit rebase origin/main\ngo test -race ./... && git push --force-with-lease\n\n# Enqueue an approved PR via GitHub CLI instead of bypassing checks\ngh pr merge 412 --auto --squash\n\n# Inspect merge-queue status and active required checks\ngh pr checks 412 --watch\n\n# Pull the verified, always-green main branch after the queue lands your PR\ngit switch main && git pull --ff-only origin main",
      "productionUseCase": "In a 120-developer monorepo where PR #1 renamed a shared TypeScript DTO field and PR #2 added a new consumer referencing the old field name, both PRs had green branch CI against yesterday's `main`. The Merge Queue caught the compile failure on the combined speculative commit before either broke `main`, preventing 40 downstream builds and the continuous-deployment pipeline from halting.",
      "pitfalls": [
        "Allowing flaky integration tests in the merge-queue required checks causes innocent PRs to be repeatedly evicted from the train, creating hour-long merge backlogs; quarantine flaky tests aggressively.",
        "Setting huge batch sizes (e.g., 20 PRs per speculative build) when CI failure rates are non-trivial forces the queue to bisect failing batches repeatedly; tune batch size and concurrency to match CI duration and pass rate."
      ],
      "whenToUse": "Enable a Merge Queue once a repository sees high daily merge frequency (roughly 10+ merges/day) or serves as a shared monorepo where semantic conflicts between concurrent PRs frequently break `main`.",
      "whenNotToUse": "Avoid adding a Merge Queue to small low-traffic repos with slow 30-minute CI suites where serializing merges adds unnecessary latency for rare concurrent PRs.",
      "relatedTerms": [
        {
          "label": "Branching Workflows Compared",
          "href": "#git-055",
          "relation": "Prerequisite"
        },
        {
          "label": "Branch Protection & Required Checks",
          "href": "#git-094",
          "relation": "Next"
        },
        {
          "label": "CI Container Builds (Docker)",
          "href": "docker.html#docker-088",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 59,
      "id": "git-059",
      "term": "Stacked Conflict Rebasing & git rebase --update-refs",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Historically, rebasing a 4-branch stacked PR onto `origin/main` was miserable: rebasing the top branch moved only that branch pointer, leaving the three lower branches pointing at orphaned old commits and forcing four separate manual rebases. Introduced in Git 2.38, `git rebase --update-refs` automatically tracks every intermediate local branch pointer along your stack and moves all of them in lockstep during a single rebase.",
      "underTheHood": "When you run `git rebase --update-refs origin/main` from the tip of your top stacked branch (`stack/3-api`), Git scans `refs/heads/*` for any local branch pointing to a commit inside the `origin/main..HEAD` range. In the interactive rebase todo list, Git injects `update-ref refs/heads/stack/1-schema` and `update-ref refs/heads/stack/2-repo` directives immediately after their corresponding commits. As the sequencer replays commits (and even if you resolve conflicts or insert fixups mid-stack), it records the new SHA for each `update-ref` directive and updates all affected branch refs atomically in a single ref transaction only after the entire rebase succeeds—leaving all branches untouched if you run `git rebase --abort`.",
      "exampleLabel": "Git CLI",
      "example": "# Permanently enable --update-refs so stacked branches always move together\ngit config --global rebase.updateRefs true\n\n# Check out the TOP branch of your 3-PR stack and rebase once onto origin/main\ngit fetch origin\ngit switch stack/3-api\ngit rebase --update-refs origin/main\n\n# Notice Git's output confirming all intermediate refs updated atomically:\n# Successfully rebased and updated refs/heads/stack/3-api.\n# Updated the following refs with --update-refs:\n#   refs/heads/stack/1-schema\n#   refs/heads/stack/2-repo\n\n# Push all updated stack branches safely in a single command\ngit push --force-with-lease origin stack/1-schema stack/2-repo stack/3-api",
      "productionUseCase": "After a reviewer requests a method rename in PR #1 of a four-PR stack, the engineer amends PR #1 via an interactive rebase from the top branch `stack/4-tests` with `rebase.updateRefs = true` and `rerere.enabled = true`. All four local branches realign in one pass, and a single `--force-with-lease` push updates all four open PRs simultaneously.",
      "pitfalls": [
        "Forgetting that `git rebase --update-refs` only updates *local* branch pointers—not remote tracking branches—can leave open PRs out of sync on GitHub until you push every updated branch in the stack.",
        "Having an unrelated local backup branch (like `backup/before-refactor`) pointing to a commit inside the rebased range causes `--update-refs` to move your backup branch forward too; use a tag or delete the temporary ref if you want it pinned."
      ],
      "whenToUse": "Enable `rebase.updateRefs = true` globally whenever you work with stacked PRs or dependent feature branches so a single rebase keeps every intermediate branch synchronized.",
      "whenNotToUse": "Disable `--update-refs` (pass `--no-update-refs`) when you intentionally keep a local pointer pinned to an older commit as a snapshot benchmark while experimenting on a descendant branch.",
      "relatedTerms": [
        {
          "label": "Stacked Pull Requests Workflow",
          "href": "#git-056",
          "relation": "Prerequisite"
        },
        {
          "label": "Automating Conflicts with git rerere",
          "href": "#git-047",
          "relation": "Related"
        },
        {
          "label": "Surgical Transplanting (rebase --onto)",
          "href": "#git-045",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 60,
      "id": "git-060",
      "term": "Release Branching, Hotfix Backporting & Tag Immutability Hygiene",
      "tier": 3,
      "difficulty": "Tier 3 · Production",
      "mentalModel": "Production release hygiene ensures that any version running in production can be traced to one exact, immutable commit and patched safely without dragging unreleased work along. The universal rule is \"fix forward on `main` first, then cherry-pick to `release/X.Y`\"—never fixing only on a release branch—and treating published SemVer tags (`v2.4.1`) as strictly immutable artifacts that are never deleted or re-pointed.",
      "underTheHood": "An annotated tag (`git tag -a v2.4.1`) creates a first-class tag object in `.git/objects/` containing the target commit SHA, tagger identity, timestamp, message, and optional cryptographic signature (`-s`). Downstream package ecosystems (Go module proxy `sum.golang.org`, Docker registry build provenance, and SBOM scanners) cache and cryptographically pin commit hashes against tag names. If an engineer force-moves an already-published tag (`git push -f origin v2.4.1`), Go's checksum database permanently rejects the tampered tag with a `SECURITY ERROR`, local clones fail to refresh moved tags by default on `git fetch`, and audit logs lose reproducibility. Instead, any post-tag fix must always increment the patch number (`v2.4.2`).",
      "exampleLabel": "Git CLI",
      "example": "# 1. Fix the bug on main FIRST so the regression never returns in v2.5.0\ngit switch main && git pull --ff-only origin main\n# (Assume fix commit 7e3a91c just merged into main)\n\n# 2. Switch to the live release branch and backport with -x provenance\ngit switch release/2.4\ngit pull --ff-only origin release/2.4\ngit cherry-pick -x 7e3a91c\n\n# 3. Cut a NEW immutable annotated (or signed -s) patch tag; NEVER reuse v2.4.0\ngit tag -a v2.4.1 -m \"Release v2.4.1: fix connection pool leak (7e3a91c)\"\n\n# 4. Push the release branch and new tag atomically\ngit push --atomic origin release/2.4 v2.4.1",
      "productionUseCase": "When a critical TLS handshake bug hits customers on `v3.8.0`, the on-call engineer merges the fix into `main` first, cherry-picks it onto `release/3.8` with `-x`, and pushes a brand-new signed tag `v3.8.1`. CI builds and signs the corresponding `v3.8.1` container image with SLSA provenance tied to that exact commit SHA, while `v3.8.0` remains untouched for instant rollback.",
      "pitfalls": [
        "Deleting and re-pushing a published tag (`git tag -f v2.4.0 && git push -f`) breaks Go's `sum.golang.org` verification, causes silent cache mismatches across developer clones, and invalidates compliance audit trails.",
        "Committing a hotfix directly to `release/2.4` without landing it on `main` first almost inevitably re-introduces the exact same outage weeks later when `v2.5.0` is cut from `main`."
      ],
      "whenToUse": "Use release branches + fix-on-main + cherry-pick + immutable SemVer tags whenever you ship versioned software, libraries, or staged production releases that require patch maintenance and strict auditability.",
      "whenNotToUse": "If you operate a single continuously deployed SaaS service where every green commit on `main` deploys automatically to production, skip release branches altogether and tag or deploy immutable Git commit SHAs directly from `main`.",
      "relatedTerms": [
        {
          "label": "Lightweight vs. Annotated Tags",
          "href": "#git-033",
          "relation": "Prerequisite"
        },
        {
          "label": "Cryptographic Commit & Tag Signing",
          "href": "#git-090",
          "relation": "Next"
        },
        {
          "label": "Immutable Release Tagging (Docker)",
          "href": "docker.html#docker-090",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 61,
      "id": "git-061",
      "term": "Git as a Content-Addressable Merkle DAG Filesystem",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "At its core, Git is not a version-control tool bolted onto a file diff engine; it is a content-addressable key-value filesystem layered into a Merkle Directed Acyclic Graph (DAG). Every piece of data—file contents, directory listings, commit snapshots, and annotated tags—is hashed from its exact byte payload and stored under that cryptographic digest. Because directory trees hash the digests of their children and commits hash both their root tree and parent commit digests, a single top-level commit hash mathematically authenticates the entire repository history and every byte of every file in it.",
      "underTheHood": "The object database under .git/objects acts as an immutable key-value store where keys are 40-hex-character SHA-1 (or 64-hex-character SHA-256) hashes computed over a canonical header-plus-payload byte stream. Changing a single bit in any blob alters its digest, which cascades up through every enclosing tree object, the commit pointing to that tree, and every descendant commit referencing that parent—the defining property of a Merkle tree. Because identical content always hashes to the exact same object ID (OID), Git achieves automatic cross-directory and cross-commit deduplication without storing duplicate blobs. Cycles are structurally impossible because an object cannot embed its own hash inside its payload prior to hashing, guaranteeing an acyclic graph.",
      "exampleLabel": "Plumbing",
      "example": "# Verify identical content deduplicates to the exact same object ID\nprintf 'hello merkle dag\\n' | git hash-object -w --stdin\nprintf 'hello merkle dag\\n' | git hash-object -w --stdin\n\n# Trace the Merkle chain from HEAD -> commit -> root tree -> blob\nCOMMIT_OID=$(git rev-parse HEAD)\ngit cat-file -p \"$COMMIT_OID\"          # shows 'tree <oid>' and 'parent <oid>'\nTREE_OID=$(git rev-parse HEAD^{tree})\ngit ls-tree -r \"$TREE_OID\"             # lists every mode, type, OID, and path\n\n# Prove that modifying 1 byte produces a completely different OID\nprintf 'hello merkle dag!\\n' | git hash-object --stdin",
      "productionUseCase": "Security and build-integrity teams rely on Git's Merkle DAG to guarantee reproducible deployments: pinning a CI pipeline or container image tag to a full commit SHA cryptographically proves that the exact source tree, submodule pointers, and full ancestry match what passed code review, making silent history tampering or bit-rot immediately detectable during fetch or fsck.",
      "pitfalls": [
        "Assuming Git tracks file renames explicitly in the object graph; trees only record path-to-blob mappings per snapshot, and rename detection is computed heuristically at diff or merge time by comparing blob OIDs and similarity scores.",
        "Confusing identical file contents across branches as separate disk copies; because blobs are content-addressed, copying a 50 MB file to ten directories in the same commit only stores one compressed blob in .git/objects.",
        "Believing amending a commit mutates the existing object in place; objects are strictly immutable, so git commit --amend writes a brand-new commit OID and leaves the old commit unreachable until garbage collection."
      ],
      "whenToUse": "Apply the Content-Addressable Merkle DAG mental model whenever diagnosing unexpected commit hash changes during rebases, designing reproducible CI/CD build provenance, or debugging object duplication and repository bloat.",
      "whenNotToUse": "Do not invoke low-level content-addressing mechanics for routine feature development or explaining basic staging workflows to newcomers, where the Three Trees mental model and porcelain commands are far more actionable.",
      "relatedTerms": [
        {
          "label": "Snapshots, Not Diffs: How Git Actually Models History",
          "href": "#git-001",
          "relation": "Prerequisite"
        },
        {
          "label": "The Four Git Object Types (blob, tree, commit, tag) Binary Layout",
          "href": "#git-062",
          "relation": "Next"
        },
        {
          "label": "Content-Addressable Storage (CAS), Merkle DAGs & Layer SHA256 DiffIDs",
          "href": "docker.html#docker-069",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 62,
      "id": "git-062",
      "term": "The Four Git Object Types (blob, tree, commit, tag) Binary Layout",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Everything Git stores in its object database falls into exactly four primitive object types: blobs hold raw file bytes with no filename or permissions, trees map directory entry names and POSIX modes to blob or subtree hashes, commits bind a single root tree to parent commits plus author/committer metadata, and annotated tags attach a signed or descriptive wrapper around another object. Separating file content (blob) from directory structure (tree) is what allows Git to represent snapshots cheaply while reusing unchanged subtrees across thousands of commits.",
      "underTheHood": "Every loose object is constructed by concatenating the ASCII type name, a single space (0x20), the decimal byte length of the payload, a NUL byte (0x00), and the raw payload—for example, \"blob 14\\0hello, world!\\n\"—then hashing that exact buffer and zlib-deflating it to disk. Tree payloads are binary (not plain text): each entry is formatted as \"<octal-mode> <filename>\\0<raw-20-byte-hash>\" (or 32 raw bytes under SHA-256), where modes are restricted to 100644 (regular file), 100755 (executable), 120000 (symlink), 40000 (subtree), and 160000 (gitlink/submodule), sorted in Git's tree-entry order where directories sort as if suffixed with '/'. Commit objects are plain-text headers (tree, zero or more parent lines, author, committer, optional gpgsig) followed by a blank line and the commit message; annotated tag objects use object, type, tag, and tagger headers followed by the tag message and optional signature.",
      "exampleLabel": "Plumbing",
      "example": "# Inspect the exact type, uncompressed byte size, and decoded body of each object\ngit cat-file -t HEAD                  # commit\ngit cat-file -s HEAD                  # payload size in bytes (excluding header)\ngit cat-file -p HEAD                  # pretty-printed commit headers + message\n\n# Inspect raw tree binary layout via Python zlib decompression\nTREE_OID=$(git rev-parse HEAD^{tree})\ngit cat-file -p \"$TREE_OID\"           # decoded mode, type, OID, and name\ngit cat-file tree \"$TREE_OID\" | xxd | head -n 6\n\n# Inspect an annotated tag object vs. a blob\ngit tag -a v1.0.0 -m 'Release 1.0.0'\ngit cat-file -p v1.0.0                # shows object, type, tag, tagger headers",
      "productionUseCase": "When writing custom Git server hooks, static-analysis scanners, or forensic recovery scripts that inspect pushed objects before checkout, reading tree and blob objects directly from the object database avoids touching the working directory and handles binary filenames and submodule gitlinks (mode 160000) without shell-escaping bugs.",
      "pitfalls": [
        "Expecting tree objects to be newline-delimited UTF-8 text; piping raw git cat-file tree output to grep or sed fails because tree entries embed NUL bytes and raw binary 20-byte or 32-byte object hashes.",
        "Assuming blobs store file permissions or filenames; changing a file from 0644 to 0755 does not create a new blob—it creates a new tree object pointing to the exact same blob OID with mode 100755.",
        "Confusing lightweight tags (plain ref files pointing directly to a commit) with annotated tag objects (stored in .git/objects with type 'tag' and their own OID), which breaks scripts expecting git cat-file -t <tag> to return 'tag'."
      ],
      "whenToUse": "Understand the exact binary layout of blobs, trees, commits, and tags when writing plumbing automation, verifying raw object hashes externally, implementing Git server protocol tooling, or debugging corrupt object errors.",
      "whenNotToUse": "Do not parse raw binary tree payloads manually when git ls-tree -z or git cat-file --batch already decodes modes, types, sizes, and NUL-delimited paths safely and portably.",
      "relatedTerms": [
        {
          "label": "Git as a Content-Addressable Merkle DAG Filesystem",
          "href": "#git-061",
          "relation": "Prerequisite"
        },
        {
          "label": "Cryptographic Hashing in Git (SHA-1 Hardening vs. SHA-256 Object Format)",
          "href": "#git-063",
          "relation": "Next"
        },
        {
          "label": "Lightweight Tags vs. Annotated Release Tags (git tag -a)",
          "href": "#git-033",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 63,
      "id": "git-063",
      "term": "Cryptographic Hashing in Git (SHA-1 Hardening vs. SHA-256 Object Format)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Git historically relied on 160-bit SHA-1 digests to identify every object, but practical chosen-prefix SHA-1 collision attacks (SHAttered in 2017 and Shambles in 2020) proved that an adversary can craft two distinct payloads with the same SHA-1 hash. To protect repository integrity without breaking the entire ecosystem overnight, Git first deployed a collision-detecting SHA-1 implementation (SHA-1DC) by default and introduced a first-class 256-bit SHA-256 object format (extensions.objectFormat = sha256) for new repositories.",
      "underTheHood": "Modern Git compiles with Marc Stevens' sha1collisiondetection (SHA-1DC) library enabled by default; while hashing an object, SHA-1DC checks for the cryptanalytic disturbance vectors used by known SHA-1 collision attacks and aborts immediately with a fatal error rather than accepting a crafted collision into .git/objects. In SHA-256 mode, initialized via git init --object-format=sha256, Git sets core.repositoryformatversion = 1 and extensions.objectFormat = sha256 in .git/config, expands object IDs from 20 raw bytes (40 hex chars) to 32 raw bytes (64 hex chars), and stores 32-byte hashes inside binary tree entries, packfile .idx tables, and the staging index. Because SHA-1 and SHA-256 compute completely incompatible object IDs for the same tree and commit history, Git's hash-function transition design relies on bidirectional loose-object mapping tables and protocol capability negotiation (object-format=sha256) rather than mixing both hashes in a single repository.",
      "exampleLabel": "Git CLI",
      "example": "# Initialize a new repository using the SHA-256 object format\ngit init --object-format=sha256 sha256-repo\ncd sha256-repo\n\n# Verify repository format version and active hash algorithm\ngit rev-parse --show-object-format    # outputs: sha256\ngit config --list --local | grep -E 'repositoryformatversion|objectformat'\n\n# Create a commit and inspect its 64-character SHA-256 OID\nprintf 'verified payload\\n' > app.txt\ngit add app.txt && git commit -m 'Initial SHA-256 commit'\ngit rev-parse HEAD                    # 64 hex characters (256 bits)",
      "productionUseCase": "Regulated defense, aerospace, and financial organizations migrating away from FIPS-deprecated SHA-1 use SHA-256 Git repositories on internal Git servers (such as GitLab or Gitea with SHA-256 support) and enforce transfer.fsckObjects = true so SHA-1DC rejects any collision-attack blobs at push boundaries.",
      "pitfalls": [
        "Assuming you can push a local SHA-256 repository to a SHA-1 remote hosting provider; GitHub and many legacy CI tools still require SHA-1 repositories, and git push fails during capability negotiation when object formats mismatch.",
        "Hardcoding 40-character regexes like /^[0-9a-f]{40}$/ in CI scripts, commit hooks, or release parsers, which silently break when run against SHA-256 repositories producing 64-character OIDs.",
        "Assuming SHA-1DC makes SHA-1 cryptographically secure against all future preimage or novel collision attacks; SHA-1DC only detects known collision-construction patterns, so long-term cryptographic assurance requires SHA-256 plus GPG/SSH commit signing."
      ],
      "whenToUse": "Enable SHA-256 object format for greenfield internal repositories where compliance mandates FIPS-approved hashing and every client, server, and CI runner supports Git 2.29+ SHA-256.",
      "whenNotToUse": "Do not initialize public open-source or multi-vendor repositories with --object-format=sha256 if your hosting platform, IDE plugins, or third-party CI integrations only support SHA-1; rely on SHA-1DC plus cryptographic SSH/GPG signing instead.",
      "relatedTerms": [
        {
          "label": "The Four Git Object Types (blob, tree, commit, tag) Binary Layout",
          "href": "#git-062",
          "relation": "Prerequisite"
        },
        {
          "label": "Cryptographic Commit & Tag Signing (SSH Keys, GPG & Sigstore Gitsign)",
          "href": "#git-090",
          "relation": "Related"
        },
        {
          "label": "Cryptographic Hardening, TLS Configs & Constant-Time Ops",
          "href": "golang.html#golang-098",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 64,
      "id": "git-064",
      "term": "Plumbing vs. Porcelain: Inspecting & Creating Raw Objects (cat-file, hash-object)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Git deliberately splits its command surface into two layers: porcelain commands (status, commit, log, checkout) designed for human ergonomics whose output formatting can evolve across releases, and plumbing commands (cat-file, hash-object, ls-tree, rev-list, for-each-ref) designed as stable, scriptable low-level primitives that manipulate the object database and refs directly. Mastering cat-file and hash-object gives you X-ray vision into the repository, letting you read, verify, or write raw objects without touching the working tree or triggering porcelain side effects.",
      "underTheHood": "git hash-object computes the canonical \"<type> <size>\\0<content>\" digest for a file or stdin stream and, with -w, writes the zlib-compressed loose object atomically into .git/objects/<first-2-hex>/<remaining-hex> via a temporary file and rename; adding --no-filters bypasses .gitattributes clean filters for exact raw hashing. git cat-file performs the inverse lookup across loose objects and packfile .idx/.pack pairs: -t prints type, -s prints uncompressed size, -e checks existence via exit code, and -p pretty-prints the decoded object. For high-throughput inspection of thousands of objects, git cat-file --batch and --batch-check read OIDs from stdin in a single long-lived process, avoiding the massive fork/exec overhead of spawning one Git subprocess per object.",
      "exampleLabel": "Plumbing",
      "example": "# Compute a blob OID without writing (-w writes it to .git/objects)\nOID=$(printf 'config_version=42\\n' | git hash-object -w --stdin)\necho \"Stored blob: $OID\"\n\n# Inspect type, size, existence, and contents via cat-file\ngit cat-file -e \"$OID\" && echo \"Object exists\"\ngit cat-file -t \"$OID\"                # blob\ngit cat-file -s \"$OID\"                # 18\ngit cat-file -p \"$OID\"                # config_version=42\n\n# High-speed batch inspection of all objects in HEAD's tree\ngit ls-tree -r HEAD | awk '{print $3}' | \\\n  git cat-file --batch-check='%(objecttype) %(objectsize) %(objectname)'",
      "productionUseCase": "CI security scanners and monorepo analytics tools pipe thousands of commit or blob OIDs from git rev-list --objects into a single git cat-file --batch-check or --batch process to detect oversized binary assets or leaked secrets in seconds rather than minutes of per-file subprocess spawning.",
      "pitfalls": [
        "Parsing porcelain output from git log, git status, or git show in production automation; user aliases, color.ui = always, pager settings, and locale translations can silently break fragile regex parsers.",
        "Forgetting that git hash-object applies .gitattributes clean filters and CRLF normalization when given a file path inside the worktree unless --no-filters is explicitly passed.",
        "Spawning git cat-file inside a shell loop over 50,000 objects, which causes severe process-creation latency on Windows and Linux compared to streaming OIDs into a single git cat-file --batch process."
      ],
      "whenToUse": "Use plumbing commands like cat-file and hash-object whenever writing CI scripts, pre-receive hooks, repository forensics tools, or debugging raw object contents independently of the working directory.",
      "whenNotToUse": "Do not replace interactive daily workflows (git show, git diff, git add) with raw plumbing commands when human-readable formatting, pager integration, and safety checks are what you actually need.",
      "relatedTerms": [
        {
          "label": "The Four Git Object Types (blob, tree, commit, tag) Binary Layout",
          "href": "#git-062",
          "relation": "Prerequisite"
        },
        {
          "label": "Building Trees & Commits Manually (mktree, commit-tree & update-ref)",
          "href": "#git-065",
          "relation": "Next"
        },
        {
          "label": "Automating Git Safely in Scripts (Porcelain v2, -z Null Termination & Plumbing)",
          "href": "#git-099",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 65,
      "id": "git-065",
      "term": "Building Trees & Commits Manually (mktree, commit-tree & update-ref)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "A normal git commit is just a convenient porcelain wrapper around four plumbing steps: hash file bytes into blobs, assemble a directory tree object from those blobs, wrap the tree and parent pointer into a commit object, and atomically move the branch ref to the new commit. Using mktree, commit-tree, and update-ref lets you construct entire commits directly inside the object database without a working directory, without touching .git/index, and without disturbing whatever branch is currently checked out.",
      "underTheHood": "git mktree reads ls-tree-formatted lines (<mode> <type> <oid>\\t<name>) from stdin, validates entry sorting and modes, encodes the binary tree payload, writes the zlib-compressed tree object to .git/objects, and prints the resulting tree OID. git commit-tree <tree-oid> -p <parent-oid> -m <msg> synthesizes a commit object using GIT_AUTHOR_* and GIT_COMMITTER_* environment variables and prints the new commit OID without advancing any branch. Finally, git update-ref <ref> <new-oid> <old-oid> performs an atomic compare-and-swap (CAS) update using a <ref>.lock file (or transactional reftable write); if the current ref value no longer equals <old-oid>, the update aborts safely, preventing lost updates under concurrency. For multi-ref atomicity, git update-ref --stdin supports transactional start/prepare/commit blocks.",
      "exampleLabel": "Plumbing",
      "example": "# Build a commit directly in .git/objects without touching the worktree\nBLOB=$(printf 'release=2027.01\\n' | git hash-object -w --stdin)\nTREE=$(printf '100644 blob %s\\tversion.txt\\n' \"$BLOB\" | git mktree)\n\n# Attach the new tree to the current tip of refs/heads/metadata\nOLD_TIP=$(git rev-parse --verify refs/heads/metadata 2>/dev/null || true)\nif [ -n \"$OLD_TIP\" ]; then\n  COMMIT=$(git commit-tree \"$TREE\" -p \"$OLD_TIP\" -m 'Update release metadata')\nelse\n  COMMIT=$(git commit-tree \"$TREE\" -m 'Initialize release metadata')\nfi\n\n# Atomically advance the ref using compare-and-swap (old OID guard)\ngit update-ref refs/heads/metadata \"$COMMIT\" \"${OLD_TIP:-0000000000000000000000000000000000000000}\"",
      "productionUseCase": "GitOps bots, automated documentation publishers (such as writing to gh-pages), and server-side audit-log writers use mktree, commit-tree, and update-ref on bare repositories to commit generated artifacts concurrently without ever cloning or checking out gigabytes of source files.",
      "pitfalls": [
        "Omitting the expected <old-oid> argument in git update-ref, which turns an atomic compare-and-swap into a blind overwrite that can silently clobber concurrent pushes or bot commits.",
        "Feeding unsorted or duplicate path names into git mktree with spaces instead of the required tab separator between the OID and filename, causing mktree to fail with a malformed input error.",
        "Forgetting that update-ref does not write a reflog entry by default unless core.logAllRefUpdates is enabled or -m <reason> is supplied, making automated ref transitions harder to audit after an incident."
      ],
      "whenToUse": "Use mktree, commit-tree, and update-ref when programmatically creating commits in bare repositories, updating orphan metadata branches (like notes or build manifests), or implementing atomic multi-branch ref transactions.",
      "whenNotToUse": "Do not hand-assemble trees and commits for normal code edits in a developer checkout, where git add and git commit automatically manage the staging index, hooks, line-ending filters, and working-tree consistency.",
      "relatedTerms": [
        {
          "label": "Plumbing vs. Porcelain: Inspecting & Creating Raw Objects (cat-file, hash-object)",
          "href": "#git-064",
          "relation": "Prerequisite"
        },
        {
          "label": "How git rev-parse Resolves Symbolic Refs, Short SHAs & Commit-ishes",
          "href": "#git-066",
          "relation": "Next"
        },
        {
          "label": "Bare Repositories vs. Mirror Clones (--bare vs. --mirror)",
          "href": "#git-078",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 66,
      "id": "git-066",
      "term": "How git rev-parse Resolves Symbolic Refs, Short SHAs & Commit-ishes",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Every time you pass a human-friendly name like HEAD~2, main@{yesterday}, v2.1^{tree}, or an 8-character short hash to a Git command, git rev-parse is the canonical resolution engine that translates that expression into an unambiguous 40- or 64-character object ID. Beyond revision resolution, rev-parse also serves as Git's official repository-discovery and path-query tool for scripts needing to know where .git lives, whether the repo is bare, or what branch HEAD currently points to.",
      "underTheHood": "When resolving a refname, Git follows a strict 6-step precedence order defined in gitrevisions(7): .git/<ref>, .git/refs/<ref>, .git/refs/tags/<ref>, .git/refs/heads/<ref>, .git/refs/remotes/<ref>, and .git/refs/remotes/<ref>/HEAD—warning if a name is ambiguous across namespaces. For abbreviated hex prefixes, Git scans loose object fan-out directories and packfile .idx fan-out tables to ensure uniqueness, failing if two objects share the prefix (the minimum auto-abbreviation length scales dynamically with repository object count via core.abbrev = auto). Peeling suffixes like <rev>^{commit} or <rev>^{} dereference annotated tags recursively until reaching the target type (defining a \"commit-ish\" or \"tree-ish\"), while --verify --quiet enforces that exactly one valid revision was provided without printing errors to stdout.",
      "exampleLabel": "Plumbing",
      "example": "# Resolve a branch, annotated tag, and peeled commit OID safely\ngit rev-parse --verify --quiet refs/heads/main\ngit rev-parse v1.0.0                  # tag object OID (if annotated)\ngit rev-parse v1.0.0^{commit}         # peeled commit OID (commit-ish)\ngit rev-parse HEAD^{tree}             # root tree OID of HEAD\n\n# Resolve symbolic ref name vs. detached HEAD\ngit rev-parse --abbrev-ref HEAD       # branch name, or 'HEAD' if detached\ngit rev-parse --symbolic-full-name HEAD\n\n# Repository discovery queries for portable shell scripts\ngit rev-parse --show-toplevel         # absolute path to worktree root\ngit rev-parse --git-dir               # .git path (handles worktrees/submodules)\ngit rev-parse --is-bare-repository    # true or false",
      "productionUseCase": "Build scripts, Git hooks, and monorepo CLI wrappers use git rev-parse --show-toplevel and --git-common-dir to locate repository roots reliably inside linked git worktrees and submodules where .git is a file pointer rather than a directory, and use --verify --end-of-options to validate user-supplied revision arguments safely against flag injection.",
      "pitfalls": [
        "Assuming .git is always a directory at the repo root; in linked worktrees and submodules, .git is a plain text file containing 'gitdir: ...', so hardcoding .git/HEAD fails where git rev-parse --git-dir succeeds.",
        "Passing untrusted branch names to git rev-parse without --verify and --end-of-options, allowing a branch named '--all' or '-n' to be interpreted as a command-line option instead of a revision.",
        "Using git rev-parse --abbrev-ref HEAD in scripts expecting a branch name without handling detached HEAD in CI, where it literally prints the string 'HEAD' rather than failing."
      ],
      "whenToUse": "Use git rev-parse in every shell script, hook, or CI pipeline that needs to validate a revision, peel a tag to a commit, resolve repository/worktree paths, or normalize short hashes to full OIDs.",
      "whenNotToUse": "Do not use git rev-parse to enumerate multiple branches or parse ref metadata in bulk; git for-each-ref or git show-ref provides deterministic, structured iteration over ref namespaces.",
      "relatedTerms": [
        {
          "label": "Ancestry References (HEAD~N vs. HEAD^N on Merge Commits)",
          "href": "#git-029",
          "relation": "Prerequisite"
        },
        {
          "label": "Building Trees & Commits Manually (mktree, commit-tree & update-ref)",
          "href": "#git-065",
          "relation": "Related"
        },
        {
          "label": "Automating Git Safely in Scripts (Porcelain v2, -z Null Termination & Plumbing)",
          "href": "#git-099",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 67,
      "id": "git-067",
      "term": "The Binary Staging Index Format (.git/index Stat Cache & Merge Stages 0–3)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "The staging area (.git/index) is not a folder of copied files; it is a single sorted binary manifest file that serves two simultaneous roles. First, it acts as the blueprint for the next commit's tree, recording every tracked path, its file mode, and its blob OID. Second, it acts as a high-speed filesystem stat cache (storing ctime, mtime, inode, device, and byte size) so git status can instantly detect unmodified files without re-reading and re-hashing every file on disk—and during a merge conflict, it temporarily holds up to three competing versions of a conflicted path using stage slots 1, 2, and 3.",
      "underTheHood": "The binary .git/index file begins with a 12-byte header: the 4-byte signature \"DIRC\" (DirCache), a 32-bit big-endian format version (v2, v3 with extended flags, or v4 with prefix path compression), and a 32-bit entry count. Each sorted index entry packs POSIX stat metadata (ctime/mtime seconds and nanoseconds, dev, ino, mode, uid, gid, file size), the blob's 20-byte (or 32-byte) OID, a 16-bit flags field encoding the 2-bit merge stage number (0 = normal resolved entry, 1 = common ancestor/base, 2 = ours/HEAD, 3 = theirs/MERGE_HEAD), and the NUL-terminated path. Trailing extensions—such as TREE (cached precomputed tree OIDs), REUC (resolve-undo records), UNTR (untracked cache), and FSMN (FSMonitor)—accelerate status and commit creation, all protected by a trailing checksum hash over the entire index file. To avoid \"racy git\" false negatives when a file is modified within the same timestamp tick as the index write, Git re-hashes any entry whose mtime is greater than or equal to the index file's own mtime.",
      "exampleLabel": "Plumbing",
      "example": "# Inspect all index entries with mode, blob OID, stage (0-3), and path\ngit ls-files --stage\n\n# Inspect cached stat metadata (ctime, mtime, inode, size) and index version\ngit ls-files --debug | head -n 14\n\n# During a merge conflict, inspect unmerged stages 1 (base), 2 (ours), 3 (theirs)\ngit ls-files --unmerged\ngit show :1:config.yaml               # common ancestor version\ngit show :2:config.yaml               # ours (HEAD) version\ngit show :3:config.yaml               # theirs (incoming) version\n\n# Enable index v4 prefix compression for large monorepos\ngit update-index --index-version 4",
      "productionUseCase": "When diagnosing why git status takes several seconds on a large repository or inside a Docker bind-mounted filesystem, inspecting git ls-files --debug reveals inode or mtime drift (for example, from container volume remounting or backup tools touching ctime) that invalidates the stat cache and forces full-file content re-hashing.",
      "pitfalls": [
        "Assuming git add copies file bytes into .git/index; git add actually writes a compressed blob into .git/objects and only records the blob's OID and stat metadata inside .git/index.",
        "Manually editing or deleting .git/index without understanding that all staged changes and unmerged conflict stage entries (1, 2, 3) live solely inside that file; recovering a corrupt index requires rebuilding it with git reset (which preserves the working tree).",
        "Using git update-index --assume-unchanged on tracked config files to hide local edits; this flag is a performance hint promising Git the file will not change, and operations like checkout or reset can silently overwrite or drop it."
      ],
      "whenToUse": "Inspect the binary index with git ls-files --stage, --unmerged, and --debug when resolving tricky 3-way merge conflicts programmatically, diagnosing slow git status runs, or enabling index v4 / split-index optimizations.",
      "whenNotToUse": "Do not manipulate index entries directly with git update-index for everyday staging or conflict resolution when git add, git restore --staged, and git checkout --ours/--theirs provide safer porcelain guards.",
      "relatedTerms": [
        {
          "label": "The Three Trees Architecture (Working Directory, Staging Index & HEAD)",
          "href": "#git-004",
          "relation": "Prerequisite"
        },
        {
          "label": "Anatomy of a Merge Conflict & Resolving Conflict Markers (diff3 / zdiff3)",
          "href": "#git-027",
          "relation": "Related"
        },
        {
          "label": "Sparse-Checkout (Cone Mode) & Sparse Index for Massive Monorepos",
          "href": "#git-087",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 68,
      "id": "git-068",
      "term": "Loose Objects vs. Packfiles (.pack & .idx) Storage Architecture",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "When you create commits locally, Git initially writes each new blob, tree, and commit as an individual zlib-compressed \"loose\" file under .git/objects/ab/cdef.... Loose objects are fast to write incrementally, but storing 100 versions of a 200 KB file as 100 separate loose files wastes disk space and exhausts filesystem inodes. Periodically—and automatically during clone, fetch, push, and gc—Git consolidates loose objects into compact binary packfiles (.pack) paired with binary lookup indexes (.idx) that store delta-compressed objects contiguously for fast random access and streaming network transfer.",
      "underTheHood": "Loose objects use a 2-hex-character fan-out subdirectory (.git/objects/xx/yyyy...) to avoid placing tens of thousands of files in a single directory, each storing a full standalone zlib stream. A packfile (.git/objects/pack/pack-<hash>.pack) starts with a 12-byte header (\"PACK\", 4-byte version 2, 4-byte object count), followed by concatenated compressed entries (each prefixed by a variable-length type+size header) and a trailing checksum over the entire pack. Because scanning a .pack sequentially would be O(N), every packfile is paired with a version-2 .idx file containing a 256-entry first-byte fan-out table, sorted 20/32-byte object hashes, CRC32 checksums (for fast delta reuse during repacking), and 32-bit (or 64-bit for packs > 2 GiB) byte offsets into the .pack file—enabling O(log N) binary search lookup with mmap.",
      "exampleLabel": "Plumbing",
      "example": "# Count loose objects vs. packed objects and disk usage\ngit count-objects -vH\n\n# List existing packfiles and their corresponding .idx indexes\nls -lh .git/objects/pack/\n\n# Verify packfile integrity and display object/delta chain statistics\ngit verify-pack -v .git/objects/pack/pack-*.idx | tail -n 15\n\n# Manually pack all loose objects and prune redundant loose copies\ngit repack -a -d -l\ngit count-objects -vH                 # count should now be 0 loose objects",
      "productionUseCase": "When a self-hosted Git server or developer laptop suffers degraded I/O or hits inode exhaustion after thousands of automated CI commits, checking git count-objects -vH immediately reveals whether loose object accumulation or excessive fragmented packfiles (hundreds of small .pack files) are degrading lookup performance, signaling the need for git repack or git maintenance.",
      "pitfalls": [
        "Expecting every commit's objects to appear as individual files under .git/objects/xx/; after a clone or git gc, almost all objects live inside .git/objects/pack/*.pack and cannot be inspected with plain filesystem tools.",
        "Accumulating hundreds of small packfiles from frequent fetches without repacking or a Multi-Pack Index (MIDX), which forces Git to binary-search every .idx file on each object lookup and degrades read latency.",
        "Running git repack -a -d on an active server repository while concurrent processes are reading without keeping packfiles atomically or using --write-midx and geometric repacking, risking transient missing-object errors if not coordinated."
      ],
      "whenToUse": "Inspect loose vs. packed storage with git count-objects -vH and git verify-pack whenever diagnosing unexpected .git directory bloat, inode exhaustion, slow local commands, or corrupted packfile errors.",
      "whenNotToUse": "Do not manually unpack packfiles with git unpack-objects on large repositories, as exploding millions of packed objects back into loose files can exhaust disk space and filesystem inodes instantly.",
      "relatedTerms": [
        {
          "label": "The Four Git Object Types (blob, tree, commit, tag) Binary Layout",
          "href": "#git-062",
          "relation": "Prerequisite"
        },
        {
          "label": "Delta Compression Heuristics & Packfile Window Depth",
          "href": "#git-069",
          "relation": "Next"
        },
        {
          "label": "Garbage Collection, Repacking & Prune Grace Periods (git gc & git maintenance)",
          "href": "#git-074",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 69,
      "id": "git-069",
      "term": "Delta Compression Heuristics & Packfile Window Depth",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Although Git's logical data model stores complete snapshots, its physical packfile storage achieves extraordinary compression by storing similar objects as binary deltas against a base object. Rather than computing expensive all-pairs comparisons across millions of objects, Git sorts objects by type, filename, and descending size, then slides a fixed-width \"window\" across adjacent candidates to find the smallest delta—storing the newest version intact as the base so checking out HEAD is fast while older historical versions reconstruct via short delta chains.",
      "underTheHood": "During git pack-objects, candidate objects are grouped by type (blobs only delta against blobs, trees against trees), ordered by path basename and descending uncompressed size so that successive versions of the same file land next to each other. For each object, Git compares it against up to --window (default 10) preceding objects in the sliding window and emits either an OFS_DELTA (compact relative negative byte offset to a base earlier in the same packfile, preferred on disk) or REF_DELTA (explicit base OID, used in thin packs over the wire). The delta instruction stream consists solely of copy-from-base (offset, length) and insert-literal-bytes opcodes, then zlib-compressed. To prevent read-time reconstruction from becoming sluggish, --depth (default 50) caps the maximum length of any delta chain, while pack.windowMemory bounds RAM usage during repacking.",
      "exampleLabel": "Plumbing",
      "example": "# Inspect delta chain length distribution across all packfiles\ngit verify-pack -v .git/objects/pack/pack-*.idx | grep 'chain length'\n\n# Find the 10 largest objects inside the packfile (by disk size)\ngit verify-pack -v .git/objects/pack/pack-*.idx | \\\n  awk '$2 == \"blob\" {print $4, $3, $1}' | sort -rn | head -n 10\n\n# Perform an aggressive repack with wider window and deeper chains (offline)\ngit repack -a -d -f --depth=250 --window=250 --window-memory=1g\n\n# Mark already-compressed binaries as non-delta in .gitattributes\nprintf '*.png -delta\\n*.zip -delta\\n*.mp4 -delta\\n' >> .gitattributes",
      "productionUseCase": "Teams managing multi-gigabyte repositories with large generated files or archives use .gitattributes -delta rules to stop Git from burning CPU and RAM trying to delta-compress incompressible PNG/ZIP/PDF blobs, and tune pack.windowMemory and pack.threads on CI runners so background repacking never triggers Linux OOM kills.",
      "pitfalls": [
        "Running git gc --aggressive routinely on production repos; it discards existing deltas (-f) and uses a 250-object window and 250-depth chain, which consumes massive CPU/RAM and can actually slow down historical reads due to long delta chains.",
        "Allowing pack-objects to attempt delta compression on large pre-compressed binary files (videos, JARs, tarballs) without setting -delta in .gitattributes or core.bigFileThreshold, causing OOM crashes during git push or git gc.",
        "Setting --depth too high (e.g., 500+) to shave a few megabytes off disk size, which forces Git to traverse and apply hundreds of nested deltas in memory whenever git blame or git log -p accesses older history."
      ],
      "whenToUse": "Tune packfile delta window, depth, core.bigFileThreshold, and .gitattributes -delta attributes when optimizing storage footprints on large repositories, fixing OOM failures during repack, or auditing packfile bloat.",
      "whenNotToUse": "Do not override Git's default --window=10 and --depth=50 settings on small or standard-sized repositories where default heuristics already achieve near-optimal compression with minimal CPU and memory overhead.",
      "relatedTerms": [
        {
          "label": "Loose Objects vs. Packfiles (.pack & .idx) Storage Architecture",
          "href": "#git-068",
          "relation": "Prerequisite"
        },
        {
          "label": "Reachability Graph Acceleration (commit-graph & Multi-Pack Index MIDX)",
          "href": "#git-070",
          "relation": "Next"
        },
        {
          "label": "Git LFS (Large File Storage Pointer Files, Smudge/Clean Filters & Locking)",
          "href": "#git-083",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 70,
      "id": "git-070",
      "term": "Reachability Graph Acceleration (commit-graph & Multi-Pack Index MIDX)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "As a repository grows to hundreds of thousands of commits and dozens of packfiles, two operations become painfully slow: walking commit history (because Git must decompress every commit object just to read its parent pointers and timestamps) and locating objects across multiple packfiles (because Git must search every .idx file one by one). Git solves both bottlenecks with two auxiliary binary indexes: the commit-graph file, which caches the commit DAG and mathematical \"generation numbers\" for O(1) ancestry pruning, and the Multi-Pack Index (MIDX), which merges every packfile's .idx into a single unified lookup table.",
      "underTheHood": "The serialized commit-graph (.git/objects/info/commit-graph or split chain under commit-graphs/) stores commit OIDs, root tree OIDs, parent integer positions, committer timestamps, topological generation numbers (v2 corrected commit dates), and optional changed-path Bloom filters (BDAT/BIDX chunks). Because a commit's generation number is strictly greater than all its parents', Git can immediately prove that commit A cannot reach commit B whenever gen(A) < gen(B), pruning huge subgraphs during git merge-base, git log --graph, and git push negotiation without decompressing a single commit object; changed-path Bloom filters similarly skip commits that never touched a queried path in git log -- <path>. Meanwhile, the Multi-Pack Index (.git/objects/pack/multi-pack-index) combines the sorted OID tables of all packfiles into one binary-searchable index with pack-ID + offset pairs, eliminating O(P * log N) multi-pack scans and enabling geometric repacking without constantly rewriting the entire object store.",
      "exampleLabel": "Plumbing",
      "example": "# Build or update the commit-graph with changed-path Bloom filters\ngit commit-graph write --reachable --changed-paths\n\n# Verify commit-graph integrity and inspect its chunks\ngit commit-graph verify\n\n# Build a unified Multi-Pack Index across all packfiles\ngit multi-pack-index write\ngit multi-pack-index verify\n\n# Enable automatic commit-graph and MIDX usage in repository config\ngit config core.commitGraph true\ngit config fetch.writeCommitGraph true\ngit config core.multiPackIndex true",
      "productionUseCase": "Monorepo teams with 500,000+ commits enable commit-graph with --changed-paths and MIDX (automated via git maintenance) to drop git log -- <subdir>, git merge-base, and git branch --contains latency from 10+ seconds down to tens of milliseconds on both developer laptops and CI agents.",
      "pitfalls": [
        "Forgetting to pass --changed-paths when writing the commit-graph, which still accelerates merge-base and topological walks but leaves path-filtered git log -- <file> queries decompressing trees on every commit.",
        "Allowing stale commit-graph or multi-pack-index files to drift after manual packfile deletion; if a packfile referenced by the MIDX is removed out-of-band, Git operations fail until git multi-pack-index write or expire is re-run.",
        "Assuming commit-graph replaces commit objects in .git/objects; it is strictly a derived read-acceleration cache that can be safely deleted and rebuilt from the object database at any time."
      ],
      "whenToUse": "Enable commit-graph (with --changed-paths) and Multi-Pack Index on any repository with tens of thousands of commits, deep merge histories, or frequent incremental fetches that produce multiple packfiles.",
      "whenNotToUse": "Do not manually script cron jobs for commit-graph and MIDX maintenance on modern Git (2.30+) when git maintenance start already schedules incremental commit-graph and multi-pack-index updates automatically.",
      "relatedTerms": [
        {
          "label": "Delta Compression Heuristics & Packfile Window Depth",
          "href": "#git-069",
          "relation": "Prerequisite"
        },
        {
          "label": "Reachability Bitmaps (.bitmap) for Fast Clone/Fetch Counting",
          "href": "#git-071",
          "relation": "Next"
        },
        {
          "label": "Background Maintenance & Scalar CLI for Multi-Gigabyte Repositories",
          "href": "#git-089",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 71,
      "id": "git-071",
      "term": "Reachability Bitmaps (.bitmap) for Fast Clone/Fetch Counting",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "When a client clones or fetches from a Git server, the server must figure out the exact set of commits, trees, and blobs reachable from the requested branch tips minus the objects the client already has. Walking a graph of millions of objects on every clone burns massive server CPU during the \"Counting objects\" phase. Reachability bitmaps (.bitmap) precompute that answer by assigning every object in a packfile (or MIDX) a bit position and storing compressed bitsets for selected commits, turning graph traversal into near-instant bitwise OR and AND-NOT operations.",
      "underTheHood": "A .bitmap file (paired with a single packfile or, preferably, a Multi-Pack Index via git multi-pack-index write --bitmap) maps objects into a fixed ordering and stores four type bitmaps (commit, tree, blob, tag) plus EWAH (Enhanced Word-Aligned Hybrid) run-length-compressed reachability bitmaps for strategically chosen commits along the DAG. When git upload-pack serves a fetch for \"wants\" W minus \"haves\" H, it loads the EWAH bitmaps for W, bitwise-ORs them together, and bitwise-AND-NOTs them against the OR of H's bitmaps; the remaining 1-bits directly identify every object to stream to the client without decompressing a single tree or commit. Git also embeds a name-hash cache inside the bitmap file so pack-objects can reuse existing on-disk deltas verbatim instead of recomputing delta similarity heuristics during clones.",
      "exampleLabel": "Plumbing",
      "example": "# Generate a packfile and MIDX reachability bitmap on a bare server repo\ngit repack -a -d --write-midx --write-bitmap-index\n\n# Inspect generated .bitmap file alongside the MIDX\nls -lh .git/objects/pack/*.bitmap\n\n# Benchmark object counting with and without bitmaps\ngit rev-list --use-bitmap-index --count --objects --all\ngit rev-list --count --objects --all\n\n# Configure server-side repacking to always maintain bitmaps\ngit config repack.writeBitmaps true\ngit config pack.useBitmaps true",
      "productionUseCase": "High-traffic Git hosting platforms (GitHub, GitLab, Gerrit) and internal CI cache mirrors generate MIDX reachability bitmaps on bare repositories so hundreds of concurrent CI runners executing git clone or git fetch complete the \"Counting objects\" phase in milliseconds instead of saturating server CPU.",
      "pitfalls": [
        "Enabling repack.writeBitmaps on repositories that still contain many unindexed loose objects or multiple packs without a MIDX; bitmaps require a closed reachability set (either a single complete packfile or a MIDX covering all reachable objects) and silently fall back to slow graph walks otherwise.",
        "Using packfile bitmaps alongside shallow clones (--depth) or path-filtered partial clones on older Git versions; shallow boundaries cannot always be satisfied purely by full-history bitmaps, though modern Git supports bitmap-accelerated blob:none partial clones.",
        "Running bitmap generation on developer workstations with frequent small local commits; bitmaps are relatively expensive to build and only pay off on read-heavy servers or mirrors serving repeated clones and fetches."
      ],
      "whenToUse": "Enable MIDX reachability bitmaps on bare Git servers, internal CI cache mirrors, and read-heavy central repositories that serve frequent clones, fetches, and full-graph rev-list queries.",
      "whenNotToUse": "Do not enable automatic bitmap regeneration on every local developer commit or ephemeral CI build workspace, where the CPU cost of building bitmaps exceeds any local read benefit.",
      "relatedTerms": [
        {
          "label": "Reachability Graph Acceleration (commit-graph & Multi-Pack Index MIDX)",
          "href": "#git-070",
          "relation": "Prerequisite"
        },
        {
          "label": "Git Transport & Wire Protocol v2 (Capability Advertisement & Negotiation)",
          "href": "#git-075",
          "relation": "Related"
        },
        {
          "label": "High-Availability Git Hosting, Geo-Mirrors & CI Cache Mirrors",
          "href": "#git-098",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 72,
      "id": "git-072",
      "term": "Reference Storage Backends: Loose Refs, packed-refs & Reftable",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Git's branches, tags, and remote-tracking pointers (refs) started as simple 41-byte plain-text files under .git/refs/ (loose refs). That filesystem-backed design is transparent and easy to debug, but it breaks down at scale: repositories with 100,000+ tags or CI branches suffer slow directory scans, case-insensitive filesystem collisions on macOS/Windows, and non-atomic multi-ref deletions. Git evolved through packed-refs (a single sorted text snapshot) to the modern Reftable binary backend (Git 2.45+), which stores refs and reflogs in an LSM-style stack of immutable, prefix-compressed, transactionally compacted binary tables.",
      "underTheHood": "With the legacy \"files\" backend, every ref update creates a loose file at .git/refs/heads/<name> via a .lock file; git pack-refs consolidates these into a single sorted .git/packed-refs text file (with peeled ^<oid> lines for annotated tags), though loose refs still take precedence and deleting a packed ref forces rewriting the entire packed-refs file. The Reftable backend (extensions.refStorage = reftable) replaces .git/refs/* and .git/logs/* with a .git/reftable/ directory containing a tables.list manifest and sequentially numbered immutable binary .ref tables. Each table uses 4 KB blocks with prefix compression for ref names, binary-searchable index blocks, and unified ref + reflog storage; updates append a tiny new table atomically and trigger geometric auto-compaction—eliminating file-per-ref inode bloat, case-sensitivity conflicts (e.g., Feature/foo vs. feature/foo), and O(N) packed-refs rewrites.",
      "exampleLabel": "Plumbing",
      "example": "# Check which reference storage backend a repository uses\ngit rev-parse --show-ref-format       # 'files' or 'reftable'\n\n# Initialize a new repository with the Reftable backend (Git 2.45+)\ngit init --ref-format=reftable reftable-repo\ncd reftable-repo\ngit commit --allow-empty -m 'Init reftable'\nls -la .git/reftable/                 # tables.list + binary .ref tables\n\n# Migrate an existing repository from files backend to reftable (Git 2.46+)\ngit refs migrate --ref-format=reftable\n\n# On legacy 'files' repos, pack loose refs into .git/packed-refs\ngit pack-refs --all --prune",
      "productionUseCase": "Large monorepos and enterprise Git hosting servers (like Gerrit, GitLab, and Google's internal Git fleet) with hundreds of thousands of release tags and short-lived CI refs migrate to the Reftable backend to eliminate O(N) packed-refs rewrite lock contention during concurrent pushes and prevent macOS/Windows case-collision corruption.",
      "pitfalls": [
        "Reading .git/refs/heads/main or .git/packed-refs directly in shell scripts; this completely breaks on Reftable repositories (and fails whenever a ref is packed rather than loose)—always use git rev-parse, git show-ref, or git for-each-ref.",
        "Migrating a shared local repository to Reftable when older IDEs, libgit2 bindings, or JGit tools on the same machine do not yet understand extensions.refStorage = reftable, causing those tools to fail to open the repo.",
        "Assuming branch names like release/v1 and release/v1/hotfix can coexist under the legacy files backend; because loose refs map to OS directories and files, a file named release/v1 blocks creating a directory named release/v1/."
      ],
      "whenToUse": "Use Reftable (git init --ref-format=reftable or git refs migrate) for repositories with tens of thousands of refs, heavy ref churn, or cross-platform case-sensitivity conflicts when all tooling runs Git 2.45+.",
      "whenNotToUse": "Do not migrate developer repositories to Reftable if critical third-party IDE integrations, GUI clients, or older CI images pinned to Git < 2.45 directly parse .git/refs using legacy libraries.",
      "relatedTerms": [
        {
          "label": "What a Branch Really Is (41-Byte Movable Commit Pointer)",
          "href": "#git-021",
          "relation": "Prerequisite"
        },
        {
          "label": "B-Tree vs. LSM-Tree + SSTable Storage Engine Internals",
          "href": "system-design.html#system-design-062",
          "relation": "Cross-Track"
        },
        {
          "label": "Diagnosing & Repairing Corrupted Repositories, Broken Refs & Index Locks",
          "href": "#git-080",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 73,
      "id": "git-073",
      "term": "Dangling vs. Unreachable Objects, git fsck & Integrity Verification",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Every object in .git/objects is either reachable (traceable by following parent, tree, and blob links from at least one branch, tag, stash, HEAD, or reflog entry) or unreachable (orphaned by a rebase, amend, reset, or dropped stash). Among unreachable objects, a \"dangling\" object is the root of an unreachable subgraph—nothing points to it at all—whereas other unreachable objects are still pointed to by a dangling commit or tree. git fsck walks the entire object database, recomputes cryptographic hashes, validates structural headers, and reports both real corruption (missing or mismatched objects) and benign dangling/unreachable objects.",
      "underTheHood": "git fsck verifies every loose object and every entry in every packfile by decompressing its zlib stream, recomputing its SHA-1/SHA-256 digest over the canonical header+payload, and checking structural validity (sorted tree entries, valid octal modes, well-formed author/committer timestamps, and non-broken parent/tree pointers). It then marks all objects reachable from refs, HEAD, .git/index, and (unless --no-reflogs is passed) reflogs; any unmarked object with zero incoming edges is reported as \"dangling commit/tree/blob\", while unmarked objects referenced only by other unreachable objects appear only when --unreachable is specified. Passing --lost-found writes dangling commits and blobs into .git/lost-found/ for forensic inspection, while --strict elevates subtle malformations (such as bad timezone offsets or duplicate tree entries) from warnings to errors.",
      "exampleLabel": "Plumbing",
      "example": "# Run a full cryptographic and structural integrity check\ngit fsck --full --strict\n\n# Find dangling commits (e.g., after a dropped stash or expired reflog)\ngit fsck --no-reflogs --dangling | grep 'dangling commit'\n\n# Inspect a dangling commit's message and diff to recover lost work\ngit show --stat <dangling-commit-oid>\n\n# Extract all dangling commits and blobs into .git/lost-found/ for forensics\ngit fsck --lost-found\nls -la .git/lost-found/commit/ .git/lost-found/other/\n\n# Enforce object integrity verification on every fetch and receive\ngit config --global transfer.fsckObjects true",
      "productionUseCase": "After an accidental git stash drop, a botched hard reset whose reflog was cleared, or a suspected disk/NFS corruption event on a build server, engineers run git fsck --full to distinguish fatal missing-object corruption from recoverable dangling commits, then rescue lost commits directly via git branch rescue <oid>.",
      "pitfalls": [
        "Panicking when git fsck prints 'dangling commit' or 'dangling blob' lines; dangling objects are completely normal byproducts of git commit --amend, git rebase, and git add overwrites and do not indicate repository corruption.",
        "Running git gc --prune=now before running git fsck --lost-found when trying to recover deleted work, which permanently erases unreachable loose objects before you can inspect or rescue them.",
        "Ignoring 'missing blob' or 'hash mismatch' errors from git fsck; unlike dangling objects, broken links or checksum mismatches indicate real storage corruption that will cause clones and pushes to fail."
      ],
      "whenToUse": "Run git fsck --full whenever suspecting disk corruption, investigating clone/fetch failures, auditing a repository before migration, or recovering commits and stashes that are no longer visible in git reflog.",
      "whenNotToUse": "Do not run git fsck --full in hot inner-loop CI scripts on multi-gigabyte repositories; decompressing and re-hashing every historical object is CPU-intensive and should be reserved for scheduled audits or transfer.fsckObjects boundary checks.",
      "relatedTerms": [
        {
          "label": "The Safety Net: Recovering \"Lost\" Commits & Bad Rebases with git reflog",
          "href": "#git-048",
          "relation": "Prerequisite"
        },
        {
          "label": "Garbage Collection, Repacking & Prune Grace Periods (git gc & git maintenance)",
          "href": "#git-074",
          "relation": "Next"
        },
        {
          "label": "Transfer & Fetch Corruption Guards (transfer.fsckObjects)",
          "href": "#git-095",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 74,
      "id": "git-074",
      "term": "Garbage Collection, Repacking & Prune Grace Periods (git gc & git maintenance)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Because Git objects are immutable and operations like rebase or amend leave orphaned objects behind, repositories gradually accumulate loose files, fragmented packfiles, and stale reflogs. git gc is the classic monolithic housekeeper that packs loose objects, compacts refs, expires old reflog entries, and prunes unreachable objects—while always honoring safety grace periods so recent mistakes remain recoverable. Modern Git adds git maintenance, a modular background scheduler that runs lightweight incremental tasks (commit-graph, incremental-repack, prefetch, loose-objects) asynchronously without freezing your terminal during a commit or merge.",
      "underTheHood": "When git gc runs, it executes a coordinated pipeline: git pack-refs --all, git reflog expire (defaulting to 90 days for reachable entries via gc.reflogExpire and 30 days for unreachable entries via gc.reflogExpireUnreachable), git repack -d -l, and git prune --expire (defaulting to 2 weeks via gc.pruneExpire). Crucially, Git never deletes an unreachable object immediately unless its mtime is older than gc.pruneExpire, which also prevents race conditions where a concurrent git commit writes a loose blob before linking it to a commit. On modern repositories, git maintenance uses \"cruft packs\" (git repack --cruft) to store unreachable objects in a dedicated .pack + .mtimes file rather than exploding them back into loose files, and uses geometric repacking (--geometric=2) to merge only small packs incrementally instead of rewriting a 10 GB packfile on every run.",
      "exampleLabel": "Git CLI",
      "example": "# Register current repo for automated background maintenance (cron/launchd/schtasks)\ngit maintenance start\ngit maintenance status 2>/dev/null || git config --global --get-all maintenance.repo\n\n# Run specific maintenance tasks on demand without full monolithic gc\ngit maintenance run --task=commit-graph\ngit maintenance run --task=incremental-repack\ngit maintenance run --task=loose-objects\n\n# Check grace period settings before forcing immediate pruning\ngit config --get gc.pruneExpire       # default: 2.weeks.ago\ngit config --get gc.reflogExpireUnreachable # default: 30.days.ago\n\n# Force immediate purge ONLY after rewriting history (e.g., secret removal)\ngit reflog expire --expire=now --all\ngit gc --prune=now",
      "productionUseCase": "Engineering productivity teams enable git maintenance start across developer workstations for a multi-gigabyte monorepo so hourly prefetch, commit-graph, and incremental-repack tasks keep git fetch and git status instantaneous without ever triggering jarring foreground 'Auto packing the repository' pauses.",
      "pitfalls": [
        "Running git gc --prune=now on an active shared repository or while another Git command is writing objects; removing the 2-week grace period can delete brand-new loose objects from an in-flight commit or push, corrupting the repository.",
        "Expecting git gc alone to shrink repository size immediately after deleting a large file or purging a secret; unreachable commits remain pinned by reflogs for 30 days and by gc.pruneExpire for 2 weeks until both are expired.",
        "Disabling gc.auto = 0 permanently to stop foreground pauses without enabling git maintenance, which causes unbounded loose-object and packfile accumulation that severely degrades repository performance over months."
      ],
      "whenToUse": "Use git maintenance start for ongoing, low-impact background optimization of active developer and monorepo checkouts, and reserve manual git gc --prune=now exclusively for offline post-filter-repo cleanup.",
      "whenNotToUse": "Do not run git gc --aggressive or git gc --prune=now on live, concurrently accessed Git servers or active developer repos while recovery via reflog might still be needed.",
      "relatedTerms": [
        {
          "label": "Dangling vs. Unreachable Objects, git fsck & Integrity Verification",
          "href": "#git-073",
          "relation": "Prerequisite"
        },
        {
          "label": "Purging Secrets & Bloated Files from History (git-filter-repo)",
          "href": "#git-084",
          "relation": "Related"
        },
        {
          "label": "Background Maintenance & Scalar CLI for Multi-Gigabyte Repositories",
          "href": "#git-089",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 75,
      "id": "git-075",
      "term": "Git Transport & Wire Protocol v2 (Capability Advertisement & Negotiation)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Every git fetch, clone, or push is a structured conversation between a client process (fetch-pack or send-pack) and a server process (upload-pack or receive-pack) over HTTPS or SSH. In legacy Wire Protocol v0/v1, the server blindly dumped its entire list of every branch and tag—sometimes megabytes of ref data—before the client could even say it only wanted main. Wire Protocol v2 flips the handshake: the server first advertises lightweight capabilities, and the client sends explicit, server-side-filtered commands (ls-refs with ref-prefix filters, followed by stateless fetch negotiation) so transfers stay fast even on repositories with hundreds of thousands of refs.",
      "underTheHood": "Git frames all wire messages using pkt-line encoding: a 4-hex-digit length prefix (e.g., 0032...) followed by payload bytes, with special sentinel packets 0000 (flush-pkt), 0001 (delim-pkt), and 0002 (response-end-pkt). Under Protocol v2 (signaled via the Git-Protocol: version=2 HTTP header or SSH SendEnv), the server responds to the initial request with 'version 2' plus capabilities such as ls-refs, fetch=shallow filter wait-for-done, server-option, and object-format. The client then invokes ls-refs with ref-prefix=refs/heads/main to receive only matching refs, followed by fetch commands carrying want/have OIDs (using skipping negotiation to converge in fewer round trips) and optional partial-clone filters (--filter=blob:none). Once common ancestry is established, the server streams a \"thin\" packfile (omitting delta bases the client already possesses) multiplexed over sideband-64k channels (1 = pack data, 2 = progress messages, 3 = fatal errors).",
      "exampleLabel": "Plumbing",
      "example": "# Verify Wire Protocol v2 is enabled (default in Git 2.26+)\ngit config --get protocol.version     # 2 (or unset -> defaults to 2)\n\n# Trace every pkt-line frame exchanged during a fetch (redact tokens in logs!)\nGIT_TRACE_PACKET=1 git fetch origin main\n\n# Trace HTTP transport headers (shows Git-Protocol: version=2)\nGIT_TRACE_CURL=1 git ls-remote origin refs/heads/main 2>&1 | head -n 30\n\n# Pass server-side options supported by Wire Protocol v2 (e.g., CI skip)\ngit push -o ci.skip origin feature/docs",
      "productionUseCase": "When CI pipelines experience 15-second fetch stalls against a monorepo with 250,000 refs, running GIT_TRACE_PACKET=1 git fetch immediately reveals whether an intermediate corporate HTTP proxy or outdated SSH server is stripping the Git-Protocol: version=2 header and silently downgrading the connection to Protocol v0/v1 full-ref advertisement.",
      "pitfalls": [
        "Sharing raw GIT_TRACE_CURL=1 output in issue trackers or chat channels; CURL tracing logs Authorization headers, bearer tokens, and cookies unless GIT_TRACE_CURL_NO_DATA=1 and careful redaction are applied.",
        "Assuming Wire Protocol v2 is active over SSH without verifying sshd_config AcceptEnv GIT_PROTOCOL on self-hosted Git servers; if the SSH daemon drops GIT_PROTOCOL, Git silently falls back to Protocol v0.",
        "Confusing thin packs transferred over the wire with on-disk packs; git index-pack automatically appends missing base objects to \"fix\" a thin pack before storing it in .git/objects/pack/."
      ],
      "whenToUse": "Use GIT_TRACE_PACKET=1 and Wire Protocol v2 diagnostics when troubleshooting slow fetches on high-ref-count repos, debugging SSH/HTTP proxy downgrades, or enabling partial-clone filters and push options.",
      "whenNotToUse": "Do not leave GIT_TRACE_PACKET or GIT_TRACE_CURL enabled globally in shell profiles or CI environments, as the verbose trace output bloats logs, slows transfers, and risks leaking credentials.",
      "relatedTerms": [
        {
          "label": "Reachability Bitmaps (.bitmap) for Fast Clone/Fetch Counting",
          "href": "#git-071",
          "relation": "Prerequisite"
        },
        {
          "label": "Partial Clones (--filter=blob:none & --filter=tree:0 Promisor Remotes)",
          "href": "#git-086",
          "relation": "Next"
        },
        {
          "label": "OCI Distribution Spec & Registry Chunked Blob Push/Pull Protocol",
          "href": "docker.html#docker-081",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 76,
      "id": "git-076",
      "term": "Pathspecs, Glob Magic Signatures (:(exclude), :(icase)) & Sparse Patterns",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "A pathspec is Git's built-in path-matching query language—distinct from your shell's wildcard expansion—that tells commands like git diff, git log, git grep, and git add exactly which repository paths to include or exclude. By prefixing a pathspec with magic signatures such as :(exclude) (short form :!), :(top) (:/), :(icase), :(glob), or :(attr:...), you can filter diffs across an entire monorepo, exclude generated lockfiles or vendor directories, and run case-insensitive searches regardless of your current subdirectory.",
      "underTheHood": "Pathspecs are parsed after the -- disambiguator (which separates revisions from paths) into a struct pathspec containing normalized prefix strings, magic bitmasks, and compiled wildmatch/attribute matchers. By default, Git's fnmatch-style matching allows * to cross '/' directory separators unless :(glob) is specified (where * matches a single path component and ** matches recursively). :(top) anchors a pattern to the repository worktree root even when invoked from a nested subdirectory; :(exclude) (or :!) subtracts matching paths after positive pathspecs are evaluated; :(icase) forces case-insensitive matching; and :(attr:binary) or :(attr:-generated) filters paths dynamically using .gitattributes rules. Sparse-checkout cone patterns reuse a restricted, prefix-hash-set subset of pathspec matching (directories only) to achieve O(1) per-path filtering instead of O(N*M) regex/glob evaluation.",
      "exampleLabel": "Git CLI",
      "example": "# Diff main..HEAD while excluding lockfiles and vendored directories\ngit diff main..HEAD -- . ':(exclude)package-lock.json' ':(exclude)vendor/'\n\n# Short syntax (:!) with :(top) anchor from any nested subdirectory\ngit log --stat -- ':/src/' ':!:/src/**/generated/**'\n\n# Case-insensitive pathspec search across all README files\ngit ls-files -- ':(icase,glob)**/readme.md'\n\n# Filter git diff using .gitattributes metadata (skip linguist-generated)\ngit diff -- ':(attr:-linguist-generated)'\n\n# Search only Go files excluding test files via git grep\ngit grep 'context.Background' -- '*.go' ':!*_test.go'",
      "productionUseCase": "Code reviewers and CI diff analyzers use :(exclude) and :(attr:-linguist-generated) pathspecs to strip 50,000-line lockfile, protobuf, and snapshot diffs from git diff and git log --stat outputs, making PR complexity metrics and automated lint-on-changed-files pipelines fast and accurate.",
      "pitfalls": [
        "Leaving pathspec magic signatures unquoted in bash or zsh (e.g., :!package-lock.json); the shell interprets '!' as history expansion and '*' as local filesystem globbing before Git ever sees the pathspec.",
        "Passing only an :(exclude) pathspec without a positive match like '.' (e.g., git diff -- ':!vendor/') on older Git versions or combined filters; always include '.' or a positive root pattern so Git knows the base set to subtract from.",
        "Omitting the '--' separator before pathspecs when a filename matches a branch or tag name, causing Git to either abort with an ambiguous-argument error or silently treat the argument as a revision."
      ],
      "whenToUse": "Use pathspec magic signatures whenever filtering git diff, git log, git grep, git restore, or git add across complex directory trees, excluding noisy generated files, or anchoring scripts to the repo root.",
      "whenNotToUse": "Do not use complex non-cone glob pathspecs inside .git/info/sparse-checkout on massive monorepos; stick to cone-mode directory prefixes so Git can maintain O(1) sparse-index performance.",
      "relatedTerms": [
        {
          "label": "Ignoring Generated & Secret Files (.gitignore Precedence & Negation)",
          "href": "#git-012",
          "relation": "Prerequisite"
        },
        {
          "label": "Custom Merge Drivers & Custom Diff Textconv Filters (.gitattributes)",
          "href": "#git-077",
          "relation": "Next"
        },
        {
          "label": "Sparse-Checkout (Cone Mode) & Sparse Index for Massive Monorepos",
          "href": "#git-087",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 77,
      "id": "git-077",
      "term": "Custom Merge Drivers & Custom Diff Textconv Filters (.gitattributes)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Git's default line-based 3-way merge and text diff algorithms work well for source code, but they fail badly on append-only changelogs, structured lockfiles, SQLite databases, or compressed binary formats like PDFs and Protobufs. Through .gitattributes paired with local .git/config definitions, Git lets you plug in custom merge drivers (to resolve conflicts semantically per file pattern) and custom diff textconv filters (to convert binary or opaque blobs into human-readable text on the fly during git diff and git log -p).",
      "underTheHood": "During a 3-way merge, when both sides modify the same file, Git checks the file's merge attribute in .gitattributes; if set to a custom driver name (e.g., merge=union or merge=lockfile), Git looks up merge.<name>.driver in .git/config. Before invoking the driver command, Git writes the base (%O), ours (%A), and theirs (%B) blob contents to temporary files and passes their paths plus the conflict marker size (%L) and repo path (%P) to the driver, which must overwrite %A with the merged result and exit 0 for clean resolution or non-zero for conflict. Similarly, diff=<name> maps to diff.<name>.textconv in config, which pipes a temporary copy of each blob through a read-only converter (like jq -S ., pdftotext, or exiftool) solely for human diff presentation; enabling diff.<name>.cachetextconv = true caches converted outputs in Git notes to avoid re-running slow converters repeatedly.",
      "exampleLabel": "Git Config",
      "example": "# 1. Declare file-pattern drivers in tracked .gitattributes\n#    CHANGELOG.md merge=union\n#    *.json       diff=json-canonical\n#    *.pdf        diff=pdf-text\n#    schema.sql   merge=schema-driver\n\n# 2. Register the diff textconv filters in .git/config (or ~/.gitconfig)\ngit config diff.json-canonical.textconv 'jq -S .'\ngit config diff.json-canonical.cachetextconv true\ngit config diff.pdf-text.textconv 'pdftotext - -'\n\n# 3. Register a custom 3-way merge driver (%O=base %A=ours %B=theirs)\ngit config merge.schema-driver.name 'Semantic SQL schema merger'\ngit config merge.schema-driver.driver 'scripts/merge-schema.sh %O %A %B %P'",
      "productionUseCase": "Backend teams use the built-in merge=union driver on append-only migration registries or CODEOWNERS-style lists, register custom lockfile merge drivers (such as npm/pnpm lockfile regenerators) to eliminate repetitive rebase conflicts, and configure jq -S . or exiftool textconv filters so git log -p produces clean, canonical diffs for minified JSON and binary assets.",
      "pitfalls": [
        "Expecting custom merge or diff drivers defined in .gitattributes to execute automatically for every teammate; for security reasons (preventing arbitrary code execution on clone), Git ignores driver commands in tracked files—each developer or dev-setup script must opt in via .git/config or include.path.",
        "Assuming merge=ours in .gitattributes always keeps our version during a merge; Git only invokes a merge driver when both branches modified the file—if only the incoming branch changed it, Git takes their change without calling the driver.",
        "Using a textconv filter for git format-patch or automated patch application; textconv output is lossy and strictly for human reading, so patches generated with --textconv cannot be cleanly applied with git apply."
      ],
      "whenToUse": "Configure custom merge drivers and diff textconv filters when a team repeatedly suffers noisy conflicts on structured files (lockfiles, changelogs, Xcode pbxproj) or needs readable diffs for minified JSON, PDFs, or binary assets.",
      "whenNotToUse": "Do not use merge=union on order-sensitive source code, JSON/YAML files, or database migrations where concatenating lines from both sides produces syntactically invalid or semantically corrupted output.",
      "relatedTerms": [
        {
          "label": "Cross-Platform Line Endings & Attributes (.gitattributes & core.autocrlf)",
          "href": "#git-019",
          "relation": "Prerequisite"
        },
        {
          "label": "Pathspecs, Glob Magic Signatures (:(exclude), :(icase)) & Sparse Patterns",
          "href": "#git-076",
          "relation": "Related"
        },
        {
          "label": "Managing Database Migrations, Lockfiles & Generated Code in Git",
          "href": "#git-097",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 78,
      "id": "git-078",
      "term": "Bare Repositories vs. Mirror Clones (--bare vs. --mirror)",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "A standard Git clone creates a working tree of checked-out files plus a hidden .git folder, which is designed for editing code—not receiving pushes from other developers. A bare repository (--bare) strips away the working directory and promotes the contents of .git directly to the top-level directory (conventionally named repo.git), making it safe to act as a central remote server. A mirror clone (--mirror) is a specialized bare repository that maps every single ref namespace 1:1 (+refs/*:refs/*)—including branches, tags, notes, and pull-request refs—so it stays an exact, bit-for-bit replica of the upstream server.",
      "underTheHood": "Running git clone --bare sets core.bare = true, omits .git/index and any working tree, copies upstream refs/heads/* directly into local refs/heads/* (rather than refs/remotes/origin/*), and configures no default fetch refspec—meaning a bare clone is a static snapshot unless you manually add refspecs. By contrast, git clone --mirror implies --bare, sets remote.origin.mirror = true, and writes the wildcard refspec fetch = +refs/*:refs/* into config. Consequently, running git remote update --prune (or git fetch --prune) in a mirror clone synchronizes every ref under refs/ (including refs/pull/*, refs/notes/*, and refs/replace/*) and deletes local refs that were removed upstream; pushing from a mirror with git push --mirror likewise force-overwrites and prunes every ref on the destination remote.",
      "exampleLabel": "Git CLI",
      "example": "# Create a standard bare repository for hosting a new central remote\ngit init --bare /srv/git/service-api.git\n\n# Create an exact replica mirror clone for migration or backup\ngit clone --mirror https://git.old.internal/org/app.git app-mirror.git\ncd app-mirror.git\n\n# Inspect the mirror refspec (+refs/*:refs/*) and core.bare = true\ngit config --list --local\n\n# Keep the mirror continuously synchronized with upstream (including deletions)\ngit remote update --prune\n\n# Push the complete repository (all branches, tags, notes) to a new host\ngit push --mirror https://git.new.internal/org/app.git",
      "productionUseCase": "Platform teams use git clone --mirror and git remote update --prune to run zero-loss repository migrations between GitHub, GitLab, and Bitbucket, as well as to maintain local read-through CI cache mirrors that serve git clone --reference-if-able to build runners without hitting upstream rate limits.",
      "pitfalls": [
        "Running git push --mirror against a live repository hosted on GitHub or GitLab; it attempts to push read-only hidden refs like refs/pull/*/head and refs/pull/*/merge (causing rejection errors) and will delete any branches created on the destination that do not exist in the mirror.",
        "Pushing into a non-bare repository's currently checked-out branch, which Git blocks by default (receive.denyCurrentBranch) because updating the branch ref would desynchronize HEAD from the working directory and staging index.",
        "Forgetting that git clone --bare does not configure a fetch refspec, so running git fetch inside a bare clone without --mirror does not update local branches as engineers often expect."
      ],
      "whenToUse": "Use --bare when initializing central remote repositories, git worktree hubs, or server-side hook targets; use --mirror for exact upstream backups, CI cache mirrors, and full-fidelity server migrations.",
      "whenNotToUse": "Do not use git push --mirror for routine multi-branch syncing between two active hosting platforms where developers push to both sides, because --mirror force-overwrites and prunes destination refs.",
      "relatedTerms": [
        {
          "label": "Refspecs (+refs/heads/*:refs/remotes/origin/*) & Remote Branch Deletion",
          "href": "#git-038",
          "relation": "Prerequisite"
        },
        {
          "label": "Offline Repository Transport with git bundle",
          "href": "#git-079",
          "relation": "Next"
        },
        {
          "label": "High-Availability Git Hosting, Geo-Mirrors & CI Cache Mirrors",
          "href": "#git-098",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 79,
      "id": "git-079",
      "term": "Offline Repository Transport with git bundle",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "When a network connection to a Git server is unavailable, air-gapped, or too slow for a full clone, git bundle packages an entire repository—or an exact incremental slice of commits, branches, and tags—into a single self-contained binary archive file. Unlike copying raw patches (git format-patch) or zipping .git, a bundle file behaves as a first-class Git remote: the recipient can run git clone, git fetch, or git pull directly against the .bundle file while preserving exact commit hashes, merge topology, and cryptographic signatures.",
      "underTheHood": "A Git bundle file (version 2 for SHA-1, version 3 for SHA-256 with object-format capabilities) consists of a plain-text header followed immediately by a standard binary Git packfile. The header starts with '# v2 git bundle' (or '# v3 git bundle'), lists prerequisite commit OIDs prefixed with '-' (commits the recipient repository must already contain to unpack an incremental bundle), lists the included refs and their OIDs (e.g., '<oid> refs/heads/main'), and terminates with a blank line before the raw 'PACK' binary stream. Before importing, git bundle verify validates the packfile checksum and checks that every prerequisite commit exists in the target repository's object database, guaranteeing a clean, corruption-free offline transfer.",
      "exampleLabel": "Git CLI",
      "example": "# Create a complete full-repository bundle (all branches and tags)\ngit bundle create full-backup.bundle --all\n\n# Create an incremental bundle containing only commits since tag v2.0.0\ngit bundle create release-delta.bundle v2.0.0..main --tags\n\n# On the air-gapped target machine: inspect and verify prerequisites\ngit bundle list-heads release-delta.bundle\ngit bundle verify release-delta.bundle\n\n# Clone from a full bundle or fetch from an incremental bundle like a remote\ngit clone full-backup.bundle restored-repo\ngit fetch ../release-delta.bundle refs/heads/main:refs/heads/main",
      "productionUseCase": "Defense/air-gapped environments use incremental git bundle archives on signed media to transfer verified commit graphs across network boundaries, while massive monorepo platforms host prebuilt CDN seed bundles (via Git's bundle-URI feature) so new developer clones download 95% of history over high-speed CDN HTTP before fetching only the latest few commits from the Git server.",
      "pitfalls": [
        "Creating an incremental bundle with a revision range (e.g., v1.0..main) without ensuring the target repository actually has the prerequisite base commit v1.0, causing git bundle verify to fail on the air-gapped side.",
        "Passing a detached commit hash instead of a named ref (branch or tag) to git bundle create, which produces a bundle with no named heads and can confuse recipients trying to git clone directly from it.",
        "Shipping raw git format-patch series instead of a git bundle when merge commits, GPG signatures, or binary files must be preserved intact; patches re-record committer timestamps and invalidate commit hashes and signatures."
      ],
      "whenToUse": "Use git bundle for air-gapped repository transfers, deterministic single-file repository backups, CDN-accelerated seed clones (bundle-URI), or transferring merge histories with intact commit hashes and signatures.",
      "whenNotToUse": "Do not use git bundle when you only need a lightweight human-reviewable code diff for an email mailing list or code-review tool, where git format-patch is smaller and readable as plain text.",
      "relatedTerms": [
        {
          "label": "Email & Offline Patch Workflows (git format-patch & git am)",
          "href": "#git-057",
          "relation": "Prerequisite"
        },
        {
          "label": "Bare Repositories vs. Mirror Clones (--bare vs. --mirror)",
          "href": "#git-078",
          "relation": "Related"
        },
        {
          "label": "Exporting, Saving & Loading Air-Gapped Image Tarballs (save/load vs. export)",
          "href": "docker.html#docker-038",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 80,
      "id": "git-080",
      "term": "Diagnosing & Repairing Corrupted Repositories, Broken Refs & Index Locks",
      "tier": 4,
      "difficulty": "Tier 4 · Internals",
      "mentalModel": "Git is designed around atomic file renames and lockfiles so a crash or power loss rarely destroys committed data, yet real-world failures still happen: killed processes leave stale .git/index.lock files, abrupt disk full events truncate a loose ref to 0 bytes, or bad RAM/storage corrupts a loose object or packfile. Effective recovery follows a strict triage order: first back up the entire .git directory before touching anything, then classify whether the failure is a stale lock, a corrupt index, a broken ref, or a missing/corrupt object.",
      "underTheHood": "Git serializes mutations to .git/index, packed-refs, and individual loose refs by creating a sibling *.lock file using O_CREAT | O_EXCL, writing the new payload, fsyncing (when core.fsync is configured), and atomically renaming it over the target; if a process receives SIGKILL mid-operation, the leftover *.lock file blocks subsequent Git commands until verified dead and removed. A zero-byte or truncated .git/refs/heads/<branch> file causes 'fatal: bad object HEAD', which can be repaired by inspecting the last valid target OID in .git/logs/refs/heads/<branch> (the reflog) and restoring it with git update-ref. If .git/index itself is corrupted ('index file smaller than expected'), deleting .git/index and running git reset regenerates the staging index cleanly from HEAD without touching modified working-tree files. When git fsck reports a genuinely corrupt or missing object in .git/objects, the immutable content-addressed model lets you copy that exact loose object or packfile from any healthy clone, teammate, or remote and immediately restore repository integrity.",
      "exampleLabel": "Plumbing",
      "example": "# 0. Always snapshot .git before attempting any manual repair\ncp -a .git .git.backup\n\n# 1. Diagnose stale index.lock (confirm no git process is running first)\nps aux | grep -i git\nrm -f .git/index.lock\n\n# 2. Rebuild a corrupted .git/index without losing working-tree edits\nrm -f .git/index && git reset\n\n# 3. Repair a 0-byte or broken branch ref using its reflog tail\ntail -n 5 .git/logs/refs/heads/main\ngit update-ref --no-deref refs/heads/main <last-good-oid>\n\n# 4. Run full integrity verification to confirm zero remaining errors\ngit fsck --full",
      "productionUseCase": "When a developer's laptop hard-reboots during a rebase or a CI runner runs out of disk space mid-fetch—leaving 'fatal: Unable to create .git/index.lock' or 'error: refs/heads/main does not point to a valid object'—the engineer snapshots .git, clears verified stale locks, restores the branch pointer from .git/logs/refs/heads/main, and verifies health with git fsck --full in under two minutes without losing uncommitted work.",
      "pitfalls": [
        "Deleting .git/index.lock blindly while a background IDE Git process, git maintenance job, or large git checkout is actively running, which causes concurrent writers to race and corrupt the staging index.",
        "Attempting destructive repair commands like git reset --hard or git gc --prune=now before copying .git to a backup directory, turning a recoverable broken ref into permanent data loss.",
        "Running rm -rf on a broken local repository and re-cloning when uncommitted or unpushed work exists; even if HEAD and refs are corrupted, valid commits and staged blobs almost always remain intact inside .git/objects and recoverable via git fsck --lost-found."
      ],
      "whenToUse": "Follow this structured triage workflow whenever Git reports lockfile contention, bad object HEAD, corrupt index errors, or fsck hash mismatches after a crash, power outage, or disk-full event.",
      "whenNotToUse": "Do not manually edit files inside .git/objects or .git/refs when the repository has no local unpushed work and a fresh git clone from the healthy remote is faster and eliminates all risk of hidden corruption.",
      "relatedTerms": [
        {
          "label": "Dangling vs. Unreachable Objects, git fsck & Integrity Verification",
          "href": "#git-073",
          "relation": "Prerequisite"
        },
        {
          "label": "Write-Ahead Log (WAL) & Crash Recovery Mechanics",
          "href": "system-design.html#system-design-061",
          "relation": "Cross-Track"
        },
        {
          "label": "Staff-Level Git Incident Recovery & Repository Governance War Stories",
          "href": "#git-100",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 81,
      "id": "git-081",
      "term": "Git Submodules (Pinned Commit Pointers, sync, update --init --recursive)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "A Git submodule embeds an external repository inside a parent (superproject) repository by recording only an exact commit SHA rather than copying the child's files. Think of it as a version-pinned symlink to another Git repository's history: the parent tracks which commit of the dependency is blessed, while the child keeps its own independent history, branches, and remote.",
      "underTheHood": "In the parent repository's tree object, a submodule is stored as a special gitlink entry with octal file mode 160000 pointing directly to the child repository's commit SHA rather than a blob or subtree hash. Repository URLs and branch tracking metadata live in the tracked .gitmodules file, which git submodule init copies into .git/config and git submodule sync updates when upstream URLs change. Modern Git stores the submodule's actual .git database inside the parent's .git/modules/<name> directory and places a plain-text .git gitdir pointer file inside the working tree so switching superproject branches does not destroy submodule history.",
      "exampleLabel": "Git CLI",
      "example": "# Add a submodule and pin its current HEAD commit into the superproject\ngit submodule add https://github.com/org/proto-schemas.git third_party/protos\ngit commit -m \"chore: pin proto-schemas submodule at initial SHA\"\n\n# Fresh clone with nested submodules initialized and checked out cleanly\ngit clone --recurse-submodules https://github.com/org/platform.git\n\n# Sync changed .gitmodules URLs and update nested submodules to pinned SHAs\ngit submodule sync --recursive\ngit submodule update --init --recursive --jobs 4\n\n# Inspect gitlink 160000 tree entries recorded in HEAD\ngit ls-tree HEAD third_party/protos",
      "productionUseCase": "Firmware and C++ platform teams use submodules to pin exact upstream vendor SDKs, shared Protocol Buffer schemas, or audited cryptographic libraries where no language-native registry exists. By pinning immutable 40-character commit SHAs in the superproject tree, CI builds remain bit-for-bit reproducible across branches and historical release tags even after upstream moves ahead.",
      "pitfalls": [
        "Updating a submodule and committing the new gitlink SHA in the parent without first pushing the child commit to its remote leaves teammates and CI broken with unfetchable commit hashes; enable push.recurseSubmodules=check to prevent this.",
        "Submodule checkouts default to a detached HEAD state, causing engineers to commit inside the submodule and lose track of their changes when the parent runs git submodule update unless they explicitly create a branch first.",
        "Running git checkout or git switch in the superproject does not automatically update submodule working trees unless submodule.recurse=true is configured, leaving stale dependency files on disk that silently pollute local builds."
      ],
      "whenToUse": "Use Git submodules when you must pin an external Git repository at an exact commit SHA, preserve completely separate commit histories and access controls, and no native artifact registry or package manager can distribute that dependency.",
      "whenNotToUse": "Avoid submodules for application-level dependencies that already have mature versioned registries (Go modules, npm, Cargo) or for tightly coupled internal libraries that change in lockstep on every PR, where a monorepo or package manager eliminates friction.",
      "relatedTerms": [
        {
          "label": "Git Subtree vs. Submodules vs. Package Managers",
          "href": "#git-082",
          "relation": "Next"
        },
        {
          "label": "The Four Git Object Types (blob, tree, commit, tag)",
          "href": "#git-062",
          "relation": "Prerequisite"
        },
        {
          "label": "Go Modules & Dependency Manifests (go.mod & go.sum)",
          "href": "golang.html#golang-002",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 82,
      "id": "git-082",
      "term": "Git Subtree vs. Submodules vs. Package Manager Dependencies",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Teams sharing code across repository boundaries face a three-way architectural trade-off: submodules link by commit pointer, subtrees vendor the external history directly into a subdirectory of the parent repo, and package managers distribute versioned artifacts through a registry. Subtrees optimize for consumer simplicity because anyone cloning the parent repo automatically gets all files with zero extra Git commands, at the cost of heavier history and manual split/push ergonomics.",
      "underTheHood": "git subtree (a contrib script using the subtree merge strategy) fetches an external repository's commits and grafts its root tree under a specified prefix path inside the parent commit graph, either preserving full upstream commit history or collapsing it via --squash into a single synthetic commit. Extracting local edits back upstream with git subtree split traverses the parent DAG to synthesize a new branch containing only commits touching that prefix, rewriting tree paths back to the repository root. Unlike submodules (160000 gitlinks), subtrees store ordinary blobs and trees directly inside the parent's object database, inflating packfiles and requiring explicit split operations to contribute changes back.",
      "exampleLabel": "Git CLI",
      "example": "# Vendor an external repository into libs/shared-ui as a squashed subtree\ngit subtree add --prefix=libs/shared-ui https://github.com/org/shared-ui.git main --squash\n\n# Pull upstream updates into the vendored subdirectory later\ngit subtree pull --prefix=libs/shared-ui https://github.com/org/shared-ui.git main --squash\n\n# Extract local changes under libs/shared-ui into a branch for upstream PRs\ngit subtree split --prefix=libs/shared-ui -b backport-shared-ui\n\n# Push extracted subtree history back to the upstream repository\ngit subtree push --prefix=libs/shared-ui https://github.com/org/shared-ui.git fix/button-a11y",
      "productionUseCase": "Organizations migrating legacy polyrepos into a unified monorepo frequently use git subtree add (without --squash) to import each service's complete commit history under services/<name> while keeping git log --follow intact. For shared internal libraries with dozens of consumers, however, teams graduate from subtrees to immutable versioned packages published to an internal artifact registry.",
      "pitfalls": [
        "Mixing --squash on some subtree pulls and omitting --squash on others corrupts the synthetic merge-base calculation, triggering massive bogus merge conflicts on every subsequent git subtree pull.",
        "Running git subtree split on a large repository with tens of thousands of commits walks the entire commit graph linearly and can take minutes unless you use --rejoin to record synthetic merge bases.",
        "Vendoring third-party code via subtrees bypasses automated SCA/SBOM dependency scanners that inspect go.mod or package-lock.json, creating blind spots for CVE remediation."
      ],
      "whenToUse": "Use git subtree when merging repositories into a monorepo while preserving history, or when consumers must clone and build a repo with zero submodule initialization steps and upstream contributions are rare.",
      "whenNotToUse": "Do not use subtrees for frequently updated shared libraries across many teams (use a package manager with semantic versioning and lockfiles) or when upstream requires strict access isolation and independent history pointers (use submodules).",
      "relatedTerms": [
        {
          "label": "Git Submodules (Pinned Commit Pointers)",
          "href": "#git-081",
          "relation": "Prerequisite"
        },
        {
          "label": "Monorepo vs. Polyrepo Architecture",
          "href": "#git-096",
          "relation": "Related"
        },
        {
          "label": "Minimal Version Selection & Workspaces (go.work)",
          "href": "golang.html#golang-059",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 83,
      "id": "git-083",
      "term": "Git LFS (Large File Storage Pointer Files, Smudge/Clean Filters & Locking)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Git's packfile delta compression works poorly on large compressed binaries like ML weights, video assets, or compiled archives because every small edit stores another multi-megabyte blob forever. Git LFS keeps the Git repository lean by replacing tracked binary files in commits with tiny 130-byte text pointer files while storing the actual binary payloads on an external HTTP object store.",
      "underTheHood": "Git LFS hooks into Git's .gitattributes clean and smudge filter protocol (filter=lfs diff=lfs merge=lfs). During git add, the clean filter hashes the binary with SHA-256, writes the payload to .git/lfs/objects/<oid>, and stages a plain-text pointer containing version, oid sha256:<hash>, and byte size. During git push, a pre-push hook uploads missing OIDs via the LFS Batch API over HTTPS; during git checkout, the smudge filter (or batched process filter via filter.lfs.process) swaps pointers back into real binary bytes on disk. For unmergeable assets, git lfs lock acquires a server-side advisory lock and flips local file permissions to read-only until unlocked.",
      "exampleLabel": "Git CLI",
      "example": "# Install LFS filter hooks in user config and track binary asset patterns\ngit lfs install\ngit lfs track \"*.onnx\" \"assets/videos/*.mp4\" --lockable\ngit add .gitattributes\n\n# Inspect the actual 130-byte pointer stored in Git instead of the binary\ngit show HEAD:models/classifier.onnx\n\n# Acquire an exclusive advisory lock before editing a binary asset\ngit lfs lock assets/textures/hero.psd\ngit lfs locks\n\n# Migrate already-committed large binaries retroactively into LFS\ngit lfs migrate import --include=\"*.onnx,*.zip\" --everything",
      "productionUseCase": "Game studios, robotics teams, and ML platform groups use Git LFS to version 3D textures, ROS bag fixtures, and quantized model checkpoints alongside code so every commit references an exact immutable binary SHA-256 without turning every developer's git clone into a 40 GB download.",
      "pitfalls": [
        "Committing a 500 MB binary before running git lfs track stores the raw blob in Git history permanently; adding .gitattributes afterward does not shrink the repo until you rewrite history with git lfs migrate import or git-filter-repo.",
        "CI runners that check out a repo without Git LFS installed or without LFS credentials silently receive 130-byte text pointer files on disk, causing cryptic corrupt-file errors during Docker builds or test runs.",
        "LFS bandwidth and storage quotas on hosted Git platforms are billed separately from standard Git storage, so uncached CI pipelines pulling gigabytes of LFS objects on every commit can trigger sudden quota lockouts."
      ],
      "whenToUse": "Use Git LFS when binary assets (tens of megabytes to a few gigabytes) must be version-locked to exact Git commits and checked out into the working tree alongside source code.",
      "whenNotToUse": "Do not use Git LFS for multi-terabyte datasets, ML training corpora, or ephemeral build outputs; store those in dedicated object storage (S3/GCS) or artifact registries (OCI/DVC) and reference them by content digest.",
      "relatedTerms": [
        {
          "label": "Cross-Platform Line Endings & .gitattributes",
          "href": "#git-019",
          "relation": "Prerequisite"
        },
        {
          "label": "Purging Secrets & Bloated Files (git-filter-repo)",
          "href": "#git-084",
          "relation": "Related"
        },
        {
          "label": "Object Storage (S3) vs. Block Storage vs. NFS",
          "href": "system-design.html#system-design-020",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 84,
      "id": "git-084",
      "term": "Purging Secrets & Bloated Files from History (git-filter-repo)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Running git rm on an accidentally committed API key or 2 GB tarball only removes it from the latest snapshot; the blob remains reachable in older commits forever. git-filter-repo is the official, high-speed surgical tool that rewrites the entire commit DAG from the root forward, excising targeted blobs or paths and regenerating every downstream commit hash cleanly.",
      "underTheHood": "Unlike the deprecated git filter-branch—which spawned shell subprocesses per commit and took hours—git-filter-repo streams the entire repository through git fast-export into a single Python process, mutates blob/tree/commit streams in memory, and pipes the result straight into git fast-import. Because Git's Merkle DAG hashes every commit over its tree and parent SHAs, removing a single blob in an early commit cascades new SHA-1/SHA-256 hashes to every descendant commit and tag, writes a commit-map in .git/filter-repo/commit-map, and automatically strips the origin remote to prevent accidental pushes before verification. After force-pushing rewritten refs, server-side garbage collection and PR/fork ref cleanup are still required to make purged blobs unreachable.",
      "exampleLabel": "Git CLI",
      "example": "# Always operate on a fresh bare mirror clone to avoid corrupting working trees\ngit clone --mirror https://github.com/org/payments-api.git payments-clean.git\ncd payments-clean.git\n\n# Purge a leaked secrets file and any blob exceeding 50 MB across all refs\ngit filter-repo --invert-paths --path config/prod.env --strip-blobs-bigger-than 50M\n\n# Or redact specific secret literals in-place across all historical blobs\ngit filter-repo --replace-text expressions.txt\n\n# Verify zero remaining references, re-add origin, and force-push rewritten refs\ngit log --all --stat -- config/prod.env\ngit remote add origin https://github.com/org/payments-api.git\ngit push --force --all && git push --force --tags",
      "productionUseCase": "When an engineer accidentally pushes a production database dump or private key to a shared repository, security incident responders immediately rotate the leaked credential first, then run git-filter-repo on a mirror clone to scrub the blob, force-push all branches/tags, and request hosting-provider GC to purge cached pull-request refs.",
      "pitfalls": [
        "Assuming git-filter-repo makes a leaked secret safe without rotating it: anyone who cloned, forked, or fetched the repo before the purge—or any cached GitHub PR head ref—already has the raw secret.",
        "Forgetting to coordinate with the team after a history rewrite allows any developer with the old history to merge and push the purged commits right back into main, resurrecting the bloat or secret.",
        "Using the legacy git filter-branch or BFG Repo-Cleaner on complex histories with tags, submodules, or renamed paths often misses moved copies or corrupts annotated tag references."
      ],
      "whenToUse": "Use git-filter-repo during security incident remediation (after credential rotation), to strip multi-gigabyte accidental commits that break clones, or to split a subdirectory out of a monorepo with full history intact.",
      "whenNotToUse": "Never use history rewriting as a substitute for rotating exposed credentials, and do not rewrite shared history for trivial typos or small non-sensitive files where a normal revert commit suffices.",
      "relatedTerms": [
        {
          "label": "Secret Scanning & Pre-Receive Push Protection",
          "href": "#git-093",
          "relation": "Related"
        },
        {
          "label": "Garbage Collection & Prune Grace Periods (git gc)",
          "href": "#git-074",
          "relation": "Prerequisite"
        },
        {
          "label": "Leak-Free Build Credentials with BuildKit Secrets",
          "href": "docker.html#docker-052",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 85,
      "id": "git-085",
      "term": "Shallow Clones (--depth) & CI Pipeline Fetch Optimization",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "A full git clone downloads every commit, tree, and historical blob ever created in the repository, which is wasted bandwidth and disk I/O for an ephemeral CI runner that only needs to compile and test the latest commit. A shallow clone (--depth=1) truncates history at a fixed number of commits back from the tip, slashing clone time from minutes to seconds.",
      "underTheHood": "When cloning with --depth=N, --shallow-since, or --shallow-exclude, the client negotiates a shallow boundary over Git Wire Protocol v2 and records the boundary commit SHAs in .git/shallow. Git treats those boundary commits as if they have no parents, so the server skips packing any ancestor commits, trees, or blobs behind the cutoff. However, calculating custom shallow packfiles prevents the server from reusing precomputed reachability bitmaps cleanly for complex boundaries, and operations that walk history (git merge-base, git describe --tags, git blame, or pushing from a shallow clone to a new remote) fail or misbehave until history is deepened via git fetch --deepen or --unshallow.",
      "exampleLabel": "Git CLI",
      "example": "# Ultra-fast CI checkout of a single branch tip with zero historical overhead\ngit clone --depth=1 --single-branch --branch main --no-tags https://github.com/org/app.git\n\n# Fetch a specific commit SHA into an empty repo without cloning other branches\ngit init && git remote add origin https://github.com/org/app.git\ngit fetch --depth=1 origin 9f8a2b1c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a\ngit checkout --detach FETCH_HEAD\n\n# Deepen a shallow repo when CI needs merge-base or git describe tag reachability\ngit fetch --deepen=50 origin main\n\n# Convert a shallow clone back into a complete repository locally\ngit fetch --unshallow",
      "productionUseCase": "High-frequency CI/CD platforms like GitHub Actions default to fetch-depth: 1 so thousands of daily build containers spend 2 seconds fetching code instead of saturating NAT gateways and Git server CPU transferring gigabytes of multi-year commit history.",
      "pitfalls": [
        "Tools like SonarQube, semantic-release, git describe --tags, or monorepo affected-target calculators (Nx/Turborepo/Bazel) silently miscalculate diffs or fail entirely on --depth=1 clones because the merge-base commit is missing.",
        "Running git push from a shallow clone to an unrelated mirror or secondary remote can fail or force expensive server-side object negotiation when common ancestors lie beyond the shallow boundary.",
        "Using --depth=1 for long-lived developer workstations degrades daily workflows (git log, git blame, git bisect) and often hurts server CPU more than blobless partial clones (--filter=blob:none)."
      ],
      "whenToUse": "Use shallow clones (--depth=1 --single-branch) for stateless, short-lived CI build/test jobs and container build stages that only need the exact snapshot at HEAD.",
      "whenNotToUse": "Do not use shallow clones for interactive developer workstations, release jobs requiring git describe/changelog history, or monorepo affected-file pipelines; prefer partial clones (--filter=blob:none) instead.",
      "relatedTerms": [
        {
          "label": "Partial Clones (--filter=blob:none & Promisor Remotes)",
          "href": "#git-086",
          "relation": "Next"
        },
        {
          "label": "Git Transport & Wire Protocol v2",
          "href": "#git-075",
          "relation": "Prerequisite"
        },
        {
          "label": "Distributed CI Build Caching",
          "href": "docker.html#docker-087",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 86,
      "id": "git-086",
      "term": "Partial Clones (--filter=blob:none & --filter=tree:0 Promisor Remotes)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Unlike shallow clones that chop off commit history, a partial clone downloads the complete commit graph (so git log, git merge-base, and git bisect all work) while omitting bulky file contents (blobs) or historical directory trees until you actually check them out or inspect them. It turns your remote into an on-demand object store, giving you fast clones without breaking Git's history model.",
      "underTheHood": "Cloning with --filter=blob:none (blobless) or --filter=tree:0 (treeless) configures the remote as a promisor remote in .git/config (remote.origin.promisor=true and remote.origin.partialclonefilter=blob:none). Packfiles received from a promisor remote are accompanied by an empty .promisor marker file next to the .pack and .idx files; this tells git fsck and object lookup routines that missing referenced objects are not corruption but lazily fetchable. Whenever a command like git checkout, git diff, or git blame needs a missing blob or tree, Git transparently batches a Wire Protocol v2 fetch for those exact OIDs from the promisor remote and writes them into a new promisor packfile.",
      "exampleLabel": "Git CLI",
      "example": "# Blobless clone: full commit + tree history, fetch file blobs only for HEAD\ngit clone --filter=blob:none https://github.com/org/monorepo.git\n\n# Treeless clone: ideal for ephemeral CI jobs needing history but minimal network\ngit clone --filter=tree:0 --no-checkout https://github.com/org/monorepo.git\n\n# Verify promisor remote configuration inside the cloned repository\ngit config --get-regexp \"promisor|partialclonefilter\"\n\n# Size-filtered clone: download small source files, defer blobs larger than 1 MB\ngit clone --filter=blob:limit=1m https://github.com/org/media-repo.git",
      "productionUseCase": "Engineering organizations with 10+ year monorepos standardize developer onboarding on --filter=blob:none so engineers download 90% less data upfront while retaining full local git log, git branch, and git merge-base capability, reserving --filter=tree:0 for automated CI runners.",
      "pitfalls": [
        "Running commands that inspect historical file contents across many commits—such as git log -S (pickaxe) or git grep across old refs—on a blobless clone triggers thousands of lazy promisor fetches, hammering both local latency and the Git server.",
        "Using --filter=tree:0 on a developer workstation causes sluggish git log -- <path> and git blame operations because every commit traversal must lazily fetch historical tree objects over the network.",
        "Working completely offline (such as on a flight) fails whenever you switch to an older commit or run git diff against a revision whose blobs were never fetched into the local object store."
      ],
      "whenToUse": "Use --filter=blob:none as the default clone strategy for large developer repositories and monorepos; use --filter=tree:0 for automated CI builds that need commit ancestry but never run interactive history forensics.",
      "whenNotToUse": "Do not use partial clones for air-gapped environments, offline developer workflows, or analytics pipelines that scan full historical file contents (git log -S / secret scanners), where a full clone is faster overall.",
      "relatedTerms": [
        {
          "label": "Shallow Clones (--depth) & CI Optimization",
          "href": "#git-085",
          "relation": "Prerequisite"
        },
        {
          "label": "Sparse-Checkout (Cone Mode) & Sparse Index",
          "href": "#git-087",
          "relation": "Next"
        },
        {
          "label": "Lazy Image Pulling (eStargz & AWS SOCI)",
          "href": "docker.html#docker-089",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 87,
      "id": "git-087",
      "term": "Sparse-Checkout (Cone Mode) & Sparse Index for Massive Monorepos",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Partial clones avoid downloading historical blobs you never touch, while sparse-checkout avoids materializing directories at HEAD that belong to other teams. By combining --filter=blob:none with cone-mode sparse-checkout and a sparse index, an engineer in a 500,000-file monorepo only downloads, materializes, and stats the few thousand files inside their own service and shared libraries.",
      "underTheHood": "In cone mode (--cone), .git/info/sparse-checkout restricts rules to whole directory prefixes rather than arbitrary .gitignore-style wildcards, allowing Git to check path inclusion in O(1) hash-table lookups instead of O(N*M) regex matching against every file in the tree. Enabling --sparse-index upgrades .git/index to store collapsed directory tree entries (sparse directory entries with mode 040000) for out-of-cone directories instead of expanding hundreds of thousands of individual file entries with SKIP_WORKTREE bits set. As a result, git status, git add, and git commit scale linearly with the size of the engineer's cone rather than the entire monorepo.",
      "exampleLabel": "Git CLI",
      "example": "# Clone a massive monorepo with no blobs and no working tree populated yet\ngit clone --filter=blob:none --no-checkout https://github.com/org/monorepo.git\ncd monorepo\n\n# Enable cone mode and sparse-index for O(cone) git status performance\ngit sparse-checkout init --cone --sparse-index\n\n# Materialize only the billing service and shared protobuf definitions\ngit sparse-checkout set services/billing libs/proto-common\ngit checkout main\n\n# Add another directory to your active cone later without re-cloning\ngit sparse-checkout add services/ledger\ngit sparse-checkout list",
      "productionUseCase": "Hyperscale monorepo teams (such as Microsoft, GitHub, and Uber-scale codebases) pair partial clones with cone-mode sparse-checkout and sparse-index so git status drops from 15+ seconds to under 200 milliseconds and developer laptops avoid exhausting SSD space with unrelated teams' code.",
      "pitfalls": [
        "Using non-cone mode (--no-cone) with complex glob patterns disables the sparse-index optimization and forces Git to expand the entire repository's index entries, regressing git status latency back to full-repo scale.",
        "Older third-party Git GUIs, linters, or IDE plugins that read .git/index directly without understanding sparse directory entries can fail or trigger an index expansion unless updated to Git 2.37+.",
        "Forgetting to include root build manifests or shared internal packages in the cone causes local compilers and test runners to fail with missing-dependency errors until those directories are added via git sparse-checkout add."
      ],
      "whenToUse": "Use cone-mode sparse-checkout with --sparse-index in monorepos containing tens of thousands of files where individual engineers only build and edit a bounded subset of top-level services or packages.",
      "whenNotToUse": "Do not add sparse-checkout complexity to small or medium repositories (<10,000 files) where full checkouts take seconds and global cross-repo refactoring or grep is performed frequently.",
      "relatedTerms": [
        {
          "label": "Partial Clones (--filter=blob:none)",
          "href": "#git-086",
          "relation": "Prerequisite"
        },
        {
          "label": "Filesystem Watchers (builtin FSMonitor)",
          "href": "#git-088",
          "relation": "Next"
        },
        {
          "label": "Modular Monolith Architecture in Node.js",
          "href": "nodejs-patterns.html#nodejs-patterns-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 88,
      "id": "git-088",
      "term": "Filesystem Watchers (builtin FSMonitor) & Untracked Cache Acceleration",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Every time you run git status or git diff, Git traditionally calls lstat() on every tracked file and scans every directory in your working tree to discover modifications and untracked files. On large repositories—especially on macOS and Windows where filesystem syscalls are expensive—builtin FSMonitor eliminates that full-tree scan by running a lightweight OS watcher daemon that tells Git the exact handful of files touched since the last command.",
      "underTheHood": "When core.fsmonitor=true is enabled, Git automatically spawns a per-repository background daemon (git fsmonitor--daemon) that subscribes to OS-native filesystem event streams (FSEvents on macOS, ReadDirectoryChangesW on Windows, inotify on Linux) and listens over an IPC socket inside .git. Git records a monotonically advancing FSMonitor token and dirty-path bitmap in the FSMN index extension inside .git/index; on the next git status, Git queries the daemon for paths modified since that token and only stats those specific paths. Pairing FSMonitor with core.untrackedCache=true stores directory mtimes in the UNTR index extension so Git skips readdir() calls on unchanged directories as well.",
      "exampleLabel": "Git Config",
      "example": "# Enable Git's built-in cross-platform FSMonitor daemon (Git 2.37+)\ngit config core.fsmonitor true\n\n# Enable untracked cache and test whether the filesystem supports mtime tracking\ngit config core.untrackedCache true\ngit update-index --test-untracked-cache\n\n# Check daemon status and force-start or stop it during diagnostics\ngit fsmonitor--daemon status\ngit fsmonitor--daemon stop\n\n# Benchmark git status latency with trace2 performance telemetry\nGIT_TRACE2_PERF=1 git status --short",
      "productionUseCase": "Developer productivity teams supporting thousands of macOS and Windows laptops on large monorepos enable core.fsmonitor and core.untrackedCache globally (or via Scalar) to cut git status, git diff, and IDE source-control refresh times from multiple seconds to under 50 milliseconds.",
      "pitfalls": [
        "Enabling core.fsmonitor on network-mounted filesystems (NFS, SMB, WSL cross-OS mounts like /mnt/c) fails or misses change events because OS filesystem watchers do not reliably propagate remote filesystem mutations.",
        "Leaving hundreds of idle repositories with running fsmonitor daemons can consume OS inotify watch limits on Linux (fs.inotify.max_user_watches) or hold open directory handles that block folder deletion on Windows.",
        "Using core.untrackedCache=true on filesystems with coarse or unreliable directory mtimes can hide newly created untracked files unless validated with git update-index --test-untracked-cache."
      ],
      "whenToUse": "Use builtin FSMonitor and untracked cache on local SSD working trees with more than 10,000 files, especially on macOS and Windows workstations where stat() syscalls dominate Git latency.",
      "whenNotToUse": "Do not enable FSMonitor on network drives (NFS/SMB), ephemeral single-run CI containers (where the daemon has no warm cache to reuse), or small repos where git status already runs in under 20 ms.",
      "relatedTerms": [
        {
          "label": "The Binary Staging Index Format (.git/index)",
          "href": "#git-067",
          "relation": "Prerequisite"
        },
        {
          "label": "Background Maintenance & Scalar CLI",
          "href": "#git-089",
          "relation": "Next"
        },
        {
          "label": "Sparse-Checkout & Sparse Index",
          "href": "#git-087",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 89,
      "id": "git-089",
      "term": "Background Maintenance & Scalar CLI for Multi-Gigabyte Repositories",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "In large active repositories, letting loose objects, fragmented packfiles, and stale commit-graphs pile up until an interactive git gc freezes your terminal for three minutes destroys developer flow. git maintenance moves housecleaning into scheduled, non-blocking background jobs, while Scalar (bundled with Git 2.38+) is a batteries-included wrapper that automatically configures partial clones, sparse-checkout, FSMonitor, and background maintenance in one command.",
      "underTheHood": "git maintenance start registers OS-native scheduled tasks (launchd on macOS, systemd timers/cron on Linux, Task Scheduler on Windows) that run incremental tasks at three cadences: hourly prefetch (fetching remote objects into refs/prefetch/* without disturbing local remote-tracking branches) and commit-graph updates, daily loose-objects cleanup and incremental-repack using Multi-Pack Indexes (MIDX) without rewriting giant base packs, and weekly pack-refs consolidation. scalar clone and scalar register apply a curated set of high-scale config flags (core.fsmonitor, core.untrackedCache, index.sparse, index.threads, fetch.writeCommitGraph, feature.manyFiles) and enroll the repository in background maintenance automatically.",
      "exampleLabel": "Git CLI",
      "example": "# Clone a multi-gigabyte monorepo using Scalar with all scale optimizations enabled\nscalar clone https://github.com/org/monorepo.git\n\n# Or enroll an existing local repository into Scalar's config and maintenance schedule\ncd existing-monorepo\nscalar register\n\n# Inspect all repositories registered for scheduled background maintenance\ngit config --global --get-all maintenance.repo\n\n# Manually trigger a single maintenance task and verify Scalar diagnostics\ngit maintenance run --task=commit-graph\ngit maintenance run --task=incremental-repack\nscalar diagnose",
      "productionUseCase": "Platform engineering teams managing multi-gigabyte monorepos distribute Scalar as the standard onboarding command so developers get instant morning git fetch (via hourly refs/prefetch/* warming) and never experience blocking foreground git gc pauses mid-rebase.",
      "pitfalls": [
        "Deleting a repository folder without running scalar unregister or git maintenance unregister leaves dangling paths in ~/.gitconfig maintenance.repo, causing noisy background scheduler failures.",
        "Background prefetch jobs require non-interactive credentials (SSH agent or credential manager); if a developer's SSO token expires or requires a YubiKey touch, hourly background fetches will either fail silently or spam authentication prompts.",
        "Running scalar clone defaults to cone-mode sparse-checkout with only top-level root files materialized, which confuses developers who expect their entire repo tree to appear until they run git sparse-checkout set."
      ],
      "whenToUse": "Use Scalar and git maintenance start on developer workstations working with multi-gigabyte or high-commit-velocity repositories where foreground gc, slow fetches, and cold commit-graphs hurt productivity.",
      "whenNotToUse": "Do not register ephemeral CI checkouts or short-lived sandbox clones with git maintenance start, because persistent OS schedulers have no benefit on containers destroyed after a single job.",
      "relatedTerms": [
        {
          "label": "Garbage Collection & Prune Grace Periods (git gc)",
          "href": "#git-074",
          "relation": "Prerequisite"
        },
        {
          "label": "Reachability Graph Acceleration (commit-graph & MIDX)",
          "href": "#git-070",
          "relation": "Prerequisite"
        },
        {
          "label": "Filesystem Watchers (builtin FSMonitor)",
          "href": "#git-088",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 90,
      "id": "git-090",
      "term": "Cryptographic Commit & Tag Signing (SSH Keys, GPG & Sigstore Gitsign)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Git's author and committer name/email fields are completely unverified plain text—anyone can commit as Linus Torvalds with a single flag. Cryptographic signing embeds a verifiable digital signature inside the commit or annotated tag object itself using your SSH key, GPG key, or short-lived OIDC Sigstore certificate (Gitsign), proving that the holder of that identity actually authorized the exact commit tree and ancestry.",
      "underTheHood": "When signing a commit (git commit -S), Git constructs the raw commit payload (tree SHA, parent SHAs, author, committer, and message), invokes the configured signer (gpg, ssh-keygen -Y sign -n git, or gitsign), and embeds the ASCII-armored signature block inside a gpgsig header directly in the commit object before hashing the final commit SHA. Because the signature covers the tree hash and parent hashes, tampering with any file or rebasing the commit invalidates the signature. SSH signing (Git 2.34+, gpg.format=ssh) reuses Ed25519 or hardware-backed FIDO2/sk-ssh keys without GPG keyring complexity, while Sigstore Gitsign mints ephemeral X.509 certificates via Fulcio OIDC login and logs the signature in the Rekor transparency log for keyless, auditable provenance.",
      "exampleLabel": "Git Config",
      "example": "# Configure native SSH commit and tag signing (simplest modern setup)\ngit config --global gpg.format ssh\ngit config --global user.signingkey ~/.ssh/id_ed25519.pub\ngit config --global commit.gpgsign true\ngit config --global tag.gpgsign true\n\n# Create a signed commit and a signed annotated release tag\ngit commit -S -m \"feat(auth): enforce mTLS on internal RPCs\"\ngit tag -s v2.4.0 -m \"Release v2.4.0\"\n\n# Inspect the embedded gpgsig header inside the raw commit object\ngit cat-file -p HEAD",
      "productionUseCase": "Regulated fintech, defense, and open-source supply-chain teams mandate hardware-backed SSH (YubiKey FIDO2) or Gitsign OIDC commit and release-tag signing to satisfy SOC 2, FedRAMP, and SLSA provenance requirements, ensuring compromised CI runners or spoofed author emails cannot inject unsigned commits into release branches.",
      "pitfalls": [
        "Signing commits locally without enabling branch protection to require verified signatures gives only theater: an attacker can still push unsigned commits or spoofed author metadata directly to the remote.",
        "Rebasing, cherry-picking, or squashing signed commits on a hosting UI strips the original author's cryptographic signature (replacing it with the platform's web-flow key or leaving it unsigned), which can break strict signature-chain audits.",
        "Losing or revoking a long-lived GPG/SSH signing key without a timestamped revocation or transparency log (like Rekor) makes historical commit verification ambiguous years later."
      ],
      "whenToUse": "Use SSH signing (preferably hardware-backed FIDO2/YubiKey) or Sigstore Gitsign for all production repositories, release tags, and infrastructure-as-code repos where commit authorship non-repudiation is required.",
      "whenNotToUse": "Avoid deploying legacy GPG keyservers and manual web-of-trust management for new engineering teams when native SSH signing or keyless OIDC Gitsign provides stronger usability and lower key-rotation overhead.",
      "relatedTerms": [
        {
          "label": "Verifying Signatures Locally & in CI (allowedSignersFile)",
          "href": "#git-091",
          "relation": "Next"
        },
        {
          "label": "Lightweight Tags vs. Annotated Release Tags",
          "href": "#git-033",
          "relation": "Prerequisite"
        },
        {
          "label": "SLSA Build Provenance & Cosign Image Signing",
          "href": "docker.html#docker-086",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 91,
      "id": "git-091",
      "term": "Verifying Signatures Locally & in CI (allowedSignersFile & verify-commit)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Signing commits is only half the security loop—a signature means nothing unless downstream engineers, release pipelines, and deployment gates cryptographically verify it against a trusted list of identities before building or deploying artifacts. Git verifies SSH signatures using an allowedSignersFile (analogous to authorized_keys) and exposes exit-code-safe plumbing commands like git verify-commit and git verify-tag for CI automation.",
      "underTheHood": "When running git verify-commit <rev>, git verify-tag <tag>, or git log --show-signature, Git extracts the embedded gpgsig header (or tag signature block) and passes the canonical payload to ssh-keygen -Y verify (for SSH) or gpg --verify (for OpenPGP). For SSH signatures, Git consults gpg.ssh.allowedSignersFile, which maps principal emails to trusted public keys, optional namespaces=\"git\", and valid-after/valid-before timestamps so rotated keys remain valid for historical commits without authorizing new ones. A companion gpg.ssh.revocationFile lists compromised public keys that must always fail verification, and git log --format=\"%H %G? %GS\" emits machine-readable trust status codes (G good, B bad, U untrusted, E cannot check, N none).",
      "exampleLabel": "Git CLI",
      "example": "# Create an allowedSignersFile mapping verified principals to SSH public keys\ncat <<'EOF' > .gitsigners\nalice@corp.io namespaces=\"git\",valid-before=\"20270101\" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...\nrelease-bot@corp.io namespaces=\"git\" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAJ...\nEOF\n\n# Point Git to the trusted signers and revocation files\ngit config gpg.ssh.allowedSignersFile .gitsigners\ngit config gpg.ssh.revocationFile .gitrevoked\n\n# Fail a CI release pipeline immediately if the target tag or commit is unverified\ngit verify-tag --raw v2.4.0\ngit verify-commit HEAD\n\n# Audit signature status codes across a release range (G=Good, B=Bad, N=None)\ngit log --format=\"%h %G? %GS %s\" v2.3.0..v2.4.0",
      "productionUseCase": "Production CD pipelines run git verify-tag against a pinned, out-of-band allowedSignersFile before triggering Terraform applies or signing container images with Cosign, preventing compromised CI webhook triggers or unauthorized tag pushes from shipping unapproved code to production.",
      "pitfalls": [
        "Storing the allowedSignersFile inside the same branch being verified allows an attacker with push access to add their own public key in the same commit; always load the trusted signers file from a protected external source or pinned commit.",
        "Omitting namespaces=\"git\" in allowedSignersFile entries permits a signature generated for a different SSH namespace to be replayed or confuses key-scope auditing across tools.",
        "Checking only git log --show-signature visually in CI without asserting exit codes from git verify-commit/verify-tag or parsing %G? allows U (good signature, unknown validity) or N (unsigned) commits to slip past gates."
      ],
      "whenToUse": "Use git verify-commit, git verify-tag, and a centrally managed allowedSignersFile in release pipelines, GitOps controllers (Argo CD/Flux), and pre-deploy verification gates.",
      "whenNotToUse": "Do not manually maintain per-developer allowedSignersFile lists in dozens of repos by hand; automate distribution from your identity provider or adopt keyless OIDC verification with Sigstore Gitsign.",
      "relatedTerms": [
        {
          "label": "Cryptographic Commit & Tag Signing",
          "href": "#git-090",
          "relation": "Prerequisite"
        },
        {
          "label": "Server-Side Hooks & Push Policy Gates",
          "href": "#git-092",
          "relation": "Next"
        },
        {
          "label": "Admission Controllers & Policy-as-Code Gates",
          "href": "docker.html#docker-099",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 92,
      "id": "git-092",
      "term": "Server-Side Hooks (pre-receive, update, post-receive) & Push Policy Gates",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Client-side hooks like pre-commit are helpful developer guardrails, but anyone can skip them with --no-verify. Server-side hooks run inside the bare repository on the Git server during git-receive-pack, making them an unbypassable enforcement boundary for security policies, commit metadata rules, branch naming, and post-push CI triggers.",
      "underTheHood": "When a client pushes, git-receive-pack unpacks incoming objects into a temporary quarantine directory (.git/objects/incoming-XXXXXX) so rejected pushes never pollute the main object store. It then invokes pre-receive once per push, streaming one line per ref update to stdin as <old-oid> <new-oid> <refname> (using 40/64 zeros for ref creation or deletion); a non-zero exit rejects the entire atomic push. Next, update runs once per individual ref with (<refname>, <old-oid>, <new-oid>) as arguments, allowing granular per-branch accept/reject decisions. After refs are updated and quarantined objects are migrated, post-receive receives the accepted ref tuples on stdin for asynchronous notifications without blocking ref updates.",
      "exampleLabel": "Plumbing",
      "example": "#!/usr/bin/env bash\n# .git/hooks/pre-receive: reject force-pushes to main and oversized blobs (>10 MB)\nset -euo pipefail\nZERO=\"0000000000000000000000000000000000000000\"\n\nwhile read -r old_oid new_oid ref_name; do\n  # Block deletion or non-fast-forward force-push on refs/heads/main\n  if [[ \"$ref_name\" == \"refs/heads/main\" ]]; then\n    if [[ \"$new_oid\" == \"$ZERO\" ]] || ! git merge-base --is-ancestor \"$old_oid\" \"$new_oid\"; then\n      echo \"ERROR: Non-fast-forward push or deletion of main is forbidden.\" >&2\n      exit 1\n    fi\n  fi\n  # Reject any newly introduced blob larger than 10 MB\n  if [[ \"$new_oid\" != \"$ZERO\" ]]; then\n    git rev-list --objects \"${old_oid}..${new_oid}\" | \\\n      git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' | \\\n      awk '$1==\"blob\" && $2>10485760 {print \"ERROR: Blob >10MB: \" $3 > \"/dev/stderr\"; exit 1}'\n  fi\ndone",
      "productionUseCase": "Self-hosted GitHub Enterprise Server, GitLab Self-Managed, and Gitea/Gerrit deployments run pre-receive hooks to enforce organization-wide invariants—such as blocking raw secrets, forbidding binaries over 10 MB outside LFS, and verifying JIRA/issue trailers or signed commits—before a single ref moves.",
      "pitfalls": [
        "Scanning the entire repository tree instead of only the newly introduced commit range (git rev-list --objects <new> --not --all) causes pre-receive hooks to time out on large repos and stall every developer push.",
        "Handling new-branch creation naively with old_oid..new_oid fails because old_oid is all zeros (000000...); always branch on zero OIDs and use --not --all to inspect only genuinely new objects.",
        "Performing slow synchronous network calls (external HTTP APIs or full test suites) inside pre-receive or post-receive blocks the client's git push terminal until the hook exits; offload heavy work to asynchronous queues."
      ],
      "whenToUse": "Use server-side pre-receive and update hooks on self-hosted Git servers when you need non-bypassable, real-time policy enforcement across every push before objects enter the repository.",
      "whenNotToUse": "Do not run expensive linters, unit test suites, or multi-second API scans inside pre-receive hooks; enforce those asynchronously via CI required status checks and merge queues instead.",
      "relatedTerms": [
        {
          "label": "Client-Side Git Hooks (pre-commit, commit-msg)",
          "href": "#git-053",
          "relation": "Prerequisite"
        },
        {
          "label": "Secret Scanning & Pre-Receive Push Protection",
          "href": "#git-093",
          "relation": "Next"
        },
        {
          "label": "Bare Repositories vs. Mirror Clones",
          "href": "#git-078",
          "relation": "Related"
        }
      ]
    },
    {
      "index": 93,
      "id": "git-093",
      "term": "Secret Scanning, Pre-Receive Push Protection & Credential Helper Security",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Once a secret hits a remote Git repository, automated bots scrape public repos in seconds and internal clones replicate it across dozens of laptops. Secret defense requires three concentric layers: local pre-commit scanners to catch mistakes early, server-side push protection to reject pushes containing high-confidence tokens before refs update, and OS-keychain credential helpers so Git itself never stores your own auth tokens in plaintext.",
      "underTheHood": "Pre-receive push protection inspects newly quarantined blobs during git-receive-pack using deterministic provider token prefixes (such as ghp_, AKIA, xoxb-), high-entropy regex heuristics, and structural validators, aborting the push before any object leaves the incoming quarantine directory. Locally, tools like gitleaks or trufflehog scan staged blobs via git diff --cached, while Git's credential subsystem delegates HTTPS authentication to credential.helper backends (osxkeychain, manager/GCM, libsecret) over a stdin/stdout key=value protocol rather than writing plaintext URLs into ~/.git-credentials (the store helper) or embedding tokens in .git/config remote URLs.",
      "exampleLabel": "Git CLI",
      "example": "# Configure secure OS-backed credential storage (never use credential.helper=store)\ngit config --global credential.helper manager\n\n# Audit all git configs to ensure no plaintext tokens are embedded in remote URLs\ngit config --list --show-origin | grep -E \"credential|url|http\"\n\n# Run a local staged-diff secret scan (e.g. inside .git/hooks/pre-commit)\ngitleaks protect --staged --verbose --redact\n\n# Scan full repository history for historical leaks before open-sourcing\ngitleaks detect --source . --report-format json --report-path leaks.json",
      "productionUseCase": "Security engineering teams enable GitHub Push Protection (or GitLab Secret Push Protection) across every organization repository, blocking thousands of accidental AWS key, Stripe secret, and private PEM pushes annually before they ever land in remote history and trigger costly rotation incidents.",
      "pitfalls": [
        "Using git config credential.helper store writes personal access tokens in cleartext to ~/.git-credentials with 0600 permissions, making them trivial to exfiltrate via compromised build scripts or npm postinstall hooks.",
        "Embedding tokens directly in remote URLs (https://x-access-token:TOKEN@github.com/...) persists the credential inside .git/config and leaks it into CI logs, shell history, and error stack traces.",
        "Relying solely on local pre-commit secret scanners fails whenever engineers pass --no-verify, commit from the web UI, or forget to install hooks on a new machine; server-side push protection is mandatory."
      ],
      "whenToUse": "Enable server-side push protection on every production repository, pair it with local pre-commit scanning for fast feedback, and use short-lived OIDC/SSO or OS-keychain credential helpers exclusively.",
      "whenNotToUse": "Never rely on .gitignore alone or post-merge alerting as your primary secret defense; prevention at push time is orders of magnitude cheaper than post-leak rotation and git-filter-repo cleanup.",
      "relatedTerms": [
        {
          "label": "Server-Side Hooks & Push Policy Gates",
          "href": "#git-092",
          "relation": "Prerequisite"
        },
        {
          "label": "Purging Secrets & Bloated Files (git-filter-repo)",
          "href": "#git-084",
          "relation": "Related"
        },
        {
          "label": "Leak-Free Build Credentials with BuildKit Secrets",
          "href": "docker.html#docker-052",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 94,
      "id": "git-094",
      "term": "Branch Protection Rulesets, Required Status Checks & CODEOWNERS",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "At team and enterprise scale, repository governance cannot depend on tribal memory or polite Slack reminders. Branch protection rulesets codify enforceable invariants on protected refs (no direct pushes, no force-pushes, required CI checks, signed commits, linear history), while CODEOWNERS automatically routes changes in sensitive directories to the exact domain teams authorized to approve them.",
      "underTheHood": "Modern Git hosting platforms evaluate layered rulesets at push and merge time inside the server-side ref-update pipeline, matching target ref patterns (refs/heads/main, refs/tags/v*) and aggregating constraints across organization-wide and repo-level rules without allowing lower scopes to weaken higher ones. When a pull request touches files matching paths in .github/CODEOWNERS (evaluated bottom-up, last matching pattern wins, similar to .gitignore), the platform resolves team memberships and blocks merge until at least one member of every matched owner group submits an approval on the latest commit SHA (dismissing stale approvals on new pushes) and all required CI status contexts report success against the merge-base or merge queue commit.",
      "exampleLabel": "Git Config",
      "example": "# .github/CODEOWNERS — last matching pattern wins for each file path\n# Default fallback owner for unowned paths\n*                               @org/platform-engineering\n\n# Security-sensitive paths require explicit Security + Infra sign-off\n/.github/workflows/             @org/secops @org/devprod\n/terraform/prod/                @org/sre-oncall @org/secops\n/migrations/                    @org/dba-reviewers\n\n# Service-scoped ownership inside a monorepo\n/services/payments/             @org/payments-team\n/services/auth/                 @org/identity-team\n\n# Protect CODEOWNERS itself so teams cannot silently remove reviewers\n/.github/CODEOWNERS             @org/secops @org/engineering-leads",
      "productionUseCase": "A SOC 2 Type II audited SaaS company enforces organization-wide rulesets requiring two-person review, CODEOWNERS approval on production Terraform and database migrations, green CI checks via a merge queue, and immutable v* release tags, generating an automatic compliance audit trail for every production change.",
      "pitfalls": [
        "Leaving repository admins exempt from branch protection (without break-glass auditing) allows emergency hotfixes to bypass CI and review silently, violating segregation-of-duties compliance controls.",
        "Configuring required status checks on path-filtered CI workflows causes PRs that do not trigger that workflow to hang forever in 'Expected — Waiting for status to be reported' unless a lightweight aggregator job always reports success.",
        "Assigning individual engineers instead of GitHub/GitLab teams in CODEOWNERS creates single points of failure during vacations or offboarding and breaks silently when usernames change."
      ],
      "whenToUse": "Use layered rulesets, required status checks, and team-based CODEOWNERS on every production branch and release tag pattern to enforce security, code quality, and compliance automatically.",
      "whenNotToUse": "Do not over-constrain experimental prototype repos or personal sandboxes with heavy multi-team CODEOWNERS gates that slow down early exploration without protecting production assets.",
      "relatedTerms": [
        {
          "label": "Merge Queues & Keeping Main Always Green",
          "href": "#git-058",
          "relation": "Prerequisite"
        },
        {
          "label": "Server-Side Hooks & Push Policy Gates",
          "href": "#git-092",
          "relation": "Related"
        },
        {
          "label": "Zero-Downtime Deployments & Feature Flags",
          "href": "system-design.html#system-design-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 95,
      "id": "git-095",
      "term": "Transfer & Fetch Corruption Guards (transfer.fsckObjects)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "By default, Git trusts incoming packfiles during fetch and push for raw speed, checking only basic zlib/SHA integrity rather than validating every object's internal syntax and security invariants. Enabling transfer.fsckObjects turns every clone, fetch, and push into a strict cryptographic and structural firewall that rejects malformed commits, crafted .gitmodules exploits, and silent bit-rot before they ever enter your object database.",
      "underTheHood": "Setting transfer.fsckObjects=true activates both fetch.fsckObjects and receive.fsckObjects, instructing git-index-pack and git-unpack-objects to run full fsck semantic verification on every incoming blob, tree, commit, and tag before moving the packfile out of quarantine. This catches malformed tree sorting, duplicate entries, invalid mode bits, bad author timestamps, and historical path-traversal CVEs (such as malicious .git or .gitmodules entries targeting Windows/macOS filesystems). Because some legacy repositories contain harmless historical quirks (like zero-padded file modes from 2006), Git supports fine-grained fsck.<msg-id>=warn|ignore overrides (e.g., receive.fsck.zeroPaddedFilemode=warn) so strict validation stays enabled without blocking legacy imports.",
      "exampleLabel": "Git Config",
      "example": "# Enable strict object validation on all fetches, clones, and pushes\ngit config --global transfer.fsckObjects true\ngit config --global fetch.fsckObjects true\ngit config --global receive.fsckObjects true\n\n# On a Git server hosting legacy repos, downgrade specific harmless historic quirks\ngit config receive.fsck.zeroPaddedFilemode warn\ngit config receive.fsck.missingSpaceBeforeEmail warn\n\n# Run an explicit full-connectivity and object integrity audit locally\ngit fsck --full --strict --connectivity-only\n\n# Verify packfile checksums across the entire object database\ngit verify-pack -v .git/objects/pack/*.idx | tail -n 5",
      "productionUseCase": "Enterprise Git hosting fleets and security-hardened CI runners enable transfer.fsckObjects=true universally so that a corrupted disk write on a developer's laptop or a maliciously crafted third-party submodule repository is rejected at the network boundary before it can poison shared mirrors or exploit client checkouts.",
      "pitfalls": [
        "Enabling receive.fsckObjects=true on a server receiving mirrored legacy open-source repositories without configuring known-quirk overrides (like zeroPaddedFilemode) can unexpectedly reject legitimate upstream syncs.",
        "transfer.fsckObjects adds measurable CPU overhead during massive initial clones or multi-gigabyte packfile pushes because every object header and tree entry is parsed and validated during index-pack.",
        "Forgetting that fetch.fsckObjects does not retroactively audit objects already stored on disk; schedule periodic git fsck --full on server replicas to catch silent storage bit-rot."
      ],
      "whenToUse": "Enable transfer.fsckObjects=true on all Git servers, CI build runners, and developer machines cloning untrusted or third-party repositories to guarantee structural and security integrity.",
      "whenNotToUse": "Only selectively downgrade specific historic fsck message IDs (never disable fsckObjects entirely) when mirroring ancient repositories with known non-security formatting defects.",
      "relatedTerms": [
        {
          "label": "Dangling vs. Unreachable Objects & git fsck",
          "href": "#git-073",
          "relation": "Prerequisite"
        },
        {
          "label": "Diagnosing & Repairing Corrupted Repositories",
          "href": "#git-080",
          "relation": "Related"
        },
        {
          "label": "Cryptographic Hardening & TLS Configs in Go",
          "href": "golang.html#golang-098",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 96,
      "id": "git-096",
      "term": "Monorepo vs. Polyrepo Architecture & Git Tooling Boundaries",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Choosing between a monorepo and polyrepo is not a Git syntax preference—it is an organizational coupling and tooling investment decision. A monorepo gives you atomic cross-service refactors, single-version dependency discipline, and unified discovery, but shifts complexity onto Git scaling (partial clones, sparse-checkout, merge queues) and hermetic build systems (Bazel, Buck2, Turborepo); a polyrepo keeps Git effortless and isolates blast radius, but shifts complexity onto versioned contracts, dependency bump PRs, and cross-repo coordination.",
      "underTheHood": "Git's core data model assumes a single repository-wide commit DAG, a single flat staging index, and ref-level (not directory-level) access control. In a monorepo, commit velocity creates contention on refs/heads/main (requiring merge queues and speculative batch testing), working-tree size stresses stat() syscalls (requiring FSMonitor and sparse-index), and CI must compute affected dependency graphs rather than running all tests on every commit. In a polyrepo, each repository stays small enough for vanilla Git and granular per-repo RBAC, but atomic changes spanning a shared library and 20 consumers degrade into multi-step expand-and-contract releases tracked across separate commit graphs.",
      "exampleLabel": "Git CLI",
      "example": "# Compute changed top-level packages since merge-base for monorepo CI routing\nBASE=$(git merge-base origin/main HEAD)\ngit diff --name-only \"$BASE\"...HEAD | awk -F/ '$1==\"services\" {print $1\"/\"$2}' | sort -u\n\n# Audit monorepo object growth and largest paths driving clone overhead\ngit count-objects -vH\ngit rev-list --objects --all | git cat-file --batch-check='%(objectsize:disk) %(rest)' | \\\n  sort -rn | head -n 10\n\n# Enforce directory ownership and partial-clone defaults for monorepo contributors\ngit config core.fsmonitor true\ngit config fetch.writeCommitGraph true",
      "productionUseCase": "A 150-engineer fintech scales smoothly in a single monorepo for its core Go/TypeScript backend services using Bazel remote caching, GitHub Merge Queue, CODEOWNERS, and blobless sparse clones, while keeping its PCI-scoped cardholder environment and open-source SDKs in separate polyrepos to satisfy strict network and RBAC isolation.",
      "pitfalls": [
        "Adopting a monorepo without investing in affected-target CI caching and a merge queue turns main into a permanent bottleneck where unrelated teams break each other's builds and wait hours to merge.",
        "Attempting to enforce strict read-access confidentiality inside a single Git monorepo fails because Git's object database and packfiles do not support per-directory read ACLs.",
        "Over-fragmenting a small startup into 40 polyrepos creates 'distributed monolith' drag where a simple schema change requires opening, reviewing, and coordinating five sequential pull requests."
      ],
      "whenToUse": "Choose a monorepo when teams share libraries, schemas, and deployment infrastructure closely and you can invest in build caching, sparse-checkout, and merge queues; choose polyrepo when strict read-ACL isolation, independent open-source licensing, or autonomous release lifecycles dominate.",
      "whenNotToUse": "Do not migrate to a monorepo solely to fix poor API boundaries (it creates a tightly coupled big ball of mud), and do not split into polyrepos merely because git status feels slow before trying partial clones and FSMonitor.",
      "relatedTerms": [
        {
          "label": "Sparse-Checkout & Sparse Index for Monorepos",
          "href": "#git-087",
          "relation": "Prerequisite"
        },
        {
          "label": "Merge Queues & Keeping Main Always Green",
          "href": "#git-058",
          "relation": "Related"
        },
        {
          "label": "Modular Monolith Architecture in Node.js",
          "href": "nodejs-patterns.html#nodejs-patterns-060",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 97,
      "id": "git-097",
      "term": "Managing Database Migrations, Lockfiles & Generated Code in Git",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Not every file in a repository behaves like hand-written source code. Lockfiles (go.sum, package-lock.json), database migration scripts, and generated stubs (Protobuf/OpenAPI) create high-frequency merge conflicts, noisy diffs, and subtle runtime drift if teams do not establish explicit Git hygiene rules—combining deterministic generators, timestamped migration naming, .gitattributes diff/linguist markers, and CI drift checks.",
      "underTheHood": "Git's default three-way text merge algorithm treats lockfiles and generated code as ordinary line-based text, which routinely produces syntactically valid files with broken integrity hashes or colliding sequential migration numbers (0042_add_users.sql vs. 0042_add_orders.sql). Configuring .gitattributes with linguist-generated=true collapses generated diffs in code review UIs, while custom merge drivers (merge=ours or a tool-specific regenerator) prevent broken manual conflict edits. For database migrations, replacing sequential integers with UTC timestamps (YYYYMMDDHHMMSS_desc.sql) eliminates filename collisions across parallel branches, and CI drift verification runs the generator (e.g., buf generate or go mod tidy) and fails if git diff --exit-code reports uncommitted differences.",
      "exampleLabel": "Git Config",
      "example": "# .gitattributes — keep code reviews clean and prevent bogus lockfile diffs\npackage-lock.json       linguist-generated=true -diff\npnpm-lock.yaml          linguist-generated=true -diff\ngo.sum                  linguist-generated=true\n**/gen/**/*.pb.go       linguist-generated=true\n\n# CI drift-detection step: fail PR if generated code or lockfiles are stale\n# (run inside CI after regenerating protobufs and tidying modules)\ngo mod tidy\nbuf generate\ngit diff --exit-code -- go.mod go.sum gen/ || \\\n  (echo \"ERROR: Generated artifacts or lockfiles are out of sync.\" >&2; exit 1)",
      "productionUseCase": "A backend platform team stops weekly production migration collisions and broken go.sum merges by switching all SQL migrations to UTC-timestamped filenames, checking deterministic Protobuf stubs into Git with linguist-generated=true, and gating every PR on a CI git diff --exit-code drift check.",
      "pitfalls": [
        "Manually editing conflict markers inside package-lock.json or go.sum frequently corrupts cryptographic checksums or dependency trees; always resolve by checking out one side and re-running the package manager to regenerate cleanly.",
        "Using sequential integer prefixes (001, 002) for database migrations causes two concurrent PRs to both merge cleanly or collide on the same sequence number, breaking production migration runners.",
        "Committing non-deterministic generated code (embedding build timestamps or absolute file paths) triggers endless spurious diffs and breaks reproducible builds across developer machines."
      ],
      "whenToUse": "Commit lockfiles always for reproducible builds, commit timestamped immutable database migrations always, and commit generated code when consumers need zero-toolchain builds (guarded by CI drift checks).",
      "whenNotToUse": "Never commit compiled binaries, node_modules, or non-deterministic build artifacts; if all consumers share a fast hermetic build tool (like Bazel or Nix), generate code at build time instead of committing it to Git.",
      "relatedTerms": [
        {
          "label": "Custom Merge Drivers & Diff Textconv Filters",
          "href": "#git-077",
          "relation": "Prerequisite"
        },
        {
          "label": "Cross-Platform Line Endings & .gitattributes",
          "href": "#git-019",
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
      "index": 98,
      "id": "git-098",
      "term": "High-Availability Git Hosting, Geo-Mirrors & CI Cache Mirrors",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "At global scale, a single central Git server becomes both a latency bottleneck for distant continents and a single point of failure that halts every CI pipeline and production deployment during an outage. High-availability Git hosting combines replicated storage clusters (such as GitHub Spokes or GitLab Gitaly Cluster) with regional read-only geo-mirrors and local CI reference cache mirrors so thousands of build runners fetch locally in milliseconds while writes route cleanly to the primary.",
      "underTheHood": "Because Git repositories are collections of immutable content-addressed objects plus mutable refs, HA Git platforms replicate packfiles and coordinate ref updates through a consensus or three-phase voting transaction (e.g., GitHub Spokes/DGit or GitLab Praefect with Raft/SQL metadata) to prevent split-brain ref divergence. Read-only geo-mirrors synchronize continuously via git fetch --mirror or push-triggered replication, serving read-heavy git-upload-pack traffic locally while proxying git-receive-pack pushes back to the primary region. Inside CI fleets, local bare mirror caches serve as --reference-if-able object alternates or local fetch origins, slashing WAN egress and Git server CPU pack-generation load by over 90%.",
      "exampleLabel": "Git CLI",
      "example": "# Maintain a local bare CI cache mirror updated on a tight cron/webhook loop\ngit clone --mirror https://git.corp.internal/org/monorepo.git /cache/monorepo.git\ngit -C /cache/monorepo.git remote update --prune\n\n# CI job clones using the local cache mirror as a dissociated object reference\ngit clone --reference-if-able /cache/monorepo.git --dissociate \\\n  https://git.corp.internal/org/monorepo.git workspace\n\n# Developer config: fetch from nearby regional geo-mirror, push directly to primary\ngit remote set-url origin https://eu-mirror.git.corp.internal/org/monorepo.git\ngit remote set-url --push origin https://us-primary.git.corp.internal/org/monorepo.git\ngit remote -v",
      "productionUseCase": "A globally distributed engineering organization with 4,000 CI runners in AWS us-east-1 and eu-central-1 deploys regional bare cache mirrors backed by NVMe disks, cutting CI checkout p99 latency from 45 seconds to 1.8 seconds and eliminating GitHub Enterprise API/SSH rate-limit outages during peak merge hours.",
      "pitfalls": [
        "Using git clone --reference without --dissociate creates a fragile .git/objects/info/alternates symlink to the cache mirror; if the cache runs git gc and prunes an object, every dependent working tree immediately becomes corrupted.",
        "Allowing writes to multiple active geo-mirrors without distributed ref locking creates split-brain branch divergence where two regions accept conflicting fast-forward pushes to the same ref.",
        "Failing to serve packfile bitmaps (.bitmap) and commit-graphs on read mirrors shifts massive CPU load onto mirror nodes during thundering-herd CI storms."
      ],
      "whenToUse": "Deploy regional read mirrors and local CI cache mirrors when WAN clone latency exceeds a few seconds, CI egress costs spike, or central Git server CPU saturates during peak build storms.",
      "whenNotToUse": "Do not build custom multi-primary Git replication scripts by hand; rely on proven HA Git storage layers (Gitaly Cluster, GitHub Enterprise HA, Gerrit multi-site) and keep mirrors strictly read-only with push-to-primary routing.",
      "relatedTerms": [
        {
          "label": "Bare Repositories vs. Mirror Clones",
          "href": "#git-078",
          "relation": "Prerequisite"
        },
        {
          "label": "Reachability Bitmaps (.bitmap) for Fast Clones",
          "href": "#git-071",
          "relation": "Related"
        },
        {
          "label": "Registry Pull-Through Caches & Mirrors",
          "href": "docker.html#docker-082",
          "relation": "Cross-Track"
        }
      ]
    },
    {
      "index": 99,
      "id": "git-099",
      "term": "Automating Git Safely in Scripts (Porcelain v2, -z Null Termination & Plumbing)",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "Human-friendly Git porcelain commands (git status, git branch, git log) change formatting across Git versions, respect user aliases/color configs, and break catastrophically on filenames containing spaces, quotes, or newlines. Production automation scripts must use stable plumbing commands (rev-parse, for-each-ref, diff-tree, update-ref) or machine-readable --porcelain=v2 combined with -z NUL-byte delimiters so parsing is 100% deterministic.",
      "underTheHood": "Git separates commands into Porcelain (UI-facing, subject to locale, pager, color.ui, and user config) and Plumbing (machine-facing, backward-compatible contracts). Passing --porcelain=v2 to git status disables user color/status configs and emits structured header lines (# branch.oid, # branch.head, # branch.ab) plus typed file records (1 ordinary, 2 rename, u unmerged). Appending -z replaces newline separators and C-style path quoting with literal NUL (\\0) bytes, which are the only bytes forbidden in POSIX filenames. Scripts should also pass -c core.quotepath=false or --no-pager, avoid parsing git branch output, and use git update-ref --stdin for atomic multi-ref mutations.",
      "exampleLabel": "Plumbing",
      "example": "#!/usr/bin/env bash\n# Safe, config-immune Git automation using porcelain v2, -z, and plumbing\nset -euo pipefail\n\n# 1. Resolve current branch and exact 40-char HEAD SHA safely\nHEAD_SHA=$(git rev-parse --verify HEAD)\nBRANCH=$(git symbolic-ref --quiet --short HEAD || echo \"DETACHED\")\n\n# 2. Read modified/untracked files safely even with spaces or newlines in filenames\nwhile IFS= read -r -d '' entry; do\n  printf 'STATUS_ENTRY: %s\\n' \"$entry\"\ndone < <(git --no-pager status --porcelain=v2 -z --branch)\n\n# 3. Iterate all local branches deterministically without parsing `git branch`\ngit for-each-ref --format='%(refname:short) %(objectname:short) %(committerdate:iso-strict)' refs/heads/",
      "productionUseCase": "Release engineering tools, Bazel/Nx workspace analyzers, and security compliance bots rely exclusively on git status --porcelain=v2 -z, git for-each-ref, and git rev-list plumbing so they never break when developers customize log.decorate, color.ui=always, or commit filenames with Unicode and spaces.",
      "pitfalls": [
        "Parsing human-formatted git branch or git status output with grep/awk breaks silently when a user has color.ui=always, localized Git messages (LC_ALL), or filenames with spaces and C-escaped UTF-8 octal sequences.",
        "Forgetting -- before file paths in scripted git diff or git checkout commands allows a maliciously named file starting with a dash (e.g., --output=...) to be interpreted as a command-line option (argument injection).",
        "Mutating multiple branches with sequential git branch -f calls leaves the repository partially updated if a failure occurs mid-script; batch updates atomically with git update-ref --stdin using start/commit transactions."
      ],
      "whenToUse": "Use plumbing commands (rev-parse, for-each-ref, diff-tree, ls-tree, update-ref) and --porcelain=v2 -z in every CI script, Git hook, release bot, and developer CLI wrapper.",
      "whenNotToUse": "Do not force --porcelain=v2 -z into interactive human terminal aliases where readable colorized output (git status -sb, git log --graph) is the goal.",
      "relatedTerms": [
        {
          "label": "Plumbing vs. Porcelain (cat-file, hash-object)",
          "href": "#git-064",
          "relation": "Prerequisite"
        },
        {
          "label": "How git rev-parse Resolves Refs & SHAs",
          "href": "#git-066",
          "relation": "Prerequisite"
        },
        {
          "label": "Staff-Level Git Incident Recovery War Stories",
          "href": "#git-100",
          "relation": "Next"
        }
      ]
    },
    {
      "index": 100,
      "id": "git-100",
      "term": "Staff-Level Git Incident Recovery & Repository Governance War Stories",
      "tier": 5,
      "difficulty": "Tier 5 · Mastery",
      "mentalModel": "At staff level, Git incidents rarely look like simple merge conflicts—they look like a force-pushed release branch wiping 80 commits right before a deploy, a leaked cloud root key replicated across 200 forks, a 12 GB accidental commit stalling CI across 300 engineers, or a subtle evil-merge backdoor hidden in a conflict resolution. Mastery means combining Git's immutable object-graph forensics (reflog, fsck --lost-found, server audit logs, git log --cc) with calm, non-destructive recovery playbooks and preventive governance.",
      "underTheHood": "Because Git objects are content-addressed and garbage collection retains unreferenced objects for gc.pruneExpire (default 2 weeks locally, often preserved via server-side audit/push event SHAs remotely), almost every 'deleted' branch or overwritten force-push is recoverable as long as you freeze GC, locate the prior OID from reflog, CI build logs, or hosting Push Events API, and atomically restore the ref with git update-ref. For forensic audits of subtle regressions or malicious conflict resolutions ('evil merges'), git log --cc -p and git show --remerge-diff expose lines introduced solely inside a merge commit that existed in neither parent. Post-incident, staff engineers convert every war story into structural guardrails: branch rulesets, push protection, transfer.fsckObjects, signed tags, and merge queues.",
      "exampleLabel": "Plumbing",
      "example": "# Incident Playbook 1: Recover a force-pushed branch using the prior OID from CI/audit logs\n# Fetch the dangling commit directly by SHA (if server allows uploadpack.allowAnySHA1InWant)\ngit fetch origin 7c4e9a1b2d3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b\ngit branch rescue/main-before-force-push FETCH_HEAD\n\n# Incident Playbook 2: Inspect an 'evil merge' that injected code not in either parent\ngit show --remerge-diff <merge-commit-sha>\n\n# Incident Playbook 3: Freeze local GC and recover dangling commits after a destructive reset\ngit config gc.auto 0\ngit fsck --lost-found --dangling\ngit log --oneline --graph --all $(git fsck --no-reflogs | awk '/dangling commit/ {print $3}')",
      "productionUseCase": "During a high-severity production outage triggered by a broken merge commit that silently reverted a security patch, a staff engineer uses git show --remerge-diff to isolate the exact conflict-resolution mistake in 90 seconds, restores service via a clean git revert -m 1, and follows up by enabling merge queues and required CODEOWNERS approvals on that subsystem.",
      "pitfalls": [
        "Panicking and running git gc --prune=now or re-cloning over a broken local repo during an incident permanently destroys the unreachable objects and reflog entries needed to recover lost work.",
        "Treating a secret leak purely as a Git cleanup problem delays credential revocation by precious minutes; always revoke/rotate compromised credentials first, then scrub history with git-filter-repo.",
        "Fixing an incident manually without encoding the guardrail into server-side rulesets, push protection, or CI checks guarantees the same failure mode will recur as the organization grows."
      ],
      "whenToUse": "Apply structured Git forensics (freeze GC, inspect reflog/dangling commits, use --remerge-diff, restore via update-ref) during any repository integrity, history-loss, or supply-chain security incident.",
      "whenNotToUse": "Never experiment with destructive recovery commands (reset --hard, push --force, filter-repo) directly on your only copy of a repository; always clone a backup tarball or mirror first.",
      "relatedTerms": [
        {
          "label": "The Safety Net: Recovering Lost Commits with git reflog",
          "href": "#git-048",
          "relation": "Prerequisite"
        },
        {
          "label": "Diagnosing & Repairing Corrupted Repositories",
          "href": "#git-080",
          "relation": "Prerequisite"
        },
        {
          "label": "Staff-Level Container Hardening & War Stories",
          "href": "docker.html#docker-100",
          "relation": "Cross-Track"
        }
      ]
    }
  ]
};
