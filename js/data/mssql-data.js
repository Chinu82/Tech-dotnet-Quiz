var quizData = [
    {
        "question": "Which clause filters rows by a condition?",
        "options": [
            "ORDER BY",
            "WHERE",
            "HAVING",
            "GROUP BY"
        ],
        "correctIndex": 1,
        "justification": "✓ `WHERE` filters individual rows before any grouping happens.\n\n✗ `HAVING` — filters GROUPS after GROUP BY (used with aggregates like SUM/COUNT).\n✗ `GROUP BY` — groups rows; doesn't filter them.\n✗ `ORDER BY` — sorts the result; doesn't filter."
    },
    {
        "question": "What does `SELECT *` return?",
        "options": [
            "The first column only",
            "All columns of the selected rows",
            "All tables in the database",
            "All rows in the table"
        ],
        "correctIndex": 1,
        "justification": "✓ `*` means 'all COLUMNS' — the number of rows still depends on WHERE/TOP.\n\n✗ 'All rows' — `SELECT *` returns only rows the query matches; it doesn't fetch every row unless there's no WHERE and no TOP.\n✗ 'All tables' — that would be a system catalog query (`sys.tables`).\n✗ 'First column only' — that's `SELECT TOP 1 col`."
    },
    {
        "question": "What does `SELECT DISTINCT City FROM Customers` do?",
        "options": [
            "Sorts the result automatically",
            "Returns every row, including duplicates",
            "Removes NULLs from the result",
            "Returns only distinct combinations of ALL selected columns"
        ],
        "correctIndex": 3,
        "justification": "✓ DISTINCT removes duplicate rows based on ALL columns in the SELECT list — so `SELECT DISTINCT City, State` would produce unique pairs, not just unique cities.\n\n✗ 'Every row' — that's plain `SELECT City`.\n✗ 'Sorts automatically' — DISTINCT doesn't sort; use ORDER BY.\n✗ 'Removes NULLs' — NULLs are still returned as a distinct value (one NULL row)."
    },
    {
        "question": "Which is the correct clause ORDER when writing a query?",
        "options": [
            "SELECT → ORDER BY → FROM → WHERE",
            "SELECT → WHERE → FROM → ORDER BY",
            "SELECT → FROM → WHERE → ORDER BY",
            "FROM → SELECT → WHERE → ORDER BY"
        ],
        "correctIndex": 2,
        "justification": "✓ Write order: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.\n\n✗ 'WHERE before FROM' — WHERE can't run before FROM identifies the tables.\n✗ 'FROM before SELECT' — you WRITE SELECT first, but the server PROCESSES FROM first.\n✗ 'ORDER BY in the middle' — ORDER BY is always last."
    },
    {
        "question": "What does `SELECT TOP 5 * FROM Users` return WITHOUT an ORDER BY?",
        "options": [
            "5 arbitrary rows — the 'first 5' depends on the storage engine, not a specific order",
            "The 5 most recently added users",
            "An error — TOP requires ORDER BY",
            "The 5 rows with the highest Id"
        ],
        "correctIndex": 0,
        "justification": "✓ TOP without ORDER BY is nondeterministic — the 'first 5' are whatever the engine returns. Always pair TOP with ORDER BY for stable results.\n\n✗ 'Most recent' — that requires `ORDER BY CreatedAt DESC`.\n✗ 'Error' — TOP doesn't require ORDER BY.\n✗ 'Highest Id' — that requires `ORDER BY Id DESC`."
    },
    {
        "question": "You want to paginate results — page 3, 20 per page. Which is correct for SQL Server 2012+?",
        "options": [
            "`SELECT TOP 20 SKIP 40`",
            "`SELECT TOP 20 ... OFFSET 40 ROWS FETCH NEXT 20 ROWS ONLY`",
            "`WHERE ROW_NUMBER BETWEEN 41 AND 60`",
            "`LIMIT 40, 20`"
        ],
        "correctIndex": 1,
        "justification": "✓ OFFSET/FETCH with an ORDER BY is the SQL Server 2012+ standard for pagination.\n\n✗ `LIMIT` — that's MySQL/PostgreSQL, not SQL Server.\n✗ `TOP ... SKIP` — SKIP is not valid in SQL Server.\n✗ `WHERE ROW_NUMBER` — needs a window function computed first (CTE); not as simple."
    },
    {
        "question": "What is the difference between `UNION` and `UNION ALL`?",
        "options": [
            "UNION ALL removes duplicates; UNION keeps them",
            "UNION removes duplicates (slower); UNION ALL keeps them (faster)",
            "They are identical",
            "UNION requires a JOIN"
        ],
        "correctIndex": 1,
        "justification": "✓ UNION does an implicit DISTINCT — extra work. UNION ALL skips deduplication and is faster.\n\n✗ Reversed — UNION is the one that removes duplicates.\n✗ 'Identical' — very different performance.\n✗ 'Requires JOIN' — UNION combines result sets; no join involved."
    },
    {
        "question": "Which operator checks if a value is in a list?",
        "options": [
            "BETWEEN",
            "LIKE",
            "= ANY",
            "IN"
        ],
        "correctIndex": 3,
        "justification": "✓ `IN (v1, v2, v3)` — shorthand for `col = v1 OR col = v2 OR col = v3`.\n\n✗ `= ANY` — works with a subquery (`= ANY (subquery)`) but not with a comma list.\n✗ `LIKE` — pattern matching (`%` and `_`), not exact list match.\n✗ `BETWEEN` — range check (`col >= a AND col <= b`)."
    },
    {
        "question": "What does `col BETWEEN 10 AND 20` include?",
        "options": [
            "10 <= col < 20",
            "10 <= col <= 20 (inclusive on both ends)",
            "10 < col < 20 (exclusive)",
            "10 < col <= 20"
        ],
        "correctIndex": 1,
        "justification": "✓ BETWEEN is INCLUSIVE — same as `col >= 10 AND col <= 20`.\n\n✗ Exclusive — a common confusion; use `col > 10 AND col < 20` for exclusive.\n✗ Half-open lower — that's not what BETWEEN does.\n✗ Half-open upper — also not how it works."
    },
    {
        "question": "What is the difference between `LIKE 'a%'` and `LIKE '%a'`?",
        "options": [
            "They are identical",
            "Neither works — LIKE requires `=`",
            "`'a%'` matches values that START with 'a'; `'%a'` matches values that END with 'a'",
            "`'a%'` matches values that END with 'a'"
        ],
        "correctIndex": 2,
        "justification": "✓ `%` matches any sequence of characters (0+). Position matters: `'a%'` anchors at the start; `'%a'` anchors at the end; `'%a%'` contains 'a' anywhere.\n\n✗ 'Identical' — order matters.\n✗ Reversed — a common mix-up.\n✗ 'Requires =' — LIKE is a separate operator for patterns."
    },
    {
        "question": "Which WHERE clause finds rows where `Email` is NULL?",
        "options": [
            "`WHERE Email = ''`",
            "`WHERE Email IS NULL`",
            "`WHERE Email == NULL`",
            "`WHERE Email = NULL`"
        ],
        "correctIndex": 1,
        "justification": "✓ `IS NULL` is the only correct way. `= NULL` returns UNKNOWN (no rows), because NULL isn't equal to anything.\n\n✗ `= NULL` — always returns no rows; a very common bug.\n✗ `== NULL` — not valid SQL syntax (that's C#/JS).\n✗ `= ''` — empty string isn't NULL; the two are different."
    },
    {
        "question": "What does `WHERE Name IN (SELECT Name FROM Banned)` do?",
        "options": [
            "Is invalid SQL — IN only takes literal lists",
            "Joins both tables",
            "Updates the Banned table",
            "Checks if Name matches any value returned by the subquery"
        ],
        "correctIndex": 3,
        "justification": "✓ IN accepts a subquery too — matches if the value equals any row in the subquery's result.\n\n✗ 'Joins both tables' — no; it's a filter, not a join.\n✗ 'Invalid' — subqueries in IN are valid.\n✗ 'Updates Banned' — IN never modifies data."
    },
    {
        "question": "You want rows where `Score` is between 80 and 100. Which is BEST?",
        "options": [
            "`WHERE Score IN (80, 100)`",
            "`WHERE Score >= 80 AND Score <= 100`",
            "`WHERE Score BETWEEN 80 AND 100`",
            "`WHERE Score > 79 AND Score < 101`"
        ],
        "correctIndex": 2,
        "justification": "✓ `BETWEEN 80 AND 100` is inclusive and the most readable. Options B and C also work but are less idiomatic.\n\n✗ (B) — works but verbose.\n✗ (C) — works but depends on integer boundaries; risky with decimal scores.\n✗ `IN (80, 100)` — matches only 80 or 100 exactly, not the range."
    },
    {
        "question": "What does `INNER JOIN` return?",
        "options": [
            "Only rows from the right table",
            "Only rows where the join condition matches in BOTH tables",
            "Only rows from the left table",
            "All rows from both tables"
        ],
        "correctIndex": 1,
        "justification": "✓ INNER JOIN = intersection — only rows that match on both sides.\n\n✗ 'All rows from both' — that's a CROSS JOIN or FULL OUTER JOIN.\n✗ 'Left only' — that's a LEFT JOIN.\n✗ 'Right only' — that's a RIGHT JOIN."
    },
    {
        "question": "What does `LEFT JOIN` return?",
        "options": [
            "All rows from both tables",
            "All rows from the LEFT table, plus matching rows from the right — NULL where no match",
            "All rows from the RIGHT table",
            "Only matching rows"
        ],
        "correctIndex": 1,
        "justification": "✓ LEFT JOIN keeps every row from the left side; unmatched right columns become NULL.\n\n✗ 'Only matching' — that's INNER JOIN.\n✗ 'Right table rows' — that's RIGHT JOIN.\n✗ 'All from both' — that's FULL OUTER JOIN."
    },
    {
        "question": "How do you find customers who have NO orders?",
        "options": [
            "`INNER JOIN Orders`",
            "`LEFT JOIN Orders ... WHERE Orders.Id IS NULL`",
            "`CROSS JOIN Orders`",
            "`RIGHT JOIN Orders`"
        ],
        "correctIndex": 1,
        "justification": "✓ LEFT JOIN + filter on NULL PK — the classic 'anti-join' pattern. Rows with no match on the right end up NULL in the right columns.\n\n✗ INNER JOIN — only returns customers WITH orders.\n✗ RIGHT JOIN — the focus is on orders; wrong direction.\n✗ CROSS JOIN — returns every combination; way too many rows."
    },
    {
        "question": "You have `LEFT JOIN Orders o ON ... WHERE o.Status = 'Pending'`. Why might customers with no orders disappear?",
        "options": [
            "WHERE is deprecated after LEFT JOIN",
            "You must add `IS NULL`",
            "Filtering on `o.Status` in WHERE removes rows where `o.Status` is NULL — turning it into an INNER JOIN",
            "They don't — LEFT JOIN protects them"
        ],
        "correctIndex": 2,
        "justification": "✓ A common LEFT JOIN bug. Filtering a right-side column in WHERE removes NULL rows → effectively an INNER JOIN. Fix: put the condition in the ON clause.\n\n✗ 'They don't disappear' — they do; very common bug.\n✗ 'WHERE is deprecated' — no.\n✗ 'Must add IS NULL' — doesn't preserve them; must move the filter to ON."
    },
    {
        "question": "What does `CROSS JOIN` produce?",
        "options": [
            "A FULL OUTER JOIN",
            "The Cartesian product — every row from A × every row from B",
            "An error if no ON clause",
            "Only matched rows"
        ],
        "correctIndex": 1,
        "justification": "✓ CROSS JOIN = Cartesian product. 3 rows × 4 rows = 12 rows. Used for scaffolding (date × product grids).\n\n✗ 'Matched rows' — that's INNER JOIN.\n✗ 'Error' — CROSS JOIN takes no ON clause.\n✗ 'FULL OUTER' — very different."
    },
    {
        "question": "What is a self-join?",
        "options": [
            "Not possible in SQL",
            "Joining a table to itself via two aliases — used for hierarchical data (employee → manager)",
            "Joining to a temporary table",
            "Joining without ON"
        ],
        "correctIndex": 1,
        "justification": "✓ Self-join: two aliases of the SAME table, e.g., `Employees e LEFT JOIN Employees m ON e.ManagerId = m.Id`.\n\n✗ 'Joining without ON' — that's CROSS JOIN.\n✗ 'Temporary table' — different concept.\n✗ 'Not possible' — very common and valid."
    },
    {
        "question": "Which JOIN type returns ALL rows from BOTH tables, matched where possible, NULLs otherwise?",
        "options": [
            "FULL OUTER JOIN",
            "INNER JOIN",
            "LEFT JOIN",
            "CROSS JOIN"
        ],
        "correctIndex": 0,
        "justification": "✓ FULL OUTER JOIN = LEFT ∪ RIGHT — every row from both sides appears.\n\n✗ INNER JOIN — only matched rows.\n✗ LEFT JOIN — left side only preserved.\n✗ CROSS JOIN — Cartesian product, no matching."
    },
    {
        "question": "What's the difference between `INNER JOIN` and `LEFT JOIN` when there are unmatched left rows?",
        "options": [
            "Both drop them",
            "Both keep them",
            "LEFT drops them; INNER keeps them",
            "INNER drops them; LEFT keeps them with NULLs"
        ],
        "correctIndex": 3,
        "justification": "✓ INNER JOIN keeps only matched rows. LEFT JOIN keeps unmatched left rows (right columns NULL).\n\n✗ Reversed — very common confusion.\n✗ 'Both drop' — LEFT preserves unmatched left.\n✗ 'Both keep' — INNER doesn't keep unmatched."
    },
    {
        "question": "What is the difference between `COUNT(*)` and `COUNT(col)`?",
        "options": [
            "COUNT(*) counts all rows; COUNT(col) skips NULLs in that column",
            "They are identical",
            "COUNT(*) only works on numbers",
            "COUNT(col) counts all rows; COUNT(*) skips NULLs"
        ],
        "correctIndex": 0,
        "justification": "✓ COUNT(*) counts every row. COUNT(col) counts non-NULL values in col — so it can be lower.\n\n✗ 'Identical' — differ when the column has NULLs.\n✗ Reversed — a common mix-up.\n✗ 'Only on numbers' — COUNT works on any type."
    },
    {
        "question": "What is the difference between `WHERE` and `HAVING`?",
        "options": [
            "WHERE is deprecated",
            "They are identical",
            "HAVING filters rows; WHERE filters groups",
            "WHERE filters rows BEFORE grouping; HAVING filters GROUPS after aggregation"
        ],
        "correctIndex": 3,
        "justification": "✓ WHERE runs first (row-level); HAVING runs after GROUP BY (group-level). Aggregates like SUM/COUNT can only appear in HAVING, not WHERE.\n\n✗ 'Identical' — different execution stages.\n✗ Reversed — very common mistake.\n✗ 'Deprecated' — current and required."
    },
    {
        "question": "You want the TOTAL revenue per customer. Which is correct?",
        "options": [
            "`SELECT CustomerId, TOTAL(Total) FROM Orders`",
            "`SELECT SUM(Total) FROM Orders`",
            "`SELECT CustomerId, SUM(Total) FROM Orders GROUP BY CustomerId`",
            "`SELECT CustomerId, SUM(Total) FROM Orders`"
        ],
        "correctIndex": 2,
        "justification": "✓ Any non-aggregated column (CustomerId) in the SELECT must appear in GROUP BY. Then SUM(Total) aggregates per group.\n\n✗ No GROUP BY — CustomerId + SUM without GROUP BY is invalid SQL.\n✗ No CustomerId — loses per-customer breakdown.\n✗ TOTAL() — no such function; it's SUM()."
    },
    {
        "question": "Which aggregate function counts the number of rows?",
        "options": [
            "SUM()",
            "NUMBER()",
            "COUNT()",
            "TOTAL()"
        ],
        "correctIndex": 2,
        "justification": "✓ COUNT() — counts rows or non-NULL values.\n\n✗ SUM() — adds up numeric values.\n✗ TOTAL() — not a function.\n✗ NUMBER() — not a function."
    },
    {
        "question": "You want customers whose total order amount exceeds 1000. Which clause is correct?",
        "options": [
            "ORDER BY SUM(Total) > 1000",
            "WHERE SUM(Total) > 1000",
            "GROUP BY SUM(Total) > 1000",
            "HAVING SUM(Total) > 1000"
        ],
        "correctIndex": 3,
        "justification": "✓ HAVING filters aggregated groups. Aggregates are NOT allowed in WHERE.\n\n✗ WHERE SUM(...) — throws an error: 'Aggregate may not appear in WHERE'.\n✗ GROUP BY with comparison — that's not valid syntax.\n✗ ORDER BY — sorts the result; doesn't filter."
    },
    {
        "question": "What does `AVG(Price)` return if some rows have `Price = NULL`?",
        "options": [
            "NULL",
            "The average including NULL as 0",
            "An error",
            "The average of the NON-NULL prices only"
        ],
        "correctIndex": 3,
        "justification": "✓ AVG ignores NULLs — divides the sum by the COUNT of non-NULL values.\n\n✗ 'NULL as 0' — SQL doesn't treat NULL as zero in aggregates.\n✗ 'Error' — AVG handles NULLs gracefully.\n✗ 'NULL' — only if ALL values are NULL."
    },
    {
        "question": "What does `INSERT INTO Products (Name, Price) VALUES ('Pen', 1.5)` do?",
        "options": [
            "Adds a new row with Name='Pen' and Price=1.5",
            "Returns the inserted row",
            "Creates a new table",
            "Updates an existing row"
        ],
        "correctIndex": 0,
        "justification": "✓ INSERT adds a new row. Columns not listed get their defaults (or NULL).\n\n✗ 'Updates' — that's UPDATE.\n✗ 'New table' — that's CREATE TABLE.\n✗ 'Returns the row' — INSERT doesn't return unless you add OUTPUT."
    },
    {
        "question": "What is the difference between `DELETE` and `TRUNCATE TABLE`?",
        "options": [
            "DELETE removes specific rows (WHERE) and fires triggers; TRUNCATE clears all rows fast, no triggers, resets IDENTITY",
            "DELETE is faster than TRUNCATE",
            "TRUNCATE removes specific rows; DELETE clears all",
            "They are identical"
        ],
        "correctIndex": 0,
        "justification": "✓ DELETE is row-level (supports WHERE), fires triggers, respects FKs, and can be rolled back. TRUNCATE is a fast bulk clear — resets IDENTITY, no triggers, fails if FK-referenced.\n\n✗ 'Identical' — very different.\n✗ Reversed — DELETE has WHERE; TRUNCATE clears all.\n✗ 'DELETE faster' — TRUNCATE is faster for clearing all rows."
    },
    {
        "question": "Which statement updates the Price of rows WHERE CategoryId = 3?",
        "options": [
            "`MODIFY Products SET Price = 10 WHERE CategoryId = 3`",
            "`UPDATE Products SET Price = 10 WHERE CategoryId = 3`",
            "`ALTER Products SET Price = 10 WHERE CategoryId = 3`",
            "`INSERT Products SET Price = 10 WHERE CategoryId = 3`"
        ],
        "correctIndex": 1,
        "justification": "✓ UPDATE is the correct statement for modifying existing rows.\n\n✗ ALTER — for schema changes (adding/dropping columns).\n✗ MODIFY — not SQL Server syntax (that's Oracle).\n✗ INSERT — adds NEW rows, not updates."
    },
    {
        "question": "You run `UPDATE Products SET Price = Price * 1.1;` — no WHERE clause. What happens?",
        "options": [
            "An error is thrown",
            "ALL rows in the table are updated",
            "Only the first row is updated",
            "Nothing happens"
        ],
        "correctIndex": 1,
        "justification": "✓ UPDATE without WHERE updates EVERY row — a classic production accident. Always double-check for WHERE.\n\n✗ 'Nothing' — every row changes.\n✗ 'First row only' — no such default.\n✗ 'Error' — valid SQL; does exactly what it says."
    },
    {
        "question": "You want to insert 500,000 rows fast. Which is best?",
        "options": [
            "INSERT with a very long VALUES list",
            "500,000 individual INSERT statements",
            "`SqlBulkCopy` from .NET, or `BULK INSERT` from a file",
            "500,000 INSERTs wrapped in one transaction"
        ],
        "correctIndex": 2,
        "justification": "✓ Bulk-copy APIs use a minimally-logged insert path — orders of magnitude faster for large volumes.\n\n✗ Individual INSERTs — extremely slow (one round trip per row).\n✗ Transaction-wrapped loop — faster than unbatched but still per-row.\n✗ Very long VALUES list — hits parser/query-size limits around ~1000 rows."
    },
    {
        "question": "What is the syntax to delete ALL rows from a table quickly (and reset the auto-increment)?",
        "options": [
            "`DELETE FROM Products`",
            "`ALTER TABLE Products CLEAR`",
            "`DROP TABLE Products`",
            "`TRUNCATE TABLE Products`"
        ],
        "correctIndex": 3,
        "justification": "✓ TRUNCATE clears all rows and resets IDENTITY — the fast option.\n\n✗ DELETE FROM — works but doesn't reset IDENTITY and is slower.\n✗ DROP TABLE — deletes the table itself, not just the rows.\n✗ ALTER CLEAR — not valid syntax."
    },
    {
        "question": "Which statement checks for NULL correctly?",
        "options": [
            "`WHERE col == NULL`",
            "`WHERE col IS NULL`",
            "`WHERE col = NULL`",
            "`WHERE col <> NULL`"
        ],
        "correctIndex": 1,
        "justification": "✓ `IS NULL` — the only correct way. NULL is 'unknown', so `col = NULL` returns UNKNOWN, not TRUE.\n\n✗ `= NULL` — always returns no rows.\n✗ `<> NULL` — also always UNKNOWN.\n✗ `== NULL` — not valid SQL (that's C#/JS)."
    },
    {
        "question": "What does `ISNULL(col, 'N/A')` do in SQL Server?",
        "options": [
            "Throws an error if col is NULL",
            "Checks whether col is NULL",
            "Sets col to 'N/A' where NULL",
            "Returns 'N/A' when col is NULL; otherwise returns col"
        ],
        "correctIndex": 3,
        "justification": "✓ ISNULL is a 2-arg SQL Server function — replaces NULL with a fallback value.\n\n✗ 'Throws' — no; graceful.\n✗ 'Sets col' — ISNULL only affects the RETURNED value, not stored data.\n✗ 'Checks' — that's `IS NULL` (predicate); ISNULL is a value function."
    },
    {
        "question": "What's the practical difference between `ISNULL(col, 'x')` and `COALESCE(col, 'x')`?",
        "options": [
            "They are identical",
            "COALESCE only works on numbers",
            "COALESCE is SQL Server-only; ISNULL is standard",
            "ISNULL is SQL Server-only (2 args); COALESCE is ANSI standard and accepts multiple args"
        ],
        "correctIndex": 3,
        "justification": "✓ ISNULL(a, b) is SQL Server-specific with exactly 2 args. COALESCE(a, b, c, ...) is standard, accepts many args, and works in every DB. Prefer COALESCE for portability.\n\n✗ 'Identical' — different signatures and portability.\n✗ Reversed — ISNULL is the SQL-Server-only one.\n✗ 'Only numbers' — COALESCE works on any comparable type."
    },
    {
        "question": "You have `SELECT COUNT(col) FROM t` where the table has 5 rows and col is NULL in 2. What's returned?",
        "options": [
            "NULL",
            "3",
            "0",
            "5"
        ],
        "correctIndex": 1,
        "justification": "✓ COUNT(col) counts non-NULL values — 5 total rows − 2 NULLs = 3.\n\n✗ 5 — that would be `COUNT(*)`.\n✗ NULL — COUNT never returns NULL.\n✗ 0 — that's only if ALL values are NULL."
    },
    {
        "question": "What makes a column a PRIMARY KEY?",
        "options": [
            "It's the same as UNIQUE",
            "It stores the largest value",
            "It's a unique, non-NULL identifier — one per table, by default clustered",
            "It automatically generates values"
        ],
        "correctIndex": 2,
        "justification": "✓ PRIMARY KEY = unique + NOT NULL + creates a clustered index by default. Only ONE per table.\n\n✗ 'Largest value' — no such rule.\n✗ 'Same as UNIQUE' — close but different: PK forbids NULLs and is one per table; UNIQUE allows one NULL and you can have many.\n✗ 'Auto values' — that's IDENTITY, separate from PRIMARY KEY."
    },
    {
        "question": "What does a FOREIGN KEY constraint do?",
        "options": [
            "Ensures the value exists in the referenced table's primary key (or unique column)",
            "Compresses the column",
            "Generates unique values automatically",
            "Links two databases"
        ],
        "correctIndex": 0,
        "justification": "✓ FK enforces referential integrity — the value must exist in the referenced table. Deletes may cascade or be blocked based on the action.\n\n✗ 'Auto-generates' — that's IDENTITY.\n✗ 'Compresses' — no compression.\n✗ 'Links databases' — FKs are within one database."
    },
    {
        "question": "What is the practical difference between PRIMARY KEY and UNIQUE?",
        "options": [
            "PRIMARY KEY forbids NULLs and is one per table; UNIQUE allows one NULL and can be many per table",
            "UNIQUE forbids NULLs; PK allows NULLs",
            "PRIMARY KEY is deprecated",
            "They are identical"
        ],
        "correctIndex": 0,
        "justification": "✓ PK: NOT NULL + one per table + clustered by default. UNIQUE: allows one NULL (SQL Server), many per table, non-clustered by default.\n\n✗ Reversed — PK is the strict one.\n✗ 'Identical' — different rules.\n✗ 'Deprecated' — PK is fundamental."
    },
    {
        "question": "Which constraint rejects values where `Price < 0`?",
        "options": [
            "UNIQUE",
            "CHECK",
            "FOREIGN KEY",
            "DEFAULT"
        ],
        "correctIndex": 1,
        "justification": "✓ CHECK accepts a boolean expression — `CHECK (Price >= 0)` rejects negative prices.\n\n✗ FOREIGN KEY — for referential integrity across tables.\n✗ UNIQUE — for uniqueness, not value ranges.\n✗ DEFAULT — supplies a fallback value, doesn't validate."
    },
    {
        "question": "What is the main purpose of a NONCLUSTERED index?",
        "options": [
            "Physically reorder the table's rows",
            "Compress the table",
            "Speed up lookups on a column — the engine finds rows via a pointer table",
            "Enforce uniqueness only"
        ],
        "correctIndex": 2,
        "justification": "✓ Nonclustered index = a separate sorted structure of key values → row pointers. Speeds up filtered lookups and joins.\n\n✗ 'Reorders rows' — that's CLUSTERED index.\n✗ 'Compresses' — indexes add storage; they don't compress.\n✗ 'Uniqueness only' — nonclustered indexes work for any column; UNIQUE is a separate flag."
    },
    {
        "question": "Which is TRUE about a CLUSTERED index?",
        "options": [
            "It's slower than no index",
            "It's the same as PRIMARY KEY",
            "It defines the PHYSICAL order of rows — only one per table",
            "You can have many per table"
        ],
        "correctIndex": 2,
        "justification": "✓ Clustered = physical order. Only ONE clustered index per table (usually the PK).\n\n✗ 'Many per table' — only one clustered index.\n✗ 'Same as PK' — PK often creates the clustered index by default, but they're separate concepts.\n✗ 'Slower' — faster for range scans and lookups."
    },
    {
        "question": "Why can `WHERE YEAR(OrderDate) = 2024` perform poorly compared to `WHERE OrderDate >= '2024-01-01' AND OrderDate < '2025-01-01'`?",
        "options": [
            "The second version returns wrong results",
            "They perform the same",
            "The function on the column prevents an index seek — the optimizer can't use the index and does a full scan",
            "YEAR() is deprecated"
        ],
        "correctIndex": 2,
        "justification": "✓ Wrapping the indexed column in a function (YEAR, UPPER, ISNULL, CAST) makes the predicate NON-SARGable — the engine can't seek the index, so it scans. Filter on the raw column instead.\n\n✗ 'Same' — big performance difference on large tables.\n✗ 'YEAR deprecated' — works; the issue is SARGability.\n✗ 'Wrong results' — both return the same rows; only performance differs."
    },
    {
        "question": "When would you use `WITH (NOLOCK)` on a query?",
        "options": [
            "Always — makes queries faster with no downside",
            "Never — it prevents the query from running",
            "Rarely — for read-only dashboards where stale data is acceptable; it can return dirty or missing rows",
            "Only on JOINs"
        ],
        "correctIndex": 2,
        "justification": "✓ NOLOCK trades consistency for speed. On busy tables, it can return uncommitted data, duplicate rows, or miss rows entirely. Only for cases where approximate data is fine.\n\n✗ 'Always' — dangerous under load.\n✗ 'Never' — has legitimate use cases.\n✗ 'Only JOINs' — applies anywhere in a query."
    },
    {
        "question": "Which function returns the length of a string in SQL Server?",
        "options": [
            "LENGTH()",
            "STR_LEN()",
            "LEN()",
            "SIZE()"
        ],
        "correctIndex": 2,
        "justification": "✓ LEN(string) — SQL Server's function. Note: it ignores TRAILING spaces.\n\n✗ LENGTH() — that's MySQL/PostgreSQL/Oracle, not SQL Server.\n✗ SIZE() — not a function.\n✗ STR_LEN() — not a function."
    },
    {
        "question": "What does `CONCAT('Hello', NULL, 'World')` return?",
        "options": [
            "NULL",
            "'HelloNULLWorld'",
            "An error",
            "'HelloWorld' — CONCAT ignores NULLs"
        ],
        "correctIndex": 3,
        "justification": "✓ CONCAT treats NULL as empty — returns 'HelloWorld'. The `+` operator would return NULL.\n\n✗ NULL — that's `'Hello' + NULL + 'World'`.\n✗ 'Error' — CONCAT handles NULLs.\n✗ 'HelloNULLWorld' — no; NULLs are dropped, not literalized."
    },
    {
        "question": "What's the difference between `LTRIM(s)` and `TRIM(s)` in SQL Server 2017+?",
        "options": [
            "LTRIM removes leading spaces only; TRIM removes leading AND trailing spaces",
            "They are identical",
            "LTRIM is deprecated",
            "TRIM removes leading only; LTRIM removes both"
        ],
        "correctIndex": 0,
        "justification": "✓ LTRIM = left side only. TRIM = both sides (SQL Server 2017+). Use RTRIM for right-side only.\n\n✗ 'Identical' — different sides.\n✗ Reversed — TRIM is both.\n✗ 'Deprecated' — LTRIM is current."
    },
    {
        "question": "Which function returns the CURRENT date and time in SQL Server?",
        "options": [
            "SYSDATE",
            "NOW()",
            "TODAY()",
            "CURRENT_TIMESTAMP or GETDATE()"
        ],
        "correctIndex": 3,
        "justification": "✓ GETDATE() (and its ANSI alias CURRENT_TIMESTAMP) return the current local date/time. SYSDATETIME() gives higher precision.\n\n✗ NOW() — that's MySQL/PostgreSQL.\n✗ SYSDATE — that's Oracle.\n✗ TODAY() — not a function."
    },
    {
        "question": "What does `DATEDIFF(day, '2024-01-01', '2024-12-31')` return?",
        "options": [
            "The date 2024-12-31",
            "364",
            "12",
            "365"
        ],
        "correctIndex": 3,
        "justification": "✓ DATEDIFF(unit, start, end) returns the count of UNIT boundaries between two dates. 2024 is a leap year — 366 days total, but 2024-01-01 to 2024-12-31 is 365 day-boundaries (excludes the last day).\n\nWait — 2024 is a leap year (366 days). From 2024-01-01 to 2024-12-31 is 365 day boundaries. So the answer is 365.\n\n✗ 364 — off by one.\n✗ 12 — that's `DATEDIFF(month, ...)`.\n✗ 'The date' — DATEDIFF returns a number, not a date."
    },
    {
        "question": "Which function returns the last day of the current month?",
        "options": [
            "END_OF_MONTH()",
            "LAST_DAY()",
            "MONTH_END()",
            "EOMONTH(GETDATE())"
        ],
        "correctIndex": 3,
        "justification": "✓ EOMONTH(date) returns the last day of that month — SQL Server 2012+.\n\n✗ LAST_DAY() — that's MySQL.\n✗ END_OF_MONTH() — not a function.\n✗ MONTH_END() — not a function."
    },
    {
        "question": "What is a stored procedure?",
        "options": [
            "A temporary table",
            "A precompiled, named SQL script that runs on the server — accepts parameters and can return result sets",
            "A JavaScript function stored in the DB",
            "A type of index"
        ],
        "correctIndex": 1,
        "justification": "✓ Stored procedures live in the DB, are pre-optimized, accept input/output params, and can return multiple result sets. Benefits: security (no direct table access), performance, reusability.\n\n✗ 'JS function' — no; it's T-SQL.\n✗ 'Temporary table' — different.\n✗ 'Type of index' — unrelated."
    },
    {
        "question": "Which command EXECUTES a stored procedure named `GetUsers`?",
        "options": [
            "`RUN GetUsers`",
            "`SELECT GetUsers()`",
            "`CALL GetUsers()`",
            "`EXEC GetUsers`"
        ],
        "correctIndex": 3,
        "justification": "✓ `EXEC GetUsers` (or `EXECUTE GetUsers`) — the T-SQL syntax.\n\n✗ RUN — not valid.\n✗ SELECT — only works for scalar functions, not procs.\n✗ CALL — that's MySQL/PostgreSQL."
    },
    {
        "question": "What does `SET NOCOUNT ON` at the top of a stored procedure do?",
        "options": [
            "Prevents the procedure from running",
            "Disables row counting for the whole DB",
            "Suppresses the 'N rows affected' messages — saves bandwidth and improves ORM performance",
            "Locks the table"
        ],
        "correctIndex": 2,
        "justification": "✓ NOCOUNT ON stops SQL Server from emitting row-count messages after each statement. Small per-statement savings that add up under ORM heavy traffic. Considered best practice.\n\n✗ 'Prevents running' — no.\n✗ 'Whole DB' — the setting is per-session.\n✗ 'Locks table' — unrelated."
    },
    {
        "question": "Which is TRUE about a stored procedure vs a scalar function?",
        "options": [
            "A procedure can return multiple result sets and modify data; a scalar function returns one value and cannot modify data",
            "Functions can call procedures",
            "They are interchangeable",
            "Both return a single value"
        ],
        "correctIndex": 0,
        "justification": "✓ Procedures: multiple result sets, can INSERT/UPDATE/DELETE, use output params. Scalar functions: return exactly one value, can be used in SELECT/WHERE, forbidden from modifying data.\n\n✗ 'Both return single' — procs don't.\n✗ 'Interchangeable' — different constraints.\n✗ 'Functions call procs' — functions cannot call procedures (only other functions)."
    },
    {
        "question": "What does `BEGIN TRANSACTION` do?",
        "options": [
            "Locks the whole database",
            "Commits the current changes",
            "Rolls back changes",
            "Starts a transaction — changes are held until COMMIT or ROLLBACK"
        ],
        "correctIndex": 3,
        "justification": "✓ Begins a transaction. Changes stay visible only to the session until COMMIT persists them or ROLLBACK undoes them.\n\n✗ 'Commits' — that's COMMIT.\n✗ 'Rolls back' — that's ROLLBACK.\n✗ 'Locks DB' — BEGIN itself acquires no locks; the statements inside do."
    },
    {
        "question": "What's the correct pattern for a transaction in T-SQL?",
        "options": [
            "BEGIN TRY; BEGIN TRANSACTION; ...; COMMIT; END TRY; BEGIN CATCH; ROLLBACK; END CATCH",
            "BEGIN TRANSACTION; ...; COMMIT — no TRY/CATCH needed",
            "RUN TRANSACTION; ...; STOP",
            "START TRANSACTION; ...; DONE"
        ],
        "correctIndex": 0,
        "justification": "✓ Wrap in TRY/CATCH so exceptions roll back. Add `SET XACT_ABORT ON` for safety against certain errors.\n\n✗ 'No TRY/CATCH' — partial failure leaves the transaction open and locks held.\n✗ START/DONE — not T-SQL.\n✗ RUN/STOP — not T-SQL."
    },
    {
        "question": "If you forget `COMMIT` and the connection closes, what happens?",
        "options": [
            "The database shuts down",
            "Changes stay pending forever",
            "Changes are automatically committed",
            "Changes are automatically rolled back — the transaction never committed"
        ],
        "correctIndex": 3,
        "justification": "✓ Uncommitted transactions roll back when the connection closes — SQL Server takes the safe path (all-or-nothing).\n\n✗ 'Auto-committed' — the opposite of atomicity.\n✗ 'Pending forever' — cleaned up on connection close.\n✗ 'DB shuts down' — no."
    },
    {
        "question": "What does `ROLLBACK` inside a transaction do?",
        "options": [
            "Undoes all changes since `BEGIN TRANSACTION` — table state returns to before the transaction",
            "Locks the table",
            "Commits partial changes",
            "Restarts the transaction"
        ],
        "correctIndex": 0,
        "justification": "✓ ROLLBACK undoes everything since BEGIN TRANSACTION (or since the last SAVE TRANSACTION point).\n\n✗ 'Commits partial' — that's what atomicity prevents.\n✗ 'Restarts' — ROLLBACK ends the transaction.\n✗ 'Locks' — unlocks."
    },
    {
        "question": "Why is string concatenation `WHERE Name = '\" + name + \"'` dangerous?",
        "options": [
            "It causes syntax errors",
            "SQL injection — user input can break out of quotes and inject SQL. Use `@name` parameter instead",
            "It only works in MySQL",
            "It's slower"
        ],
        "correctIndex": 1,
        "justification": "✓ Concatenated input like `' OR 1=1 --` can change the query's logic. Parameters send values as DATA (not code) — no way to inject.\n\n✗ 'Slower' — performance is secondary to the security hole.\n✗ 'Syntax errors' — valid input yields valid SQL.\n✗ 'MySQL only' — the vulnerability exists everywhere."
    },
    {
        "question": "Which query is SAFE against SQL injection?",
        "options": [
            "`\"SELECT * FROM Users WHERE Name = @name\"` with a SqlParameter",
            "`\"SELECT * FROM Users WHERE Name = '\" + input.Replace(\"'\", \"''\") + \"'\"`",
            "`\"SELECT * FROM Users WHERE Name = '\" + input + \"'\"`",
            "`\"SELECT * FROM Users WHERE Name = \" + input`"
        ],
        "correctIndex": 0,
        "justification": "✓ Parameterized queries are the standard safe pattern — the driver sends the value out-of-band, never mixed into SQL text.\n\n✗ Concatenation — the classic injection vector.\n✗ Replace quotes — a mitigation but easy to get wrong; some DBs have multiple quote characters.\n✗ Bare concatenation — obviously vulnerable."
    },
    {
        "question": "You run a `SELECT` and it returns 100 rows. You add `TOP 10`. What changed?",
        "options": [
            "The other 90 rows were deleted",
            "The table now stores only 10 rows",
            "Only 10 rows are now fetched (fewer, depending on ORDER BY)",
            "The query is now faster but returns all 100"
        ],
        "correctIndex": 2,
        "justification": "✓ TOP limits the RESULT SET — no rows are actually deleted. Which 10 rows depends on ORDER BY (or arbitrary order without it).\n\n✗ 'Table now stores' — SELECT never modifies the table.\n✗ 'Deleted' — no delete happened.\n✗ 'Returns all 100' — TOP actually limits."
    },
    {
        "question": "You see this query in code review: `DELETE FROM Users;` — no WHERE. What should you flag?",
        "options": [
            "It's fine — fast and efficient",
            "It will delete EVERY row from the table — almost certainly a mistake. Ask for the intended WHERE clause",
            "It will fail because DELETE needs WHERE",
            "It's a syntax error"
        ],
        "correctIndex": 1,
        "justification": "✓ DELETE without WHERE removes every row — a classic production disaster. Always check for WHERE before approving.\n\n✗ 'Fine' — this is a red flag.\n✗ 'Syntax error' — valid SQL.\n✗ 'Needs WHERE' — DELETE without WHERE works (deletes all)."
    },
    {
        "question": "You added an index on `Email` but `WHERE UPPER(Email) = 'X@Y.COM'` still scans. Why?",
        "options": [
            "You must use `LIKE` instead",
            "The index is broken",
            "The function `UPPER` on the column blocks the index seek — you'd need a computed index or filter on the raw column",
            "Emails can't be indexed"
        ],
        "correctIndex": 2,
        "justification": "✓ Wrapping the column in a function prevents the index from being used (non-SARGable). Alternatives: store lowercase, use a computed persisted column with an index, or change the WHERE to avoid the function.\n\n✗ 'Index broken' — the index is fine; the predicate bypasses it.\n✗ 'Emails can't be indexed' — they can.\n✗ 'Must use LIKE' — LIKE has its own SARGability rules."
    }
];
