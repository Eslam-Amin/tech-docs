window.GLOSSARY_TRACKS = window.GLOSSARY_TRACKS || {};
window.GLOSSARY_TRACKS['golang'] = {
  id: 'golang',
  title: 'Golang',
  shortTitle: 'Go',
  href: 'golang.html',
  tagline: 'Statically typed, compiled concurrency from language primitives to runtime scheduling and distributed services.',
  tiers: [
    {
      id: 'tier-1',
      number: 1,
      level: 'Foundations',
      title: 'Language Foundations & Type System',
      range: '#001–#020',
      summary: 'Master Go syntax, module layout, value-oriented types, slices, maps, explicit error returns, and built-in tooling.',
      prerequisites: 'Basic programming experience in any statically or dynamically typed language.',
      nextStep: 'Move to Tier 2 to understand pointer semantics, implicit interfaces, and goroutine-based concurrency.',
      crossTrack: 'Connects to Git via go.mod semantic versioning and release tagging, and contrasts with Node.js dynamic typing and exception-based control flow.'
    },
    {
      id: 'tier-2',
      number: 2,
      level: 'Core Mechanics',
      title: 'Memory Semantics, Interfaces & Concurrency Primitives',
      range: '#021–#040',
      summary: 'Understand how slices share memory, how interfaces decouple behavior, and how goroutines, channels, sync primitives, and context coordinate concurrent work.',
      prerequisites: 'Tier 1 foundations including structs, methods, slices, and explicit error handling.',
      nextStep: 'Apply these primitives in Tier 3 to build resilient HTTP services, worker pools, and production test suites.',
      crossTrack: 'Connects to System Design via context cancellation propagation and channel-based backpressure, and contrasts with the Node.js single-threaded event loop.'
    },
    {
      id: 'tier-3',
      number: 3,
      level: 'Production Patterns',
      title: 'Idiomatic Production Services & Reliability',
      range: '#041–#060',
      summary: 'Build maintainable production services with structured errors, graceful shutdown, hardened net/http servers, slog, connection pooling, and MVS dependency hygiene.',
      prerequisites: 'Tier 2 concurrency primitives, interfaces, and context propagation.',
      nextStep: 'Dive into Tier 4 to learn how the Go runtime scheduler, allocator, garbage collector, and compiler execute your code.',
      crossTrack: 'Connects to Git through Minimal Version Selection (MVS) and reproducible builds, and to System Design via timeouts, connection pooling, and graceful draining.'
    },
    {
      id: 'tier-4',
      number: 4,
      level: 'Internals & Edge Cases',
      title: 'Runtime Scheduler, GC & Compiler Internals',
      range: '#061–#080',
      summary: 'Demystify the GMP scheduler, escape analysis, tri-color garbage collection, memory allocator tiers, and profiling tools like pprof and go tool trace.',
      prerequisites: 'Production Go experience from Tier 3 and familiarity with profiling or memory debugging.',
      nextStep: 'Advance to Tier 5 to tune Go services for containers, tail latency, zero-allocation paths, and distributed scale.',
      crossTrack: 'Connects to Node.js Patterns by contrasting Go preemptive M:N scheduling and stack growth against V8 heap generational GC and libuv I/O.'
    },
    {
      id: 'tier-5',
      number: 5,
      level: 'Scale & Distributed Trade-offs',
      title: 'High-Throughput & Distributed Go Architecture',
      range: '#081–#100',
      summary: 'Architect high-throughput distributed Go services with container-aware CPU limits, static distroless binaries, singleflight, PGO, lock-free sharding, and adaptive load shedding.',
      prerequisites: 'Deep understanding of Tier 4 runtime internals, GC tuning, and profiling workflows.',
      nextStep: 'Pair these patterns with System Design architecture reviews and Docker multi-stage build pipelines.',
      crossTrack: 'Connects directly to Docker via static CGO_ENABLED=0 distroless containers and cgroup-aware GOMAXPROCS, and to System Design via rate limiting, circuit breakers, and hedged requests.'
    }
  ],
  terms: [
    // =========================================================================
    // TIER 1: Language Foundations & Type System (#001-#020)
    // =========================================================================
    {
      index: 1,
      id: 'golang-001',
      term: 'Package & Exported Identifier',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Every Go source file belongs to a package, which is the unit of compilation and encapsulation. Any identifier starting with an uppercase letter is exported (public to importing packages), while lowercase identifiers remain package-private.',
      exampleLabel: 'Go',
      example: 'package billing\n\n// Exported type and field\ntype Invoice struct {\n    TotalCents int64\n    taxRate    float64 // unexported\n}',
      pitfall: 'Forgetting to capitalize struct fields that need JSON or SQL reflection encoding; encoding/json silently skips unexported fields without returning an error.'
    },
    {
      index: 2,
      id: 'golang-002',
      term: 'Module (go.mod)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A Go module is a collection of related packages versioned as a single unit and rooted at a go.mod file. It declares the module import path, minimum Go toolchain version, and exact dependency versions verified by go.sum cryptographic hashes.',
      exampleLabel: 'Go CLI',
      example: 'go mod init github.com/acme/orders\ngo get golang.org/x/sync@v0.8.0\ngo mod tidy',
      pitfall: 'Editing go.mod by hand without running go mod tidy, leaving stale indirect dependencies or mismatched go.sum checksums that break CI builds.'
    },
    {
      index: 3,
      id: 'golang-003',
      term: 'Zero Value',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Variables declared without an explicit initializer automatically receive a deterministic zero value: 0 for numbers, false for booleans, "" for strings, and nil for pointers, slices, maps, channels, and interfaces. Well-designed Go types like sync.Mutex and bytes.Buffer are immediately usable at their zero value.',
      exampleLabel: 'Go',
      example: 'var buf bytes.Buffer\nbuf.WriteString("ready at zero value")\n\nvar count int // guaranteed 0\nvar active bool // guaranteed false',
      pitfall: 'Writing to a nil map (zero value of map[K]V) triggers a runtime panic, whereas reading from a nil map or appending to a nil slice works safely.'
    },
    {
      index: 4,
      id: 'golang-004',
      term: 'Short Variable Declaration (:=)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Inside functions, := declares and initializes one or more variables with types inferred from the right-hand expressions. It can redeclare an existing variable in the same scope only if at least one new variable appears on the left side.',
      exampleLabel: 'Go',
      example: 'f, err := os.Open("config.json")\nif err != nil {\n    return err\n}\ndata, err := io.ReadAll(f) // reuses err, declares data',
      pitfall: 'Accidental variable shadowing inside inner blocks (such as if or for) when using := with an outer variable name like err or cfg, leaving the outer variable unmodified.'
    },
    {
      index: 5,
      id: 'golang-005',
      term: 'Static Typing & Type Inference',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Go is strictly statically typed with no implicit numeric widening or conversions between distinct named types. Untyped constants adapt to the target type in context, while variables require explicit conversions like int64(n).',
      exampleLabel: 'Go',
      example: 'type UserID int64\nvar raw int64 = 42\nid := UserID(raw) // explicit conversion required\nconst timeout = 5 // untyped constant adapts to time.Duration',
      pitfall: 'Assuming int is always 64-bit across platforms or implicitly mixing int and int64 in arithmetic, which fails to compile and can cause overflow on 32-bit targets.'
    },
    {
      index: 6,
      id: 'golang-006',
      term: 'Struct',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A struct is a composite value type grouping named fields in contiguous memory. Structs are copied by value on assignment and function calls unless passed via pointer, making data layout predictable and cache-friendly.',
      exampleLabel: 'Go',
      example: 'type Order struct {\n    ID     string\n    Amount int64\n    Paid   bool\n}\no := Order{ID: "ord_1", Amount: 2500}',
      pitfall: 'Initializing structs with positional literals (Order{"ord_1", 2500, false}) instead of keyed fields; adding a new field later silently breaks or shifts callers.'
    },
    {
      index: 7,
      id: 'golang-007',
      term: 'Struct Tag',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Struct tags are raw string metadata literals attached to struct fields and inspected at runtime via the reflect package. Libraries like encoding/json, database drivers, and validators use tags to map field names and serialization rules.',
      exampleLabel: 'Go',
      example: 'type User struct {\n    ID    string `json:"id"`\n    Email string `json:"email,omitempty"`\n    Hash  string `json:"-"`\n}',
      pitfall: 'Inserting a space after the colon (json: "id") or misspelling omitempty; reflect.StructTag silently ignores malformed tags, though go vet catches most syntax errors.'
    },
    {
      index: 8,
      id: 'golang-008',
      term: 'Slice',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A slice is a dynamically sized view over an underlying array, tracking a pointer, length (len), and capacity (cap). Built-in append grows the slice by allocating a larger backing array whenever capacity is exceeded.',
      exampleLabel: 'Go',
      example: 'items := make([]string, 0, 16)\nitems = append(items, "alpha", "beta")\nfmt.Println(len(items), cap(items)) // 2 16',
      pitfall: 'Calling append without assigning the returned slice back to the variable, or omitting initial capacity in hot loops and causing repeated O(n) reallocations.'
    },
    {
      index: 9,
      id: 'golang-009',
      term: 'Array',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'An array in Go has a fixed length that is part of its type ([4]byte is a different type from [8]byte). Arrays are pure values: assigning or passing an array copies every element rather than sharing a reference.',
      exampleLabel: 'Go',
      example: 'var hash [32]byte\ncopy(hash[:], digest)\n// [32]byte is comparable and usable as a map key\nseen := map[[32]byte]bool{hash: true}',
      pitfall: 'Passing large arrays by value to functions instead of passing a slice (arr[:]) or pointer, unintentionally copying kilobytes on every call.'
    },
    {
      index: 10,
      id: 'golang-010',
      term: 'Map',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A map is Go built-in hash table mapping comparable keys to values, initialized with make(map[K]V) or a map literal. Lookups support a two-value "comma ok" form to distinguish a missing key from a stored zero value.',
      exampleLabel: 'Go',
      example: 'scores := make(map[string]int, 32)\nscores["alice"] = 95\nval, ok := scores["bob"] // val=0, ok=false',
      pitfall: 'Relying on map iteration order (the Go runtime intentionally randomizes it) or accessing a map concurrently without synchronization, which causes an unrecoverable fatal crash.'
    },
    {
      index: 11,
      id: 'golang-011',
      term: 'Rune & UTF-8 String',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Go strings are immutable byte slices conventionally holding UTF-8 text, while a rune is an alias for int32 representing a single Unicode code point. Indexing s[i] accesses a raw byte, whereas for range over a string decodes UTF-8 runes.',
      exampleLabel: 'Go',
      example: 's := "café"\nfmt.Println(len(s))                    // 5 bytes\nfmt.Println(utf8.RuneCountInString(s)) // 4 runes\nfor idx, r := range s { _ = idx; _ = r }',
      pitfall: 'Slicing a string by byte index (s[:3]) on multi-byte UTF-8 text, which splits a code point in half and produces corrupted UTF-8 bytes.'
    },
    {
      index: 12,
      id: 'golang-012',
      term: 'Multiple Return Values',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Go functions natively return multiple values without needing wrapper tuples or out-parameters. Idiomatic Go uses this for (result, error) pairs and (value, ok) presence checks.',
      exampleLabel: 'Go',
      example: 'func parsePort(s string) (int, error) {\n    p, err := strconv.Atoi(s)\n    if err != nil || p < 1 || p > 65535 {\n        return 0, fmt.Errorf("invalid port %q", s)\n    }\n    return p, nil\n}',
      pitfall: 'Using naked returns in long functions with named return values, which hurts readability and makes it easy to return stale values after an early error.'
    },
    {
      index: 13,
      id: 'golang-013',
      term: 'Error Value (error)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Errors in Go are ordinary values implementing the built-in error interface (Error() string) rather than thrown exceptions. Callers inspect and handle errors explicitly right at the call site, keeping failure paths visible in control flow.',
      exampleLabel: 'Go',
      example: 'data, err := os.ReadFile(path)\nif err != nil {\n    return fmt.Errorf("read config %s: %w", path, err)\n}',
      pitfall: 'Discarding errors with _ or checking err != nil while still dereferencing a partially initialized result pointer.'
    },
    {
      index: 14,
      id: 'golang-014',
      term: 'defer Statement',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A defer statement schedules a function call to execute in LIFO order right before the surrounding function returns, even during a panic. Arguments to the deferred call are evaluated immediately when defer is reached, not when it executes.',
      exampleLabel: 'Go',
      example: 'f, err := os.Open(name)\nif err != nil {\n    return err\n}\ndefer f.Close()',
      pitfall: 'Calling defer inside a loop over thousands of files or HTTP responses, which delays closing resources until the entire function exits and exhausts file descriptors.'
    },
    {
      index: 15,
      id: 'golang-015',
      term: 'Method Receiver (Value vs. Pointer)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Methods attach behavior to a named type via a receiver parameter. Pointer receivers (*T) can mutate the receiver and avoid copying large structs, while value receivers (T) operate on a copy and are safe for small immutable types.',
      exampleLabel: 'Go',
      example: 'type Counter struct{ n int }\nfunc (c *Counter) Inc() { c.n++ }\nfunc (c Counter) Value() int { return c.n }',
      pitfall: 'Mixing value and pointer receivers on the same struct type, which creates confusing method sets when satisfying interfaces or copying types containing a sync.Mutex.'
    },
    {
      index: 16,
      id: 'golang-016',
      term: 'Blank Identifier (_)',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'The blank identifier _ explicitly discards unwanted values in assignments, range loops, or imports. It is also used for side-effect imports (registering database drivers) and compile-time interface compliance assertions.',
      exampleLabel: 'Go',
      example: 'import _ "github.com/lib/pq"\n\n// Compile-time check that *FileStore implements Store\nvar _ Store = (*FileStore)(nil)',
      pitfall: 'Using _ to silence an error return from Close() on a writable file or network connection, where flush failures actually surface during Close().'
    },
    {
      index: 17,
      id: 'golang-017',
      term: 'iota Constant Generator',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'iota is a predeclared identifier that increments by 1 for each const specification within a const block, starting at 0. It powers concise enum-like constants and bitmask flags.',
      exampleLabel: 'Go',
      example: 'type Role uint8\nconst (\n    RoleUnknown Role = iota\n    RoleViewer\n    RoleAdmin\n)',
      pitfall: 'Assigning a valid domain state to 0 instead of an explicit Unknown/Unset sentinel, making it impossible to tell an uninitialized zero-value struct from a valid state.'
    },
    {
      index: 18,
      id: 'golang-018',
      term: 'init() Function',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'Packages may define one or more parameterless init() functions that the runtime executes automatically after package-level variable initialization and before main(). They are intended for lightweight registration or lookup table setup.',
      exampleLabel: 'Go',
      example: 'var validRegions map[string]struct{}\n\nfunc init() {\n    validRegions = map[string]struct{}{"us-east": {}, "eu-west": {}}\n}',
      pitfall: 'Performing network calls, reading environment files, or opening database connections inside init(), which makes packages untestable and causes hidden import-order failures.'
    },
    {
      index: 19,
      id: 'golang-019',
      term: 'Type Assertion & Type Switch',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'A type assertion extracts the concrete dynamic value held inside an interface (v, ok := x.(T)), while a type switch branches cleanly across multiple candidate concrete or interface types.',
      exampleLabel: 'Go',
      example: 'switch v := payload.(type) {\ncase string:\n    return len(v)\ncase []byte:\n    return len(v)\ndefault:\n    return 0\n}',
      pitfall: 'Using the single-value form v := x.(T) without the ok check on untrusted or external interface values, which panics at runtime when the dynamic type does not match.'
    },
    {
      index: 20,
      id: 'golang-020',
      term: 'go fmt & go vet',
      tier: 1,
      difficulty: 'Foundations',
      definition: 'gofmt enforces a single canonical formatting style across all Go codebases, eliminating style debates. go vet performs static analysis to catch suspicious constructs that still compile, such as printf format mismatches, copied locks, and unreachable code.',
      exampleLabel: 'Go CLI',
      example: 'gofmt -s -w .\ngo vet ./...',
      pitfall: 'Skipping go vet in CI and letting subtle bugs like copying a sync.Mutex by value or passing wrong argument types to fmt.Sprintf reach production.'
    },

    // =========================================================================
    // TIER 2: Memory Semantics, Interfaces & Concurrency Primitives (#021-#040)
    // =========================================================================
  ]
};
