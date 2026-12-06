var quizData = [
    {
        "question": "In ADO.NET, which two objects together form the CONNECTED architecture for reading data?",
        "options": [
            "DataAdapter + DataSet",
            "Connection + DataReader (via Command)",
            "DataTable + DataView",
            "DataView + DataRow"
        ],
        "correctIndex": 1,
        "justification": "✓ Connection + Command + DataReader is the connected model — the DataReader holds an open stream to the DB until closed.\n\n✗ DataAdapter + DataSet — that's the DISCONNECTED model; the adapter fills the DataSet and closes the connection.\n✗ DataTable + DataView — DataTable is in-memory data; DataView is a sortable view of it. Neither needs a live connection.\n✗ DataView + DataRow — both are in-memory constructs after data is fetched."
    },
    {
        "question": "Which is the correct pattern for managing a `SqlConnection` in modern C#?",
        "options": [
            "Call `Close()` only at the end of the method — the GC will call `Dispose()` eventually",
            "Call `Open()` in the constructor and `Close()` in a finalizer",
            "Create the connection once as a `static` field for the app's lifetime",
            "Wrap in `using` (or `await using`) — dispose returns the connection to the pool immediately, even if an exception is thrown"
        ],
        "correctIndex": 3,
        "justification": "✓ `using` guarantees `Dispose()`, which returns the underlying connection to the pool — critical for scaling under load.\n\n✗ 'Close() at the end' — skipped if an exception is thrown; connection leaks until GC.\n✗ 'static field' — SqlConnection is NOT thread-safe; sharing across requests causes corruption. This is a common anti-pattern.\n✗ 'Constructor + finalizer' — finalizers run non-deterministically and slow down GC."
    },
    {
        "question": "You set `Pooling=true` (default). When you call `connection.Close()`, what ACTUALLY happens?",
        "options": [
            "The connection is queued for deferred disposal at the next GC",
            "The connection is reset and returned to a pool — the physical socket stays OPEN for reuse",
            "The physical TCP connection is closed and freed immediately",
            "The connection is destroyed but the next `Open()` re-establishes the TLS handshake from scratch"
        ],
        "correctIndex": 1,
        "justification": "✓ Pooling avoids the expensive TCP + TLS + auth handshake per request. `Close()` resets the connection state and returns it to the pool.\n\n✗ 'Physical TCP closed' — that's `Pooling=false` behavior (slow).\n✗ 'Deferred to GC' — pooling is deterministic; the reset happens on `Close()`.\n✗ 'TLS handshake from scratch' — the entire point of pooling is to skip that."
    },
    {
        "question": "What does `Integrated Security=True` in a SQL Server connection string mean?",
        "options": [
            "The connection uses a self-signed certificate for encryption",
            "The connection reuses the last authenticated session from IIS",
            "The credentials are stored in the connection string as plain text",
            "The app authenticates using the Windows identity of the running process (or user) — no username/password in the string"
        ],
        "correctIndex": 3,
        "justification": "✓ Integrated Security = Windows Authentication. Under IIS / ASP.NET Core, this is often the App Pool identity — be aware of double-hop issues with remote SQL.\n\n✗ 'Plain text in string' — that's `User Id=x;Password=y` (SQL auth).\n✗ 'Self-signed cert' — unrelated; that's `Encrypt=True;TrustServerCertificate=True`.\n✗ 'Reuses IIS session' — no such mechanism."
    },
    {
        "question": "What does `SqlCommand.ExecuteScalar()` return?",
        "options": [
            "The first ROW as a `DataRow`",
            "The entire result set as `object[][]`",
            "The first COLUMN of the first ROW of the result, as `object` — `null` if the result set is empty",
            "The number of rows affected as `int`"
        ],
        "correctIndex": 2,
        "justification": "✓ `ExecuteScalar()` returns `object` — you must cast. Use for `SELECT COUNT(*)`, `SELECT MAX(...)`, `SCOPE_IDENTITY()`, etc.\n\n✗ 'First row as DataRow' — that's `ExecuteReader()` or `DataTable`.\n✗ 'Rows affected as int' — that's `ExecuteNonQuery()`.\n✗ 'Entire result set' — that's `ExecuteReader()`."
    },
    {
        "question": "You run `UPDATE Products SET Price = Price * 1.1 WHERE CategoryId = 3` with `ExecuteNonQuery()`. What does the return value represent?",
        "options": [
            "Always 1, indicating success",
            "The number of rows AFFECTED by the statement, or -1 for statements like DDL that don't apply",
            "The number of statements in the batch",
            "The SQL Server @@ROWCOUNT from the session BEFORE this query"
        ],
        "correctIndex": 1,
        "justification": "✓ `ExecuteNonQuery()` returns `int` = affected rows (for INSERT/UPDATE/DELETE) or -1 for statements that don't affect rows (CREATE TABLE, EXEC, etc.).\n\n✗ 'Always 1' — a common wrong assumption; would be wrong for multi-row updates.\n✗ 'Number of statements' — nope; rowcount per call.\n✗ '@@ROWCOUNT from before' — resets on each statement."
    },
    {
        "question": "A `SqlDataReader` requires an OPEN connection. What does `Read()` actually do on each call?",
        "options": [
            "Executes the query again for the next row",
            "Reads all rows into memory, then iterates locally",
            "Advances to the next row in the open result stream — returns `false` when exhausted",
            "Returns a `DataRow` object"
        ],
        "correctIndex": 2,
        "justification": "✓ `Read()` streams rows from the server one at a time — memory-efficient but requires an open connection.\n\n✗ 'Reads all rows into memory' — that's `DataTable.Load()`, not `Read()`.\n✗ 'Returns DataRow' — returns `bool`; you access columns via `reader[\"Name\"]` or `reader.GetString(i)`.\n✗ 'Re-executes query' — the query runs once; rows stream from the open result set."
    },
    {
        "question": "Which is TRUE about `SqlDataAdapter` vs `SqlDataReader`?",
        "options": [
            "DataReader is faster for large result sets; DataAdapter is faster for small sets",
            "DataAdapter only works with SQL Server; DataReader is generic",
            "DataAdapter fills a DataSet/DataTable and DISCONNECTS — DataReader keeps the connection open until you close it",
            "They are aliases — same functionality"
        ],
        "correctIndex": 2,
        "justification": "✓ DataAdapter is the DISCONNECTED model — the connection is closed once the fill completes. DataReader streams while the connection stays open.\n\n✗ 'Aliases' — different architecture entirely.\n✗ 'Faster/slower based on size' — the trade-off is memory vs. connection hold time, not row count.\n✗ 'DataAdapter SQL Server only' — `SqlDataAdapter` is SQL Server-specific, but `OleDbDataAdapter`, `OdbcDataAdapter`, `MySqlDataAdapter` exist for others."
    },
    {
        "question": "What is a `DataSet` in ADO.NET?",
        "options": [
            "An in-memory cache of tables, relationships, and constraints — fully disconnected from the DB once filled",
            "A single database table's snapshot",
            "A live cursor to a query result",
            "A connection pool"
        ],
        "correctIndex": 0,
        "justification": "✓ DataSet is a mini relational database in memory — multiple tables, relations, constraints. Perfect for disconnected scenarios (mobile, offline).\n\n✗ 'Single table snapshot' — that's `DataTable` (a DataSet can hold many).\n✗ 'Live cursor' — no; it's disconnected.\n✗ 'Connection pool' — unrelated concept."
    },
    {
        "question": "Why does parameterized SQL (`@name`) prevent SQL injection where string concatenation does not?",
        "options": [
            "Parameters are automatically wrapped in single quotes",
            "Parameters are base64-encoded by the driver",
            "Parameters are HTML-encoded before being sent",
            "Parameters are sent as TYPED values out-of-band, never parsed as SQL — the server treats them as data, not code"
        ],
        "correctIndex": 3,
        "justification": "✓ SqlParameter sends the value via RPC (sp_executesql) — never string-interpolated into the SQL text. `' OR '1'='1` becomes a literal string parameter, not a clause.\n\n✗ 'HTML-encoded' — wrong layer entirely.\n✗ 'Wrapped in quotes' — string concatenation with quotes is exactly the vulnerable pattern.\n✗ 'Base64-encoded' — not how parameterization works."
    },
    {
        "question": "To execute a stored procedure with `SqlCommand`, which combination is correct?",
        "options": [
            "`cmd.CommandType = CommandType.Text; cmd.CommandText = \"EXEC dbo.GetOrders\"` — that's the ONLY way",
            "Set `cmd.CommandText = \"{sp:d.o.GetOrders}\"` — brace syntax for procedures",
            "`cmd.CommandType = CommandType.StoredProcedure; cmd.CommandText = \"dbo.GetOrders\";` then add SqlParameters",
            "`cmd.ExecuteStoredProcedure(\"dbo.GetOrders\")` — a dedicated method"
        ],
        "correctIndex": 2,
        "justification": "✓ `CommandType.StoredProcedure` + `CommandText = name` (with or without `dbo.`) + `Parameters.Add` — the canonical pattern.\n\n✗ `CommandType.Text` with EXEC — WORKS but defeats some benefits (plan reuse, metadata) and requires manual parameter format.\n✗ `ExecuteStoredProcedure` — no such method.\n✗ Brace syntax — that's not ADO.NET."
    },
    {
        "question": "Which is the correct pattern for a multi-statement ADO.NET transaction?",
        "options": [
            "Call `conn.BeginTransaction()` after every command individually",
            "Call `BeginTransaction()` and use `TransactionScope` — they are synonyms",
            "Call `conn.BeginTransaction()`, assign to `cmd.Transaction`, then `Commit()` on success or `Rollback()` on exception inside try/catch",
            "Set `SET XACT_ABORT ON` and let SQL Server handle it — no client transaction"
        ],
        "correctIndex": 2,
        "justification": "✓ Every `SqlCommand` inside the transaction MUST have `.Transaction` set — otherwise you get `InvalidOperationException: ExecuteNonQuery requires the command to have a transaction`.\n\n✗ 'BeginTransaction per command' — each is a separate transaction; no atomicity across them.\n✗ 'SET XACT_ABORT only' — that's server-side behavior; the client still needs to commit/rollback explicitly.\n✗ 'TransactionScope synonym' — different APIs; TransactionScope uses MSDTC for cross-DB scenarios."
    },
    {
        "question": "Which async pattern is preferred for ADO.NET in ASP.NET Core?",
        "options": [
            "`await conn.OpenAsync()` / `await cmd.ExecuteReaderAsync()` — frees the thread during I/O wait",
            "Wrap synchronous calls in `Task.Run()`",
            "`conn.Open()` / `cmd.ExecuteReader()` — synchronous methods only",
            "Use `async void` on your repository methods"
        ],
        "correctIndex": 0,
        "justification": "✓ Async ADO.NET APIs (`OpenAsync`, `ExecuteReaderAsync`, `ExecuteScalarAsync`, `ReadAsync`) release the thread during network I/O — critical for ASP.NET Core scaling.\n\n✗ Synchronous only — blocks a thread per request; kills throughput.\n✗ `Task.Run()` wrapping sync — wastes a thread on a busy thread-pool thread.\n✗ `async void` — exceptions escape; use `async Task<T>`."
    },
    {
        "question": "`cmd.ExecuteReader(CommandBehavior.CloseConnection)` — what does this specifically do?",
        "options": [
            "Closes the connection when the COMMAND is disposed",
            "Opens a new connection if the current one is closed",
            "Closes the connection when the READER closes, not when the command completes",
            "Closes the connection when the DataReader is created"
        ],
        "correctIndex": 2,
        "justification": "✓ `CommandBehavior.CloseConnection` ties the connection's lifetime to the DataReader's `Close()`/`Dispose()` — great for passing readers up from repository methods without leaking connections.\n\n✗ 'Opens new connection' — no.\n✗ 'On Command dispose' — it's on the reader.\n✗ 'On DataReader creation' — that would be useless."
    },
    {
        "question": "A stored procedure returns THREE separate result sets. How do you iterate all of them?",
        "options": [
            "Call `ExecuteReader()` three times",
            "Use `ExecuteScalar()` three times",
            "Set `cmd.MultipleResults = true`",
            "Call `reader.NextResult()` after consuming the current set — loop while it returns `true`"
        ],
        "correctIndex": 3,
        "justification": "✓ `SqlDataReader.NextResult()` moves to the next result set. Pattern: `do { while(reader.Read()) {...} } while (reader.NextResult());`\n\n✗ 'ExecuteReader three times' — executes the SP three times.\n✗ `cmd.MultipleResults` — no such property.\n✗ `ExecuteScalar three times` — same problem as above, plus drops additional columns."
    },
    {
        "question": "Why is `SqlDataReader` NOT thread-safe, and what's the practical implication?",
        "options": [
            "It requires a `Mutex` around every `Read()` call",
            "It streams rows on an open connection — the reader and its connection must stay on one thread's execution context for the request's lifetime",
            "It is thread-safe in .NET 6+ but not in .NET Framework",
            "It uses a shared static lock internally — slow under load"
        ],
        "correctIndex": 1,
        "justification": "✓ SqlDataReader is a stateful stream — reading from two threads corrupts the stream state. Keep it on the request thread (or use async `await`) and dispose promptly.\n\n✗ 'Shared static lock' — no such thing.\n✗ 'Requires Mutex' — no.\n✗ '.NET 6 makes it thread-safe' — it doesn't; the docs still say one read at a time."
    },
    {
        "question": "What does `SqlBulkCopy` do that a loop of `ExecuteNonQuery()` INSERTs cannot?",
        "options": [
            "Works only with `DataTable`, never `IDataReader`",
            "Encrypts rows in transit",
            "Bypasses permissions to insert into tables you can't normally write",
            "Streams large volumes of rows directly into a table using a minimally-logged bulk insert protocol — orders of magnitude faster than row-by-row inserts"
        ],
        "correctIndex": 3,
        "justification": "✓ SqlBulkCopy uses `bcp`-style bulk insert — dramatically faster (10-100x) for hundreds of thousands of rows.\n\n✗ 'Encrypts in transit' — encryption is TLS/Always Encrypted, unrelated.\n✗ 'Bypasses permissions' — no; you still need INSERT permission.\n✗ 'Only DataTable' — accepts `DataTable`, `DataRow[]`, or `IDataReader` — including a SqlDataReader from another DB."
    },
    {
        "question": "You want to capture a stored procedure's OUTPUT parameter. What is the correct sequence?",
        "options": [
            "Use `cmd.Parameters[\"@out\"].Value` BEFORE execution — the value is bound up front",
            "Call `cmd.ExecuteReader()` and check `reader[0]`",
            "Add a parameter with `Direction = Output`; execute the command; read `param.Value` after execution",
            "Use `cmd.ExecuteScalar()` — it captures the first output parameter automatically"
        ],
        "correctIndex": 2,
        "justification": "✓ Set `Direction = ParameterDirection.Output`, execute, then read `.Value`. Note: `ExecuteNonQuery()` MUST be called even if you don't use the rowcount.\n\n✗ 'ExecuteScalar captures output' — no; ExecuteScalar is for result set scalars.\n✗ 'Read before execution' — the value is only populated AFTER the SP runs.\n✗ 'reader[0]' — that's a result set column, not an output parameter."
    },
    {
        "question": "How do you read a stored procedure's RETURN value (e.g., `RETURN 0` on success)?",
        "options": [
            "Use `cmd.ExecuteScalar()`",
            "Add a parameter with `Direction = ReturnValue` — SqlCommand fills it after execution",
            "`RETURN` values cannot be read in ADO.NET",
            "Read `cmd.ExecuteNonQuery()` — that's the return value"
        ],
        "correctIndex": 1,
        "justification": "✓ `ParameterDirection.ReturnValue` captures the SP's RETURN int. Requires `CommandType.StoredProcedure`.\n\n✗ 'ExecuteNonQuery returns it' — returns affected rows, not the SP return code.\n✗ 'Cannot be read' — it can, via ReturnValue direction.\n✗ 'ExecuteScalar' — returns first column/row of a result set, not the return code."
    },
    {
        "question": "A `SqlException` is thrown. Which property gives you the specific SQL Server error NUMBER (e.g., 2627 for unique constraint violation)?",
        "options": [
            "`ex.Message.Contains(\"2627\")` — the message is the only source",
            "`ex.HResult` — same as SQL error number",
            "`ex.Number` — the numeric error code; also `ex.Class` for severity",
            "`ex.Status`"
        ],
        "correctIndex": 2,
        "justification": "✓ `SqlException.Number` is the SQL Server error code. Wrap error handling on `ex.Number == 2627` (unique) or `2601` (duplicate key).\n\n✗ 'Message search' — fragile; localization breaks it.\n✗ 'HResult' — the .NET HRESULT, not the SQL error number.\n✗ 'Status' — no such property on SqlException."
    },
    {
        "question": "What's the DEFAULT `CommandTimeout` on a `SqlCommand`, and why does it matter?",
        "options": [
            "30 seconds — a slow query will throw SqlException unless you increase the timeout",
            "0 (no timeout) — queries wait forever",
            "5 seconds",
            "60 seconds"
        ],
        "correctIndex": 0,
        "justification": "✓ Default is 30 seconds. Long-running reports need `cmd.CommandTimeout = 0` (infinite) or a larger value. The default trips up developers on slow queries.\n\n✗ 0 — that's the 'infinite' setting, not the default.\n✗ 5s — too short for the default.\n✗ 60s — also not the default."
    },
    {
        "question": "You want a transaction with no dirty reads AND no non-repeatable reads, but phantoms are acceptable. Which isolation level?",
        "options": [
            "Repeatable Read",
            "Read Committed",
            "Read Uncommitted",
            "Serializable"
        ],
        "correctIndex": 0,
        "justification": "✓ Repeatable Read holds shared locks for the transaction — re-reads return the same values (no non-repeatable reads). Phantoms (new rows matching the WHERE) can still appear.\n\n✗ Read Uncommitted — dirty reads possible (worst).\n✗ Serializable — eliminates phantoms too; heavier locking.\n✗ Read Committed — allows non-repeatable reads."
    },
    {
        "question": "You build a single `SqlCommand` with two semicolon-separated SELECTs and call `ExecuteReader()`. What happens?",
        "options": [
            "The second SELECT is silently dropped",
            "An exception is thrown for multiple statements",
            "Only the first SELECT runs",
            "Both SELECTs return data — `reader.NextResult()` moves from the first to the second result set"
        ],
        "correctIndex": 3,
        "justification": "✓ ADO.NET supports batch statements — `NextResult()` walks the result sets. Useful for multi-query reads on one round trip.\n\n✗ 'First only' — both run.\n✗ 'Exception' — valid.\n✗ 'Second dropped' — no; both execute."
    },
    {
        "question": "Which is TRUE about closing a `SqlConnection` while a `SqlDataReader` is still open?",
        "options": [
            "The reader continues to work — connections and readers are independent",
            "Close() automatically closes all readers",
            "The reader throws but the connection stays open",
            "The connection Close() blocks until the reader is closed first, or throws if `MultipleActiveResultSets` is disabled"
        ],
        "correctIndex": 3,
        "justification": "✓ Without MARS (`MultipleActiveResultSets=True`), an open DataReader locks the connection. Closing the connection first throws or blocks.\n\n✗ 'Reader keeps working' — no; the reader depends on the connection.\n✗ 'Close() auto-closes readers' — it doesn't; you must close the reader first.\n✗ 'Reader throws but connection open' — the closing sequence fails before both close."
    },
    {
        "question": "What does `MultipleActiveResultSets=True` (MARS) enable, and what's the trade-off?",
        "options": [
            "Multiple simultaneous SqlCommands on the SAME connection — at the cost of slightly more server resources per connection",
            "Multiple simultaneous connections per process",
            "Better connection pooling",
            "Bulk insert performance"
        ],
        "correctIndex": 0,
        "justification": "✓ MARS allows multiple open readers on ONE connection — useful when you iterate a reader and issue more commands inside the loop. Trade-off: more server memory per connection.\n\n✗ 'Multiple connections' — that's pooling, not MARS.\n✗ 'Better pooling' — unrelated.\n✗ 'Bulk insert' — different feature (SqlBulkCopy)."
    },
    {
        "question": "In a modern ASP.NET Core app, what is the role of `Program.cs`?",
        "options": [
            "Only holds configuration JSON",
            "Only handles static files",
            "Only defines controllers",
            "The entry point — builds the host, registers services (DI), and configures the middleware pipeline"
        ],
        "correctIndex": 3,
        "justification": "✓ `Program.cs` orchestrates `WebApplication.CreateBuilder()`, `builder.Services.Add...`, `app.Use...`, `app.Map...`. The old `Startup.cs` was merged into `Program.cs` in .NET 6+.\n\n✗ 'Only config JSON' — config lives in `appsettings.json`.\n✗ 'Only controllers' — controllers are registered, not defined here.\n✗ 'Only static files' — `app.UseStaticFiles()` is one line, but that's just part of the pipeline."
    },
    {
        "question": "You have `app.UseAuthentication()`, `app.UseAuthorization()`, `app.UseCors()`, `app.MapControllers()`. Which ORDER is correct?",
        "options": [
            "Authorization → CORS → Authentication → MapControllers",
            "Authentication → Authorization → CORS → MapControllers",
            "MapControllers → Authorization → Authentication → CORS",
            "CORS → Authentication → Authorization → MapControllers"
        ],
        "correctIndex": 3,
        "justification": "✓ CORS must run before auth (preflight requests have no credentials), then auth → authorization, then endpoints.\n\n✗ 'MapControllers first' — endpoints must be last.\n✗ 'Authorization before Authentication' — authorization needs an authenticated principal.\n✗ 'CORS after auth' — preflight would be blocked by auth."
    },
    {
        "question": "What's the difference between `app.Use()`, `app.Run()`, and `app.Map()` in the pipeline?",
        "options": [
            "They are synonyms",
            "Use = middleware with next(); Run = terminal middleware (short-circuits); Map = branch by path prefix",
            "Use is legacy; the others replace it",
            "Use = inline endpoints; Run = only for exceptions; Map = only for WebSockets"
        ],
        "correctIndex": 1,
        "justification": "✓ `Use` calls `next()` to continue the pipeline. `Run` terminates — never calls next. `Map(\"/path\", ...)` branches the pipeline for a URL prefix.\n\n✗ 'Synonyms' — completely different roles.\n✗ Wrong descriptions.\n✗ 'Use is legacy' — all three are current."
    },
    {
        "question": "Which DI lifetime should a `DbContext` typically use?",
        "options": [
            "Transient — new instance every resolution",
            "Either Transient or Singleton depending on size",
            "Singleton — one per app; best performance",
            "Scoped — one per HTTP request, matching the request's unit of work"
        ],
        "correctIndex": 3,
        "justification": "✓ DbContext is designed as a SCOPED service — one per request. Registering it as Singleton causes concurrency bugs (DbContext is not thread-safe). Transient works but creates excess instances.\n\n✗ Singleton — captured DbContext breaks under concurrent requests.\n✗ Transient — works but wasteful; every resolution gets a new context.\n✗ 'Either' — only Scoped is the recommended default."
    },
    {
        "question": "A Singleton service takes a Scoped service in its constructor. What happens?",
        "options": [
            "You get a captive dependency — the Scoped object lives for the app's lifetime, defeating per-request state. Modern DI throws `InvalidOperationException` at startup for built-in container",
            "The DI container promotes the Scoped to Singleton automatically",
            "It works fine — the container re-creates the scoped service per request",
            "Compilation fails"
        ],
        "correctIndex": 0,
        "justification": "✓ A Singleton capturing a Scoped is a captive dependency. ASP.NET Core's built-in DI detects this at build time and throws. Fix: inject `IServiceScopeFactory` and create a scope manually.\n\n✗ 'Promoted automatically' — no such promotion.\n✗ 'Works fine' — no; the scoped service leaks.\n✗ 'Compilation fails' — the compiler doesn't know DI lifetimes; it's a runtime check."
    },
    {
        "question": "What is a Minimal API in ASP.NET Core 6+?",
        "options": [
            "An API without JSON serialization",
            "A shim over controllers — same engine, different syntax",
            "A reduced feature-set of controllers with no model binding",
            "Endpoints defined with `MapGet`/`MapPost` in `Program.cs` without controllers — lower ceremony, better perf for small APIs"
        ],
        "correctIndex": 3,
        "justification": "✓ Minimal APIs skip controller discovery, routing attributes, and model-binding via `[FromBody]`. Just `app.MapGet(\"/users/{id}\", (int id) => ...)`.\n\n✗ 'Shim over controllers' — genuinely different endpoint implementation.\n✗ 'No model binding' — they DO bind (via parameters).\n✗ 'No JSON' — same JSON serializer."
    },
    {
        "question": "Which attribute explicitly tells ASP.NET Core to bind a value from the request BODY?",
        "options": [
            "`[FromBody]` — deserializes from JSON/XML content",
            "`[FromHeader]`",
            "`[FromForm]` — that's also body-based but only for form-encoded",
            "`[FromRoute]`"
        ],
        "correctIndex": 0,
        "justification": "✓ `[FromBody]` uses the input formatter (System.Text.Json by default) to deserialize the request body.\n\n✗ `[FromForm]` — binds form-encoded body, not JSON.\n✗ `[FromHeader]` — reads a header.\n✗ `[FromRoute]` — reads a route parameter."
    },
    {
        "question": "What does `[ApiController]` on a controller class enable AUTOMATICALLY?",
        "options": [
            "Swagger generation only",
            "Authentication only",
            "Automatic 400 responses on invalid ModelState + required attribute routing + inference of binding sources",
            "HTTPS enforcement"
        ],
        "correctIndex": 2,
        "justification": "✓ `[ApiController]` opts into API conventions — the biggest being auto-400 with `ProblemDetails` on model validation failure (no need for `if (!ModelState.IsValid)`).\n\n✗ 'Authentication' — separate (`[Authorize]`).\n✗ 'Swagger' — separate (`AddSwaggerGen`).\n✗ 'HTTPS' — separate (`UseHttpsRedirection`)."
    },
    {
        "question": "You want a route that matches `/api/products/42` but NOT `/api/products/abc`. Which is the correct route constraint?",
        "options": [
            "`[HttpGet(\"{id:int}\")]`",
            "`[HttpGet(\"{id}\")]`",
            "`[HttpGet(\"{id:long}\")]`",
            "`[HttpGet(\"{id:regex(^\\\\d+$)}\")]`"
        ],
        "correctIndex": 0,
        "justification": "✓ `{id:int}` matches only integer segments — /abc returns 404 without hitting your action.\n\n✗ `{id}` — matches any string (including /abc).\n✗ Regex — works but verbose; `int` is the canonical choice.\n✗ `long` — works too, but would also accept values outside the int range; use when you expect large IDs."
    },
    {
        "question": "Razor Pages vs MVC in ASP.NET Core — what's the fundamental difference?",
        "options": [
            "MVC requires more configuration",
            "Razor Pages is only for static sites",
            "Razor Pages does not support model binding",
            "Razor Pages organizes the app around page-centric files (`.cshtml` + `.cshtml.cs` PageModel); MVC organizes by controller/action. Both build on the same pipeline"
        ],
        "correctIndex": 3,
        "justification": "✓ Razor Pages = page-per-file model. MVC = controller/action model. Both are first-class in ASP.NET Core and can coexist.\n\n✗ 'Static sites only' — no; full server-side rendering.\n✗ 'MVC requires more config' — both are template-generated.\n✗ 'No model binding' — Razor Pages fully supports model binding."
    },
    {
        "question": "What is the correct ORDER of filter execution in an ASP.NET Core action?",
        "options": [
            "Result → Action → Authorization → Resource → Exception",
            "Exception → Authorization → Resource → Action → Result",
            "Authorization → Resource → Action → Exception → Result",
            "Action → Result → Authorization → Exception → Resource"
        ],
        "correctIndex": 2,
        "justification": "✓ Authorization → Resource → Action → Exception → Result — the ASP.NET Core filter pipeline order. Each type has `OnExecuting` and `OnExecuted` phases.\n\n✗ Wrong orderings — each of these puts a filter before authorization, which is a security risk.\n✗ Similar mismatch.\n✗ Same."
    },
    {
        "question": "What's the difference between authentication and authorization in ASP.NET Core?",
        "options": [
            "Authentication determines WHO you are; authorization determines WHAT you can do",
            "Authorization determines WHO you are; authentication determines WHAT you can do",
            "Both are handled by the same middleware",
            "They are synonyms"
        ],
        "correctIndex": 0,
        "justification": "✓ Authentication = identity (login). Authorization = permissions (can you access this?). Auth happens first, then authz.\n\n✗ 'Synonyms' — distinct concerns.\n✗ 'Reversed' — backward.\n✗ 'Same middleware' — `UseAuthentication()` and `UseAuthorization()` are separate."
    },
    {
        "question": "You're setting up JWT Bearer authentication. Which of these is NOT validated by default when you configure `JwtBearerOptions`?",
        "options": [
            "Lifetime (`ValidateLifetime`)",
            "Audience (`ValidAudience`)",
            "The algorithm's specific private key — you only configure the public signing key",
            "Issuer (`ValidIssuer`)"
        ],
        "correctIndex": 2,
        "justification": "✓ You configure the PUBLIC signing key (via `IssuerSigningKey` or discovery document). The private key lives on the auth server — the API never sees it.\n\n✗ Issuer — validated by default (set `ValidateIssuer=true`).\n✗ Audience — validated (`ValidateAudience=true`).\n✗ Lifetime — validated (`ValidateLifetime=true`)."
    },
    {
        "question": "What's the difference between `IOptions<T>`, `IOptionsSnapshot<T>`, and `IOptionsMonitor<T>`?",
        "options": [
            "Only IOptions supports validation",
            "They are aliases",
            "IOptions = Scoped; IOptionsSnapshot = Transient; IOptionsMonitor = Singleton",
            "IOptions = Singleton (never reloads); IOptionsSnapshot = Scoped (reloads per request); IOptionsMonitor = Singleton with change notifications"
        ],
        "correctIndex": 3,
        "justification": "✓ IOptions: singleton, no reloads. IOptionsSnapshot: scoped, reloads config per request. IOptionsMonitor: singleton + `.OnChange` events for live updates.\n\n✗ 'Aliases' — distinct lifetimes.\n✗ Wrong pairing.\n✗ 'Only IOptions validates' — all three support `ValidateDataAnnotations`."
    },
    {
        "question": "Why prefer `IHttpClientFactory` over `new HttpClient()`?",
        "options": [
            "It is faster by 100x",
            "It pools and manages underlying `HttpMessageHandler` instances — avoiding socket exhaustion from disposing HttpClients, while still rotating DNS",
            "`new HttpClient()` does not work in ASP.NET Core",
            "It is required for HTTPS"
        ],
        "correctIndex": 1,
        "justification": "✓ Creating HttpClients per request leaks sockets (TIME_WAIT). Static HttpClients never pick up DNS changes. IHttpClientFactory solves both.\n\n✗ '100x faster' — no dramatic perf difference; the benefit is correctness.\n✗ 'Required for HTTPS' — unrelated.\n✗ 'Doesn't work' — works fine, just incorrect for frequent use."
    },
    {
        "question": "You need a long-running background task (e.g., processing a queue) in ASP.NET Core. What's the correct base class?",
        "options": [
            "`Timer` from `System.Threading`",
            "`BackgroundService` — an abstract base class implementing `IHostedService` with a `ExecuteAsync(CancellationToken)` method",
            "`IHostedService` implemented manually — the recommended pattern for complex work",
            "`Task.Run()` inside a controller action"
        ],
        "correctIndex": 1,
        "justification": "✓ `BackgroundService` is the standard abstraction — override `ExecuteAsync` and register with `AddHostedService<T>()`. Handles graceful shutdown via the token.\n\n✗ `Task.Run` in a controller — orphaned when the request ends; no shutdown hook.\n✗ 'IHostedService implemented manually' — works, but `BackgroundService` is the built-in base that most apps use.\n✗ `Timer` — could work but doesn't integrate with the DI host lifecycle."
    },
    {
        "question": "Which health check endpoint tells Kubernetes that the app is ALIVE (vs. READY to serve traffic)?",
        "options": [
            "`/hc` — Kubernetes convention",
            "`/health/ready` — liveness",
            "`/health/live` — liveness (process is running); `/health/ready` — readiness (dependencies up)",
            "`/health` — both"
        ],
        "correctIndex": 2,
        "justification": "✓ Liveness = is the process healthy enough not to restart. Readiness = can it serve traffic (DB reachable, cache warm). K8s uses both.\n\n✗ 'Reversed' — a common mistake.\n✗ '`/health` for both' — possible but loses the distinction.\n✗ '`/hc`' — no such convention; the URL is whatever you configure."
    },
    {
        "question": "You configure `AddCors` with a specific origin. Where should `UseCors()` be placed in the pipeline?",
        "options": [
            "At the very end, right before `MapControllers`",
            "After `UseAuthorization`",
            "Before `UseRouting`",
            "Between `UseRouting` and `UseAuthorization`, so preflight OPTIONS requests are not blocked by auth"
        ],
        "correctIndex": 3,
        "justification": "✓ CORS must be after `UseRouting` (so it knows the endpoint) but before `UseAuthentication`/`UseAuthorization` — otherwise preflight requests (which have no auth) get rejected.\n\n✗ 'At the very end' — too late; auth runs first.\n✗ 'Before UseRouting' — no route context.\n✗ 'After UseAuthorization' — preflight is blocked."
    },
    {
        "question": "What does ASP.NET Core Output Caching (`.NET 7+`) actually cache?",
        "options": [
            "The full HTTP response — server-side, keyed by route + query + select headers, with explicit tags for eviction",
            "Only JSON bodies",
            "Only static files",
            "Only the DB query result inside the action"
        ],
        "correctIndex": 0,
        "justification": "✓ Output caching stores the fully-serialized HTTP response server-side. Different from Response Caching (which is client/proxy-driven).\n\n✗ 'Only static files' — that's `UseStaticFiles()`.\n✗ 'Only JSON' — full response, any content type.\n✗ 'Only DB result' — separate concern (EF compiled queries, etc.)."
    },
    {
        "question": "The rate limiter (`AddRateLimiter`) is added to the pipeline with `.UseRateLimiter()`. When should it run?",
        "options": [
            "As early as possible after routing — before auth for unauthenticated paths, after auth if the limit is per-user",
            "Only inside controllers",
            "Only for static files",
            "Only at the very end after `MapControllers`"
        ],
        "correctIndex": 0,
        "justification": "✓ Position matters: global rate limiting before auth limits anonymous floods; per-user limiting needs auth first. `.UseRateLimiter()` goes where the policy needs it.\n\n✗ 'At the end' — too late; the request already executed.\n✗ 'Inside controllers' — that's manual counting, not the middleware.\n✗ 'Static files' — unrelated."
    },
    {
        "question": "You want to share an `IDbConnection` per HTTP request across multiple repositories. Which DI lifetime?",
        "options": [
            "Singleton — the connection is thread-safe",
            "Transient — new connection per repository call",
            "Per-thread — ThreadLocal",
            "Scoped — one connection per request, disposed at request end"
        ],
        "correctIndex": 3,
        "justification": "✓ Scoped matches the request unit-of-work. Dispose on request end returns to the pool. Multiple repos share the connection within one request safely.\n\n✗ 'Singleton' — SqlConnection is NOT thread-safe; multiple requests will corrupt it.\n✗ 'Transient' — works but opens/closes more often than needed; loses transaction scope.\n✗ 'ThreadLocal' — thread-pool threads are reused across requests; state leaks."
    },
    {
        "question": "Where should you read the SQL Server connection string in ASP.NET Core?",
        "options": [
            "Directly from `Environment.GetEnvironmentVariable(\"SQL_CONN\")`",
            "Inside each repository's constructor",
            "`builder.Configuration.GetConnectionString(\"Default\")` — merges appsettings, environment variables, and User Secrets",
            "Hard-coded in `Program.cs`"
        ],
        "correctIndex": 2,
        "justification": "✓ `GetConnectionString` reads from the `ConnectionStrings` section — honoring appsettings + env vars + User Secrets. Clean and testable.\n\n✗ 'Environment.GetEnvironmentVariable directly' — bypasses the config hierarchy.\n✗ 'Hard-coded' — no; use config.\n✗ 'In each repo constructor' — the connection string should be config-driven and injected."
    },
    {
        "question": "You're writing a repository with ADO.NET in ASP.NET Core. Which pattern scales best?",
        "options": [
            "A shared static connection with a lock",
            "A long-lived Singleton connection",
            "Each method opens its own connection",
            "Inject `IDbConnection` as Scoped — one connection per request, shared across repos — and use async APIs inside the action"
        ],
        "correctIndex": 3,
        "justification": "✓ Scoped connection + async APIs is the recommended pattern. It respects transactions across repositories within a request and avoids pool churn.\n\n✗ 'Each method opens own connection' — works but excessive opens; hard to share transactions.\n✗ 'Singleton' — thread-unsafe.\n✗ 'Shared + lock' — kills concurrency."
    },
    {
        "question": "Which is TRUE about async ADO.NET inside an ASP.NET Core controller action?",
        "options": [
            "Use `Task.Run(() => cmd.ExecuteReader())` to free the thread",
            "`async Task<IActionResult>` with `await cmd.ExecuteReaderAsync(ct)` — pass the request's `HttpContext.RequestAborted` token",
            "Synchronous calls are faster in controllers",
            "Only `ExecuteScalarAsync` is truly async"
        ],
        "correctIndex": 1,
        "justification": "✓ Async action methods with `ExecuteReaderAsync` free the thread during DB I/O. Passing `RequestAborted` cancels the query when the client disconnects.\n\n✗ 'Sync faster' — true for tiny queries but blocks the thread under load.\n✗ 'Task.Run wrapping sync' — wastes a thread on a busy pool thread.\n✗ 'Only ExecuteScalarAsync' — all Execute* methods have async variants."
    },
    {
        "question": "ADO.NET vs EF Core — when would you deliberately choose ADO.NET?",
        "options": [
            "Only in .NET Framework",
            "When you need raw performance, complex queries EF can't translate, or fine-grained control over SQL and transaction scope",
            "When using SQLite",
            "Never — EF Core is always better"
        ],
        "correctIndex": 1,
        "justification": "✓ ADO.NET shines for: raw SQL performance, complex reporting queries, precise control over query plan, bulk operations. EF Core is better for CRUD-heavy apps with domain models.\n\n✗ 'EF always better' — false; production code often mixes both.\n✗ 'Only .NET Framework' — works in .NET 8/9.\n✗ 'SQLite' — both support SQLite."
    },
    {
        "question": "Which configuration source has the HIGHEST precedence in ASP.NET Core by default?",
        "options": [
            "appsettings.json",
            "User Secrets",
            "Environment variables and command-line args (loaded last, override appsettings and User Secrets)",
            "appsettings.Development.json"
        ],
        "correctIndex": 2,
        "justification": "✓ Later sources override earlier ones. Default order: appsettings → appsettings.{Env} → User Secrets (dev) → Env Vars → Command-line. Env vars win unless you explicitly add more sources after them.\n\n✗ appsettings — loaded first, overridden.\n✗ User Secrets — loaded before env vars.\n✗ appsettings.Development — before User Secrets and env vars."
    },
    {
        "question": "What's the practical difference between `ILogger` and `ILogger<T>`?",
        "options": [
            "They are identical",
            "`ILogger<T>` only works in ASP.NET Core, not console apps",
            "`ILogger` is deprecated",
            "`ILogger<T>` carries a CATEGORY = typeof(T).FullName — enabling per-category filtering in config"
        ],
        "correctIndex": 3,
        "justification": "✓ `ILogger<T>` adds a `CategoryName` (usually the class's full name) — lets you set log levels per category in appsettings. `ILogger` has no category.\n\n✗ 'Deprecated' — both are current.\n✗ 'Identical' — category is the difference.\n✗ 'Only web' — works in any .NET app."
    },
    {
        "question": "Why add `app.UseHttpsRedirection()` early in the pipeline?",
        "options": [
            "It redirects HTTP to HTTPS — typically placed after `UseHttpsRedirection` should come before any logic that might leak data over HTTP",
            "It only works in Development",
            "It blocks all HTTP requests without TLS 1.3",
            "It compresses responses over HTTPS"
        ],
        "correctIndex": 0,
        "justification": "✓ Redirect HTTP → HTTPS early. In production behind a reverse proxy, configure `ForwardedHeaders` so the redirect respects `X-Forwarded-Proto`.\n\n✗ 'Blocks without TLS 1.3' — no; uses 302 redirect.\n✗ 'Only Development' — meant for production.\n✗ 'Compresses over HTTPS' — that's Response Compression middleware."
    },
    {
        "question": "You're using ASP.NET Core User Secrets in development. Where are they actually stored?",
        "options": [
            "In the user's profile folder (e.g., `%APPDATA%\\Microsoft\\UserSecrets\\<id>`) — never in source control",
            "In environment variables",
            "In `appsettings.json` in the project folder",
            "In `Properties/secrets.json` — committed to source control"
        ],
        "correctIndex": 0,
        "justification": "✓ User Secrets live outside the project — in the user's AppData profile keyed by project ID. Perfect for local dev credentials.\n\n✗ 'In appsettings.json' — defeats the purpose.\n✗ 'Committed secrets.json' — never commit secrets.\n✗ 'In env vars' — that's a different provider."
    },
    {
        "question": "A middleware short-circuits by NOT calling `next()`. What happens?",
        "options": [
            "The next middleware runs anyway",
            "The request stops — no downstream middleware runs; the response status and body come from the short-circuiting middleware",
            "The browser reloads the page",
            "The pipeline throws"
        ],
        "correctIndex": 1,
        "justification": "✓ Short-circuiting is a legitimate pattern — e.g., `UseStatusCodePages`, auth challenges, rate limiter. The response is whatever you wrote.\n\n✗ 'Throws' — no.\n✗ 'Browser reload' — no.\n✗ 'Runs anyway' — calling `next()` is the way downstream code runs."
    },
    {
        "question": "Where can you read the currently matched endpoint inside middleware?",
        "options": [
            "Only inside controllers",
            "`HttpContext.GetRouteData()` — a routing API",
            "`HttpContext.Request.RouteValues` only",
            "`HttpContext.GetEndpoint()` — populated AFTER `UseRouting()`"
        ],
        "correctIndex": 3,
        "justification": "✓ `HttpContext.GetEndpoint()` returns the endpoint chosen by routing. Must be called after `UseRouting()` — before that, it returns null.\n\n✗ 'RouteValues only' — those are route PARAMETERS, not the endpoint metadata.\n✗ 'Only inside controllers' — middleware can access it too.\n✗ 'GetRouteData' — that returns RouteData, not the Endpoint."
    },
    {
        "question": "`HttpContext.RequestServices` — when should you use it directly?",
        "options": [
            "Only for logging",
            "Never — it's deprecated",
            "Always — it's the fastest way to resolve services",
            "Rarely — prefer constructor injection; use RequestServices only in middleware or when constructing per-request dependencies dynamically"
        ],
        "correctIndex": 3,
        "justification": "✓ RequestServices is a service locator — hides dependencies, hurts testability. Use it only in infrastructure code (middleware, filters) where constructor injection isn't possible.\n\n✗ 'Always fastest' — no; and it's an anti-pattern.\n✗ 'Deprecated' — still supported.\n✗ 'Only for logging' — no such restriction."
    },
    {
        "question": "You need to know if the app is running in Development or Production. Which is correct?",
        "options": [
            "`Configuration[\"ASPNETCORE_ENVIRONMENT\"]` — reading directly from config",
            "`Environment.GetEnvironmentVariable(\"ENV\")`",
            "`Debugger.IsAttached`",
            "`app.Environment.IsDevelopment()` (or `IsProduction`, `IsStaging`, or check `EnvironmentName` directly)"
        ],
        "correctIndex": 3,
        "justification": "✓ `IWebHostEnvironment.EnvironmentName` / `.IsDevelopment()` — populated from `ASPNETCORE_ENVIRONMENT`. Use these helpers.\n\n✗ 'Reading config directly' — works but bypasses helpers that handle the string comparison.\n✗ 'Env var' — the framework reads ASPNETCORE_ENVIRONMENT into `IWebHostEnvironment`.\n✗ 'Debugger.IsAttached' — determines debugging, not environment."
    },
    {
        "question": "How does `appsettings.Production.json` interact with `appsettings.json`?",
        "options": [
            "It is IGNORED in production — only appsettings.json loads",
            "You must load it manually with `AddJsonFile`",
            "It overrides specific keys from appsettings.json in the Production environment — merged, not replaced",
            "It replaces appsettings.json entirely"
        ],
        "correctIndex": 2,
        "justification": "✓ The environment-specific file is loaded AFTER appsettings.json and overrides matching keys. Non-overridden keys come from appsettings.json.\n\n✗ 'Replaces entirely' — a common belief; only matching keys override.\n✗ 'Ignored in Production' — loaded based on `ASPNETCORE_ENVIRONMENT=Production`.\n✗ 'Manual load' — automatic in the default host."
    },
    {
        "question": "What does `ProblemDetails` (RFC 7807) provide in ASP.NET Core error responses?",
        "options": [
            "A JSON error shape with standard fields (`type`, `title`, `status`, `detail`, `instance`) — enabling clients to handle errors uniformly",
            "A specific CSS style for error pages",
            "A binary error format",
            "A replacement for HTTP status codes"
        ],
        "correctIndex": 0,
        "justification": "✓ ProblemDetails standardizes error JSON across APIs — clients can parse one shape. `builder.Services.AddProblemDetails()` + `app.UseExceptionHandler()` enables it.\n\n✗ 'Binary format' — JSON.\n✗ 'CSS style' — not styling.\n✗ 'Replaces status codes' — status codes stay; ProblemDetails adds a body."
    },
    {
        "question": "How does ASP.NET Core prevent CSRF attacks on forms?",
        "options": [
            "CORS policies",
            "Auto-injected `__RequestVerificationToken` hidden field validated server-side by `[ValidateAntiForgeryToken]` / tag helpers",
            "HTTPS only",
            "JWT authentication"
        ],
        "correctIndex": 1,
        "justification": "✓ Anti-forgery tokens bind the form to the user's session. In ASP.NET Core, `<form>` tag helper injects the token; `[AutoValidateAntiforgeryToken]` or default MVC validation checks it.\n\n✗ 'HTTPS only' — HTTPS prevents sniffing, not forged requests.\n✗ 'JWT authentication' — JWT in a header is immune to traditional CSRF but doesn't protect cookie-based flows.\n✗ 'CORS policies' — restrict cross-origin calls but don't validate intent."
    },
    {
        "question": "Which is TRUE about session state in ASP.NET Core?",
        "options": [
            "It requires a database",
            "It is enabled by default",
            "You must explicitly `AddSession`, configure a cache (memory, Redis, SQL), and call `UseSession` — plus session cookies are signed but NOT encrypted",
            "It is stored in memory on the web server only"
        ],
        "correctIndex": 2,
        "justification": "✓ Session is opt-in. Configure `AddSession` + `IDistributedCache`. Session cookies hold a signed ID; the DATA lives in the cache, encrypted only if you use `IDataProtector` on values.\n\n✗ 'Enabled by default' — no.\n✗ 'Memory only' — Redis/SQL providers exist.\n✗ 'Requires DB' — memory or Redis work too."
    },
    {
        "question": "You configure `AddDistributedMemoryCache()`. What does this do for session state?",
        "options": [
            "Stores sessions in cookies",
            "Stores session data in each server's memory — sessions do NOT persist across restarts and are not shared across nodes",
            "Requires Redis",
            "Makes sessions shared across multiple servers"
        ],
        "correctIndex": 1,
        "justification": "✓ `AddDistributedMemoryCache` is a distributed-cache INTERFACE backed by in-memory storage. It's useful for single-server dev, but sessions don't survive restarts and aren't shared across nodes. Use Redis/SQL for production multi-node.\n\n✗ 'Shared across servers' — opposite.\n✗ 'Requires Redis' — that's `AddStackExchangeRedisCache`.\n✗ 'In cookies' — cookie stores only the session ID."
    },
    {
        "question": "Which of these is a RESPONSE caching middleware (client/proxy) vs OUTPUT caching (server)?",
        "options": [
            "Both are deprecated",
            "They are identical",
            "Response caching is server-side; output caching is browser-only",
            "`UseResponseCaching` — sends `Cache-Control` headers so browsers/proxies cache; `AddOutputCache`/`UseOutputCache` — caches responses server-side"
        ],
        "correctIndex": 3,
        "justification": "✓ Response Caching = HTTP headers for downstream caches. Output Caching = in-process cache of the server's own response. Different layers.\n\n✗ 'Identical' — very different.\n✗ 'Reversed' — response caching is client-side via headers.\n✗ 'Deprecated' — both current."
    },
    {
        "question": "A `BackgroundService.ExecuteAsync` needs the DbContext. Which is the correct pattern?",
        "options": [
            "Inject `DbContext` directly — it will be scoped correctly",
            "Use `HttpContext.RequestServices`",
            "Use `new DbContext()`",
            "Inject `IServiceScopeFactory` and create a scope per iteration — because BackgroundService is a singleton and DbContext is scoped"
        ],
        "correctIndex": 3,
        "justification": "✓ `BackgroundService` is a singleton. Inject `IServiceScopeFactory`, call `CreateScope()` per iteration, resolve the DbContext from the scope, dispose the scope.\n\n✗ 'Inject directly' — captive dependency; DI throws or DbContext leaks.\n✗ 'HttpContext' — no HttpContext in background services.\n✗ 'new DbContext' — bypasses DI, config, connection pooling."
    },
    {
        "question": "You want a strongly-typed configuration section. Which pattern is correct?",
        "options": [
            "Use `Environment.GetEnvironmentVariable`",
            "Hard-code options in a static class",
            "Read `Configuration[\"My:Key\"]` directly in every class",
            "`builder.Services.Configure<MyOptions>(builder.Configuration.GetSection(\"My\"));` + inject `IOptions<MyOptions>`"
        ],
        "correctIndex": 3,
        "justification": "✓ The Options pattern — `Configure<T>(section)` + inject `IOptions<T>`. Bind once, use strongly-typed everywhere, testable, supports validation.\n\n✗ 'Read directly everywhere' — fragile string keys, no compile-time safety.\n✗ 'Static hardcode' — no configuration flexibility.\n✗ 'Env vars only' — breaks the config provider hierarchy."
    },
    {
        "question": "In ASP.NET Core, what does `app.MapGet(\"/hi\", () => \"Hello\")` return to the client?",
        "options": [
            "An error — strings are not valid return types",
            "A redirect",
            "200 OK with `application/json` body `\"Hello\"` — minimal APIs serialize string returns as JSON by default",
            "200 OK with `text/plain` body 'Hello'"
        ],
        "correctIndex": 2,
        "justification": "✓ Minimal APIs serialize returned strings to JSON by default (a common surprise). To return plain text, use `Results.Text(\"Hello\")` or `Results.Content(..., \"text/plain\")`.\n\n✗ 'text/plain body' — only if you explicitly use Results.Text.\n✗ 'Redirect' — no.\n✗ 'Error' — strings are valid."
    },
    {
        "question": "Which authorization policy approach is MOST testable in ASP.NET Core?",
        "options": [
            "Session state checks",
            "Role checks inside the controller with `if (User.IsInRole(...))`",
            "Policy-based authorization with `[Authorize(Policy = \"X\")]` + `IAuthorizationHandler` registered in DI",
            "Custom middleware that inspects every request"
        ],
        "correctIndex": 2,
        "justification": "✓ Policy-based auth is declarative, DI-integrated, and unit-testable via the handler. Role checks in controllers mix concerns and aren't reusable.\n\n✗ 'if IsInRole inside action' — scattered logic; hard to reuse or test.\n✗ 'Custom middleware' — orthogonal to auth pipeline; misses endpoint metadata.\n✗ 'Session' — stateful, doesn't scale across nodes."
    },
    {
        "question": "You need to test an ASP.NET Core API without a real SQL Server. What's the least invasive approach?",
        "options": [
            "Use reflection to replace SqlConnection globally",
            "Replace all ADO.NET code with a mock — production code must not change",
            "Skip integration tests — unit tests only",
            "Use `WebApplicationFactory` + swap `IDbConnection` for an in-memory or SQLite connection via `ConfigureServices` in the test"
        ],
        "correctIndex": 3,
        "justification": "✓ `WebApplicationFactory<Program>` boots the real pipeline with overridden services — inject SQLite in-memory or a fake `IDbConnection`. Production code unchanged.\n\n✗ 'Mock everything' — too invasive; misses pipeline wiring.\n✗ 'Reflection hack' — fragile.\n✗ 'Skip integration' — you'd miss DI, routing, filters bugs."
    },
    {
        "question": "What does `app.UseExceptionHandler()` do in production?",
        "options": [
            "Catches unhandled exceptions in downstream middleware and re-executes the request against a specified handler (e.g., `/error`) or returns a `ProblemDetails` payload",
            "Only works in Development",
            "Returns HTML error pages only",
            "Logs and re-throws"
        ],
        "correctIndex": 0,
        "justification": "✓ `UseExceptionHandler` wraps downstream middleware in try/catch. On exception, it re-runs the request to `/error` (custom endpoint) or generates ProblemDetails via `AddProblemDetails`.\n\n✗ 'Logs and re-throws' — that's `UseDeveloperExceptionPage` behaviour under dev.\n✗ 'Only Development' — meant for production.\n✗ 'HTML only' — ProblemDetails returns JSON for API requests."
    }
];
