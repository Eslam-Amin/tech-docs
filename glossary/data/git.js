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
    }
  ]
};
