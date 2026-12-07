var quizData = [
    {
        "question": "In a modern ASP.NET Core app, what does `Program.cs` typically do?",
        "options": [
            "It's only used for database migrations",
            "It only stores the connection string",
            "It's the app entry point — creates the builder, registers services (DI), and configures the middleware pipeline",
            "It holds all controller classes"
        ],
        "correctIndex": 2,
        "justification": "✓ Program.cs is the entry point: `WebApplication.CreateBuilder(args)` → register services → `app.Use...()` → `app.Map...()` → `app.Run()`.\n\n✗ 'Holds all controllers' — controllers live in their own files (Controllers/ folder).\n✗ 'Only stores connection string' — that's appsettings.json.\n✗ 'Only for migrations' — migrations live in EF Core's Migrations/ folder."
    },
    {
        "question": "Which line creates the ASP.NET Core app builder in .NET 6+?",
        "options": [
            "`var builder = WebApplication.CreateBuilder(args);`",
            "`var app = new WebApp();`",
            "`var builder = new HostBuilder().Build();`",
            "`var app = WebApplication.Create();`"
        ],
        "correctIndex": 0,
        "justification": "✓ `WebApplication.CreateBuilder(args)` is the standard entry line — returns a builder where you register services via `builder.Services`.\n\n✗ `new WebApp()` — no such class.\n✗ `WebApplication.Create()` — exists but doesn't take args; not the typical pattern.\n✗ `HostBuilder().Build()` — old generic-host pattern; ASP.NET Core uses WebApplication."
    },
    {
        "question": "In Program.cs, what's the DIFFERENCE between `builder.Services` and `app`?",
        "options": [
            "`app` registers services; `builder.Services` configures middleware",
            "They are the same object",
            "`builder.Services` registers services (DI); `app` configures the middleware pipeline",
            "`builder.Services` is only for logging"
        ],
        "correctIndex": 2,
        "justification": "✓ `builder.Services.AddXxx()` registers services. `app.UseXxx()` and `app.MapXxx()` configure the pipeline. Two different phases.\n\n✗ 'Same object' — different types entirely.\n✗ 'Only logging' — services include DbContext, controllers, HttpClient, everything.\n✗ 'Reversed' — services on builder, pipeline on app."
    },
    {
        "question": "You see `app.Run();` at the bottom of Program.cs. What does it do?",
        "options": [
            "Runs a database migration",
            "Compiles the project",
            "Executes a SQL query",
            "Starts the web server and blocks until the app shuts down"
        ],
        "correctIndex": 3,
        "justification": "✓ `app.Run()` starts Kestrel (the web server) and blocks — the app stays alive until shutdown.\n\n✗ 'Executes SQL' — that's ADO.NET `cmd.ExecuteReader()`.\n✗ 'Runs migrations' — that's `db.Database.Migrate()`.\n✗ 'Compiles project' — that's `dotnet build`."
    },
    {
        "question": "Which Program.cs line would you use to add Razor Pages support?",
        "options": [
            "`builder.Services.AddPages();`",
            "`app.AddMvc();`",
            "`builder.Services.AddRazorPages();` and `app.MapRazorPages();`",
            "`app.UseRazor();`"
        ],
        "correctIndex": 2,
        "justification": "✓ Both lines are needed: `AddRazorPages()` registers services; `MapRazorPages()` wires the endpoints into the pipeline.\n\n✗ `AddPages()` — not a real method.\n✗ `UseRazor()` — not real.\n✗ `app.AddMvc()` — not the pattern; it's `builder.Services.AddMvc()`."
    },
    {
        "question": "You see `app.UseRouting();` in Program.cs. What's its role?",
        "options": [
            "Selects which endpoint (controller action or minimal API) matches the incoming URL",
            "Enables HTTPS",
            "Registers routes to controllers",
            "Executes a database query per request"
        ],
        "correctIndex": 0,
        "justification": "✓ `UseRouting()` reads the URL and picks the endpoint. The actual execution happens at `MapControllers()`/`MapGet()`.\n\n✗ 'Registers routes' — routes are registered by `MapControllers()` and route attributes.\n✗ 'Runs DB queries' — nothing to do with the DB.\n✗ 'Enables HTTPS' — that's `UseHttpsRedirection()`."
    },
    {
        "question": "For a minimal API, which Program.cs pattern creates a GET endpoint at `/hello`?",
        "options": [
            "`app.Get(\"/hello\", () => \"Hi\");`",
            "`app.MapGet(\"/hello\", () => \"Hi\");`",
            "`app.Route(\"/hello\").Get(...)`",
            "`builder.Services.MapGet(\"/hello\", ...)`"
        ],
        "correctIndex": 1,
        "justification": "✓ `app.MapGet(\"/path\", handler)` is the minimal API pattern.\n\n✗ `app.Get` — not a method on `WebApplication`.\n✗ `app.Route(...)` — not real.\n✗ `builder.Services.MapGet` — MapGet is on the app, not on services."
    },
    {
        "question": "Which line in Program.cs adds controller support to the API?",
        "options": [
            "`app.UseControllers();`",
            "`builder.Services.AddMvc();`",
            "`app.Controllers.Add();`",
            "`builder.Services.AddControllers();`"
        ],
        "correctIndex": 3,
        "justification": "✓ `AddControllers()` is the API-only registration (no views). Use `AddControllersWithViews()` if you need Razor views too.\n\n✗ `UseControllers()` — not real; it's `MapControllers()`.\n✗ `AddMvc()` — works but includes views + Razor Pages — heavier.\n✗ `app.Controllers.Add()` — nonsense."
    },
    {
        "question": "Where does a typical connection string go in `appsettings.json`?",
        "options": [
            "Under `\"ConnectionStrings\": { \"Default\": \"...\" }`",
            "Under `\"Database\": { \"Conn\": \"...\" }`",
            "At the top level as `\"ConnectionString\": \"...\"`",
            "In a separate `connection.json` file"
        ],
        "correctIndex": 0,
        "justification": "✓ The `ConnectionStrings` section is the standard — read via `Configuration.GetConnectionString(\"Default\")`.\n\n✗ Top-level `\"ConnectionString\"` — works but not standard; GetConnectionString won't find it.\n✗ `\"Database\"` section — custom; not the convention.\n✗ `connection.json` — no such default file."
    },
    {
        "question": "Given this appsettings.json, how do you read the Default connection string in Program.cs?",
        "options": [
            "`builder.Configuration.GetConnectionString(\"Default\")`",
            "`appsettings.Default`",
            "`Configuration[\"ConnectionStrings\"]`",
            "`Configuration[\"Default\"]`"
        ],
        "correctIndex": 0,
        "justification": "✓ `GetConnectionString(name)` reads from the `ConnectionStrings` section — merges appsettings, env vars, User Secrets automatically.\n\n✗ `Configuration[\"Default\"]` — misses the section prefix; should be `Configuration[\"ConnectionStrings:Default\"]`.\n✗ `Configuration[\"ConnectionStrings\"]` — returns the whole section, not a specific string.\n✗ `appsettings.Default` — no such object."
    },
    {
        "question": "Which is a valid SQL Server connection string?",
        "options": [
            "`Server=localhost;Database=MyDb;User Id=sa;Password=Pass123;`",
            "`host=localhost;db=MyDb;user=sa;pass=Pass123;`",
            "`url=localhost;MyDb;sa;Pass123`",
            "`mysql://sa:Pass123@localhost/MyDb`"
        ],
        "correctIndex": 0,
        "justification": "✓ Standard SQL Server format: `Server=...;Database=...;User Id=...;Password=...;` (or `Trusted_Connection=True` for Windows auth).\n\n✗ `host/db/user/pass` — those are MySQL/PHP keywords, not SQL Server.\n✗ URL form `mysql://` — not how ADO.NET connection strings work.\n✗ Comma list — invalid format."
    },
    {
        "question": "How does `appsettings.Development.json` interact with `appsettings.json`?",
        "options": [
            "It is loaded only for production",
            "It overrides matching keys from appsettings.json in the Development environment",
            "It replaces appsettings.json in Development",
            "It is ignored — you must load it manually"
        ],
        "correctIndex": 1,
        "justification": "✓ The environment-specific file is loaded AFTER appsettings.json — matching keys override; others fall back.\n\n✗ 'Replaces entirely' — only overrides matching keys.\n✗ 'Only production' — Development.json loads when `ASPNETCORE_ENVIRONMENT=Development`.\n✗ 'Manual load' — automatic in the default host."
    },
    {
        "question": "Which config source OVERRIDES the others in the default ASP.NET Core setup?",
        "options": [
            "Environment variables",
            "appsettings.Development.json",
            "User Secrets",
            "appsettings.json"
        ],
        "correctIndex": 0,
        "justification": "✓ Order (last wins): appsettings.json → appsettings.{Env}.json → User Secrets → Environment variables → command line. Env vars beat all file-based sources.\n\n✗ appsettings.json — loaded first, overridden by everything else.\n✗ Development.json — loaded after appsettings but before env vars.\n✗ User Secrets — loaded before env vars."
    },
    {
        "question": "Where are User Secrets stored in ASP.NET Core development?",
        "options": [
            "In the user's profile folder (`%APPDATA%\\Microsoft\\UserSecrets\\`) — outside the project",
            "In `Properties/secrets.json` — committed with the project",
            "In environment variables",
            "In `appsettings.json` in the project"
        ],
        "correctIndex": 0,
        "justification": "✓ User Secrets live in `%APPDATA%\\Microsoft\\UserSecrets\\<project-id>\\secrets.json` — outside the project so they never get committed.\n\n✗ 'In appsettings.json' — defeats the purpose.\n✗ 'Committed secrets.json' — never commit secrets.\n✗ 'In env vars' — different provider."
    },
    {
        "question": "You add `\"ApiSettings\": { \"Timeout\": 30 }` to appsettings.json. How do you read it?",
        "options": [
            "`Configuration.ApiSettings.Timeout`",
            "`Configuration[\"ApiSettings\"]` returns the timeout value",
            "`Configuration[\"Timeout\"]`",
            "`Configuration.GetValue<int>(\"ApiSettings:Timeout\")`"
        ],
        "correctIndex": 3,
        "justification": "✓ Keys are joined with `:` — `Configuration.GetValue<int>(\"ApiSettings:Timeout\")`.\n\n✗ `Configuration[\"ApiSettings\"]` — returns a section, not a scalar.\n✗ `Configuration.ApiSettings` — no dynamic property access.\n✗ `Configuration[\"Timeout\"]` — misses the section prefix."
    },
    {
        "question": "Which command adds a secret to User Secrets for your project?",
        "options": [
            "`dotnet secrets add ApiKey secretvalue`",
            "`dotnet user-secrets set \"ApiKey\" \"secretvalue\"`",
            "`dotnet config set ApiKey secretvalue`",
            "`dotnet env set ApiKey secretvalue`"
        ],
        "correctIndex": 1,
        "justification": "✓ `dotnet user-secrets set \"key\" \"value\"` — the standard CLI command.\n\n✗ `secrets add` — no such command.\n✗ `config set` — not real.\n✗ `env set` — not real."
    },
    {
        "question": "Which NuGet package do you typically install for connecting to SQL Server in ADO.NET?",
        "options": [
            "`System.Data`",
            "`Microsoft.Data.SqlClient`",
            "`SqlServer.Data`",
            "`System.Data.OleDb`"
        ],
        "correctIndex": 1,
        "justification": "✓ `Microsoft.Data.SqlClient` is the modern package (successor to `System.Data.SqlClient`). Actively maintained.\n\n✗ `System.Data` — contains base classes (IDbConnection), not the SQL driver.\n✗ `System.Data.OleDb` — old OLEDB drivers, deprecated for SQL Server.\n✗ `SqlServer.Data` — no such package."
    },
    {
        "question": "You registered `services.AddScoped<SqlConnection>(_ => new SqlConnection(connStr))`. Why is Scoped the right choice?",
        "options": [
            "Scoped creates a new connection every time it's requested",
            "Scoped makes the connection thread-safe",
            "Scoped is required for HTTPS",
            "Scoped gives one connection per HTTP request — dispose at request end returns it to the pool"
        ],
        "correctIndex": 3,
        "justification": "✓ Scoped = one instance per HTTP request. Disposing at request end returns the connection to the pool. Multiple repos share it safely within the request.\n\n✗ 'New every time' — that's Transient.\n✗ 'Required for HTTPS' — unrelated.\n✗ 'Thread-safe' — SqlConnection is NOT thread-safe regardless."
    },
    {
        "question": "You open a SqlConnection, run a query, and forget to close it. What's the practical impact?",
        "options": [
            "No impact — the GC closes it immediately",
            "The next request reuses it automatically",
            "The connection stays checked out of the pool — you'll eventually hit `Timeout expired. The timeout period elapsed...` errors under load",
            "The SQL Server shuts down"
        ],
        "correctIndex": 2,
        "justification": "✓ Unclosed connections stay in the pool consumed. Under load, the pool exhausts and new `Open()` calls time out. Classic production bug.\n\n✗ 'GC closes immediately' — non-deterministic; too late under load.\n✗ 'Reused automatically' — the pool doesn't know the caller is done.\n✗ 'SQL Server shuts down' — no; only that client app runs out of pool."
    },
    {
        "question": "Which ADO.NET method is BEST for `SELECT COUNT(*) FROM Users`?",
        "options": [
            "`Execute()`",
            "`ExecuteReader()`",
            "`ExecuteNonQuery()`",
            "`ExecuteScalar()`"
        ],
        "correctIndex": 3,
        "justification": "✓ `ExecuteScalar()` returns the first cell of the first row — perfect for one-value queries.\n\n✗ `ExecuteReader()` — returns a reader; overkill for a single value.\n✗ `ExecuteNonQuery()` — for INSERT/UPDATE/DELETE; returns affected rows.\n✗ `Execute()` — no such method."
    },
    {
        "question": "Which ADO.NET method should you use for `UPDATE Users SET Name='X' WHERE Id=1`?",
        "options": [
            "`ExecuteCommand()`",
            "`ExecuteScalar()`",
            "`ExecuteReader()`",
            "`ExecuteNonQuery()`"
        ],
        "correctIndex": 3,
        "justification": "✓ `ExecuteNonQuery()` runs INSERT/UPDATE/DELETE and returns affected row count.\n\n✗ `ExecuteScalar()` — for scalar result sets; on UPDATE it returns null.\n✗ `ExecuteReader()` — for SELECT.\n✗ `ExecuteCommand()` — no such method."
    },
    {
        "question": "What does this connection string `Server=.;Database=Shop;Trusted_Connection=True;` mean?",
        "options": [
            "Connect to a database named '.' using SQL auth",
            "Connect to a remote host named `Shop`",
            "Connect to the LOCAL default SQL Server instance on `Shop` DB, using the current Windows user",
            "This is invalid syntax"
        ],
        "correctIndex": 2,
        "justification": "✓ `Server=.` = local default instance. `Trusted_Connection=True` = Windows auth (current user's identity).\n\n✗ 'Database named .' — the dot is the server, not DB.\n✗ 'Remote host Shop' — Shop is the database, not server.\n✗ 'Invalid syntax' — valid and common."
    },
    {
        "question": "Why is `Integrated Security=True` often preferred over `User Id=...;Password=...`?",
        "options": [
            "It uses the current Windows identity — no password stored in the connection string",
            "It allows more connections",
            "It bypasses authentication entirely",
            "It's faster"
        ],
        "correctIndex": 0,
        "justification": "✓ No credentials in the connection string = nothing to leak. Windows auth is the secure default for on-prem SQL Server.\n\n✗ 'Faster' — connection speed is similar.\n✗ 'More connections' — unrelated.\n✗ 'Bypasses auth' — still authenticates, just via Windows."
    },
    {
        "question": "Your API is deployed to IIS and uses Windows auth to reach SQL. It fails with 'Login failed for user NT AUTHORITY\\ANONYMOUS LOGON'. Why?",
        "options": [
            "You must use `Integrated Security=False` always",
            "The app pool identity has no SQL login — grant SQL access to the app pool identity, or switch to SQL auth",
            "The connection string is malformed",
            "You forgot to set `Encrypt=True`"
        ],
        "correctIndex": 1,
        "justification": "✓ Under IIS, `Integrated Security` uses the APP POOL identity (often `ApplicationPoolIdentity` or `NetworkService`) — not the end user. That principal needs a SQL login + DB user.\n\n✗ `Encrypt=True` — encryption is separate from auth.\n✗ 'Always use Integrated Security=False' — not the fix; you can grant access properly.\n✗ 'Malformed' — connection string is fine; the error names a valid identity."
    },
    {
        "question": "Which pattern correctly opens a SqlConnection, runs a query, and closes safely?",
        "options": [
            "`new SqlConnection(cs).Execute(query);`",
            "`var conn = new SqlConnection(cs); conn.Open(); /* ... */ conn.Close();`",
            "`using var conn = new SqlConnection(cs); conn.Open(); /* ... */`",
            "`SqlConnection.Open(cs); /* ... */ SqlConnection.Close();`"
        ],
        "correctIndex": 2,
        "justification": "✓ `using var conn = new SqlConnection(cs); conn.Open();` — Dispose() runs at end of scope (even on exception) and returns the connection to the pool.\n\n✗ Manual `Open()/Close()` — Close() is skipped if an exception is thrown.\n✗ `.Execute()` — no such method.\n✗ Static Open/Close — no such API."
    },
    {
        "question": "What's wrong with this code? `var cmd = new SqlCommand(\"SELECT * FROM Users WHERE Name='\" + name + \"'\", conn);`",
        "options": [
            "Nothing — this is valid",
            "String concatenation → SQL injection. Use `@name` as a SqlParameter instead",
            "Missing `cmd.CommandType = Text`",
            "The connection needs to be opened before `new SqlCommand`"
        ],
        "correctIndex": 1,
        "justification": "✓ Direct concatenation allows injection — `name = \"'; DROP TABLE Users; --\"` executes as SQL. Parameters send the value as data, not code.\n\n✗ 'Valid' — syntactically valid, but vulnerable.\n✗ 'Missing CommandType' — Text is the default.\n✗ 'Connection before new' — command creation doesn't require an open connection; you open before executing."
    },
    {
        "question": "How do you safely pass a user's input `name` into `SELECT * FROM Users WHERE Name = @name`?",
        "options": [
            "`cmd.Parameters.Add(\"name\", name);`",
            "Put `name` directly in the SQL string",
            "`cmd.Parameters.AddWithValue(\"@name\", name);`",
            "`cmd.Param(\"@name\", name);`"
        ],
        "correctIndex": 2,
        "justification": "✓ `cmd.Parameters.AddWithValue(\"@name\", name)` adds a parameter. (For production, `Add(\"@name\", SqlDbType.NVarChar).Value = name;` is preferred for type accuracy.)\n\n✗ `Parameters.Add(\"name\", name)` — 2-arg overload treats the second arg as TYPE, not value; sends garbage.\n✗ `cmd.Param(...)` — no such method.\n✗ 'Directly in string' — that's injection."
    },
    {
        "question": "Which is the correct way to execute a parameterized query and read the results?",
        "options": [
            "`var reader = cmd.ExecuteReader(); while (reader.Read()) { var val = reader[\"Name\"]; }`",
            "`var rows = cmd.Execute();`",
            "`cmd.Select()`",
            "`foreach (var r in cmd.ExecuteReader()) { }`"
        ],
        "correctIndex": 0,
        "justification": "✓ `ExecuteReader()` + `while (reader.Read())` is the standard pattern. Access columns by name or index.\n\n✗ `Execute()` — not real.\n✗ `foreach` on a reader — DataReader is not IEnumerable.\n✗ `cmd.Select()` — not real."
    },
    {
        "question": "You run `ExecuteNonQuery()` and get 0 for an UPDATE. What does it mean?",
        "options": [
            "An exception occurred",
            "The database is offline",
            "No rows matched the WHERE clause (or values were already identical)",
            "The command failed silently"
        ],
        "correctIndex": 2,
        "justification": "✓ Return 0 = zero rows affected. Common when the WHERE clause matches nothing or values are unchanged.\n\n✗ 'Exception' — exceptions throw, not return 0.\n✗ 'DB offline' — would throw a connection error.\n✗ 'Silent failure' — 0 is a legitimate result."
    },
    {
        "question": "Which property gives you the SQL Server error NUMBER (like 2627 for unique constraint) inside a catch block?",
        "options": [
            "`ex.Status`",
            "`ex.Number` (on `SqlException`)",
            "`ex.Code`",
            "`ex.Message`"
        ],
        "correctIndex": 1,
        "justification": "✓ `SqlException.Number` — the numeric error code. Use for branching: `if (ex.Number == 2627) { /* duplicate key */ }`.\n\n✗ `ex.Message` — localized text; fragile to parse.\n✗ `ex.Code` — no such property.\n✗ `ex.Status` — not on SqlException."
    },
    {
        "question": "You want to run TWO INSERTs atomically. Which pattern is correct?",
        "options": [
            "Wrap in `Task.Run()` — async makes it atomic",
            "`using var tx = conn.BeginTransaction(); cmd1.Transaction = tx; cmd2.Transaction = tx; try { /* both */ tx.Commit(); } catch { tx.Rollback(); throw; }`",
            "Run both without a transaction — the DB handles it",
            "Set `cmd.AutoCommit = false`"
        ],
        "correctIndex": 1,
        "justification": "✓ Begin a transaction, assign it to EVERY command (`cmd.Transaction = tx`), commit on success, rollback on exception. Missing `.Transaction` on a command throws at runtime.\n\n✗ 'No transaction' — inserts aren't atomic; one can commit and the other fail.\n✗ `AutoCommit` — not real.\n✗ `Task.Run` — async has nothing to do with atomicity."
    },
    {
        "question": "What's the DEFAULT `CommandTimeout` on a `SqlCommand`?",
        "options": [
            "5 seconds",
            "30 seconds — slow queries throw `SqlException` unless you increase it",
            "0 (no timeout)",
            "60 seconds"
        ],
        "correctIndex": 1,
        "justification": "✓ Default is 30 seconds. For long reports, set `cmd.CommandTimeout = 0` (infinite) or a larger value.\n\n✗ '60s' — not the default.\n✗ '0' — that's the infinite setting, not the default.\n✗ '5s' — too short."
    },
    {
        "question": "Why is `ExecuteReaderAsync()` better than `ExecuteReader()` inside an ASP.NET Core action?",
        "options": [
            "It frees the request thread during DB I/O — improves throughput under load",
            "It's the only one that works with SQL Server",
            "It's faster per query",
            "It skips validation"
        ],
        "correctIndex": 0,
        "justification": "✓ Async ADO.NET methods release the thread during network I/O. Under concurrency, more requests can be served with fewer threads.\n\n✗ 'Only one that works' — both work.\n✗ 'Skips validation' — unrelated.\n✗ 'Faster per query' — same query time; the benefit is thread efficiency."
    },
    {
        "question": "You want to insert 500,000 rows quickly. Which approach is fastest?",
        "options": [
            "`SqlBulkCopy` from a `DataTable` or `IDataReader`",
            "`ExecuteNonQuery()` in a loop with no transaction",
            "`ExecuteNonQuery()` in a loop wrapped in one transaction",
            "Insert one by one via EF Core `Add` + `SaveChangesAsync()` per row"
        ],
        "correctIndex": 0,
        "justification": "✓ `SqlBulkCopy` uses a minimally-logged bulk insert — orders of magnitude faster for large volumes.\n\n✗ Loop without transaction — slow; each insert commits separately.\n✗ Loop in one transaction — faster than no transaction but still per-row round trips.\n✗ EF per row — extremely slow (network round trip per entity)."
    },
    {
        "question": "You want to inject `IConfiguration` into a service. What must Program.cs contain?",
        "options": [
            "`builder.Services.AddSingleton<IConfiguration>(builder.Configuration);` — but the default host already registers it",
            "Nothing — `IConfiguration` is auto-injected everywhere",
            "`builder.Services.AddConfig();`",
            "`app.UseConfiguration();`"
        ],
        "correctIndex": 0,
        "justification": "✓ `IConfiguration` is registered by `CreateBuilder()` automatically — the code shown is redundant. In practice you just inject `IConfiguration` in your service constructor.\n\n✗ 'Nothing needed, auto' — true in spirit, but the option says inject everywhere including models; that's not the case.\n✗ `AddConfig()` — not real.\n✗ `UseConfiguration()` — not real."
    },
    {
        "question": "Which line in Program.cs adds Swagger UI for development only?",
        "options": [
            "`builder.Services.AddSwagger();`",
            "`app.UseHttpsRedirection();`",
            "`if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }`",
            "`app.EnableSwagger();`"
        ],
        "correctIndex": 2,
        "justification": "✓ Typically wrapped in `IsDevelopment()` so Swagger isn't exposed in production. Requires `AddEndpointsApiExplorer()` + `AddSwaggerGen()` in services.\n\n✗ `AddSwagger()` — not the standard method (`AddSwaggerGen()`).\n✗ `app.EnableSwagger()` — not real.\n✗ `UseHttpsRedirection()` — for HTTPS, not Swagger."
    },
    {
        "question": "You want to enable HTTPS redirection in production. Which pipeline order is correct?",
        "options": [
            "After `MapControllers()`",
            "Inside controllers",
            "Near the top, before any logic that might leak data over HTTP — typically right after `UseRouting()` or at the start of the pipeline",
            "At the very end"
        ],
        "correctIndex": 2,
        "justification": "✓ `UseHttpsRedirection()` should run early so no downstream logic processes an insecure request.\n\n✗ 'After MapControllers' — too late; the request already executed.\n✗ 'At the very end' — same problem.\n✗ 'Inside controllers' — the middleware runs before the controller."
    },
    {
        "question": "Which line exposes controller endpoints in Program.cs?",
        "options": [
            "`app.UseControllers();`",
            "`app.Controllers.MapAll();`",
            "`app.MapControllers();`",
            "`app.AddControllers();`"
        ],
        "correctIndex": 2,
        "justification": "✓ `app.MapControllers()` wires up controller endpoints. `builder.Services.AddControllers()` registers them in DI, but the endpoints are only served after `MapControllers()`.\n\n✗ `UseControllers()` — not real.\n✗ `app.AddControllers()` — on builder, not app.\n✗ `Controllers.MapAll()` — not real."
    },
    {
        "question": "Which combination is needed for a minimal API endpoint at `POST /api/orders`?",
        "options": [
            "`app.Post(\"/api/orders\", ...)`",
            "`app.MapPost(\"/api/orders\", (Order o) => Results.Ok(o));`",
            "`[HttpPost]` attribute on a controller",
            "`builder.Services.AddOrders();`"
        ],
        "correctIndex": 1,
        "justification": "✓ `app.MapPost(\"/path\", handler)` is the minimal API pattern. The handler parameter is auto-bound from the JSON body.\n\n✗ `AddOrders()` — not real.\n✗ `app.Post(...)` — not real; it's `MapPost`.\n✗ `[HttpPost]` — that's the CONTROLLER pattern, not minimal API."
    },
    {
        "question": "Which `builder.Services` call registers a DbContext with SQL Server?",
        "options": [
            "`builder.Services.AddDbContext<AppDb>();`",
            "`builder.Services.AddDbContext<AppDb>(o => o.UseSqlServer(connStr));`",
            "`builder.Services.AddSqlServer<AppDb>(connStr);`",
            "`builder.Services.AddDatabase<AppDb>(connStr);`"
        ],
        "correctIndex": 1,
        "justification": "✓ `AddDbContext<T>(options => options.UseSqlServer(connStr))` — the standard EF Core registration for SQL Server.\n\n✗ `AddDbContext<AppDb>()` — registers but no provider — will throw at runtime.\n✗ `AddSqlServer<>()` — not the API; `UseSqlServer` is the provider extension.\n✗ `AddDatabase<>()` — not real."
    },
    {
        "question": "You see `builder.Services.AddScoped<IUserService, UserService>();`. What does this mean?",
        "options": [
            "Register `IUserService` as a singleton",
            "Register `UserService` as a transient",
            "Register `IUserService` with `UserService` as its implementation, one instance per HTTP request",
            "Register `UserService` for config only"
        ],
        "correctIndex": 2,
        "justification": "✓ `AddScoped<TInterface, TImpl>()` = one instance per request. `AddSingleton` = one for app lifetime. `AddTransient` = new every resolution.\n\n✗ 'Singleton' — that's `AddSingleton`.\n✗ 'Transient' — that's `AddTransient`.\n✗ 'Config only' — services are for dependency injection, not config."
    },
    {
        "question": "What's the difference between `app.UseAuthorization()` and `app.UseAuthentication()`?",
        "options": [
            "You only need one of them",
            "Authentication validates WHO the user is (checks the token/cookie); authorization checks WHAT they can access",
            "Authorization runs first, authentication second",
            "They are identical"
        ],
        "correctIndex": 1,
        "justification": "✓ `UseAuthentication()` establishes identity (sets `HttpContext.User`). `UseAuthorization()` then checks `[Authorize]` attributes and policies.\n\n✗ 'Identical' — different stages.\n✗ 'Authorization first' — auth MUST come first, or `User` is empty.\n✗ 'Only one' — you need both if you use either."
    },
    {
        "question": "You call `await fetch()` (JS) to your ASP.NET Core API and it fails with a CORS error. Where do you configure the fix?",
        "options": [
            "You cannot fix CORS from the API",
            "In appsettings.json only",
            "In Program.cs: `builder.Services.AddCors(...)` + `app.UseCors(...)` before `UseAuthorization()`",
            "In the controller with `[EnableCors]` — the middleware is not needed"
        ],
        "correctIndex": 2,
        "justification": "✓ Add a policy in `AddCors`, apply it with `UseCors(...)` between `UseRouting` and `UseAuthentication`. The server controls CORS, not the client.\n\n✗ 'appsettings only' — config there can populate the policy but you still wire middleware.\n✗ `[EnableCors]` alone — the middleware must be in the pipeline.\n✗ 'Cannot fix' — you absolutely can."
    },
    {
        "question": "You deploy to IIS and API requests return 500, but no exception is logged. What's the most likely Program.cs gap?",
        "options": [
            "You forgot `app.MapGet`",
            "You need to set `ASPNETCORE_ENVIRONMENT=Production` in code",
            "You're missing `app.UseExceptionHandler()` (or logging is off) — errors get swallowed and IIS shows a generic 500",
            "You didn't set `Encrypt=True` in the connection string"
        ],
        "correctIndex": 2,
        "justification": "✓ Without `UseExceptionHandler` + logging, unhandled exceptions surface as 500 with no detail. Also check the stdout log under `\\logs\\`.\n\n✗ 'Forgot MapGet' — the request wouldn't route, not 500.\n✗ 'Encrypt=True' — DB encryption error would show a specific SqlException.\n✗ 'Env var in code' — set in IIS/appsettings, not code."
    },
    {
        "question": "You change `appsettings.json`, redeploy, but the new value is ignored. What's the most likely cause?",
        "options": [
            "You forgot `builder.Services.AddConfig()`",
            "The environment-specific `appsettings.Production.json` overrides your key — or an environment variable wins",
            "You must restart the app after every key change",
            "Config is read-only in production"
        ],
        "correctIndex": 1,
        "justification": "✓ Precedence: env vars > appsettings.Production.json > appsettings.json. If `appsettings.Production.json` sets the same key, your appsettings.json change is ignored.\n\n✗ 'Read-only in production' — no.\n✗ `AddConfig()` — not real; config is auto-loaded.\n✗ 'Must restart' — some providers reload, but appsettings requires restart by default. Not the cause of silent override."
    },
    {
        "question": "Your API runs fine on localhost but fails to connect to SQL when deployed to Azure App Service. Most likely cause?",
        "options": [
            "The App Service can't reach the SQL server — the SQL firewall needs the App Service's outbound IPs allowed, or use a private endpoint",
            "You must use `Integrated Security=True` in Azure",
            "Azure doesn't support SQL Server",
            "Connection strings can't be used in Azure"
        ],
        "correctIndex": 0,
        "justification": "✓ Azure SQL enforces a firewall. App Service outbound IPs must be whitelisted (or use a VNet/private endpoint). `Integrated Security` typically doesn't work between App Service and Azure SQL anyway — use SQL auth or managed identity.\n\n✗ 'Doesn't support SQL' — Azure SQL is a first-class product.\n✗ 'Must use Integrated' — usually the opposite.\n✗ 'Cannot use connection strings' — standard practice."
    },
    {
        "question": "Why should you NEVER hardcode the connection string in Program.cs?",
        "options": [
            "It's not allowed by the compiler",
            "It only works with SQL Server",
            "It makes the app slower",
            "It ends up in source control — credentials leak publicly; use appsettings + User Secrets (dev) + env vars / Key Vault (prod)"
        ],
        "correctIndex": 3,
        "justification": "✓ Committed code = leaked secrets. The correct pattern: appsettings for non-sensitive config, User Secrets for local dev, env vars / Key Vault / Azure Managed Identity for production.\n\n✗ 'Only SQL Server' — hardcoding works for any DB.\n✗ 'Not allowed by compiler' — compiles fine.\n✗ 'Slower' — no performance impact."
    },
    {
        "question": "You have a controller action that throws `ObjectDisposedException` on `DbContext` after the response starts. Why?",
        "options": [
            "You're using `async void` on the action and the request ended before the DB call",
            "`DbContext` is thread-unsafe and needs a Mutex",
            "`DbContext` was disposed by DI after request end — likely you saved a reference and used it later (e.g., in `Task.Run`, a `Task.Delay`, or a background job)",
            "You must call `db.Dispose()` manually after every action"
        ],
        "correctIndex": 2,
        "justification": "✓ The DI container disposes Scoped services when the request ends. If code runs AFTER the response returns (fire-and-forget `Task.Run`, timers), the DbContext is already disposed. Fix: use a scoped service or background queue with its own scope.\n\n✗ 'async void' — could be a factor, but the root is outliving the scope.\n✗ 'Must call Dispose manually' — DI handles this.\n✗ 'Mutex' — thread safety is a different issue."
    },
    {
        "question": "A controller action returns `NotFound()`. What HTTP status does the client receive?",
        "options": [
            "204 No Content",
            "200 OK",
            "404 Not Found",
            "500 Internal Server Error"
        ],
        "correctIndex": 2,
        "justification": "✓ `NotFound()` = 404. Return this when the resource doesn't exist.\n\n✗ 200 — `Ok(...)` returns 200.\n✗ 204 — `NoContent()` returns 204 (success, no body).\n✗ 500 — `StatusCode(500)` or an unhandled exception."
    },
    {
        "question": "You POST valid JSON to an API action, but the model comes in null. Most likely cause?",
        "options": [
            "`[ApiController]` is missing",
            "The property names don't match the JSON (case-sensitive depending on serializer) or the `Content-Type` header isn't `application/json`",
            "You forgot `[HttpGet]`",
            "The DB is offline"
        ],
        "correctIndex": 1,
        "justification": "✓ Model binding requires the input formatter to match. `Content-Type: application/json` is required, and the JSON property names must match the DTO (System.Text.Json is case-insensitive by default in ASP.NET Core, but custom serializers may differ).\n\n✗ 'DB offline' — separate concern; binding happens before DB access.\n✗ `[ApiController]` — enables conventions but isn't required for binding.\n✗ `[HttpGet]` — GET has no body; you'd use `[HttpPost]`."
    },
    {
        "question": "You want to read `HttpContext.RequestAborted` in a controller to stop DB work when the client disconnects. Where does it come from?",
        "options": [
            "It requires an extra NuGet package",
            "It's a static property",
            "You must create it yourself",
            "It's a CancellationToken on the current HttpContext, available as a property or by injecting `CancellationToken` into the action"
        ],
        "correctIndex": 3,
        "justification": "✓ `HttpContext.RequestAborted` is a CancellationToken that fires when the client disconnects. Best practice: accept a `CancellationToken` parameter in the action — ASP.NET Core injects it.\n\n✗ 'Static' — it's per-request.\n✗ 'Create yourself' — the framework provides it.\n✗ 'Extra package' — built into ASP.NET Core."
    },
    {
        "question": "Which property returns the full URL of the current request (including scheme, host, path, and query)?",
        "options": [
            "`HttpContext.Request.QueryString`",
            "`HttpContext.Request.Host`",
            "`HttpContext.Request.GetDisplayUrl()` (or build from Scheme + Host + PathBase + Path + QueryString)",
            "`HttpContext.Request.Path`"
        ],
        "correctIndex": 2,
        "justification": "✓ `GetDisplayUrl()` (from Microsoft.AspNetCore.Http.Extensions) gives the full URL. Or compose it manually from `Scheme`, `Host`, `PathBase`, `Path`, `QueryString`.\n\n✗ `Path` — only the path, not host/scheme.\n✗ `QueryString` — only the query part.\n✗ `Host` — only host + port."
    },
    {
        "question": "You want to return JSON from a controller action with a custom status code (say 422). Which is correct?",
        "options": [
            "`return StatusCode(422, data);`",
            "`return Json(data);`",
            "`throw new HttpException(422);`",
            "`return BadRequest(data);` — it returns 422"
        ],
        "correctIndex": 0,
        "justification": "✓ `StatusCode(422, data)` returns the exact code with a body. `UnprocessableEntity(data)` is a shorthand for 422 if it exists in your framework version.\n\n✗ `Json(data)` — returns 200 with JSON.\n✗ `BadRequest(data)` — returns 400, not 422.\n✗ `HttpException` — not the ASP.NET Core pattern; use IActionResult."
    },
    {
        "question": "You want to return a file from a controller. Which is correct?",
        "options": [
            "`return Stream(fileBytes);`",
            "`return Ok(fileBytes);`",
            "`return Content(fileBytes.ToString());`",
            "`return File(bytes, \"application/pdf\", \"report.pdf\");`"
        ],
        "correctIndex": 3,
        "justification": "✓ `File(bytes, contentType, fileName)` streams the file with correct headers for download.\n\n✗ `Ok(bytes)` — returns 200 with a JSON-ish serialization, no download headers.\n✗ `Stream(...)` — not on ControllerBase.\n✗ `Content(fileBytes.ToString())` — nonsense; you'd lose the binary content."
    },
    {
        "question": "Why check `if (!ModelState.IsValid) return BadRequest(ModelState);` inside an `[ApiController]` action?",
        "options": [
            "It's required for GET requests",
            "Only true in .NET Framework",
            "You don't need to — `[ApiController]` auto-returns 400 with ProblemDetails when ModelState is invalid, so manual checks are redundant",
            "It's required by the compiler"
        ],
        "correctIndex": 2,
        "justification": "✓ `[ApiController]` installs a filter that auto-returns 400 with a `ProblemDetails` body when `ModelState` is invalid — before your action even runs.\n\n✗ 'Required by compiler' — compiles fine without it.\n✗ '.NET Framework' — the auto behavior is .NET Core+.\n✗ 'GET requests' — related to binding, not method type."
    }
];
