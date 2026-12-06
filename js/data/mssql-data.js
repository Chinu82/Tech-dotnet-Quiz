var quizData = [
    {
        "question": "What is the correct order of SQL clauses?",
        "options": [
            "WHERE, SELECT, FROM",
            "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY",
            "FROM, SELECT, WHERE, ORDER BY",
            "ORDER BY, SELECT, FROM"
        ],
        "correctIndex": 1,
        "justification": "Logical processing order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → TOP/OFFSET. You WRITE it as SELECT...FROM...WHERE...GROUP BY...HAVING...ORDER BY.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT   CustomerId, SUM(Total) AS Revenue\nFROM     Orders\nWHERE    OrderDate &gt;= '2024-01-01'\nGROUP BY CustomerId\nHAVING   SUM(Total) &gt; 1000\nORDER BY Revenue DESC;</pre>"
    },
    {
        "question": "What does SELECT DISTINCT do?",
        "options": [
            "Selects all rows.",
            "Returns only unique rows, removing duplicates from the result set.",
            "Is deprecated.",
            "Sorts the result."
        ],
        "correctIndex": 1,
        "justification": "DISTINCT removes duplicate rows based on ALL selected columns. It has cost — often indicates a data-modeling problem. Use only when necessary.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT DISTINCT City FROM Customers;\n\n-- Result:\n-- City\n-- London\n-- Paris\n-- Tokyo</pre>"
    },
    {
        "question": "What does SELECT TOP 5 * FROM Users return?",
        "options": [
            "The first 5 rows in whatever order the engine returns them — always add ORDER BY for deterministic results.",
            "5 random rows.",
            "5 columns.",
            "The last 5 rows."
        ],
        "correctIndex": 0,
        "justification": "TOP without ORDER BY is nondeterministic — the 'first' 5 rows are whatever the storage engine returns. Always pair TOP with ORDER BY (or TOP (5) WITH TIES for ties).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT TOP 5 Id, Name, CreatedAt\nFROM   Users\nORDER BY CreatedAt DESC;\n\n-- Returns the 5 newest users.</pre>"
    },
    {
        "question": "How do you implement pagination in SQL Server 2012+?",
        "options": [
            "Use TOP only.",
            "Use LIMIT/OFFSET.",
            "Use OFFSET/FETCH: ORDER BY Id OFFSET @skip ROWS FETCH NEXT @page ROWS ONLY.",
            "It is not possible."
        ],
        "correctIndex": 2,
        "justification": "OFFSET/FETCH is the ANSI standard pagination for SQL Server. Requires ORDER BY. LIMIT is MySQL/Postgres. Use it to build paged grids safely — always order by a stable key.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">DECLARE @page INT = 3, @size INT = 20;\n\nSELECT Id, Name, Price\nFROM   Products\nORDER BY Id\nOFFSET (@page - 1) * @size ROWS\nFETCH NEXT @size ROWS ONLY;</pre>"
    },
    {
        "question": "What is the difference between UNION and UNION ALL?",
        "options": [
            "UNION is deprecated.",
            "UNION ALL removes duplicates.",
            "UNION removes duplicates (slower); UNION ALL keeps them (faster).",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": "UNION does an implicit DISTINCT — often expensive. UNION ALL preserves all rows and is faster. Both require the same number of columns with compatible types.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Name FROM Customers\nUNION ALL                          -- fast, keeps duplicates\nSELECT Name FROM Employees;\n\nSELECT Name FROM Customers\nUNION                              -- slower, dedupes\nSELECT Name FROM Employees;</pre>"
    },
    {
        "question": "What is the difference between INTERSECT and EXCEPT?",
        "options": [
            "INTERSECT returns rows in both queries; EXCEPT returns rows in the first query but not the second.",
            "They are identical.",
            "EXCEPT returns rows in both.",
            "INTERSECT removes duplicates only."
        ],
        "correctIndex": 0,
        "justification": "INTERSECT: rows present in BOTH result sets. EXCEPT: rows present in the first but NOT the second. Both deduplicate and require compatible column shapes.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Customers who are ALSO employees\nSELECT Email FROM Customers\nINTERSECT\nSELECT Email FROM Employees;\n\n-- Customers who are NOT employees\nSELECT Email FROM Customers\nEXCEPT\nSELECT Email FROM Employees;</pre>"
    },
    {
        "question": "What does the IN operator do in a WHERE clause?",
        "options": [
            "Is deprecated.",
            "Groups the rows.",
            "Checks if a value matches any value in a list.",
            "Sorts the result."
        ],
        "correctIndex": 2,
        "justification": "WHERE col IN (v1, v2, v3) is shorthand for col = v1 OR col = v2 OR col = v3. Works with a subquery too: WHERE col IN (SELECT ...). Beware NOT IN with NULLs.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Id, Name\nFROM   Products\nWHERE  CategoryId IN (1, 3, 5);\n\n-- Same as: CategoryId = 1 OR 3 OR 5</pre>"
    },
    {
        "question": "What does BETWEEN do?",
        "options": [
            "Sorts the result.",
            "Filters nulls.",
            "Checks a range (inclusive on both ends).",
            "Is deprecated."
        ],
        "correctIndex": 2,
        "justification": "col BETWEEN a AND b is shorthand for col >= a AND col <= b — inclusive. Watch out for datetime columns: BETWEEN '2024-01-01' AND '2024-12-31' misses Dec 31 after midnight.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Id, Total\nFROM   Orders\nWHERE  Total BETWEEN 100 AND 500;  -- inclusive\n\n-- ⚠️ For dates, avoid BETWEEN across midnight:\n-- WHERE OrderDate &gt;= '2024-01-01' AND OrderDate &lt; '2025-01-01'</pre>"
    },
    {
        "question": "What is the difference between LIKE 'a%' and LIKE '%a%'?",
        "options": [
            "'%a%' starts with 'a'.",
            "They are identical.",
            "'a%' contains 'a' anywhere.",
            "'a%' matches values starting with 'a'; '%a%' matches values containing 'a' anywhere."
        ],
        "correctIndex": 3,
        "justification": "LIKE patterns: % matches any sequence (0+ chars), _ matches exactly one char. 'a%' starts with a, '%a' ends with a, '%a%' contains a, 'a_c' is a-then-any-char-then-c.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Name FROM Products WHERE Name LIKE 'App%';    -- Apple, Appetizer\nSELECT Name FROM Products WHERE Name LIKE '%berry%';  -- strawberry, blueberry\nSELECT Code FROM Items    WHERE Code LIKE 'A_C';     -- ABC, AxC, A9C</pre>"
    },
    {
        "question": "What is the difference between EXISTS and IN?",
        "options": [
            "EXISTS short-circuits on first match; IN evaluates the entire subquery and breaks with NULLs.",
            "IN is always faster.",
            "They are identical.",
            "EXISTS is deprecated."
        ],
        "correctIndex": 0,
        "justification": "EXISTS returns as soon as one row matches, often performs better. IN evaluates the whole list. NOT IN with NULLs returns nothing (surprising!). Use EXISTS for correlated existence checks.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- EXISTS (short-circuits)\nSELECT * FROM Customers c\nWHERE EXISTS (SELECT 1 FROM Orders o WHERE o.CustomerId = c.Id);\n\n-- IN (evaluates the whole subquery)\nSELECT * FROM Customers\nWHERE Id IN (SELECT CustomerId FROM Orders);</pre>"
    },
    {
        "question": "What does the ANY / ALL operator do with a subquery?",
        "options": [
            "ANY is deprecated.",
            "ALL = at least one.",
            "They are identical.",
            "ANY = true if the comparison is true for at least one row; ALL = true only if true for every row."
        ],
        "correctIndex": 3,
        "justification": "WHERE x > ANY (subquery) is true if x > at least one value. WHERE x > ALL (subquery) is true only if x > every value. Rarely used — often rewritten with MIN/MAX or EXISTS.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Products cheaper than ALL electronics\nSELECT * FROM Products\nWHERE Price &lt; ALL (SELECT Price FROM Products WHERE Category = 'Electronics');\n\n-- Products cheaper than at least one electronics item\nSELECT * FROM Products\nWHERE Price &lt; ANY (SELECT Price FROM Products WHERE Category = 'Electronics');</pre>"
    },
    {
        "question": "What does INNER JOIN return?",
        "options": [
            "Only rows from the left table.",
            "Only rows from the right table.",
            "Only rows where the join condition matches in BOTH tables.",
            "All rows from both tables."
        ],
        "correctIndex": 2,
        "justification": "INNER JOIN returns only the intersection — rows where both sides match. Customers without orders disappear from the result.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT c.Name, o.Id AS OrderId, o.Total\nFROM   Customers c\nINNER JOIN Orders o ON c.Id = o.CustomerId;\n\n-- Only customers who HAVE orders.</pre>"
    },
    {
        "question": "What does LEFT JOIN return?",
        "options": [
            "Is deprecated.",
            "Only matching rows.",
            "All rows from the right.",
            "All rows from the left table, plus matched rows from the right — NULLs where no match."
        ],
        "correctIndex": 3,
        "justification": "LEFT JOIN keeps every row from the left side. Unmatched right rows become NULL. Classic use: find customers with no orders (WHERE o.Id IS NULL).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT c.Name, o.Id AS OrderId\nFROM   Customers c\nLEFT JOIN Orders o ON c.Id = o.CustomerId;\n\n-- Customers with no orders show OrderId = NULL.</pre>"
    },
    {
        "question": "How do you find customers who have NO orders (anti-join pattern)?",
        "options": [
            "CROSS JOIN",
            "LEFT JOIN … WHERE o.Id IS NULL",
            "INNER JOIN",
            "RIGHT JOIN"
        ],
        "correctIndex": 1,
        "justification": "LEFT JOIN the child table, then filter WHERE the child's PK IS NULL. This finds parent rows with zero matching children. NOT EXISTS is an alternative.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT c.Id, c.Name\nFROM   Customers c\nLEFT JOIN Orders o ON c.Id = o.CustomerId\nWHERE  o.Id IS NULL;\n\n-- Same result with NOT EXISTS:\nSELECT c.Id, c.Name FROM Customers c\nWHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.CustomerId = c.Id);</pre>"
    },
    {
        "question": "What does CROSS JOIN do?",
        "options": [
            "Returns the Cartesian product — every left row combined with every right row.",
            "Is deprecated.",
            "Only rows matching on both sides.",
            "Filters rows."
        ],
        "correctIndex": 0,
        "justification": "CROSS JOIN (or FROM A, B) produces N × M rows. Rarely useful directly, but handy for generating date ranges and pivot scaffolding.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT c.Color, s.Size\nFROM   Colors c\nCROSS JOIN Sizes s;\n\n-- 3 colors × 4 sizes = 12 rows</pre>"
    },
    {
        "question": "What is a self-join?",
        "options": [
            "Is invalid SQL.",
            "A query without JOIN.",
            "Same as INNER JOIN.",
            "A query on the same table twice — used to compare rows within one table (e.g., employee → manager)."
        ],
        "correctIndex": 3,
        "justification": "Self-join aliases the same table twice to model hierarchical or peer relationships. Combine with LEFT JOIN to include top-level employees (NULL manager).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT e.Name AS Employee, m.Name AS Manager\nFROM   Employees e\nLEFT JOIN Employees m ON e.ManagerId = m.Id;\n\n-- Alice | NULL (top-level)\n-- Bob   | Alice</pre>"
    },
    {
        "question": "What is a FULL OUTER JOIN?",
        "options": [
            "Returns only left rows.",
            "Same as INNER JOIN.",
            "Is deprecated in SQL Server.",
            "Returns all rows from BOTH tables — matched where possible, NULL where not."
        ],
        "correctIndex": 3,
        "justification": "FULL OUTER JOIN = UNION of LEFT and RIGHT joins — every row from both sides appears, NULLs fill the gaps. Useful for reconciling datasets.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT a.Id AS A_Id, b.Id AS B_Id\nFROM   TableA a\nFULL OUTER JOIN TableB b ON a.Id = b.Id;\n\n-- Every row from both sides, NULLs where unmatched.</pre>"
    },
    {
        "question": "What is the difference between INNER JOIN with a WHERE filter and a LEFT JOIN with the same filter in the ON clause?",
        "options": [
            "Filtering in WHERE after a LEFT JOIN effectively turns it into an INNER JOIN — filter must go in the ON clause to preserve unmatched left rows.",
            "WHERE is always safer.",
            "They are identical.",
            "ON is deprecated."
        ],
        "correctIndex": 0,
        "justification": "LEFT JOIN ... ON ... WHERE right.col = x removes rows where right.col is NULL, destroying LEFT semantics. Move the filter to the ON clause to keep unmatched left rows.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ Becomes INNER JOIN (customers without 'Pending' orders vanish)\nSELECT c.Name, o.Id FROM Customers c\nLEFT JOIN Orders o ON c.Id = o.CustomerId\nWHERE o.Status = 'Pending';\n\n-- ✅ Preserves all customers\nSELECT c.Name, o.Id FROM Customers c\nLEFT JOIN Orders o ON c.Id = o.CustomerId AND o.Status = 'Pending';</pre>"
    },
    {
        "question": "What is CROSS APPLY / OUTER APPLY (SQL Server)?",
        "options": [
            "Same as CROSS JOIN.",
            "Deprecated.",
            "For XML only.",
            "Table-valued-function join: CROSS APPLY = INNER JOIN equivalent; OUTER APPLY = LEFT JOIN equivalent — calls the TVF per outer row."
        ],
        "correctIndex": 3,
        "justification": "CROSS APPLY calls a table-valued function (or subquery) for each outer row and keeps only rows where the function returns data. OUTER APPLY keeps all outer rows (NULLs where no result).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT c.Id, top3.*\nFROM   Customers c\nCROSS APPLY (\n    SELECT TOP 3 * FROM Orders o WHERE o.CustomerId = c.Id ORDER BY o.Total DESC\n) top3;\n\n-- OUTER APPLY also keeps customers with no orders.</pre>"
    },
    {
        "question": "What is a scalar subquery?",
        "options": [
            "A subquery that returns a single value — usable in SELECT, WHERE, or SET.",
            "A subquery with one column.",
            "A deprecated feature.",
            "Only for UPDATE."
        ],
        "correctIndex": 0,
        "justification": "Scalar subqueries return exactly one row and one column. Common: (SELECT MAX(Total) FROM Orders) as a threshold in WHERE, or a correlated subquery in SELECT.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Id, Total\nFROM   Orders\nWHERE  Total &gt; (SELECT AVG(Total) FROM Orders);\n\n-- Orders above the overall average.</pre>"
    },
    {
        "question": "What is a correlated subquery?",
        "options": [
            "A subquery that references outer-query columns — runs once per outer row.",
            "A subquery with no connection to the outer query.",
            "Is deprecated.",
            "A subquery in FROM only."
        ],
        "correctIndex": 0,
        "justification": "Correlated subqueries reference outer columns and re-execute per outer row. Powerful but slow — often rewritable as a JOIN or window function.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT c.Name,\n       (SELECT MAX(o.OrderDate) FROM Orders o WHERE o.CustomerId = c.Id) AS LastOrder\nFROM   Customers c;</pre>"
    },
    {
        "question": "What is a CTE (Common Table Expression)?",
        "options": [
            "A function.",
            "A temporary view defined with WITH — improves readability and enables recursion.",
            "A permanent table.",
            "A stored procedure."
        ],
        "correctIndex": 1,
        "justification": "A CTE starts with WITH name AS (SELECT ...) and lives only for the statement that follows. Chainable, reusable, and required for recursive queries.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">WITH RecentOrders AS (\n    SELECT * FROM Orders WHERE OrderDate &gt;= '2024-01-01'\n)\nSELECT CustomerId, COUNT(*) AS OrderCount\nFROM   RecentOrders\nGROUP BY CustomerId;</pre>"
    },
    {
        "question": "How do you write a recursive CTE?",
        "options": [
            "WITH cte AS (anchor UNION ALL recursive-part) SELECT … FROM cte OPTION (MAXRECURSION n).",
            "Cannot recurse in T-SQL.",
            "Use a loop instead.",
            "Just add RECURSIVE keyword."
        ],
        "correctIndex": 0,
        "justification": "Recursive CTEs start with an anchor member UNION ALL'd with a recursive member that references the CTE. Set OPTION (MAXRECURSION n) — default 100.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">WITH Numbers AS (\n    SELECT 1 AS n\n    UNION ALL\n    SELECT n + 1 FROM Numbers WHERE n &lt; 10\n)\nSELECT n FROM Numbers\nOPTION (MAXRECURSION 100);\n\n-- 1 .. 10</pre>"
    },
    {
        "question": "What does ROW_NUMBER() OVER (PARTITION BY … ORDER BY …) do?",
        "options": [
            "Renames rows.",
            "Assigns a unique sequential integer per row, restarting per partition.",
            "Is deprecated.",
            "Counts distinct rows."
        ],
        "correctIndex": 1,
        "justification": "ROW_NUMBER gives each row a unique 1, 2, 3... within each partition. Classic use: 'latest order per customer' via row_number = 1.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">WITH ranked AS (\n  SELECT CustomerId, OrderId, OrderDate,\n         ROW_NUMBER() OVER (PARTITION BY CustomerId\n                            ORDER BY OrderDate DESC) AS rn\n  FROM Orders\n)\nSELECT * FROM ranked WHERE rn = 1;   -- latest per customer</pre>"
    },
    {
        "question": "What is the difference between RANK and DENSE_RANK?",
        "options": [
            "RANK restarts on ties.",
            "They are identical.",
            "DENSE_RANK is deprecated.",
            "RANK leaves gaps after ties (1,1,3); DENSE_RANK does not (1,1,2)."
        ],
        "correctIndex": 3,
        "justification": "Given values 10, 10, 20: RANK → 1, 1, 3 (skips 2). DENSE_RANK → 1, 1, 2. Use RANK for standings, DENSE_RANK for 'Nth distinct value'.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Score,\n       RANK()       OVER (ORDER BY Score DESC) AS rnk,\n       DENSE_RANK() OVER (ORDER BY Score DESC) AS dense\nFROM   Results;\n\n-- 100 | 1 | 1\n-- 100 | 1 | 1\n--  90 | 3 | 2</pre>"
    },
    {
        "question": "What do LEAD and LAG do?",
        "options": [
            "Is deprecated.",
            "LAG reads a previous row; LEAD reads a future row — within a partition and window order.",
            "They are identical.",
            "LEAD reads backward."
        ],
        "correctIndex": 1,
        "justification": "LEAD/LAG access neighboring rows: previous/next amount, month-over-month change. Optional offset and default arguments.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT OrderDate, Total,\n       LAG(Total, 1)  OVER (ORDER BY OrderDate) AS PrevTotal,\n       LEAD(Total, 1) OVER (ORDER BY OrderDate) AS NextTotal\nFROM   Orders;</pre>"
    },
    {
        "question": "How do you calculate a running total with window functions?",
        "options": [
            "SUM(Amount) OVER (PARTITION BY X ORDER BY Date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
            "Not possible.",
            "SUM(Amount) GROUP BY Date",
            "Use a self-join."
        ],
        "correctIndex": 0,
        "justification": "The window frame ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW makes SUM() cumulative. Without it, SUM() OVER (ORDER BY ...) defaults to RANGE UNBOUNDED PRECEDING.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT SaleDate, Amount,\n       SUM(Amount) OVER (\n         PARTITION BY CustomerId\n         ORDER BY SaleDate\n         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS RunningTotal\nFROM   Sales;</pre>"
    },
    {
        "question": "What does NTILE(4) OVER (ORDER BY …) do?",
        "options": [
            "Is deprecated.",
            "Returns the top 4 rows.",
            "Splits ordered rows into 4 buckets (quartiles) — useful for percentile analysis.",
            "Adds 4 to each value."
        ],
        "correctIndex": 2,
        "justification": "NTILE(n) divides partitions into n roughly equal buckets, tagging each row with its bucket 1..n. Trivial for quartiles, deciles, percentiles.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Name, Salary,\n       NTILE(4) OVER (ORDER BY Salary DESC) AS Quartile\nFROM   Employees;\n\n-- Quartile 1 = top 25% earners</pre>"
    },
    {
        "question": "What is the difference between COUNT(*) and COUNT(column)?",
        "options": [
            "COUNT(*) is deprecated.",
            "COUNT(*) counts all rows; COUNT(column) skips NULLs in that column.",
            "They are identical.",
            "COUNT(column) counts rows."
        ],
        "correctIndex": 1,
        "justification": "COUNT(*) counts every row including NULLs. COUNT(col) counts non-NULL values. COUNT(DISTINCT col) counts distinct non-NULLs.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Rows: (1,'a'), (2,NULL), (3,'c')\nSELECT COUNT(*)                AS AllRows,    -- 3\n       COUNT(ColumnB)          AS NonNullB,   -- 2\n       COUNT(DISTINCT ColumnB) AS DistinctCount -- 2\nFROM   T;</pre>"
    },
    {
        "question": "What is the difference between WHERE and HAVING?",
        "options": [
            "HAVING filters rows only.",
            "They are identical.",
            "WHERE filters rows BEFORE grouping; HAVING filters groups AFTER aggregation.",
            "WHERE is deprecated."
        ],
        "correctIndex": 2,
        "justification": "WHERE runs before GROUP BY (row-level). HAVING runs after GROUP BY and can reference aggregates. You cannot use aggregates in WHERE.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT CustomerId, COUNT(*) AS Orders, SUM(Total) AS Revenue\nFROM   Orders\nWHERE  OrderDate &gt;= '2024-01-01'\nGROUP BY CustomerId\nHAVING SUM(Total) &gt; 1000;</pre>"
    },
    {
        "question": "What does GROUP BY ROLLUP / CUBE / GROUPING SETS do?",
        "options": [
            "Nothing different from GROUP BY.",
            "ROLLUP adds subtotal rows bottom-up; CUBE adds all combinations; GROUPING SETS lets you pick specific combinations — all for multi-level totals.",
            "Is deprecated.",
            "Only for one column."
        ],
        "correctIndex": 1,
        "justification": "ROLLUP produces hierarchical subtotals (grand total at the end). CUBE produces every combination of columns. GROUPING SETS gives precise control. Use with GROUPING() to distinguish NULL totals from real NULLs.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Country, City, SUM(Amount) AS Revenue\nFROM   Sales\nGROUP BY ROLLUP(Country, City);\n\n-- Adds subtotals per country + grand total row\n-- GROUPING(City) = 1 marks a subtotal row</pre>"
    },
    {
        "question": "What is a CASE expression?",
        "options": [
            "A type of table.",
            "Is deprecated.",
            "A JOIN variant.",
            "A per-row conditional expression — the SQL 'if/else'."
        ],
        "correctIndex": 3,
        "justification": "CASE WHEN cond THEN val … ELSE val END works anywhere an expression is valid. Use it for bucketing, pivoting, and conditional logic.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Name, Score,\n       CASE\n         WHEN Score &gt;= 90 THEN 'A'\n         WHEN Score &gt;= 80 THEN 'B'\n         WHEN Score &gt;= 70 THEN 'C'\n         ELSE 'F'\n       END AS Grade\nFROM   Exams;</pre>"
    },
    {
        "question": "How do you test for NULL in SQL?",
        "options": [
            "column IS NULL",
            "column EQUALS NULL",
            "column == NULL",
            "column = NULL"
        ],
        "correctIndex": 0,
        "justification": "NULL means 'unknown' — any comparison with NULL yields NULL (not TRUE/FALSE). Use IS NULL or IS NOT NULL.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ✅ Correct\nSELECT * FROM Users WHERE Email IS NULL;\n\n-- ❌ Always returns no rows (comparison is NULL)\nSELECT * FROM Users WHERE Email = NULL;</pre>"
    },
    {
        "question": "What is the difference between ISNULL and COALESCE?",
        "options": [
            "ISNULL is deprecated.",
            "They are identical.",
            "COALESCE is deprecated.",
            "ISNULL is SQL Server-specific (2 args, first-arg type); COALESCE is ANSI (many args, highest-precedence type)."
        ],
        "correctIndex": 3,
        "justification": "COALESCE(a, b, c) returns the first non-NULL. ISNULL(a, b) only 2 args, SQL Server-only. Prefer COALESCE for portability.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT ISNULL(Phone, 'N/A')                   AS Phone1,\n       COALESCE(Phone, Email, 'Unknown')      AS Contact\nFROM   Users;</pre>"
    },
    {
        "question": "Which function returns the number of characters in SQL Server?",
        "options": [
            "LEN()",
            "LENGTH()",
            "STRLEN()",
            "SIZE()"
        ],
        "correctIndex": 0,
        "justification": "SQL Server: LEN(string) returns character count (trailing spaces excluded). DATALENGTH returns bytes (trailing spaces included). Most other DBs use LENGTH().",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT LEN('Hello   ')       AS Chars,    -- 5\n       DATALENGTH('Hello   ') AS Bytes,    -- 8\n       LEN(NULL)              AS NullLen;  -- NULL</pre>"
    },
    {
        "question": "What is the difference between CONCAT and + for string concatenation?",
        "options": [
            "+ handles NULL as empty.",
            "CONCAT treats NULL as empty; + propagates NULL and returns NULL if any part is NULL.",
            "CONCAT is deprecated.",
            "They are identical."
        ],
        "correctIndex": 1,
        "justification": "CONCAT('a', NULL, 'b') → 'ab' (NULLs ignored). 'a' + NULL + 'b' → NULL. Use CONCAT or CONCAT_WS to make NULL-safe strings.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT 'a' + NULL + 'b'                   AS PlusResult,   -- NULL\n       CONCAT('a', NULL, 'b')              AS ConcatResult,  -- 'ab'\n       CONCAT_WS('-', 'x', NULL, 'y')      AS WithSep;       -- 'x-y'</pre>"
    },
    {
        "question": "How do you concatenate values from multiple rows into one string?",
        "options": [
            "Use CONCAT only.",
            "Use GROUP_CONCAT.",
            "Use STRING_AGG(column, ',') — SQL Server 2017+.",
            "Not possible."
        ],
        "correctIndex": 2,
        "justification": "STRING_AGG(column, separator) aggregates strings per group. In older SQL Server, use FOR XML PATH('') trick. GROUP_CONCAT is MySQL.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT DepartmentId,\n       STRING_AGG(Name, ', ') AS TeamMembers\nFROM   Employees\nGROUP BY DepartmentId;\n\n-- Dept 1 | Alice, Bob, Carol</pre>"
    },
    {
        "question": "What does TRIM do in SQL Server 2017+?",
        "options": [
            "Is deprecated.",
            "Removes internal spaces.",
            "Truncates the string.",
            "Removes leading and trailing spaces (or specified characters)."
        ],
        "correctIndex": 3,
        "justification": "TRIM(s) removes spaces from both sides. TRIM(chars FROM s) removes specific chars. For one side only, use LTRIM or RTRIM.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT TRIM('  hello  ')       AS Trimmed,       -- 'hello'\n       TRIM('*' FROM '**hi**') AS CustomTrim,    -- 'hi'\n       LTRIM('  x')            AS LTrimOnly,     -- 'x'\n       RTRIM('y  ')            AS RTrimOnly;     -- 'y'</pre>"
    },
    {
        "question": "Which function calculates the difference between two dates?",
        "options": [
            "DATEADD(unit, start, end)",
            "DATEPART(unit, start)",
            "DATE()",
            "DATEDIFF(unit, start, end)"
        ],
        "correctIndex": 3,
        "justification": "DATEDIFF(unit, start, end) returns integer units between two dates. DATEADD shifts, DATEPART extracts a component, EOMONTH gives month end.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT DATEDIFF(day,   '2024-01-01','2024-12-31') AS Days,    -- 365\n       DATEDIFF(month, '2024-01-01','2024-12-31') AS Months,  -- 11\n       DATEADD(day, 30, GETDATE())                 AS Plus30,\n       EOMONTH(GETDATE())                          AS MonthEnd;</pre>"
    },
    {
        "question": "What is the difference between GETDATE() and SYSDATETIME()?",
        "options": [
            "GETDATE() returns datetime (3.33ms precision); SYSDATETIME() returns datetime2 (100ns).",
            "GETDATE returns UTC.",
            "They are identical.",
            "SYSDATETIME is deprecated."
        ],
        "correctIndex": 0,
        "justification": "GETDATE() → datetime (3.33ms). SYSDATETIME() → datetime2 (100ns). Both are local time. SYSUTCDATETIME() / GETUTCDATE() return UTC. Prefer SYSDATETIME for new columns.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT GETDATE()        AS LocalDateTime,   -- 2024-12-06 14:30:00.123\n       SYSDATETIME()    AS LocalPrecise,    -- 2024-12-06 14:30:00.1234567\n       SYSUTCDATETIME() AS UtcNow;</pre>"
    },
    {
        "question": "How do you get the first day of the current month?",
        "options": [
            "Cannot be done.",
            "FIRST_DAY()",
            "DATEADD(month, DATEDIFF(month, 0, GETDATE()), 0)",
            "MONTH_START()"
        ],
        "correctIndex": 2,
        "justification": "Classic trick: DATEDIFF(month, 0, GETDATE()) counts months since 1900-01-01; DATEADD back adds them to 1900-01-01 → start of current month. SQL Server 2022+ has DATETRUNC(month, GETDATE()).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT DATEADD(month, DATEDIFF(month, 0, GETDATE()), 0) AS FirstOfMonth,\n       DATETRUNC(month, GETDATE())                        AS FirstOfMonth2022,\n       EOMONTH(GETDATE())                                 AS LastOfMonth;</pre>"
    },
    {
        "question": "How do you extract a scalar value from a JSON column in SQL Server?",
        "options": [
            "JSON is not supported.",
            "Use JSON_VALUE(col, '$.path').",
            "Use col.path.",
            "Use PARSE()."
        ],
        "correctIndex": 1,
        "justification": "JSON_VALUE returns a scalar (string/number). JSON_QUERY returns an object/array. Use OPENJSON to shred JSON into rows.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">DECLARE @json NVARCHAR(MAX) = '{\"name\":\"Ann\",\"age\":30}';\n\nSELECT JSON_VALUE(@json, '$.name') AS Name,      -- 'Ann'\n       JSON_VALUE(@json, '$.age')  AS Age;       -- '30'</pre>"
    },
    {
        "question": "How do you shred a JSON array into rows?",
        "options": [
            "Use JSON_QUERY only.",
            "Use OPENJSON(json, '$.items') WITH (...)",
            "Use JSON_TABLE().",
            "Not possible."
        ],
        "correctIndex": 1,
        "justification": "OPENJSON parses JSON into a rowset with key/value/type columns by default, or a typed schema with WITH (...). Ideal for importing JSON data into temp tables.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">DECLARE @json NVARCHAR(MAX) =\n  '[{\"id\":1,\"name\":\"A\"},{\"id\":2,\"name\":\"B\"}]';\n\nSELECT * FROM OPENJSON(@json)\nWITH ( id INT '$.id', name NVARCHAR(50) '$.name' );</pre>"
    },
    {
        "question": "What does FOR JSON PATH do?",
        "options": [
            "Parses JSON.",
            "Serializes a query result as JSON.",
            "Filters JSON.",
            "Is deprecated."
        ],
        "correctIndex": 1,
        "justification": "SELECT ... FOR JSON PATH (or AUTO) serializes the result set as a JSON string. Combine with aliases and nested subqueries to shape the output.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT Id, Name, Price\nFROM   Products\nFOR JSON PATH, ROOT('products');\n\n-- { \"products\": [ {\"Id\":1,\"Name\":\"Pen\",\"Price\":1.5}, ... ] }</pre>"
    },
    {
        "question": "What does PIVOT do?",
        "options": [
            "Is deprecated.",
            "Sorts rows.",
            "Filters rows.",
            "Rotates rows into columns — turns distinct row values into column headers."
        ],
        "correctIndex": 3,
        "justification": "PIVOT(sum(col) FOR pivot_col IN ([val1],[val2])) turns rows into columns. UNPIVOT reverses. Classic for turning 'month → revenue' rows into 'Jan|Feb|Mar' columns.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT CustomerId, [Jan], [Feb], [Mar]\nFROM (\n    SELECT CustomerId, MonthName, Amount FROM Sales\n) src\nPIVOT (\n    SUM(Amount) FOR MonthName IN ([Jan], [Feb], [Mar])\n) pvt;</pre>"
    },
    {
        "question": "What does UNPIVOT do?",
        "options": [
            "Rotates columns into rows.",
            "Same as PIVOT.",
            "Is deprecated.",
            "Filters duplicates."
        ],
        "correctIndex": 0,
        "justification": "UNPIVOT turns column values into row values — the reverse of PIVOT. Ideal for normalizing wide tables into a long/tall format.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SELECT CustomerId, MonthName, Amount\nFROM   SalesWide\nUNPIVOT (\n    Amount FOR MonthName IN ([Jan], [Feb], [Mar])\n) u;</pre>"
    },
    {
        "question": "What is the syntax for INSERT?",
        "options": [
            "INSERT Table VALUES;",
            "INSERT INTO Table (cols) VALUES (values);",
            "CREATE ROW INTO Table;",
            "ADD INTO Table;"
        ],
        "correctIndex": 1,
        "justification": "INSERT INTO Table (col1, col2) VALUES (v1, v2). Multi-row: VALUES (...), (...). INSERT ... SELECT copies from another query.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">INSERT INTO Products (Name, Price, CategoryId)\nVALUES ('Pen', 1.50, 3);\n\n-- Multi-row\nINSERT INTO Products (Name, Price, CategoryId) VALUES\n('Book', 12.00, 3),\n('Lamp', 25.00, 5);</pre>"
    },
    {
        "question": "What is the difference between DELETE and TRUNCATE?",
        "options": [
            "DELETE removes all rows.",
            "They are identical.",
            "TRUNCATE is deprecated.",
            "DELETE removes specific rows (WHERE), fires triggers, rollback-able. TRUNCATE clears all rows fast, resets identity, no triggers."
        ],
        "correctIndex": 3,
        "justification": "DELETE FROM T WHERE … is row-by-row, triggers fire, respects FK, transactional. TRUNCATE TABLE T resets fast, resets IDENTITY, no triggers, fails if referenced by FKs.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">DELETE FROM Products WHERE Price &lt; 1.00;   -- specific\nTRUNCATE TABLE Logs;                          -- all rows, fast</pre>"
    },
    {
        "question": "How do you UPDATE rows conditionally?",
        "options": [
            "CHANGE T;",
            "UPDATE T SET col = value WHERE condition;",
            "ALTER ROW;",
            "MODIFY T;"
        ],
        "correctIndex": 1,
        "justification": "UPDATE T SET col = value WHERE condition. Without WHERE, ALL rows are updated — a classic mistake. Use OUTPUT inserted.* to see what changed.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">UPDATE Products\nSET    Price = Price * 1.10,\n       UpdatedAt = GETDATE()\nWHERE  CategoryId = 3;\n\n-- See what changed:\n-- UPDATE Products SET Price = Price*1.10 OUTPUT inserted.* WHERE ...</pre>"
    },
    {
        "question": "What does MERGE do?",
        "options": [
            "Inserts, updates, or deletes rows in a target based on matching a source — an 'upsert' in one statement.",
            "Joins two tables.",
            "Is deprecated.",
            "Same as UPDATE."
        ],
        "correctIndex": 0,
        "justification": "MERGE synchronizes target from source via WHEN MATCHED / WHEN NOT MATCHED. Powerful but has race-condition pitfalls — often replaced with INSERT + UPDATE in a transaction.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">MERGE INTO Products AS tgt\nUSING (SELECT * FROM #Incoming) AS src ON tgt.Id = src.Id\nWHEN MATCHED THEN\n    UPDATE SET Name = src.Name, Price = src.Price\nWHEN NOT MATCHED THEN\n    INSERT (Name, Price) VALUES (src.Name, src.Price);</pre>"
    },
    {
        "question": "How do you quickly insert millions of rows?",
        "options": [
            "Cannot insert many.",
            "Use bulk insert: BULK INSERT, SqlBulkCopy (from .NET), or INSERT INTO … SELECT with TABLOCK hint.",
            "Use DELETE first.",
            "INSERT one by one."
        ],
        "correctIndex": 1,
        "justification": "BULK INSERT from a file or SqlBulkCopy from .NET is orders of magnitude faster than row-by-row INSERT. Batch INSERT ... VALUES (...),(...) also helps. Minimal logging with TABLOCK.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">BULK INSERT dbo.Products\nFROM   'C:\\data\\products.csv'\nWITH (\n    FIELDTERMINATOR = ',',\n    ROWTERMINATOR   = '\\n',\n    FIRSTROW        = 2,\n    TABLOCK\n);</pre>"
    },
    {
        "question": "What is a PRIMARY KEY?",
        "options": [
            "A JSON field.",
            "Optional in every table.",
            "A unique, non-null identifier for each row.",
            "A foreign link."
        ],
        "correctIndex": 2,
        "justification": "PRIMARY KEY uniquely identifies each row. Automatically NOT NULL, unique, and creates a clustered index by default. Only one PK per table.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE TABLE Products (\n    Id    INT IDENTITY(1,1) PRIMARY KEY,\n    Name  NVARCHAR(100) NOT NULL,\n    Price DECIMAL(10,2) NOT NULL\n);</pre>"
    },
    {
        "question": "What does a FOREIGN KEY constraint do?",
        "options": [
            "Is a naming convention.",
            "Links a column to another table's PK and enforces referential integrity.",
            "Doubles the index.",
            "Is deprecated."
        ],
        "correctIndex": 1,
        "justification": "FK prevents inserting a value not present in the referenced PK, and blocks deletions if children exist (unless ON DELETE CASCADE).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">ALTER TABLE Orders\nADD CONSTRAINT FK_Orders_Customers\n    FOREIGN KEY (CustomerId) REFERENCES Customers(Id)\n    ON DELETE CASCADE\n    ON UPDATE NO ACTION;</pre>"
    },
    {
        "question": "What are the referential integrity actions on a FOREIGN KEY?",
        "options": [
            "CASCADE, SET NULL, SET DEFAULT, NO ACTION, RESTRICT.",
            "CASCADE only.",
            "None exist.",
            "DELETE only."
        ],
        "correctIndex": 0,
        "justification": "ON DELETE / ON UPDATE actions: CASCADE (mirror delete), SET NULL (nullify FK), SET DEFAULT (reset to default), NO ACTION / RESTRICT (block). Choose based on business semantics.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Child rows deleted when parent is deleted\nON DELETE CASCADE\n\n-- Child FK set to NULL when parent is deleted\nON DELETE SET NULL\n\n-- Block parent delete if children exist (default)\nON DELETE NO ACTION</pre>"
    },
    {
        "question": "What is the difference between PRIMARY KEY and UNIQUE constraint?",
        "options": [
            "PRIMARY KEY: NOT NULL + clustered by default, one per table. UNIQUE: allows 1 NULL, non-clustered by default, many per table.",
            "UNIQUE is deprecated.",
            "PRIMARY KEY allows NULLs.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "Both enforce uniqueness. PK disallows NULLs and is the table's identity. UNIQUE allows one NULL (in SQL Server) and multiple unique constraints per table.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE TABLE Users (\n    Id    INT PRIMARY KEY,               -- identity\n    Email NVARCHAR(200) UNIQUE,          -- allows one NULL\n    Phone NVARCHAR(20)  NULL UNIQUE\n);</pre>"
    },
    {
        "question": "What is a CHECK constraint?",
        "options": [
            "Verifies indexes.",
            "Checks row count.",
            "Is deprecated.",
            "Ensures a column value satisfies a Boolean expression."
        ],
        "correctIndex": 3,
        "justification": "CHECK (Price >= 0) rejects rows where the predicate is false. Helps enforce domain rules at the DB level. NULLs pass CHECK (unknown is not false).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">ALTER TABLE Products\nADD CONSTRAINT CK_Products_Price CHECK (Price &gt;= 0);\n\nALTER TABLE Events\nADD CONSTRAINT CK_Events_Dates CHECK (EndDate &gt;= StartDate);</pre>"
    },
    {
        "question": "What is the difference between a clustered and non-clustered index?",
        "options": [
            "Clustered is faster for lookups.",
            "Clustered defines the physical row order — one per table. Non-clustered is a separate structure with pointers to data — many per table.",
            "Non-clustered defines physical order.",
            "They are identical."
        ],
        "correctIndex": 1,
        "justification": "Clustered index = the table's physical storage order. One per table (usually the PK). Non-clustered = a copy of key values + row locator, many per table.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Clustered (physical order)\nCREATE CLUSTERED INDEX IX_Orders_OrderDate ON Orders(OrderDate);\n\n-- Non-clustered (lookup structure)\nCREATE NONCLUSTERED INDEX IX_Orders_CustomerId ON Orders(CustomerId);</pre>"
    },
    {
        "question": "What is a covering index?",
        "options": [
            "An index that physically covers the whole table.",
            "A non-clustered index that includes all columns a query needs — so the query never touches the base table.",
            "Same as clustered index.",
            "A deprecated concept."
        ],
        "correctIndex": 1,
        "justification": "Add INCLUDE (col1, col2) to a non-clustered index. If the index covers every SELECT and WHERE column, the query is satisfied entirely by the index — dramatically faster.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Query: SELECT CustomerId, OrderDate, Total FROM Orders WHERE CustomerId = @id\nCREATE NONCLUSTERED INDEX IX_Orders_CustDateTotal\n    ON Orders(CustomerId)\n    INCLUDE (OrderDate, Total);</pre>"
    },
    {
        "question": "What is a filtered index?",
        "options": [
            "An index on text columns only.",
            "A temporary index.",
            "An index with WHERE that only indexes a subset of rows.",
            "Is deprecated."
        ],
        "correctIndex": 2,
        "justification": "CREATE NONCLUSTERED INDEX ... WHERE IsActive = 1 only indexes active rows — smaller, faster, less maintenance when most queries touch a small subset.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE NONCLUSTERED INDEX IX_Orders_Active\n    ON Orders(OrderDate)\n    WHERE Status = 'Active';</pre>"
    },
    {
        "question": "Why do functions on indexed columns in WHERE disable index seeks?",
        "options": [
            "They don't.",
            "Indexes are removed.",
            "SQL Server has no such issue.",
            "Functions like UPPER(), ISNULL(), CAST(), and date math are non-SARGable — the optimizer cannot seek the index, forcing a full scan."
        ],
        "correctIndex": 3,
        "justification": "Predicates are SARGable (Search ARGument able) when the column is untouched. WHERE YEAR(OrderDate) = 2024 scans. WHERE OrderDate >= '2024-01-01' AND OrderDate < '2025-01-01' seeks.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ Non-SARGable — full scan\nSELECT * FROM Orders WHERE YEAR(OrderDate) = 2024;\n\n-- ✅ SARGable — index seek\nSELECT * FROM Orders\nWHERE OrderDate &gt;= '2024-01-01' AND OrderDate &lt; '2025-01-01';</pre>"
    },
    {
        "question": "What is an execution plan?",
        "options": [
            "The optimizer's chosen strategy for executing a query — which indexes, joins, and operations it uses.",
            "A cron schedule.",
            "A stored procedure.",
            "A backup plan."
        ],
        "correctIndex": 0,
        "justification": "Execution plans show operator trees (seek, scan, hash join, sort). Read them to spot missing indexes, scans on large tables, and bad join orders. Turn on Actual Execution Plan in SSMS (Ctrl+M).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Show the estimated plan in SSMS:\nSET SHOWPLAN_ALL ON;\nGO\nSELECT * FROM Orders WHERE CustomerId = 42;\nGO\nSET SHOWPLAN_ALL OFF;\n\n-- Or press Ctrl+M in SSMS to see the graphical plan.</pre>"
    },
    {
        "question": "What is a stored procedure?",
        "options": [
            "A precompiled, named SQL script that accepts parameters, runs logic, and returns result sets.",
            "A deprecated feature.",
            "A JSON object.",
            "Same as a function."
        ],
        "correctIndex": 0,
        "justification": "Stored procedures live in the DB, are pre-parsed and optimized, accept input/output parameters, and can return multiple result sets. Benefits: security, performance, reusability.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE PROCEDURE GetOrdersByCustomer\n    @CustomerId INT\nAS\nBEGIN\n    SET NOCOUNT ON;\n    SELECT Id, OrderDate, Total\n    FROM   Orders WHERE CustomerId = @CustomerId\n    ORDER BY OrderDate DESC;\nEND;\n\nEXEC GetOrdersByCustomer @CustomerId = 42;</pre>"
    },
    {
        "question": "How do you use an OUTPUT parameter in a stored procedure?",
        "options": [
            "Cannot pass values back.",
            "Use SELECT only.",
            "Mark the parameter OUTPUT and read the variable after EXEC.",
            "Return a JSON object."
        ],
        "correctIndex": 2,
        "justification": "Add OUTPUT after a parameter, assign inside the proc, DECLARE a variable in the caller, pass with OUTPUT, and read it after EXEC. Useful for counts, IDs, success flags.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE PROCEDURE CreateOrder\n    @CustomerId INT,\n    @NewOrderId INT OUTPUT\nAS\nBEGIN\n    INSERT INTO Orders (CustomerId, OrderDate) VALUES (@CustomerId, GETDATE());\n    SET @NewOrderId = SCOPE_IDENTITY();\nEND;\n\nDECLARE @id INT;\nEXEC CreateOrder @CustomerId = 42, @NewOrderId = @id OUTPUT;\nSELECT @id;</pre>"
    },
    {
        "question": "What is the difference between a scalar function and a table-valued function?",
        "options": [
            "Scalar returns a table.",
            "TVF returns one value.",
            "They are identical.",
            "Scalar returns one value; TVF returns a table (usable in FROM)."
        ],
        "correctIndex": 3,
        "justification": "Scalar UDF: returns single value (SELECT dbo.Tax(price)). Inline TVF: returns a table (SELECT * FROM dbo.GetOrders(@id)). Inline TVFs are fast; multi-statement TVFs can hurt performance.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE FUNCTION dbo.TaxRate (@Amount DECIMAL(10,2))\nRETURNS DECIMAL(10,2) AS\nBEGIN RETURN @Amount * 0.18; END;\nSELECT dbo.TaxRate(100);  -- 18.00\n\nCREATE FUNCTION dbo.OrdersOf (@CustomerId INT)\nRETURNS TABLE AS\nRETURN (SELECT * FROM Orders WHERE CustomerId = @CustomerId);</pre>"
    },
    {
        "question": "What is a trigger?",
        "options": [
            "Code that fires automatically on INSERT/UPDATE/DELETE — for auditing, cascading, validation.",
            "An index.",
            "A scheduler.",
            "A user event."
        ],
        "correctIndex": 0,
        "justification": "Triggers fire AFTER or INSTEAD OF DML events. Common: audit log, updated_at timestamps. Beware: hidden side effects, hard to debug, per-row logic must be set-based.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE TRIGGER trg_Orders_Audit\nON Orders AFTER INSERT\nAS\nBEGIN\n    INSERT INTO OrdersAudit (OrderId, CreatedAt)\n    SELECT Id, GETDATE() FROM inserted;\nEND;</pre>"
    },
    {
        "question": "What is the correct pattern for a transaction?",
        "options": [
            "BEGIN TRAN … COMMIT or ROLLBACK inside TRY/CATCH.",
            "Just run the statements.",
            "Transactions are not supported.",
            "Use SAVE only."
        ],
        "correctIndex": 0,
        "justification": "Wrap BEGIN TRANSACTION + COMMIT in TRY, ROLLBACK in CATCH. Include SET XACT_ABORT ON for auto-rollback. This is the standard template.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SET XACT_ABORT ON;\nBEGIN TRY\n    BEGIN TRANSACTION;\n        UPDATE Accounts SET Balance = Balance - 100 WHERE Id = 1;\n        UPDATE Accounts SET Balance = Balance + 100 WHERE Id = 2;\n    COMMIT TRANSACTION;\nEND TRY\nBEGIN CATCH\n    IF @@TRANCOUNT &gt; 0 ROLLBACK TRANSACTION;\n    THROW;\nEND CATCH;</pre>"
    },
    {
        "question": "What is the difference between READ COMMITTED and REPEATABLE READ?",
        "options": [
            "REPEATABLE READ allows dirty reads.",
            "READ COMMITTED allows non-repeatable reads; REPEATABLE READ holds shared locks for the transaction so re-reads are stable.",
            "READ COMMITTED is deprecated.",
            "They are identical."
        ],
        "correctIndex": 1,
        "justification": "READ COMMITTED (default) prevents dirty reads but allows non-repeatable reads — re-reading the same row may return a different value. REPEATABLE READ prevents that but can cause phantom reads.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nBEGIN TRANSACTION;\n    SELECT * FROM Orders WHERE Id = 1;   -- row locked\n    WAITFOR DELAY '00:00:05';\n    SELECT * FROM Orders WHERE Id = 1;   -- same value\nCOMMIT TRANSACTION;</pre>"
    },
    {
        "question": "What is a deadlock?",
        "options": [
            "A slow query.",
            "Two or more transactions each holding a lock the other needs, forming a cycle — SQL Server kills one as the victim.",
            "An index error.",
            "A backup failure."
        ],
        "correctIndex": 1,
        "justification": "Deadlocks occur when transactions wait on each other in a cycle. SQL Server detects them and rolls back the transaction with the lowest cost as the victim. Prevent by consistent lock ordering and short transactions.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- T1: BEGIN; UPDATE A; UPDATE B; COMMIT;\n-- T2: BEGIN; UPDATE B; UPDATE A; COMMIT;\n-- ☠️ Deadlock: both wait for each other\n\n-- Prevent: always touch rows in the same order\n-- A then B, never B then A.</pre>"
    },
    {
        "question": "What does ACID stand for?",
        "options": [
            "Access, Control, Integrity, Data",
            "Atomicity, Consistency, Isolation, Durability",
            "Async, Concurrent, Immediate, Direct",
            "Automatic, Cached, Indexed, Deleted"
        ],
        "correctIndex": 1,
        "justification": "ACID = the four guarantees of a reliable transaction: Atomicity (all or nothing), Consistency (valid state transitions), Isolation (concurrent transactions don't interfere), Durability (committed data survives crashes).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Atomicity: money transfer succeeds or fails as a whole\nBEGIN TRAN;\nUPDATE A SET Balance -= 100;\nUPDATE B SET Balance += 100;\nCOMMIT;  -- or ROLLBACK — never partial</pre>"
    },
    {
        "question": "What does ATOMICITY guarantee in ACID?",
        "options": [
            "Transactions run in parallel.",
            "Locks are automatic.",
            "A transaction is all-or-nothing — either every operation commits or none do.",
            "Data is cached."
        ],
        "correctIndex": 2,
        "justification": "Atomicity prevents partial commits. If any statement fails inside a transaction, the entire transaction is rolled back to its previous state. This is why money transfers use transactions.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">BEGIN TRAN;\nUPDATE Accounts SET Balance -= 500 WHERE Id = 1;\n-- 🛑 crash here → rollback, both updates undone\nUPDATE Accounts SET Balance += 500 WHERE Id = 2;\nCOMMIT;</pre>"
    },
    {
        "question": "What does DURABILITY guarantee in ACID?",
        "options": [
            "Transactions are fast.",
            "Committed data is written to disk and survives power failure, crashes, and restarts.",
            "Locks are released.",
            "Indexes are rebuilt."
        ],
        "correctIndex": 1,
        "justification": "Durability: once COMMIT returns, the data is safely persisted — usually via the write-ahead transaction log (WAL). Even if the server crashes immediately after COMMIT, the data is recoverable.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">BEGIN TRAN;\nINSERT INTO Orders (...) VALUES (...);\nCOMMIT;  -- ✅ committed to log; survives crash\n\n-- After crash: SQL Server replays the log on startup</pre>"
    },
    {
        "question": "What are the four SQL standard isolation levels?",
        "options": [
            "READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE",
            "SNAPSHOT, READ, WRITE, LOCK",
            "NONE, BASIC, STRICT, FULL",
            "LOW, MEDIUM, HIGH, MAX"
        ],
        "correctIndex": 0,
        "justification": "From weakest to strongest: READ UNCOMMITTED (dirty reads possible) → READ COMMITTED (default) → REPEATABLE READ → SERIALIZABLE (no anomalies, but slowest). Higher isolation = more consistency, less concurrency.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;  -- dirty reads\nSET TRANSACTION ISOLATION LEVEL READ COMMITTED;    -- default\nSET TRANSACTION ISOLATION LEVEL REPEATABLE READ;   -- stable re-reads\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE;      -- strict</pre>"
    },
    {
        "question": "What is a dirty read?",
        "options": [
            "Reading from an index.",
            "Reading NULL values.",
            "Reading the same row twice.",
            "Reading data modified by an uncommitted transaction — the other transaction may roll back, leaving you with data that never existed."
        ],
        "correctIndex": 3,
        "justification": "Dirty reads occur at READ UNCOMMITTED (or WITH NOLOCK). If the writer rolls back, the reader saw a ghost value. Prevented at READ COMMITTED and above.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- T1: BEGIN TRAN; UPDATE Orders SET Total = 999 WHERE Id=1;  (uncommitted)\n-- T2: SELECT Total FROM Orders WITH (NOLOCK) WHERE Id=1;   -- reads 999 (dirty)\n-- T1: ROLLBACK;                                             -- 999 never existed!</pre>"
    },
    {
        "question": "What is a non-repeatable read?",
        "options": [
            "Reading the same row twice in one transaction and getting different values because another transaction modified it in between.",
            "Reading a NULL.",
            "Reading a table twice.",
            "Reading from cache."
        ],
        "correctIndex": 0,
        "justification": "Non-repeatable reads happen at READ COMMITTED — another transaction commits an update between your two reads. Prevented at REPEATABLE READ and above.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- T1 (READ COMMITTED): SELECT Balance FROM Accounts WHERE Id=1;  -- 100\n-- T2: UPDATE Accounts SET Balance = 200 WHERE Id=1; COMMIT;\n-- T1: SELECT Balance FROM Accounts WHERE Id=1;                    -- 200 (different!)</pre>"
    },
    {
        "question": "What is a phantom read?",
        "options": [
            "Reading the same WHERE clause twice and seeing new rows that didn't exist before.",
            "Reading the same row twice.",
            "Reading NULL values.",
            "A visual glitch."
        ],
        "correctIndex": 0,
        "justification": "Phantom reads happen at REPEATABLE READ — another transaction inserts new rows matching your WHERE clause between your two queries. Prevented by SERIALIZABLE (or SNAPSHOT in SQL Server).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- T1: SELECT COUNT(*) FROM Orders WHERE Total &gt; 1000;  -- 5\n-- T2: INSERT INTO Orders (Total) VALUES (5000); COMMIT;\n-- T1: SELECT COUNT(*) FROM Orders WHERE Total &gt; 1000;  -- 6 (phantom row!)</pre>"
    },
    {
        "question": "What is SNAPSHOT isolation in SQL Server?",
        "options": [
            "Is deprecated.",
            "Row-versioning isolation that gives each transaction a consistent point-in-time view — no readers block writers and vice versa.",
            "Same as NOLOCK.",
            "Blocks all writes."
        ],
        "correctIndex": 1,
        "justification": "SNAPSHOT isolation uses row versioning (tempdb) to give readers a consistent view without locking. Enable with ALTER DATABASE ... SET ALLOW_SNAPSHOT_ISOLATION ON. Often combined with READ_COMMITTED_SNAPSHOT.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">ALTER DATABASE MyDb SET ALLOW_SNAPSHOT_ISOLATION ON;\nALTER DATABASE MyDb SET READ_COMMITTED_SNAPSHOT ON;\n\nSET TRANSACTION ISOLATION LEVEL SNAPSHOT;\nBEGIN TRAN;\n    SELECT * FROM Orders;   -- point-in-time view\nCOMMIT;</pre>"
    },
    {
        "question": "What is 1st Normal Form (1NF)?",
        "options": [
            "No NULLs allowed.",
            "Each cell contains a single (atomic) value; no repeating groups.",
            "Same as 3NF.",
            "Every table needs a PK."
        ],
        "correctIndex": 1,
        "justification": "1NF requires atomic values — no lists, arrays, or JSON blobs in a cell. Each row-column intersection holds one value. This is the foundation of relational modeling.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ Violates 1NF (multiple phones in one cell)\nCustomers: Id | Name | Phones\n1           | Ann  | '555-1234, 555-9999'\n\n-- ✅ 1NF\nCustomers: Id | Name\nPhones:    Id | CustomerId | Phone</pre>"
    },
    {
        "question": "What is 2nd Normal Form (2NF)?",
        "options": [
            "Every table needs a foreign key.",
            "Meets 1NF and every non-key column depends on the ENTIRE primary key (no partial dependencies).",
            "Same as 1NF.",
            "No NULLs allowed."
        ],
        "correctIndex": 1,
        "justification": "2NF matters when the PK is composite. A non-key column that depends on only PART of the PK violates 2NF. Split it out into its own table.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ Violates 2NF (ProductName depends only on ProductId)\nOrderDetails: OrderId | ProductId | ProductName | Qty\n\n-- ✅ 2NF\nOrderDetails: OrderId | ProductId | Qty\nProducts:     ProductId | ProductName</pre>"
    },
    {
        "question": "What is 3rd Normal Form (3NF)?",
        "options": [
            "Every cell must be unique.",
            "No primary key.",
            "Meets 1NF only.",
            "Meets 2NF and no non-key column depends on another non-key column (no transitive dependencies)."
        ],
        "correctIndex": 3,
        "justification": "3NF removes transitive dependencies: if A → B → C and B is not a key, C belongs in a separate table. Most OLTP schemas target 3NF.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ Violates 3NF (ZipCode → City, City → ZipCode)\nUsers: Id | Name | ZipCode | City\n\n-- ✅ 3NF\nUsers:    Id | Name | ZipCode\nZipCodes: ZipCode | City</pre>"
    },
    {
        "question": "What is denormalization and when would you use it?",
        "options": [
            "Intentionally duplicating data to reduce joins and improve read performance — common in reporting/data warehouses.",
            "The same as normalization.",
            "Removing all indexes.",
            "A deprecated concept."
        ],
        "correctIndex": 0,
        "justification": "Denormalization trades storage/write cost for faster reads. Used in reporting, data marts, and read-heavy systems. OLTP usually stays normalized; analytics often denormalize (star schema).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Normalized: 3 tables, 2 joins\nCustomers → Orders → OrderItems\n\n-- Denormalized (warehouse): 1 wide table\nFactSales: DateKey | CustomerName | ProductName | Region | Amount\n\n-- Trade-off: extra storage + update risk, but fast aggregations.</pre>"
    },
    {
        "question": "What is an Entity-Relationship Diagram (ERD)?",
        "options": [
            "A backup file.",
            "A query plan.",
            "A UI mockup.",
            "A visual model of entities (tables), their attributes, and relationships — the blueprint of a relational database."
        ],
        "correctIndex": 3,
        "justification": "An ERD maps entities (Customer, Order), attributes (Name, Date), and relationship cardinalities (1:1, 1:N, M:N). It's the foundational design artifact before writing any SQL.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Customer 1 ──── * Order\nOrder    * ──── * Product  (via OrderItem)\nProduct  * ──── 1 Category\n\n-- Customers (Id, Name)\n-- Orders    (Id, CustomerId → Customers.Id, OrderDate)\n-- OrderItem (OrderId → Orders.Id, ProductId → Products.Id, Qty)\n-- Products  (Id, Name, CategoryId → Categories.Id)</pre>"
    },
    {
        "question": "What is the difference between 1:1, 1:N, and M:N relationships?",
        "options": [
            "They are all identical.",
            "M:N is invalid in SQL.",
            "1:1 = one-to-one (unique FK); 1:N = one parent to many children; M:N = many-to-many, implemented via a junction table.",
            "1:1 needs no key."
        ],
        "correctIndex": 2,
        "justification": "1:1 (e.g., User ↔ Profile): put the FK with UNIQUE on one side. 1:N (Customer → Orders): FK on the 'many' side. M:N (Students ↔ Courses): a junction table with two FKs.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- M:N via junction\nCREATE TABLE StudentCourses (\n    StudentId INT NOT NULL REFERENCES Students(Id),\n    CourseId  INT NOT NULL REFERENCES Courses(Id),\n    PRIMARY KEY (StudentId, CourseId)\n);</pre>"
    },
    {
        "question": "What are the three main SQL Server backup types?",
        "options": [
            "Full, Differential, Transaction Log.",
            "Hot, Cold, Warm.",
            "Fast, Slow, Full.",
            "Snapshot, Copy, Move."
        ],
        "correctIndex": 0,
        "justification": "Full: entire database. Differential: everything since last full. Log: changes since last log backup (requires FULL or BULK_LOGGED recovery). A common strategy: weekly full, daily diff, hourly log.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">BACKUP DATABASE MyDb TO DISK = 'C:\\bk\\full.bak' WITH INIT;\nBACKUP DATABASE MyDb TO DISK = 'C:\\bk\\diff.bak' WITH DIFFERENTIAL;\nBACKUP LOG      MyDb TO DISK = 'C:\\bk\\log.trn';</pre>"
    },
    {
        "question": "What are the three SQL Server recovery models?",
        "options": [
            "SIMPLE, FULL, BULK_LOGGED.",
            "BASIC, ADVANCED, EXTREME.",
            "NONE, SOME, ALL.",
            "FAST, SLOW, MEDIUM."
        ],
        "correctIndex": 0,
        "justification": "SIMPLE: no log backups (log truncates automatically). FULL: full point-in-time recovery with log backups. BULK_LOGGED: minimal logging for bulk ops — good for heavy ETL with recovery still possible.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">ALTER DATABASE MyDb SET RECOVERY SIMPLE;\nALTER DATABASE MyDb SET RECOVERY FULL;\nALTER DATABASE MyDb SET RECOVERY BULK_LOGGED;\n\n-- Check current model:\nSELECT name, recovery_model_desc FROM sys.databases;</pre>"
    },
    {
        "question": "What is the difference between a SQL Server login and a database user?",
        "options": [
            "They are identical.",
            "Login = server-level authentication. User = database-level principal mapped to a login.",
            "Login = database only.",
            "User = server only."
        ],
        "correctIndex": 1,
        "justification": "Logins authenticate at the server. Each database then maps the login to a user with database-level permissions. A login can have users in multiple databases (or none).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE LOGIN appuser WITH PASSWORD = 'Str0ng!Pass';\nUSE MyDb;\nCREATE USER appuser FOR LOGIN appuser;\nGRANT SELECT ON SCHEMA::dbo TO appuser;</pre>"
    },
    {
        "question": "What is the difference between GRANT, DENY, and REVOKE?",
        "options": [
            "REVOKE grants access.",
            "They are identical.",
            "DENY gives a permission.",
            "GRANT gives a permission; DENY explicitly forbids; REVOKE removes a previous GRANT or DENY."
        ],
        "correctIndex": 3,
        "justification": "GRANT = allow. DENY = explicitly deny (overrides any GRANT). REVOKE = remove a previous GRANT or DENY, returning to the default state. DENY wins over GRANT at the same scope.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">GRANT  SELECT ON dbo.Orders TO appuser;\nDENY   UPDATE ON dbo.Orders TO appuser;\nREVOKE SELECT ON dbo.Orders FROM appuser;  -- back to default</pre>"
    },
    {
        "question": "What is the principle of least privilege?",
        "options": [
            "Give admin rights to everyone.",
            "Revoke all access.",
            "Give users the minimum permissions needed to do their job — and nothing more.",
            "Use only one user."
        ],
        "correctIndex": 2,
        "justification": "Least privilege limits the blast radius of mistakes and compromises. Grant only the specific permissions needed (often via roles), and time-box elevated access. Avoid running apps as sysadmin.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ App runs as sysadmin\n-- ✅ App user gets only what it needs\nCREATE ROLE AppReader;\nGRANT SELECT ON SCHEMA::dbo TO AppReader;\n\nALTER ROLE AppReader ADD MEMBER appuser;</pre>"
    },
    {
        "question": "Why should you avoid SELECT * in production queries?",
        "options": [
            "It fetches unneeded columns (extra I/O), breaks when schema changes, and prevents covering indexes — slower and fragile.",
            "It is faster.",
            "It is deprecated.",
            "It is banned."
        ],
        "correctIndex": 0,
        "justification": "SELECT * pulls every column, breaks INSERT INTO ... SELECT * when a column is added, and blocks the optimizer from using covering indexes. Always list the columns you need.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- ❌ Fragile\nSELECT * FROM Users WHERE Id = 1;\n\n-- ✅ Explicit\nSELECT Id, Name, Email FROM Users WHERE Id = 1;</pre>"
    },
    {
        "question": "What does SET NOCOUNT ON do and why add it to every stored procedure?",
        "options": [
            "Suppresses the 'N rows affected' messages — saves bandwidth and parsing on clients (especially ORMs).",
            "Disables counting.",
            "Enables indexing.",
            "Is deprecated."
        ],
        "correctIndex": 0,
        "justification": "SET NOCOUNT ON stops SQL Server from emitting row-count messages per statement. Saves bandwidth and parsing on clients. Add it to every stored procedure — it is a widely accepted best practice.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE PROCEDURE GetUsers AS\nBEGIN\n    SET NOCOUNT ON;              -- suppress row-count messages\n    SELECT Id, Name FROM Users;\nEND;</pre>"
    },
    {
        "question": "What does SET XACT_ABORT ON do?",
        "options": [
            "Is deprecated.",
            "Rolls back the transaction automatically if a runtime error occurs — the safe default for transactions.",
            "Disables rollback.",
            "Speeds up writes."
        ],
        "correctIndex": 1,
        "justification": "SET XACT_ABORT ON turns certain errors into batch-terminating errors and rolls back the transaction. Always pair with TRY/CATCH in stored procedures.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">SET XACT_ABORT ON;\nBEGIN TRY\n    BEGIN TRANSACTION;\n        -- multi-statement work\n    COMMIT;\nEND TRY\nBEGIN CATCH\n    IF @@TRANCOUNT &gt; 0 ROLLBACK;\n    THROW;\nEND CATCH;</pre>"
    },
    {
        "question": "What is the difference between a temp table (#temp) and a table variable (@table)?",
        "options": [
            "They are identical.",
            "Table variable is deprecated.",
            "Temp tables support stats/indexes and are good for large data; table variables live in memory and are good for small sets (no stats, no recompile).",
            "Temp table is deprecated."
        ],
        "correctIndex": 2,
        "justification": "Temp tables (#name) live in tempdb, have statistics, support indexes, are scoped to the connection. Table variables (@name) have no stats, no recompilation, are scoped to the batch — better for <1000 rows.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">CREATE TABLE #Results (Id INT, Total DECIMAL(10,2));\nINSERT INTO #Results VALUES (1, 100);\n\nDECLARE @Results TABLE (Id INT, Total DECIMAL(10,2));\nINSERT INTO @Results VALUES (1, 100);</pre>"
    },
    {
        "question": "How do you find and rank duplicate rows in a table?",
        "options": [
            "Use DISTINCT.",
            "Cannot be done.",
            "Use ROW_NUMBER() OVER (PARTITION BY cols ORDER BY Id) and filter rn > 1, or GROUP BY ... HAVING COUNT(*) > 1.",
            "Use UNIQUE."
        ],
        "correctIndex": 2,
        "justification": "GROUP BY + HAVING COUNT(*) > 1 finds duplicate keys. ROW_NUMBER keeps the first occurrence (rn = 1) and lets you delete the rest with rn > 1.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Find duplicates\nSELECT Email, COUNT(*) AS Dups\nFROM Users GROUP BY Email HAVING COUNT(*) &gt; 1;\n\n-- Delete all but the lowest-Id duplicate\nWITH d AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY Email ORDER BY Id) AS rn\n  FROM Users\n)\nDELETE FROM d WHERE rn &gt; 1;</pre>"
    },
    {
        "question": "How do you find the top N per group (e.g., top 3 orders per customer)?",
        "options": [
            "Use ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY Total DESC) and filter WHERE rn <= 3.",
            "Use GROUP BY only.",
            "Use TOP only.",
            "Cannot be done."
        ],
        "correctIndex": 0,
        "justification": "ROW_NUMBER partitioned by the group and ordered by the metric gives per-group ranking. Filter rn <= N to keep top N. CROSS APPLY with TOP is another efficient pattern.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">WITH ranked AS (\n  SELECT OrderId, CustomerId, Total,\n         ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY Total DESC) AS rn\n  FROM Orders\n)\nSELECT * FROM ranked WHERE rn &lt;= 3;</pre>"
    },
    {
        "question": "What is the difference between a HAVING clause and a WHERE clause on a JOIN result?",
        "options": [
            "WHERE is slower.",
            "WHERE filters rows BEFORE grouping; HAVING filters aggregated groups AFTER grouping — even when the GROUP BY is implicit through a window function.",
            "They are identical.",
            "HAVING is deprecated."
        ],
        "correctIndex": 1,
        "justification": "WHERE runs before GROUP BY — cannot use aggregates. HAVING runs after and can use SUM/COUNT/AVG. If you need to filter on a window function result, wrap the query in a CTE or subquery.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- WHERE filters rows\nSELECT * FROM Orders WHERE Total &gt; 100;\n\n-- HAVING filters groups\nSELECT CustomerId, SUM(Total) AS Total\nFROM Orders GROUP BY CustomerId\nHAVING SUM(Total) &gt; 1000;</pre>"
    },
    {
        "question": "What is a covering index and why does it speed up queries?",
        "options": [
            "Same as clustered index.",
            "A deprecated concept.",
            "An index that covers the whole disk.",
            "An index that includes every column the query needs, so the engine never touches the base table — dramatically faster."
        ],
        "correctIndex": 3,
        "justification": "A covering index contains all columns referenced in the query (WHERE + SELECT). The engine can satisfy the query from the index alone — no key lookups, no base-table scans.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">-- Query\nSELECT CustomerId, OrderDate, Total FROM Orders WHERE CustomerId = @id;\n\n-- Covering index\nCREATE NONCLUSTERED INDEX IX_Orders_CustDateTotal\n    ON Orders(CustomerId) INCLUDE (OrderDate, Total);</pre>"
    }
];
