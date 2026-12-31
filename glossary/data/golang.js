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
    {
      index: 21,
      id: 'golang-021',
      term: 'Pointer & Value Semantics',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Go passes every function argument by value; passing a pointer (*T) copies the memory address so the callee can share and mutate the underlying state. Go has no pointer arithmetic in safe code, keeping memory access bounds-checked.',
      exampleLabel: 'Go',
      example: 'func applyDiscount(o *Order, cents int64) {\n    o.Amount -= cents\n}\napplyDiscount(&order, 500)',
      pitfall: 'Overusing pointers for small immutable structs under the assumption it is always faster; pointers often force heap allocation and increase GC scanning overhead.'
    },
    {
      index: 22,
      id: 'golang-022',
      term: 'Slice Header & Backing Array',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A slice is a 3-word header (Data pointer, Len, Cap) pointing into a backing array. Sub-slicing creates a new header sharing the same backing array, so mutations or appends within capacity overwrite elements visible to the original slice.',
      exampleLabel: 'Go',
      example: 'a := []int{1, 2, 3, 4}\n// Full slice expression caps capacity to prevent overwriting a[2]\nb := a[0:2:2]\nb = append(b, 99) // allocates new backing array',
      pitfall: 'Holding a tiny sub-slice of a multi-megabyte buffer (such as an HTTP body) in a long-lived struct, which pins the entire backing array in memory until copied.'
    },
    {
      index: 23,
      id: 'golang-023',
      term: 'make vs. new',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'new(T) allocates zeroed storage for any type T and returns *T, whereas make(T, args) only initializes Go three built-in reference structures (slices, maps, channels) and returns an initialized value of type T ready for use.',
      exampleLabel: 'Go',
      example: 'ch := make(chan Job, 64)       // initialized buffered channel\nm := make(map[string]int, 100) // pre-sized hash map\np := new(int)                  // *int pointing to 0',
      pitfall: 'Using make([]int, 10) when you meant make([]int, 0, 10) and then appending, which leaves 10 leading zeros before your appended elements.'
    },
    {
      index: 24,
      id: 'golang-024',
      term: 'Implicit Interface Satisfaction',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'In Go, a type satisfies an interface simply by implementing its method set with no explicit implements keyword. This lets consumers define narrow, behavior-focused interfaces right where they are needed rather than coupling to concrete packages.',
      exampleLabel: 'Go',
      example: 'type Notifier interface {\n    Send(ctx context.Context, msg string) error\n}\n// Any concrete type with matching Send method satisfies Notifier.',
      pitfall: 'Defining huge Java-style interfaces on the producer side before multiple implementations exist, creating rigid mocks and unnecessary indirection.'
    },
    {
      index: 25,
      id: 'golang-025',
      term: 'Empty Interface (any)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'any is a built-in alias for interface{}, an interface with zero methods that every Go type satisfies. It is useful for heterogeneous data like JSON decoding or logging attributes, but sacrifices compile-time type safety.',
      exampleLabel: 'Go',
      example: 'func logKV(key string, val any) {\n    fmt.Printf("%s=%v\\n", key, val)\n}',
      pitfall: 'Using any for generic containers or helper functions where Go generics ([T any]) would preserve type safety and avoid boxing allocations.'
    },
    {
      index: 26,
      id: 'golang-026',
      term: 'Typed-Nil Interface Trap',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'An interface value holds a pair of (dynamic type, dynamic value) and is equal to nil only when both are nil. Returning a typed nil pointer (such as var e *MyError = nil) as an error interface produces a non-nil interface.',
      exampleLabel: 'Go',
      example: 'func validate() error {\n    var err *ValidationError // nil pointer\n    if ok {\n        return nil // MUST return untyped nil, NOT err\n    }\n    return err\n}',
      pitfall: 'Returning a concrete *CustomError variable from a function whose signature returns error; callers checking if err != nil will falsely treat success as a failure.'
    },
    {
      index: 27,
      id: 'golang-027',
      term: 'Struct Embedding & Method Promotion',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Go favors composition over inheritance by allowing a struct to embed another struct or interface anonymously. Promoted fields and methods are accessible directly on the outer struct, though the receiver of a promoted method remains the inner type.',
      exampleLabel: 'Go',
      example: 'type SafeCache struct {\n    sync.RWMutex\n    items map[string]string\n}\n// c.RLock() is promoted from sync.RWMutex',
      pitfall: 'Embedding sync.Mutex directly in an exported struct, which leaks Lock() and Unlock() into your public API and lets callers accidentally deadlock your type.'
    },
    {
      index: 28,
      id: 'golang-028',
      term: 'Goroutine',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A goroutine is a lightweight user-space thread of execution launched with the go keyword, starting with roughly a 2 KB dynamically growing stack. The Go runtime multiplexes thousands or millions of goroutines onto a small pool of OS threads.',
      exampleLabel: 'Go',
      example: 'go func(id string) {\n    if err := processOrder(ctx, id); err != nil {\n        slog.Error("order failed", "id", id, "err", err)\n    }\n}(orderID)',
      pitfall: 'Spawning fire-and-forget goroutines without an explicit exit condition or WaitGroup, leading to silent goroutine leaks and unbounded memory growth.'
    },
    {
      index: 29,
      id: 'golang-029',
      term: 'Unbuffered Channel',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'An unbuffered channel (make(chan T)) has zero capacity and enforces synchronous handoff: a send blocks until another goroutine is ready to receive, and vice versa. This provides both data transfer and a happens-before synchronization guarantee.',
      exampleLabel: 'Go',
      example: 'done := make(chan struct{})\ngo func() {\n    runCleanup()\n    close(done) // broadcasts completion to all receivers\n}()\n<-done',
      pitfall: 'Sending to an unbuffered channel when the receiver has already exited early due to an error or timeout, permanently deadlocking the sender goroutine.'
    },
    {
      index: 30,
      id: 'golang-030',
      term: 'Buffered Channel',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'A buffered channel (make(chan T, n)) holds up to n elements in a FIFO ring buffer before sends block. It decouples bursts between producers and consumers and is also commonly used as a counting semaphore.',
      exampleLabel: 'Go',
      example: 'sem := make(chan struct{}, 8) // max 8 concurrent tasks\nsem <- struct{}{}\ngo func() {\n    defer func() { <-sem }()\n    fetchRemote()\n}()',
      pitfall: 'Choosing an arbitrary large buffer size to hide a deadlock instead of sizing buffers intentionally for backpressure or semaphore limits.'
    },
    {
      index: 31,
      id: 'golang-031',
      term: 'select Statement',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'select multiplexes across multiple channel send and receive operations, blocking until one case is ready or executing a default branch if non-blocking. When multiple cases are ready simultaneously, Go chooses one pseudo-randomly to prevent starvation.',
      exampleLabel: 'Go',
      example: 'select {\ncase msg := <-inbox:\n    handle(msg)\ncase <-ctx.Done():\n    return ctx.Err()\n}',
      pitfall: 'Assuming select checks cases in top-to-bottom priority order; if ctx.Done() and inbox are both ready, inbox may still be picked unless you add a nested check.'
    },
    {
      index: 32,
      id: 'golang-032',
      term: 'Channel Directionality (<-chan, chan<-)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Channel types can be restricted in function signatures to receive-only (<-chan T) or send-only (chan<- T). Enforcing directionality at compile time makes ownership clear: only the sender should close a channel.',
      exampleLabel: 'Go',
      example: 'func produce(out chan<- int) {\n    defer close(out)\n    for i := 0; i < 5; i++ {\n        out <- i\n    }\n}',
      pitfall: 'Closing a channel from a consumer or closing an already-closed channel, which immediately panics at runtime.'
    },
    {
      index: 33,
      id: 'golang-033',
      term: 'sync.WaitGroup',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'sync.WaitGroup coordinates waiting for a collection of goroutines to finish. Call Add(1) before spawning each goroutine, defer Done() inside it, and block on Wait() until the counter reaches zero.',
      exampleLabel: 'Go',
      example: 'var wg sync.WaitGroup\nfor _, url := range urls {\n    wg.Add(1)\n    go func(u string) {\n        defer wg.Done()\n        ping(u)\n    }(url)\n}\nwg.Wait()',
      pitfall: 'Calling wg.Add(1) inside the spawned goroutine instead of before the go statement, which races with wg.Wait() and can return before workers even start.'
    },
    {
      index: 34,
      id: 'golang-034',
      term: 'sync.Mutex & sync.RWMutex',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'sync.Mutex provides mutual exclusion for protecting shared state, while sync.RWMutex allows concurrent readers when no writer holds the lock. Both are non-reentrant and have usable zero values.',
      exampleLabel: 'Go',
      example: 'mu.Lock()\ndefer mu.Unlock()\ncache[key] = val',
      pitfall: 'Calling Lock() recursively from the same goroutine (instant deadlock), or using RWMutex on write-heavy workloads where its atomic reader accounting is slower than a plain Mutex.'
    },
    {
      index: 35,
      id: 'golang-035',
      term: 'sync.Once',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'sync.Once guarantees that an initialization function runs exactly once across all goroutines, with other callers blocking until that first execution completes. Go 1.21+ also offers sync.OnceValue and sync.OnceValues for typed memoization.',
      exampleLabel: 'Go',
      example: 'var loadConfig = sync.OnceValues(func() (*Config, error) {\n    return readConfigFile("app.yaml")\n})\ncfg, err := loadConfig()',
      pitfall: 'Retrying a fallible network initialization inside sync.Once.Do; if the first call fails, sync.Once still marks itself done and never retries.'
    },
    {
      index: 36,
      id: 'golang-036',
      term: 'context.Context',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'context.Context carries deadlines, cancellation signals, and request-scoped metadata across API boundaries and goroutines. Conventionally passed as the first parameter named ctx, it forms a tree where cancelling a parent cancels all children.',
      exampleLabel: 'Go',
      example: 'ctx, cancel := context.WithTimeout(parentCtx, 2*time.Second)\ndefer cancel()\n\nreq, err := http.NewRequestWithContext(ctx, "GET", url, nil)',
      pitfall: 'Forgetting defer cancel() on WithTimeout or WithCancel (leaking timer resources until expiration), or storing context inside a struct instead of passing it per call.'
    },
    {
      index: 37,
      id: 'golang-037',
      term: 'sync/atomic Primitives',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'The sync/atomic package provides low-level CPU atomic operations (Load, Store, Add, CompareAndSwap) and typed wrappers like atomic.Int64, atomic.Bool, and atomic.Pointer[T]. They enable lock-free counters and hot-swappable read-mostly config pointers.',
      exampleLabel: 'Go',
      example: 'var activeReqs atomic.Int64\nactiveReqs.Add(1)\ndefer activeReqs.Add(-1)',
      pitfall: 'Replacing a mutex with multiple independent atomic variables that must stay consistent together; two separate atomic operations are not atomic as a pair.'
    },
    {
      index: 38,
      id: 'golang-038',
      term: 'Race Detector (-race)',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Built on ThreadSanitizer, the -race flag instruments memory accesses during go test or go build to dynamically detect unsynchronized concurrent reads and writes. It reports exact stack traces of both conflicting goroutines.',
      exampleLabel: 'Go CLI',
      example: 'go test -race -count=1 ./...',
      pitfall: 'Treating a passing -race run as proof of race-freedom for untested code paths; the detector only catches data races that actually execute during the test run.'
    },
    {
      index: 39,
      id: 'golang-039',
      term: 'Generics & Type Constraints',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'Go generics allow functions and types to declare type parameters constrained by interfaces, including union type sets (~int | ~string) and built-in comparable. They shine for type-safe data structures, slices/maps helpers, and concurrency wrappers.',
      exampleLabel: 'Go',
      example: 'func Keys[K comparable, V any](m map[K]V) []K {\n    out := make([]K, 0, len(m))\n    for k := range m {\n        out = append(out, k)\n    }\n    return out\n}',
      pitfall: 'Reaching for generics when a plain interface suffices, or omitting the ~ tilde operator in constraints and accidentally excluding named types with the same underlying type.'
    },
    {
      index: 40,
      id: 'golang-040',
      term: 'panic & recover',
      tier: 2,
      difficulty: 'Core Mechanics',
      definition: 'panic aborts normal execution, unwinding deferred functions up the current goroutine stack, while recover catches a panic only when called directly inside a deferred function. Idiomatic Go reserves panic for programmer invariants, never routine errors.',
      exampleLabel: 'Go',
      example: 'defer func() {\n    if r := recover(); r != nil {\n        slog.Error("recovered panic", "value", r)\n    }\n}()',
      pitfall: 'Assuming recover() in main or an HTTP handler catches panics in child goroutines; an unrecovered panic in any spawned goroutine crashes the entire process.'
    },

    // =========================================================================
    // TIER 3: Idiomatic Production Services & Reliability (#041-#060)
    // =========================================================================
    {
      index: 41,
      id: 'golang-041',
      term: 'Error Wrapping (%w, errors.Is, errors.As)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Formatting an error with fmt.Errorf("context: %w", err) preserves the underlying error chain while adding call-site context. Callers inspect wrapped chains reliably using errors.Is for sentinel values and errors.As for concrete error types.',
      exampleLabel: 'Go',
      example: 'if err != nil {\n    return fmt.Errorf("load user %s: %w", id, err)\n}\n// Caller:\nif errors.Is(err, sql.ErrNoRows) { return ErrNotFound }',
      pitfall: 'Comparing wrapped errors with == (err == sql.ErrNoRows) instead of errors.Is, or wrapping internal errors with %w across public API boundaries and leaking implementation details.'
    },
    {
      index: 42,
      id: 'golang-042',
      term: 'Sentinel Error vs. Custom Error Type',
      tier: 3,
      difficulty: 'Production',
      definition: 'Sentinel errors are exported package variables (var ErrNotFound = errors.New(...)) representing fixed failure conditions. Custom error structs implement Error() string and carry structured metadata like HTTP status codes, retry hints, or field names.',
      exampleLabel: 'Go',
      example: 'var ErrNotFound = errors.New("resource not found")\n\ntype RateLimitError struct { RetryAfter time.Duration }\nfunc (e *RateLimitError) Error() string {\n    return fmt.Sprintf("rate limited for %s", e.RetryAfter)\n}',
      pitfall: 'Matching errors by parsing err.Error() strings with strings.Contains, which silently breaks whenever an upstream library rewords its error message.'
    },
    {
      index: 43,
      id: 'golang-043',
      term: 'errgroup.Group',
      tier: 3,
      difficulty: 'Production',
      definition: 'golang.org/x/sync/errgroup extends sync.WaitGroup with error propagation, context cancellation on the first error, and bounded concurrency via SetLimit. It is the standard building block for structured concurrency in Go services.',
      exampleLabel: 'Go',
      example: 'g, ctx := errgroup.WithContext(parentCtx)\ng.SetLimit(10)\nfor _, id := range ids {\n    g.Go(func() error { return syncItem(ctx, id) })\n}\nreturn g.Wait()',
      pitfall: 'Reusing the errgroup derived ctx after g.Wait() returns; errgroup cancels that derived context as soon as Wait finishes, even when all tasks succeeded.'
    },
    {
      index: 44,
      id: 'golang-044',
      term: 'Worker Pool Pattern',
      tier: 3,
      difficulty: 'Production',
      definition: 'A worker pool spawns a fixed number of goroutines reading jobs from a shared channel, capping CPU, memory, and downstream connection concurrency. It prevents unbounded goroutine creation under sudden traffic spikes.',
      exampleLabel: 'Go',
      example: 'jobs := make(chan Job, 64)\nfor range numWorkers {\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        for job := range jobs { handle(job) }\n    }()\n}',
      pitfall: 'Forgetting to close the jobs channel on shutdown or failing to select on ctx.Done() inside workers, leaving workers blocked forever during service termination.'
    },
    {
      index: 45,
      id: 'golang-045',
      term: 'Pipeline & Fan-Out / Fan-In',
      tier: 3,
      difficulty: 'Production',
      definition: 'Pipelines chain stages connected by channels, where fan-out runs multiple workers reading from the same input channel and fan-in merges their outputs into one channel. Every stage must honor context cancellation so upstream producers stop on downstream abort.',
      exampleLabel: 'Go',
      example: 'select {\ncase out <- transform(item):\ncase <-ctx.Done():\n    return\n}',
      pitfall: 'Closing a fan-in output channel from one of the worker goroutines instead of a single coordinator goroutine waiting on a WaitGroup, causing a send-on-closed-channel panic.'
    },
    {
      index: 46,
      id: 'golang-046',
      term: 'Functional Options Pattern',
      tier: 3,
      difficulty: 'Production',
      definition: 'Functional options pass variadic Option functions (func(*Config)) to constructors, providing clean defaults, self-documenting call sites, and backward-compatible extensibility without breaking existing callers.',
      exampleLabel: 'Go',
      example: 'type Option func(*Client)\nfunc WithTimeout(d time.Duration) Option {\n    return func(c *Client) { c.timeout = d }\n}\nclient := NewClient(endpoint, WithTimeout(5*time.Second))',
      pitfall: 'Using functional options for simple internal structs where a plain Config struct literal is shorter, clearer, and requires zero boilerplate.'
    },
    {
      index: 47,
      id: 'golang-047',
      term: 'Graceful Shutdown (signal.NotifyContext)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Production Go services listen for SIGINT and SIGTERM via signal.NotifyContext, stop accepting new traffic, and drain in-flight requests using srv.Shutdown(shutdownCtx) before exiting cleanly.',
      exampleLabel: 'Go',
      example: 'ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)\ndefer stop()\n<-ctx.Done()\nshutCtx, cancel := context.WithTimeout(context.Background(), 15*time.Second)\ndefer cancel()\n_ = srv.Shutdown(shutCtx)',
      pitfall: 'Passing the already-cancelled signal ctx into srv.Shutdown(ctx), which aborts draining immediately instead of giving in-flight requests a fresh timeout budget.'
    },
    {
      index: 48,
      id: 'golang-048',
      term: 'net/http Server & Timeouts',
      tier: 3,
      difficulty: 'Production',
      definition: 'The standard net/http server is production-grade and handles each connection in its own goroutine, but its default zero-value timeouts are infinite. Always configure ReadHeaderTimeout, ReadTimeout, WriteTimeout, and IdleTimeout on an explicit http.Server.',
      exampleLabel: 'Go',
      example: 'srv := &http.Server{\n    Addr:              ":8080",\n    Handler:           mux,\n    ReadHeaderTimeout: 5 * time.Second,\n    IdleTimeout:       60 * time.Second,\n}',
      pitfall: 'Calling http.ListenAndServe directly in production, which uses a server with no timeouts and leaves your service vulnerable to Slowloris connection exhaustion.'
    },
    {
      index: 49,
      id: 'golang-049',
      term: 'HTTP Middleware Chain',
      tier: 3,
      difficulty: 'Production',
      definition: 'Go HTTP middleware wraps an http.Handler and returns a new http.Handler (func(http.Handler) http.Handler) to compose cross-cutting concerns like authentication, request IDs, panic recovery, and metrics without framework lock-in.',
      exampleLabel: 'Go',
      example: 'func withLogging(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        start := time.Now()\n        next.ServeHTTP(w, r)\n        slog.Info("http", "path", r.URL.Path, "dur", time.Since(start))\n    })\n}',
      pitfall: 'Wrapping http.ResponseWriter to capture status codes without implementing Unwrap() http.ResponseWriter, which breaks http.ResponseController, Flusher, and Hijacker.'
    },
    {
      index: 50,
      id: 'golang-050',
      term: 'Structured Logging (log/slog)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Introduced in Go 1.21, log/slog provides standard leveled, structured key-value logging with pluggable JSON or text handlers and zero-allocation Attr construction for hot paths.',
      exampleLabel: 'Go',
      example: 'logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))\nlogger.InfoContext(ctx, "order placed",\n    slog.String("order_id", id),\n    slog.Int64("amount_cents", amt),\n)',
      pitfall: 'Logging unbounded user payloads or PII in structured attributes, or using Info(fmt.Sprintf(...)) which formats strings even when the log level is disabled.'
    },
    {
      index: 51,
      id: 'golang-051',
      term: 'Table-Driven Tests & Subtests',
      tier: 3,
      difficulty: 'Production',
      definition: 'Idiomatic Go tests define a slice of named test cases and run each case via t.Run(tc.name, ...). Subtests allow targeting a single failing case with -run TestFoo/case_name and running cases concurrently with t.Parallel().',
      exampleLabel: 'Go',
      example: 'cases := []struct{ name, in string; want int }{\n    {"zero", "0", 0}, {"valid", "42", 42},\n}\nfor _, tc := range cases {\n    t.Run(tc.name, func(t *testing.T) {\n        if got := parse(tc.in); got != tc.want { t.Fatalf("got %d", got) }\n    })\n}',
      pitfall: 'Sharing mutable package-level state or database rows across t.Parallel() subtests, creating flaky order-dependent failures in CI.'
    },
    {
      index: 52,
      id: 'golang-052',
      term: 'Fuzz Testing (go test -fuzz)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Go has first-class coverage-guided fuzzing built into the testing package. Seed inputs are mutated automatically to discover panics, infinite loops, and invariant violations in parsers, decoders, and validators.',
      exampleLabel: 'Go',
      example: 'func FuzzParseToken(f *testing.F) {\n    f.Add("Bearer abc.def.ghi")\n    f.Fuzz(func(t *testing.T, input string) {\n        _, _ = ParseToken(input) // must never panic\n    })\n}',
      pitfall: 'Forgetting to commit failing corpus files generated under testdata/fuzz/, which serve as permanent regression tests during normal go test runs.'
    },
    {
      index: 53,
      id: 'golang-053',
      term: 'Benchmarking (testing.B)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Go benchmarks measure execution time and heap allocations per operation using testing.B and -benchmem. Comparing before/after runs with benchstat quantifies real performance gains with statistical confidence.',
      exampleLabel: 'Go CLI',
      example: 'go test -bench=BenchmarkEncode -benchmem -count=6 ./... | tee new.txt\nbenchstat old.txt new.txt',
      pitfall: 'Ignoring the return value of the benchmarked function and letting the compiler dead-code-eliminate the entire call, producing misleading sub-nanosecond numbers.'
    },
    {
      index: 54,
      id: 'golang-054',
      term: 'io.Reader & io.Writer Composition',
      tier: 3,
      difficulty: 'Production',
      definition: 'Single-method interfaces io.Reader and io.Writer unify files, sockets, compression streams, hashes, and HTTP bodies. Composing them lets services stream gigabytes of data in constant memory instead of buffering everything in RAM.',
      exampleLabel: 'Go',
      example: 'gz := gzip.NewWriter(dst)\ndefer gz.Close()\n_, err := io.Copy(gz, io.LimitReader(req.Body, 10<<20))',
      pitfall: 'Calling io.ReadAll on untrusted HTTP request bodies without wrapping in io.LimitReader or http.MaxBytesReader, inviting trivial OOM denial-of-service attacks.'
    },
    {
      index: 55,
      id: 'golang-055',
      term: 'embed Directive (//go:embed)',
      tier: 3,
      difficulty: 'Production',
      definition: 'The //go:embed compiler directive bundles static assets, SQL migrations, or HTML templates directly into the compiled binary as string, []byte, or embed.FS, eliminating runtime file-path fragility in containers.',
      exampleLabel: 'Go',
      example: '//go:embed migrations/*.sql\nvar migrationsFS embed.FS',
      pitfall: 'Placing a space between // and go:embed (// go:embed), which turns the directive into a normal comment and leaves the embedded variable empty at runtime.'
    },
    {
      index: 56,
      id: 'golang-056',
      term: 'Build Tags (//go:build)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Build constraints placed at the top of a file control whether the compiler includes that file based on GOOS, GOARCH, CGO status, or custom tags like integration. They enable clean platform-specific implementations and optional test suites.',
      exampleLabel: 'Go',
      example: '//go:build linux && !cgo\n\npackage netutil',
      pitfall: 'Omitting the blank line between //go:build and the package declaration, which causes the compiler to treat the constraint as a package doc comment instead of a build tag.'
    },
    {
      index: 57,
      id: 'golang-057',
      term: 'internal/ Package Boundary',
      tier: 3,
      difficulty: 'Production',
      definition: 'The Go toolchain enforces that any package inside a directory named internal/ can only be imported by code rooted in the parent of that internal/ directory. It provides compiler-enforced architectural boundaries without separate repositories.',
      exampleLabel: 'Go CLI',
      example: 'cmd/api/main.go        # can import internal/auth\ninternal/auth/jwt.go   # blocked from external module importers',
      pitfall: 'Exporting every package at the repository root and then breaking downstream consumers whenever internal implementation types need refactoring.'
    },
    {
      index: 58,
      id: 'golang-058',
      term: 'Minimal Version Selection (MVS)',
      tier: 3,
      difficulty: 'Production',
      definition: 'Unlike SAT-solver package managers that jump to the newest compatible version, Go MVS deterministically selects the minimum version that satisfies every requirement in the module graph. Builds remain reproducible without a separate lockfile.',
      exampleLabel: 'Go CLI',
      example: 'go mod graph | grep x/net\ngo list -m -u all',
      pitfall: 'Assuming go get -u is harmless; upgrading major versions in Go requires a /v2+ import path suffix (Semantic Import Versioning), and blind upgrades can pull in breaking transitive changes.'
    },
    {
      index: 59,
      id: 'golang-059',
      term: 'database/sql Connection Pooling',
      tier: 3,
      difficulty: 'Production',
      definition: 'A single *sql.DB handle is a concurrency-safe pool of database connections meant to be created once and shared across handlers. Tuning SetMaxOpenConns, SetMaxIdleConns, and SetConnMaxLifetime prevents exhausting database server slots.',
      exampleLabel: 'Go',
      example: 'db.SetMaxOpenConns(25)\ndb.SetMaxIdleConns(25)\ndb.SetConnMaxLifetime(5 * time.Minute)',
      pitfall: 'Forgetting defer rows.Close() or checking rows.Err() after iterating a *sql.Rows result set, which leaks active connections from the pool until all queries hang.'
    },
    {
      index: 60,
      id: 'golang-060',
      term: 'http.Client & Transport Reuse',
      tier: 3,
      difficulty: 'Production',
      definition: 'http.Client and its underlying http.Transport maintain persistent HTTP/1.1 and HTTP/2 connection pools and are safe for concurrent reuse. Create a shared client with explicit Timeout and MaxIdleConnsPerHost settings.',
      exampleLabel: 'Go',
      example: 'tr := http.DefaultTransport.(*http.Transport).Clone()\ntr.MaxIdleConnsPerHost = 64\nclient := &http.Client{Transport: tr, Timeout: 10 * time.Second}',
      pitfall: 'Closing resp.Body without draining remaining bytes (io.Copy(io.Discard, resp.Body)), or creating a new http.Client per request—both prevent TCP keep-alive reuse and cause ephemeral port exhaustion.'
    },

    // =========================================================================
    // TIER 4: Runtime Scheduler, GC & Compiler Internals (#061-#080)
    // =========================================================================
    {
      index: 61,
      id: 'golang-061',
      term: 'GMP Scheduler Model',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Go M:N scheduler coordinates three entities: G (goroutine with its stack and state), M (OS thread managed by the kernel), and P (logical processor holding a local run queue and mcache). An M must acquire a P to execute Go code, bounding parallel CPU execution to GOMAXPROCS.',
      exampleLabel: 'Go',
      example: '// Inspect logical processors and active goroutines\nfmt.Println("P count:", runtime.GOMAXPROCS(0))\nfmt.Println("G count:", runtime.NumGoroutine())',
      pitfall: 'Blocking thousands of goroutines in synchronous cgo or blocking OS syscalls, which forces the runtime to spawn extra M threads and can hit the 10,000-thread limit.'
    },
    {
      index: 62,
      id: 'golang-062',
      term: 'Work Stealing & Global Run Queue',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Each P maintains a lock-free local run queue of up to 256 runnable goroutines to minimize contention. When a P runs empty, it checks the global run queue periodically and steals half the runnable goroutines from another random P.',
      exampleLabel: 'Go CLI',
      example: 'GODEBUG=schedtrace=1000,scheddetail=1 ./myservice',
      pitfall: 'Spawning massive bursts of short-lived goroutines in tight loops, overflowing local run queues onto the mutex-protected global run queue and hurting multi-core scalability.'
    },
    {
      index: 63,
      id: 'golang-063',
      term: 'Preemptive Scheduling (Asynchronous)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Since Go 1.14, the runtime uses OS signals (such as SIGURG on Unix) to asynchronously preempt goroutines that run longer than roughly 10 ms without making a function call. This prevents tight CPU loops from starving other goroutines or delaying GC safepoints.',
      exampleLabel: 'Go',
      example: '// Even a tight compute loop is preemptible in modern Go;\n// use runtime.Gosched() only in rare specialized cases.\nfor i := 0; i < 1e9; i++ {\n    sum += i\n}',
      pitfall: 'Assuming goroutines cannot be interrupted mid-loop or relying on cooperative scheduling order for correctness instead of proper synchronization.'
    },
    {
      index: 64,
      id: 'golang-064',
      term: 'Network Poller (netpoller)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Go wraps OS I/O multiplexing (epoll on Linux, kqueue on macOS/BSD, IOCP on Windows) inside the runtime netpoller. When a goroutine performs socket I/O that would block, it parks off its M and resumes automatically when the descriptor becomes ready.',
      exampleLabel: 'Go',
      example: '// Looks synchronous in code, but parks G on netpoller\n// without tying up an OS thread.\nn, err := conn.Read(buf)',
      pitfall: 'Assuming regular local file I/O uses the netpoller; on Linux, disk file reads still execute blocking syscalls on OS threads and can cause M thread spikes under slow storage.'
    },
    {
      index: 65,
      id: 'golang-065',
      term: 'Goroutine Stack Growth & Copying',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Goroutines start with a tiny contiguous stack (typically 2 KB) that doubles on demand when a function prologue detects stack exhaustion. The runtime allocates a larger contiguous stack, copies frames, and adjusts pointers into the stack.',
      exampleLabel: 'Go',
      example: '// Deep recursion triggers contiguous stack reallocation\nfunc walk(n *Node) {\n    if n == nil { return }\n    walk(n.Left)\n    walk(n.Right)\n}',
      pitfall: 'Holding pointers to stack variables across cgo boundaries or triggering repeated stack growth/shrink cycles in deeply recursive hot paths.'
    },
    {
      index: 66,
      id: 'golang-066',
      term: 'Escape Analysis',
      tier: 4,
      difficulty: 'Internals',
      definition: 'At compile time, Go escape analysis determines whether a variable lifetime is confined to its function stack frame or must escape to the garbage-collected heap. Keeping short-lived values on the stack eliminates allocation and GC work.',
      exampleLabel: 'Go CLI',
      example: 'go build -gcflags="-m -m" ./internal/parser',
      pitfall: 'Passing values to interface parameters like fmt.Sprintf or returning pointers unnecessarily, which causes values to escape to the heap in hot loops.'
    },
    {
      index: 67,
      id: 'golang-067',
      term: 'Tri-Color Mark-and-Sweep GC',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Go uses a concurrent, non-generational, non-compacting tri-color mark-and-sweep garbage collector tuned for low pause latencies. Objects transition from white (unvisited) to grey (queued) to black (reachable), with remaining white objects swept concurrently.',
      exampleLabel: 'Go CLI',
      example: 'GODEBUG=gctrace=1 ./myservice',
      pitfall: 'Storing millions of pointer-rich small objects in an in-memory map; GC mark time scales with the number of live pointers, not just total heap bytes.'
    },
    {
      index: 68,
      id: 'golang-068',
      term: 'Write Barrier & STW Phases',
      tier: 4,
      difficulty: 'Internals',
      definition: 'To mark concurrently while goroutines mutate pointers, Go enables a hybrid write barrier during brief sub-millisecond Stop-The-World (STW) mark-setup and mark-termination pauses. If allocation outpaces marking, mutator goroutines perform mark assist work.',
      exampleLabel: 'Go',
      example: 'var ms runtime.MemStats\nruntime.ReadMemStats(&ms)\nfmt.Println("GC cycles:", ms.NumGC, "last pause ns:", ms.PauseNs[(ms.NumGC+255)%256])',
      pitfall: 'Calling runtime.ReadMemStats in a high-frequency metrics scrape loop; it triggers a brief STW pause, whereas runtime/metrics reads GC stats lock-free.'
    },
    {
      index: 69,
      id: 'golang-069',
      term: 'GOGC & GOMEMLIMIT',
      tier: 4,
      difficulty: 'Internals',
      definition: 'GOGC (default 100) sets the percentage of live heap growth before the next GC cycle triggers. GOMEMLIMIT (Go 1.19+) establishes a soft memory ceiling for the entire Go runtime, letting containers run with higher GOGC without OOM-killing.',
      exampleLabel: 'Go CLI',
      example: 'GOGC=off GOMEMLIMIT=1800MiB ./myservice',
      pitfall: 'Setting GOMEMLIMIT equal to 100% of the container cgroup limit instead of ~85–90%, leaving no headroom for non-Go memory and risking GC thrashing or OOM kills.'
    },
    {
      index: 70,
      id: 'golang-070',
      term: 'Memory Allocator (mcache, mcentral, mheap)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Modeled after TCMalloc, Go allocator classifies small objects into size classes served lock-free from each P mcache. When an mcache span empties, it refills from shared mcentral lists, falling back to the global mheap and OS pages for large objects (>32 KB).',
      exampleLabel: 'Go',
      example: '// Tiny allocator combines tiny pointer-free objects (<16B)\n// into shared 16-byte blocks for lower overhead.\ntype Flags struct{ A, B, C, D uint8 }',
      pitfall: 'Allocating slices just over a size-class boundary (such as 33 KB instead of 32 KB), bypassing mcache and hitting the global mheap lock on every allocation.'
    },
    {
      index: 71,
      id: 'golang-071',
      term: 'Interface Representation (iface & eface)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'At runtime, a non-empty interface is a two-word iface holding an itab pointer (type metadata plus cached method table) and a data pointer; an empty interface (any) is an eface with a direct type descriptor and data pointer.',
      exampleLabel: 'Go',
      example: '// Assigning a non-pointer value larger than a pointer\n// to an interface typically allocates a heap copy.\nvar r io.Reader = bytes.NewReader(buf)',
      pitfall: 'Calling methods through an interface inside an innermost tight loop where dynamic dispatch prevents compiler inlining and adds measurable CPU overhead.'
    },
    {
      index: 72,
      id: 'golang-072',
      term: 'Map Internals (Buckets & Swiss Tables)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Go maps store entries in hash-indexed buckets (and Swiss Table groups starting in Go 1.24 for faster probing and lower overhead), growing incrementally to avoid latency spikes. Pointer-free key/value maps are skipped entirely by the GC marker.',
      exampleLabel: 'Go',
      example: '// Zero-pointer map: GC skips scanning entries completely\ncounts := make(map[uint64]uint64, 100_000)',
      pitfall: 'Assuming delete(m, k) shrinks a map memory footprint; Go maps never release allocated bucket arrays back to the runtime until the map itself is replaced and collected.'
    },
    {
      index: 73,
      id: 'golang-073',
      term: 'Channel Internals (hchan Struct)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'A channel is a pointer to a runtime hchan struct containing a circular buffer, send/receive wait queues (sudog linked lists), and an internal mutex. Direct stack-to-stack copy optimization transfers values straight into a waiting receiver stack.',
      exampleLabel: 'Go',
      example: '// Channels synchronize via hchan.lock internally;\n// for pure counter updates, atomic or Mutex is faster.\nch := make(chan Event, 128)',
      pitfall: 'Using channels for fine-grained shared-memory state protection when a sync.Mutex or atomic is simpler and significantly faster under high contention.'
    },
    {
      index: 74,
      id: 'golang-074',
      term: 'sync.Pool',
      tier: 4,
      difficulty: 'Internals',
      definition: 'sync.Pool caches temporary heap objects per P to reduce allocation rate and GC pressure on hot paths like JSON encoding or byte buffers. The runtime automatically clears pooled items across GC cycles so unused memory is reclaimed.',
      exampleLabel: 'Go',
      example: 'var bufPool = sync.Pool{\n    New: func() any { return new(bytes.Buffer) },\n}\nb := bufPool.Get().(*bytes.Buffer)\nb.Reset()\ndefer bufPool.Put(b)',
      pitfall: 'Returning an oversized buffer (e.g., 50 MB from one outlier request) back into sync.Pool without a max-capacity cap, causing permanent memory bloat.'
    },
    {
      index: 75,
      id: 'golang-075',
      term: 'Function Inlining & Mid-Stack Inlining',
      tier: 4,
      difficulty: 'Internals',
      definition: 'The Go compiler replaces calls to small functions (within an AST cost budget) with their bodies, removing call overhead and enabling further escape analysis optimizations. Mid-stack inlining even allows functions that call other functions to be inlined.',
      exampleLabel: 'Go CLI',
      example: 'go build -gcflags="-m" ./pkg/codec 2>&1 | grep "can inline"',
      pitfall: 'Adding a single complex log statement or defer inside a tiny hot-path helper, pushing it over the inlining cost budget and causing its arguments to escape.'
    },
    {
      index: 76,
      id: 'golang-076',
      term: 'Bounds Check Elimination (BCE)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Go inserts runtime bounds checks on every slice and array index to guarantee memory safety. The compiler SSA backend eliminates redundant checks when it can prove indices are in range, such as after an upfront _ = b[len-1] hint.',
      exampleLabel: 'Go',
      example: 'func readUint32BE(b []byte) uint32 {\n    _ = b[3] // single bounds check proves b[0..3] are safe\n    return uint32(b[0])<<24 | uint32(b[1])<<16 | uint32(b[2])<<8 | uint32(b[3])\n}',
      pitfall: 'Indexing slices with signed int variables in backwards or complex arithmetic loops without verifying BCE via -gcflags="-d=ssa/check_bce/debug=1".'
    },
    {
      index: 77,
      id: 'golang-077',
      term: 'unsafe.Pointer & Memory Layout Alignment',
      tier: 4,
      difficulty: 'Internals',
      definition: 'Struct fields are padded to satisfy CPU alignment boundaries, so ordering fields from largest to smallest can shrink struct size substantially. unsafe.Pointer bypasses Go type system for low-level interop and zero-copy views under strict safety rules.',
      exampleLabel: 'Go',
      example: '// Reordering bools after int64 reduces struct from 24B to 16B\ntype Compact struct {\n    Count  int64\n    Active bool\n    Ready  bool\n}',
      pitfall: 'Converting a string to []byte via unsafe and mutating the resulting slice, which corrupts read-only memory or causes a SIGSEGV crash.'
    },
    {
      index: 78,
      id: 'golang-078',
      term: 'cgo Boundary Overhead',
      tier: 4,
      difficulty: 'Internals',
      definition: 'cgo allows Go packages to call C libraries, but each crossing switches from the Go goroutine stack to an OS thread stack and pins an M thread. It also complicates cross-compilation and prevents pure static linking by default.',
      exampleLabel: 'Go CLI',
      example: 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o bin/app ./cmd/app',
      pitfall: 'Calling a tiny C function inside a tight Go loop, where cgo transition overhead (~40–100 ns per call) completely dwarfs the C work itself.'
    },
    {
      index: 79,
      id: 'golang-079',
      term: 'pprof CPU, Heap & Goroutine Profiling',
      tier: 4,
      difficulty: 'Internals',
      definition: 'The net/http/pprof and runtime/pprof packages expose low-overhead production profiles for CPU samples, live heap (inuse_space), cumulative allocations (alloc_space), mutex contention, and blocked goroutines.',
      exampleLabel: 'Go CLI',
      example: 'go tool pprof -http=:6061 http://localhost:6060/debug/pprof/heap\ngo tool pprof -top http://localhost:6060/debug/pprof/profile?seconds=30',
      pitfall: 'Exposing /debug/pprof on a public internet-facing HTTP mux instead of binding it to a private localhost or internal admin port.'
    },
    {
      index: 80,
      id: 'golang-080',
      term: 'Execution Tracer (go tool trace)',
      tier: 4,
      difficulty: 'Internals',
      definition: 'While pprof aggregates statistical samples, runtime/trace records exact microsecond timelines of goroutine scheduling, network waits, syscalls, GC phases, and user-defined tasks. It pinpoints tail-latency stalls and lock contention that CPU profiles miss.',
      exampleLabel: 'Go CLI',
      example: 'curl -o trace.out http://localhost:6060/debug/pprof/trace?seconds=5\ngo tool trace trace.out',
      pitfall: 'Leaving continuous full execution tracing enabled indefinitely in production instead of capturing short 5-second bursts or using flight-recorder snapshots.'
    },

    // =========================================================================
    // TIER 5: High-Throughput & Distributed Go Architecture (#081-#100)
    // =========================================================================
    {
      index: 81,
      id: 'golang-081',
      term: 'GOMAXPROCS & Container CPU Quotas',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Go defaults GOMAXPROCS to the host logical CPU count, which in Kubernetes or Docker containers can vastly exceed the container cgroup CPU quota. Oversubscribing P threads triggers Linux CFS throttling and severe p99 latency spikes.',
      exampleLabel: 'Go',
      example: 'import _ "go.uber.org/automaxprocs"\n// Automatically aligns GOMAXPROCS with Linux cgroup CPU quota\n// (also built into Go 1.25+ runtime by default).',
      pitfall: 'Running a 2-vCPU Kubernetes pod on a 64-core node without cgroup-aware GOMAXPROCS, causing constant 100 ms CFS quota throttling pauses.'
    },
    {
      index: 82,
      id: 'golang-082',
      term: 'Static Binary & Distroless Images',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Compiling with CGO_ENABLED=0 and -ldflags="-s -w" produces a self-contained static binary with zero runtime dependencies. Multi-stage Docker builds copy only this binary into a scratch or distroless image, shrinking containers to ~10–20 MB with minimal CVE surface.',
      exampleLabel: 'Go CLI',
      example: 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o /out/server ./cmd/server',
      pitfall: 'Deploying into FROM scratch without copying CA root certificates (/etc/ssl/certs/ca-certificates.crt) or tzdata, causing every outbound HTTPS call to fail TLS verification.'
    },
    {
      index: 83,
      id: 'golang-083',
      term: 'Backpressure & Bounded Queues',
      tier: 5,
      difficulty: 'Scale',
      definition: 'High-throughput Go services bound every in-memory queue, worker pool, and semaphore so overload is rejected fast (HTTP 429/503) rather than buffering unboundedly into OOM crashes. Non-blocking select with default or context deadlines enforces crisp load shedding.',
      exampleLabel: 'Go',
      example: 'select {\ncase workQueue <- req:\n    return nil\ndefault:\n    return ErrOverloaded // fast-fail backpressure\n}',
      pitfall: 'Spawning an unbounded goroutine per incoming message from Kafka or HTTP without a semaphore, turning a brief downstream slowdown into a total memory collapse.'
    },
    {
      index: 84,
      id: 'golang-084',
      term: 'Context-Aware Rate Limiting (x/time/rate)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'golang.org/x/time/rate implements a concurrency-safe token bucket limiter supporting both immediate shedding (Allow) and deadline-aware pacing (Wait(ctx)). It smooths outbound traffic to protect downstream APIs and databases.',
      exampleLabel: 'Go',
      example: 'limiter := rate.NewLimiter(rate.Limit(500), 50) // 500 req/s, burst 50\nif err := limiter.Wait(ctx); err != nil {\n    return err // context deadline would be exceeded\n}',
      pitfall: 'Setting burst to 0 on rate.NewLimiter(r, 0), which silently denies every single request regardless of the configured refill rate.'
    },
    {
      index: 85,
      id: 'golang-085',
      term: 'Singleflight (x/sync/singleflight)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'singleflight.Group coalesces concurrent in-flight calls for the same key into a single upstream execution and shares the result with all waiting callers. It eliminates cache stampedes (thundering herds) when a hot key expires.',
      exampleLabel: 'Go',
      example: 'v, err, _ := sfGroup.Do(cacheKey, func() (any, error) {\n    return db.FetchProduct(ctx, id)\n})',
      pitfall: 'Passing the first caller request context into the shared singleflight function; if that single caller disconnects, it cancels the work for every other coalesced waiter.'
    },
    {
      index: 86,
      id: 'golang-086',
      term: 'Circuit Breaker & Adaptive Shedding',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Circuit breakers track rolling failure rates to short-circuit calls to degraded dependencies (Open state) and probe recovery gradually (Half-Open). Combined with Little Law concurrency limits, they prevent cascading failures across microservices.',
      exampleLabel: 'Go',
      example: 'res, err := cb.Execute(func() (any, error) {\n    return paymentsClient.Charge(ctx, req)\n})',
      pitfall: 'Counting client 4xx validation errors as dependency failures in the circuit breaker, which trips the breaker open during bad user traffic and takes down healthy backends.'
    },
    {
      index: 87,
      id: 'golang-087',
      term: 'Hedged Requests & Tail-Latency Mitigation',
      tier: 5,
      difficulty: 'Scale',
      definition: 'For idempotent reads, hedged requests fire a backup RPC to another replica if the primary has not responded within the p95 latency threshold, returning whichever finishes first and cancelling the slower call via context.',
      exampleLabel: 'Go',
      example: 'hedgeCtx, cancel := context.WithCancel(ctx)\ndefer cancel()\n// Fire primary; after 15ms timer, fire secondary replica on hedgeCtx',
      pitfall: 'Enabling unbounded hedging during a backend overload incident, which doubles request volume right when replicas are saturated and turns a slowdown into an outage.'
    },
    {
      index: 88,
      id: 'golang-088',
      term: 'gRPC & Protobuf Streaming',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Go is a first-class gRPC runtime, multiplexing unary and bidirectional streaming RPCs over HTTP/2 with strongly typed Protocol Buffers. Interceptors provide uniform deadlines, auth, retries, and metrics across service meshes.',
      exampleLabel: 'Go',
      example: 'conn, err := grpc.NewClient("dns:///orders.internal:9090",\n    grpc.WithTransportCredentials(creds),\n    grpc.WithDefaultServiceConfig(`{"loadBalancingConfig":[{"round_robin":{}}]}`),\n)',
      pitfall: 'Using a single gRPC channel against a Kubernetes ClusterIP Service without headless DNS or L7 load balancing, pinning all HTTP/2 streams onto a single backend pod.'
    },
    {
      index: 89,
      id: 'golang-089',
      term: 'OpenTelemetry Tracing & Context Propagation',
      tier: 5,
      difficulty: 'Scale',
      definition: 'OpenTelemetry propagates W3C TraceContext headers through Go context.Context across HTTP, gRPC, and queue boundaries, correlating spans, metrics, and slog trace IDs across distributed services.',
      exampleLabel: 'Go',
      example: 'ctx, span := tracer.Start(ctx, "checkout.Authorize")\ndefer span.End()\nspan.SetAttributes(attribute.String("currency", "USD"))',
      pitfall: 'Creating spans without defer span.End() or recording high-cardinality values like user IDs as metric labels instead of trace span attributes, exploding Prometheus memory.'
    },
    {
      index: 90,
      id: 'golang-090',
      term: 'Lock-Free Sharding & Cache-Line Padding',
      tier: 5,
      difficulty: 'Scale',
      definition: 'When a single mutex or atomic counter becomes a multi-core bottleneck, sharding state across N buckets (often power-of-two) and padding structs to 64-byte CPU cache lines eliminates lock contention and false sharing.',
      exampleLabel: 'Go',
      example: 'type PaddedCounter struct {\n    val atomic.Int64\n    _   [56]byte // prevent false sharing on 64B cache lines\n}',
      pitfall: 'Adding manual sharding and cache-line padding before profiling with pprof mutex/block profiles proves contention is actually the bottleneck.'
    },
    {
      index: 91,
      id: 'golang-091',
      term: 'Zero-Allocation Parsing & Buffer Reuse',
      tier: 5,
      difficulty: 'Scale',
      definition: 'At tens of thousands of requests per second, avoiding per-request heap allocations cuts CPU and GC tail latency dramatically. Techniques include bytes.Buffer reuse, strconv.AppendInt into caller-owned slices, and streaming decoders.',
      exampleLabel: 'Go',
      example: 'buf := make([]byte, 0, 64)\nbuf = append(buf, "order:"...)\nbuf = strconv.AppendInt(buf, orderID, 10)',
      pitfall: 'Returning a sub-slice of a reused pooled buffer to a caller that retains it asynchronously, resulting in silent data corruption when the next request overwrites the buffer.'
    },
    {
      index: 92,
      id: 'golang-092',
      term: 'io.Copy & sendfile Zero-Copy',
      tier: 5,
      difficulty: 'Scale',
      definition: 'io.Copy automatically checks for io.WriterTo and io.ReaderFrom interfaces so copying an *os.File to a *net.TCPConn delegates to the Linux sendfile or splice syscall, transferring data directly in kernel space without user-space copies.',
      exampleLabel: 'Go',
      example: '// Uses kernel sendfile() automatically on *net.TCPConn\n_, err := io.Copy(tcpConn, file)',
      pitfall: 'Wrapping *net.TCPConn in a custom struct that hides ReadFrom, inadvertently disabling sendfile zero-copy and doubling CPU and memory bandwidth.'
    },
    {
      index: 93,
      id: 'golang-093',
      term: 'Connection Draining & Keep-Alive Tuning',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Under rolling deployments, Go services must disable keep-alives during shutdown, return non-ready on health probes before stopping listeners, and tune MaxIdleConnsPerHost and IdleConnTimeout to match upstream load balancer timeouts.',
      exampleLabel: 'Go',
      example: '// Ensure client IdleConnTimeout is shorter than LB idle timeout\ntr.IdleConnTimeout = 50 * time.Second\ntr.MaxIdleConns = 512\ntr.MaxIdleConnsPerHost = 128',
      pitfall: 'Setting Go HTTP client IdleConnTimeout longer than the load balancer idle timeout (commonly 60 s), causing sporadic EOF errors when reusing half-closed sockets.'
    },
    {
      index: 94,
      id: 'golang-094',
      term: 'Memory Arenas & GC Pressure Reduction',
      tier: 5,
      difficulty: 'Scale',
      definition: 'To cut GC scanning in allocation-heavy services, engineers batch-allocate flat slices of structs (slab/arena style) using integer indices instead of pointers. Pointer-free slices are marked in O(1) time by Go GC.',
      exampleLabel: 'Go',
      example: '// Index-based arena avoids per-node heap allocations and GC pointer scans\ntype Node struct { Left, Right int32; Val int64 }\nnodes := make([]Node, 0, 4096)',
      pitfall: 'Retaining a single live element from a giant slab slice without compacting or recycling slots, holding dead memory hostage indefinitely.'
    },
    {
      index: 95,
      id: 'golang-095',
      term: 'Goroutine Leak Detection (goleak)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Tools like go.uber.org/goleak verify in TestMain or individual tests that no unexpected goroutines remain running after a test completes, catching blocked channel sends and uncancelled background loops before production.',
      exampleLabel: 'Go',
      example: 'func TestMain(m *testing.M) {\n    goleak.VerifyTestMain(m)\n}',
      pitfall: 'Adding broad goleak.IgnoreAnyFunction filters to make failing tests pass instead of fixing the actual missing context cancellation or unclosed worker.'
    },
    {
      index: 96,
      id: 'golang-096',
      term: 'runtime/metrics & Production Telemetry',
      tier: 5,
      difficulty: 'Scale',
      definition: 'The runtime/metrics package provides a stable, low-overhead, lock-free interface to export scheduler latency histograms, GC CPU fraction, live heap bytes, and goroutine counts directly to Prometheus or OpenTelemetry.',
      exampleLabel: 'Go',
      example: 'samples := []metrics.Sample{{Name: "/sched/latencies:seconds"}}\nmetrics.Read(samples)\nhist := samples[0].Value.Float64Histogram()',
      pitfall: 'Monitoring only average CPU utilization while ignoring /sched/latencies:seconds, which reveals CPU starvation and goroutine queueing long before CPU hits 100%.'
    },
    {
      index: 97,
      id: 'golang-097',
      term: 'Profile-Guided Optimization (PGO)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Available since Go 1.21, PGO feeds a representative production CPU profile (default.pgo) back into the compiler to aggressively inline hot call paths and devirtualize frequent interface calls, typically yielding 2–7% free throughput gains.',
      exampleLabel: 'Go CLI',
      example: 'cp prod-cpu.pprof cmd/server/default.pgo\ngo build -pgo=auto ./cmd/server',
      pitfall: 'Generating default.pgo from an artificial synthetic benchmark or cold startup traffic, which steers compiler optimizations away from real production hot paths.'
    },
    {
      index: 98,
      id: 'golang-098',
      term: 'Deterministic Simulation & Clock Injection',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Injecting a Clock interface (or using Go testing/synctest virtual clocks) decouples retry timers, TTL caches, and lease expirations from wall-clock time, allowing distributed protocols to be tested deterministically in milliseconds.',
      exampleLabel: 'Go',
      example: 'type Clock interface {\n    Now() time.Time\n    After(d time.Duration) <-chan time.Time\n}',
      pitfall: 'Writing time.Sleep(2 * time.Second) inside unit tests for timeouts or retries, producing slow, flaky test suites that fail under CI CPU load.'
    },
    {
      index: 99,
      id: 'golang-099',
      term: 'Idempotent Retry with Jittered Backoff',
      tier: 5,
      difficulty: 'Scale',
      definition: 'Distributed Go clients retry only transient errors on idempotent operations using exponential backoff plus random jitter, while respecting the parent context deadline and Retry-After headers to prevent synchronized retry storms.',
      exampleLabel: 'Go',
      example: 'backoff := base * (1 << attempt)\njitter := time.Duration(rand.Int64N(int64(backoff / 2)))\nselect {\ncase <-time.After(backoff + jitter):\ncase <-ctx.Done():\n    return ctx.Err()\n}',
      pitfall: 'Retrying non-idempotent POST mutations without an idempotency key, or using time.After inside a loop without draining or switching to a reusable time.Timer.'
    },
    {
      index: 100,
      id: 'golang-100',
      term: 'Multi-Module Workspace (go.work)',
      tier: 5,
      difficulty: 'Scale',
      definition: 'go.work coordinates simultaneous local development across multiple Go modules without polluting go.mod with temporary replace directives. It enables atomic cross-module refactors while keeping each module independently versioned.',
      exampleLabel: 'Go CLI',
      example: 'go work init ./services/orders ./pkg/events\ngo test ./services/orders/...',
      pitfall: 'Committing a local go.work file into a repository inadvertently, which overrides CI dependency resolution and hides missing version bumps in individual go.mod files.'
    }
  ]
};
