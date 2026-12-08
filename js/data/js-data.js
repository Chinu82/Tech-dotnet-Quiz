var quizData = [
    {
        "question": "What is the difference between let and var?",
        "options": [
            "var is block-scoped, let is function-scoped; let avoids the TDZ",
            "let is scoped to functions; var is scoped to blocks; both hoist",
            "let is block-scoped, var is function-scoped; both are hoisted",
            "let and var are identically scoped; only const differs"
        ],
        "correctIndex": 2,
        "justification": "✓ let is block-scoped ({...}); var is function-scoped. Both are hoisted, but let lives in the temporal dead zone until initialized.\n\n✗ Option A reverses the two scopes.\n✗ Option C claims they're identical — they aren't.\n✗ Option D reverses the scopes AND attributes TDZ to let correctly (but the direction is wrong).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nif(true){ var v=\"var leaks out\"; let l=\"let stays inside\"; out.push(l); }\nout.push(v);\ntry{ out.push(l); }catch(e){ out.push(\"ReferenceError: l is not defined\"); }\ndocument.body.innerHTML = \"<pre>\" + out.join(\"\\n\") + \"</pre>\";\n</script></body>"
    },
    {
        "question": "Can you mutate a const object or array?",
        "options": [
            "No — const makes the object fully immutable including nested properties",
            "Only after Object.freeze() is applied first to enable mutation",
            "Yes, const locks the binding but the value inside stays mutable",
            "Only object properties can be mutated; array methods like push are blocked"
        ],
        "correctIndex": 2,
        "justification": "✓ const prevents REASSIGNMENT of the binding (obj = {} fails), but object contents can be mutated (obj.x = 1 works). For real immutability, use Object.freeze().\n\n✗ Option A confuses const with frozen — const alone doesn't freeze contents.\n✗ Option B is nonsense — arrays are objects too, push works fine.\n✗ Option D reverses Object.freeze()'s purpose — it PREVENTS mutation.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst arr=[1,2,3];\narr.push(4);\ntry{ arr=[5]; }catch(e){ document.body.innerHTML += \"<p>Reassignment blocked: \" + e.message + \"</p>\"; }\ndocument.body.innerHTML = \"<pre>\" + JSON.stringify(arr) + \"</pre>\" + document.body.innerHTML;\n</script></body>"
    },
    {
        "question": "What is hoisting?",
        "options": [
            "Only var is hoisted; function declarations are not",
            "Declarations (var, function) move to the top of their scope before code runs",
            "All declarations move to global scope during parsing",
            "Variable VALUES are lifted to the top; declarations stay where they are"
        ],
        "correctIndex": 1,
        "justification": "✓ Declarations are hoisted. For var, only the DECLARATION is hoisted (value stays undefined until assignment). Function declarations are fully hoisted. let/const are hoisted but stay in the TDZ.\n\n✗ Option A gets the mechanics exactly backward.\n✗ Option C — declarations move to the top of their SCOPE, not global scope.\n✗ Option D is wrong — function declarations ARE hoisted (fully).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"x before declaration: \" + x);\nvar x = 10;\nout.push(\"x after: \" + x);\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What does typeof null return?",
        "options": [
            "\"boolean\"",
            "\"null\"",
            "\"undefined\"",
            "\"object\""
        ],
        "correctIndex": 3,
        "justification": "✓ typeof null returns \"object\" — a historical JS bug kept for backwards compatibility. Use value === null to test for null reliably.\n\n✗ \"null\" — sounds logical but is wrong; that's the whole quirk.\n✗ \"undefined\" — that's `typeof undefined`, not null.\n✗ \"boolean\" — nothing to do with null.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\ndocument.body.innerHTML = \"typeof null = <b>\" + typeof null + \"</b><br>null === null: \" + (null === null);\n</script></body>"
    },
    {
        "question": "What is the difference between === and ==?",
        "options": [
            "=== allows type coercion; == compares strictly",
            "=== is strict equality; == performs type coercion",
            "Both are strict; == is just legacy syntax",
            "Both coerce; === only differs on null and undefined"
        ],
        "correctIndex": 1,
        "justification": "✓ === is strict equality — no coercion. == coerces, giving surprises like '1' == 1 and '' == 0. Prefer === unless you specifically need coercion.\n\n✗ Option A reverses the two.\n✗ Option B is wrong — == is not just legacy; it behaves differently.\n✗ Option C is wrong — both do NOT coerce.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"0 == \\\"0\\\" &rarr; \" + (0==\"0\"));\nout.push(\"0 === \\\"0\\\" &rarr; \" + (0===\"0\"));\nout.push(\"null == undefined &rarr; \" + (null==undefined));\nout.push(\"null === undefined &rarr; \" + (null===undefined));\nout.push(\"NaN == NaN &rarr; \" + (NaN==NaN));\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "Which values are falsy in JavaScript?",
        "options": [
            "false, 0, \"\", null, undefined, NaN",
            "false, 0, \"\", null, undefined, NaN, []",
            "false, 0, \"0\", null, undefined",
            "false, 0, \"\", null, undefined, NaN, {}"
        ],
        "correctIndex": 0,
        "justification": "✓ Only six falsy values: false, 0, \"\", null, undefined, NaN. Everything else — including \"0\", [], {}, and \"false\" — is truthy.\n\n✗ Option A wrongly includes \"0\" (a non-empty string is truthy) and omits NaN.\n✗ Option C wrongly includes [] (empty arrays are truthy).\n✗ Option D wrongly includes {} (empty objects are truthy).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst vals = [false, 0, \"\", null, undefined, NaN, \"0\", [], {}, \"false\"];\nconst out = vals.map(v => String(v) + \" &rarr; \" + Boolean(v));\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "Why does NaN === NaN return false?",
        "options": [
            "NaN is a string internally; strings compare by content",
            "NaN is not equal to any value, including itself — use Number.isNaN() to test it",
            "NaN equals itself; the quirk only appears in loose comparison",
            "NaN is a reserved keyword; typeof NaN throws"
        ],
        "correctIndex": 1,
        "justification": "✓ NaN is the only value in JS not equal to itself. Test it with Number.isNaN(x) or Object.is(x, NaN). Note: typeof NaN returns 'number' — another quirk.\n\n✗ Option A — NaN is a number, not a string.\n✗ Option C — NaN !== NaN is true for BOTH === and ==.\n✗ Option D — typeof NaN returns 'number' without throwing.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"NaN === NaN &rarr; \" + (NaN === NaN));\nout.push(\"Number.isNaN(NaN) &rarr; \" + Number.isNaN(NaN));\nout.push(\"Object.is(NaN, NaN) &rarr; \" + Object.is(NaN, NaN));\nout.push(\"typeof NaN &rarr; \" + typeof NaN);\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is the difference between a function declaration and a function expression?",
        "options": [
            "Neither is hoisted; all functions must be defined before use",
            "Both are hoisted, but only expressions can be called before definition",
            "Declarations are hoisted (callable before defined); expressions are not",
            "Expressions are hoisted (callable before defined); declarations are not"
        ],
        "correctIndex": 2,
        "justification": "✓ function foo() {} is hoisted — call it before the definition. const foo = function() {} is not hoisted — calling it early throws ReferenceError (or TypeError).\n\n✗ Option B reverses the two.\n✗ Option C is impossible — expressions aren't hoisted.\n✗ Option D is wrong — declarations ARE hoisted.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"Call declaration before definition: \" + decl());\ntry { out.push(\"Call expr before definition: \" + expr()); } catch(e) { out.push(\"Expression: \" + e.message); }\nfunction decl(){ return \"OK (hoisted)\"; }\nconst expr = function(){ return \"OK\"; };\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is the main difference between an arrow function and a regular function?",
        "options": [
            "Arrows have their own 'this'; regular functions inherit from the enclosing scope",
            "Arrows inherit 'this' lexically; regular functions bind it to the caller",
            "Arrows cannot take parameters; regular functions can",
            "Arrows always use the global 'this'; regular functions use the caller"
        ],
        "correctIndex": 1,
        "justification": "✓ Arrow functions inherit `this` from the enclosing scope — they don't create their own binding. This makes them ideal for callbacks and event handlers where you want `this` to stay consistent. Arrows also cannot be constructors and have no `arguments` object.\n\n✗ Option A reverses it.\n✗ Option C — arrows don't use global this; they use lexical this.\n✗ Option D — arrows absolutely take parameters.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst obj = {\n  name: \"DeepSeek\",\n  regular: function(){ return this.name; },\n  arrow: () => { return this.name; }\n};\nconst out=[];\nout.push(\"regular(): \" + obj.regular());\nout.push(\"arrow(): \" + obj.arrow() + \" (inherits outer this)\");\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is an IIFE?",
        "options": [
            "A function that runs immediately after it is defined",
            "A function that runs only when called explicitly with ()",
            "A function that runs only in strict mode when auto-invoked",
            "A function that must be assigned to a variable to execute"
        ],
        "correctIndex": 0,
        "justification": "✓ IIFE = Immediately Invoked Function Expression — (function(){ ... })() runs the moment it's defined, creating a private scope. Historically used to avoid polluting globals before modules existed.\n\n✗ Option A — that's just a normal function expression.\n✗ Option B — that's just a function, period.\n✗ Option D — strict mode isn't required for IIFEs.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst result = (function(){ const secret = 42; return \"Inside IIFE: \" + secret; })();\ndocument.body.innerHTML = result + \"<br>window.secret: \" + (typeof window.secret);\n</script></body>"
    },
    {
        "question": "What is a closure?",
        "options": [
            "A method that prevents events from bubbling",
            "A function that can only access its own local scope",
            "A variable hoisted outside its declaring function",
            "A function retaining access to its outer scope after it returns"
        ],
        "correctIndex": 3,
        "justification": "✓ A closure gives a function access to its lexical scope even when executed outside that scope. Classic example: `outer()` returns `inner()` which still sees `outer`'s variables.\n\n✗ Option A is the opposite — closures extend scope, not limit it.\n✗ Option C — that's hoisting, not closures.\n✗ Option D — that's stopPropagation.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nfunction outer(){ let count = 0; return function inner(){ count++; return count; }; }\nconst c = outer();\nconst out=[];\nout.push(\"c() = \" + c());\nout.push(\"c() = \" + c());\nout.push(\"c() = \" + c());\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is a higher-order function?",
        "options": [
            "A function defined inside another function",
            "A function with more than three parameters",
            "A function that takes or returns another function",
            "A function that runs on the server side only"
        ],
        "correctIndex": 2,
        "justification": "✓ Higher-order functions accept functions as arguments or return them. map, filter, reduce, setTimeout, addEventListener are all higher-order.\n\n✗ Option A — parameter count has nothing to do with it.\n✗ Option C — that's a nested function; not higher-order unless it takes/returns functions.\n✗ Option D — client/server has nothing to do with it.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst makeAdder = (n) => (x) => x + n;\nconst add5 = makeAdder(5);\nconst doubled = [1,2,3,4].map(x => x*2);\ndocument.body.innerHTML = \"add5(10) = \" + add5(10) + \"<br>map([1,2,3,4], x*2) = \" + JSON.stringify(doubled);\n</script></body>"
    },
    {
        "question": "What does 'this' refer to inside a regular method called as obj.method()?",
        "options": [
            "The obj the method was called on",
            "The nearest class definition",
            "window",
            "undefined always"
        ],
        "correctIndex": 0,
        "justification": "✓ When called via obj.method(), `this` refers to obj. But extracting the method (const f = obj.method; f()) makes `this` undefined (strict mode) or window (sloppy mode).\n\n✗ 'undefined' — only when detached.\n✗ 'window' — only in sloppy mode when detached.\n✗ 'Class definition' — wrong; `this` is an instance, not the class.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst obj = { name: \"Alice\", greet: function(){ return \"Hi, I'm \" + this.name; } };\nconst detached = obj.greet;\ndocument.body.innerHTML = \"obj.greet(): \" + obj.greet() + \"<br>detached(): \" + detached();\n</script></body>"
    },
    {
        "question": "What does 'this' refer to inside an arrow function used as an event handler?",
        "options": [
            "The enclosing lexical scope — not the element",
            "undefined in strict mode only",
            "The clicked element itself",
            "The window object always"
        ],
        "correctIndex": 0,
        "justification": "✓ Arrows don't bind their own `this` — inside an arrow event handler, `this` refers to whatever it was outside. Use `event.target` to get the clicked element.\n\n✗ 'Clicked element' — that's what a REGULAR function would give.\n✗ 'window always' — depends on the outer scope, not always window.\n✗ 'undefined strict mode' — could be, but not the defining trait; it inherits from outer scope.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"btn\">Click me</button><p id=\"o\"></p><script>\ndocument.getElementById(\"btn\").addEventListener(\"click\", (e) => {\n  document.getElementById(\"o\").textContent = \"event.target.tagName = \" + e.target.tagName + \" (use target, not this)\";\n});\n</script></body>"
    },
    {
        "question": "What is the difference between map() and forEach()?",
        "options": [
            "Both return new arrays; forEach just skips the return value",
            "map() returns undefined; forEach() returns a new array",
            "map() returns a new array; forEach() returns undefined",
            "Both return undefined; only map() takes a callback"
        ],
        "correctIndex": 2,
        "justification": "✓ map() transforms each element and returns a NEW array of the same length. forEach() iterates and returns undefined — use for side effects.\n\n✗ Option A reverses it.\n✗ Option C — forEach doesn't return an array.\n✗ Option D — both take callbacks.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,3];\nconst mapped = nums.map(n => n*2);\nconst forEachResult = nums.forEach(n => {});\ndocument.body.innerHTML = \"map: \" + JSON.stringify(mapped) + \"<br>forEach return: \" + forEachResult;\n</script></body>"
    },
    {
        "question": "What does filter() return?",
        "options": [
            "The count of elements that pass",
            "A new array with only elements passing the test",
            "A boolean — true if any element passes",
            "The first element that passes the test"
        ],
        "correctIndex": 1,
        "justification": "✓ filter() returns a NEW array of elements for which the callback returns truthy. The original array is not mutated.\n\n✗ 'First match' — that's find().\n✗ 'Boolean' — that's some().\n✗ 'Count' — you'd use filter().length or reduce.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,3,4,5,6];\nconst evens = nums.filter(n => n % 2 === 0);\ndocument.body.innerHTML = \"Original: \" + JSON.stringify(nums) + \"<br>Evens: \" + JSON.stringify(evens);\n</script></body>"
    },
    {
        "question": "What does reduce() do?",
        "options": [
            "Shrinks the array by removing the last element",
            "Accumulates a single value by iterating over each element",
            "Sorts the array in place",
            "Removes duplicate elements from an array"
        ],
        "correctIndex": 1,
        "justification": "✓ reduce(callback, initialValue) calls callback(accumulator, currentValue) per element, returning the final accumulator. Powerful for sums, products, grouping, and building objects.\n\n✗ 'Remove duplicates' — that's `new Set()` or filter with indexOf.\n✗ 'Sort' — that's sort().\n✗ 'Shrink' — that's pop().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,3,4,5];\nconst sum = nums.reduce((a,n) => a + n, 0);\ndocument.body.innerHTML = \"Sum of \" + JSON.stringify(nums) + \" = \" + sum;\n</script></body>"
    },
    {
        "question": "How do you correctly check if a value is an array?",
        "options": [
            "x instanceof Array",
            "Array.isArray(x)",
            "typeof x === \"array\"",
            "x.constructor === Array"
        ],
        "correctIndex": 1,
        "justification": "✓ Array.isArray() is the reliable cross-realm way. Works for arrays from other iframes/realms.\n\n✗ 'typeof' returns \"object\" for arrays — useless.\n✗ 'instanceof' fails cross-realm (arrays from iframes).\n✗ 'constructor' can be tampered with and also fails cross-realm.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"typeof [] = \" + typeof []);\nout.push(\"Array.isArray([]) = \" + Array.isArray([]));\nout.push(\"Array.isArray(\\\"hi\\\") = \" + Array.isArray(\"hi\"));\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is the difference between find() and findIndex()?",
        "options": [
            "Both return an array of matches",
            "find() returns the index; findIndex() returns the element",
            "find() returns the element; findIndex() returns the index (or -1)",
            "Both return the first element; findIndex also mutates"
        ],
        "correctIndex": 2,
        "justification": "✓ find() returns the value of the first match (or undefined). findIndex() returns its index (or -1). Both stop at the first match and do not mutate.\n\n✗ Option A reverses it.\n✗ Option C — neither returns an array.\n✗ Option D — findIndex doesn't mutate.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst users = [{id:1,name:\"A\"},{id:2,name:\"B\"},{id:3,name:\"C\"}];\nconst found = users.find(u => u.id === 2);\nconst idx = users.findIndex(u => u.id === 2);\ndocument.body.innerHTML = \"find(): \" + JSON.stringify(found) + \"<br>findIndex(): \" + idx;\n</script></body>"
    },
    {
        "question": "What is the difference between Object.assign and object spread?",
        "options": [
            "Both are deep; only speed differs between them",
            "Both are shallow; spread avoids mutating the target",
            "Spread is deep; Object.assign is shallow",
            "Object.assign mutates; spread deep-copies nested properties"
        ],
        "correctIndex": 1,
        "justification": "✓ Both are SHALLOW. Object.assign(target, ...sources) mutates `target` (unless you pass {}). Spread {...a, ...b} always creates a new object. Nested objects are copied by reference in both cases.\n\n✗ Option A — spread isn't deep either.\n✗ Option C — neither is deep.\n✗ Option D — spread doesn't deep-copy nested properties.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst a = {x:1,y:2};\nconst b = {y:3,z:4};\nconst spread = {...a, ...b};\nconst assigned = Object.assign({}, a, b);\ndocument.body.innerHTML = \"spread: \" + JSON.stringify(spread) + \"<br>assign: \" + JSON.stringify(assigned);\n</script></body>"
    },
    {
        "question": "What does JSON.stringify() do?",
        "options": [
            "Sends JSON data to a remote URL",
            "Validates that a string is well-formed JSON",
            "Converts a JSON string into a JavaScript object",
            "Converts a JavaScript value into a JSON string"
        ],
        "correctIndex": 3,
        "justification": "✓ JSON.stringify(obj) converts to a JSON string. JSON.parse(str) goes the other way. Neither handles functions or circular references.\n\n✗ Option A — that's JSON.parse.\n✗ Option B is correct.\n✗ 'Validate' — JSON.stringify doesn't validate; it just converts.\n✗ 'Send JSON' — that's fetch/XMLHttpRequest, not JSON.stringify.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst obj = {name:\"DeepSeek\", score:100};\nconst json = JSON.stringify(obj);\nconst back = JSON.parse(json);\ndocument.body.innerHTML = \"String: <code>\" + json + \"</code><br>Parsed back: name=\" + back.name + \", score=\" + back.score;\n</script></body>"
    },
    {
        "question": "What does Object.entries() return?",
        "options": [
            "A Map instance created from the object",
            "An array of keys only",
            "An array of values only",
            "An array of [key, value] pairs"
        ],
        "correctIndex": 3,
        "justification": "✓ Object.entries(obj) returns [[k1,v1], [k2,v2], ...] — perfect for iteration or converting to a Map.\n\n✗ 'Values only' — that's Object.values().\n✗ 'Keys only' — that's Object.keys().\n✗ 'A Map' — that's `new Map(Object.entries(obj))` — a separate step.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst user = {name:\"Alice\", age:30};\ndocument.body.innerHTML = \"keys: \" + Object.keys(user).join(\", \") + \"<br>values: \" + Object.values(user).join(\", \") + \"<br>entries: \" + JSON.stringify(Object.entries(user));\n</script></body>"
    },
    {
        "question": "How do you destructure the first two elements of an array?",
        "options": [
            "const [a, b] = arr;",
            "const (a, b) = arr;",
            "const {a, b} = arr;",
            "const a, b = arr;"
        ],
        "correctIndex": 0,
        "justification": "✓ Square brackets destructure arrays by position. Curly braces destructure objects by key name — a common source of bugs.\n\n✗ Option A — that's for objects, not arrays.\n✗ Option C — invalid syntax.\n✗ Option D — invalid syntax.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst [first, second, ...rest] = [10, 20, 30, 40, 50];\ndocument.body.innerHTML = \"first=\" + first + \"<br>second=\" + second + \"<br>rest=\" + JSON.stringify(rest);\n</script></body>"
    },
    {
        "question": "How do you rename a property while destructuring?",
        "options": [
            "const {name: n} = obj;",
            "const {name -> n} = obj;",
            "const {name as n} = obj;",
            "const {rename name to n} = obj;"
        ],
        "correctIndex": 0,
        "justification": "✓ {originalName: newName} renames during destructuring. Combine with a default: {name: n = \"unknown\"}.\n\n✗ 'as' — that's TypeScript import syntax / SQL alias.\n✗ 'rename ... to' — not valid JS.\n✗ Arrow syntax — not valid here.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst user = {name:\"DeepSeek\", age: 100};\nconst {name: userName, age = 0, country = \"Earth\"} = user;\ndocument.body.innerHTML = \"userName=\" + userName + \"<br>age=\" + age + \"<br>country (default)=\" + country;\n</script></body>"
    },
    {
        "question": "What are the three states of a Promise?",
        "options": [
            "loading, done, error",
            "started, running, stopped",
            "pending, fulfilled, rejected",
            "wait, resolve, done"
        ],
        "correctIndex": 2,
        "justification": "✓ A Promise starts pending, then settles ONCE as either fulfilled or rejected. After settling, the state is immutable.\n\n✗ 'started/running/stopped' — invented.\n✗ 'loading/done/error' — sounds like UI state, not Promise spec.\n✗ 'wait/resolve/done' — 'resolve' is an action, not a state.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst p = new Promise((res) => setTimeout(() => res(\"done\"), 100));\ndocument.body.innerHTML = \"Initial state: pending<br>\";\np.then(v => { document.body.innerHTML += \"After resolve: \" + v; });\n</script></body>"
    },
    {
        "question": "What is the difference between Promise.all and Promise.allSettled?",
        "options": [
            "Both reject on first failure; allSettled just wraps errors",
            "all never rejects; allSettled rejects on first error",
            "They are aliases in modern engines",
            "all rejects on first rejection; allSettled always resolves with results"
        ],
        "correctIndex": 3,
        "justification": "✓ Promise.all fails fast — one rejection rejects the whole thing. Promise.allSettled waits for all and returns {status, value|reason} per promise.\n\n✗ Option A — allSettled doesn't reject at all.\n✗ Option C — reverses the two.\n✗ Option D — not aliases; different behaviors.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst ok = Promise.resolve(\"ok\");\nconst bad = Promise.reject(\"boom\");\nPromise.allSettled([ok, bad]).then(r => {\n  document.getElementById(\"o\").textContent = JSON.stringify(r, null, 2);\n});\n</script></body>"
    },
    {
        "question": "What does await do?",
        "options": [
            "Pauses only the enclosing async function until the promise settles",
            "Creates a new thread that runs the promise in parallel",
            "Converts any function into an async function automatically",
            "Blocks the entire JavaScript runtime until the promise resolves"
        ],
        "correctIndex": 0,
        "justification": "✓ await pauses ONLY the enclosing async function, not the whole page. The browser stays responsive. If the promise rejects, await throws — wrap in try/catch.\n\n✗ Option A — that would freeze the page; await doesn't.\n✗ Option C — JS is single-threaded; await doesn't spawn threads.\n✗ Option D — await only works inside async functions; it doesn't convert them.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\n(async () => {\n  document.getElementById(\"o\").textContent = \"Start...\\n\";\n  const v = await wait(500, \"Hello after 500ms\");\n  document.getElementById(\"o\").textContent += v + \"\\n\";\n})();\n</script></body>"
    },
    {
        "question": "How do you handle errors in async/await?",
        "options": [
            "Use throw; it's auto-logged by the browser",
            "Chain .catch() on every fetch — try/catch doesn't work with await",
            "Errors in await are silently swallowed",
            "Wrap awaited calls in try/catch"
        ],
        "correctIndex": 3,
        "justification": "✓ await rejects like throw — wrap in try/catch. Or chain .catch() to the promise. Both work; try/catch is idiomatic inside async functions.\n\n✗ 'Auto-logged' — errors throw to the caller, they aren't logged.\n✗ 'try/catch doesn't work with await' — it does.\n✗ 'Silently swallowed' — they're not; they throw or reject the outer promise.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nasync function demo(){\n  try {\n    await Promise.reject(new Error(\"Something failed\"));\n  } catch (e) {\n    document.getElementById(\"o\").textContent = \"Caught: \" + e.message;\n  } finally {\n    document.getElementById(\"o\").textContent += \"\\nFinished.\";\n  }\n}\ndemo();\n</script></body>"
    },
    {
        "question": "What does fetch() return?",
        "options": [
            "A Promise that resolves to a Response object",
            "An XMLHttpRequest instance",
            "A string of the raw response body",
            "The response body directly as JSON"
        ],
        "correctIndex": 0,
        "justification": "✓ fetch() returns Promise<Response>. The Response carries status, headers, and a body STREAM — call .json()/.text()/.blob() to read the body.\n\n✗ 'Body directly' — you must parse it explicitly.\n✗ 'XMLHttpRequest' — fetch is a separate API, not a wrapper.\n✗ 'String' — the raw body requires .text() first.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\")\n  .then(res => { document.getElementById(\"o\").textContent = \"Response type: \" + res.constructor.name + \"\\nStatus: \" + res.status; return res.json(); })\n  .then(data => { document.getElementById(\"o\").textContent += \"\\nTitle: \" + data.title; });\n</script></body>"
    },
    {
        "question": "Why is .json() an async method?",
        "options": [
            "It reads the response body stream and returns a Promise",
            "It only works for URLs ending in .json",
            "It parses JSON synchronously; the Promise is just for errors",
            "It re-fetches the response because JSON isn't cached"
        ],
        "correctIndex": 0,
        "justification": "✓ The body is a ReadableStream — data arrives in chunks. .json() must read it asynchronously, hence a Promise. Same for .text(), .blob(), .arrayBuffer().\n\n✗ 'Re-fetches' — no, it reads the already-received stream.\n✗ 'Synchronous parse' — the read is async.\n✗ '.json URLs only' — works on any response with a JSON body.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\n(async () => {\n  const res = await fetch(\"https://jsonplaceholder.typicode.com/posts/1\");\n  const data = await res.json();\n  document.getElementById(\"o\").textContent = \"Title: \" + data.title + \"\\nId: \" + data.id;\n})();\n</script></body>"
    },
    {
        "question": "How do you POST JSON with fetch()?",
        "options": [
            "fetch(url, {method: 'POST', body: JSON.stringify(obj), headers: {'Content-Type': 'text/plain'}})",
            "fetch(url, {method: 'POST', body: obj, headers: {'Content-Type': 'application/json'}})",
            "fetch(url, {method: 'POST', body: JSON.stringify(obj), headers: {'Content-Type': 'application/json'}})",
            "fetch(url, {method: 'POST', data: JSON.stringify(obj), headers: {'Content-Type': 'application/json'}})"
        ],
        "correctIndex": 2,
        "justification": "✓ Set method: 'POST', a JSON Content-Type header, and body: JSON.stringify(obj). Fetch does not auto-serialize.\n\n✗ Option A uses text/plain — server may not parse as JSON.\n✗ Option C uses `data` instead of `body` — data is jQuery, not fetch.\n✗ Option D passes the object directly — body must be a string or Blob/FormData.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\n(async () => {\n  const res = await fetch(\"https://jsonplaceholder.typicode.com/posts\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ title: \"Hello\", body: \"DeepSeek\", userId: 1 })\n  });\n  const data = await res.json();\n  document.getElementById(\"o\").textContent = \"Server echoed:\\n\" + JSON.stringify(data, null, 2);\n})();\n</script></body>"
    },
    {
        "question": "How do you add a custom header to a fetch() request?",
        "options": [
            "fetch(url, {headers: {'Authorization': 'Bearer token'}})",
            "fetch(url, {header: {'Authorization': 'Bearer token'}})",
            "fetch(url, {'Authorization': 'Bearer token'})",
            "fetch(url).header('Authorization', 'Bearer token')"
        ],
        "correctIndex": 0,
        "justification": "✓ headers is an object of key/value pairs passed in the init object. Some headers (Host, Origin) are forbidden by browsers for security.\n\n✗ Option B — 'header' (singular) is not a real option.\n✗ Option C — no .header() method on fetch promises.\n✗ Option D — you can't pass headers directly as the second arg.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\", {\n  headers: { \"X-Custom-Header\": \"deepseek\", \"Accept\": \"application/json\" }\n}).then(r => r.json()).then(d => {\n  document.getElementById(\"o\").textContent = \"Sent custom headers. Got title: \" + d.title;\n});\n</script></body>"
    },
    {
        "question": "Does fetch() reject when the server returns 404 or 500?",
        "options": [
            "Yes — fetch rejects on any 4xx or 5xx response",
            "No — fetch only rejects on network errors; check response.ok manually",
            "Only for 404 specifically; other errors resolve",
            "Only for 5xx errors; 4xx resolves normally"
        ],
        "correctIndex": 1,
        "justification": "✓ fetch resolves for ANY HTTP response — even 4xx/5xx. Only network failures (offline, DNS, CORS block) reject. Always check `if (!res.ok) throw new Error(...)`.\n\n✗ Option A — a very common misunderstanding.\n✗ Options B, C — arbitrary distinctions that don't reflect fetch behavior.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/nonexistent\")\n  .then(res => {\n    document.getElementById(\"o\").textContent = \"res.ok = \" + res.ok + \"\\nstatus = \" + res.status + \"\\n(no rejection yet!)\";\n    if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  })\n  .catch(e => { document.getElementById(\"o\").textContent += \"\\nCaught: \" + e.message; });\n</script></body>"
    },
    {
        "question": "How do you cancel an in-flight fetch()?",
        "options": [
            "Return false from the .then() handler",
            "Pass {cancel: true} in the fetch options",
            "Call fetch.cancel() with the original URL",
            "Use AbortController and pass its signal to fetch"
        ],
        "correctIndex": 3,
        "justification": "✓ Create an AbortController, pass {signal: ctrl.signal} to fetch, call ctrl.abort() to cancel. The fetch rejects with AbortError.\n\n✗ 'fetch.cancel()' — no such method.\n✗ '{cancel: true}' — not a real option.\n✗ 'Return false' — .then return values don't cancel the request.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"start\">Start</button> <button id=\"cancel\">Cancel</button><pre id=\"o\"></pre><script>\nlet ctrl;\ndocument.getElementById(\"start\").onclick = async () => {\n  ctrl = new AbortController();\n  document.getElementById(\"o\").textContent = \"Loading...\\n\";\n  try {\n    const res = await fetch(\"https://jsonplaceholder.typicode.com/posts\", { signal: ctrl.signal });\n    const data = await res.json();\n    document.getElementById(\"o\").textContent = \"Loaded \" + data.length + \" posts\";\n  } catch (e) {\n    document.getElementById(\"o\").textContent += \"Cancelled: \" + e.name;\n  }\n};\ndocument.getElementById(\"cancel\").onclick = () => ctrl && ctrl.abort();\n</script></body>"
    },
    {
        "question": "What does AJAX stand for?",
        "options": [
            "Automated JavaScript Application Extension",
            "Asynchronous JavaScript And XML",
            "Advanced JavaScript And XHR",
            "Async JSON Application Exchange"
        ],
        "correctIndex": 1,
        "justification": "✓ AJAX = Asynchronous JavaScript And XML. Despite 'XML' in the name, JSON is the dominant format today.\n\n✗ 'Advanced JavaScript And XHR' — 'Advanced' isn't the A.\n✗ 'Async JSON Application Exchange' — invented.\n✗ 'Automated JavaScript Application Extension' — invented.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open(\"GET\", \"https://jsonplaceholder.typicode.com/posts/1\");\nxhr.onload = () => {\n  document.getElementById(\"o\").textContent = \"Status: \" + xhr.status + \"\\nBody: \" + xhr.responseText;\n};\nxhr.send();\n</script></body>"
    },
    {
        "question": "Which property of XMLHttpRequest tells you the request is done?",
        "options": [
            "Both onload and readyState === 4 work",
            "readyState === 4 only — onload is obsolete",
            "onload only — readyState is legacy",
            "onready — the modern API"
        ],
        "correctIndex": 0,
        "justification": "✓ readyState goes 0→1→2→3→4. State 4 (DONE) means responseText is fully available. onload fires at the same moment. Both are valid — use onload for clarity.\n\n✗ Option A — readyState isn't legacy; onreadystatechange still works.\n✗ Option B — onload isn't obsolete.\n✗ 'onready' — no such handler.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open(\"GET\", \"https://jsonplaceholder.typicode.com/posts/1\");\nxhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) {\n    document.getElementById(\"o\").textContent = \"DONE state, status \" + xhr.status + \"\\n\" + xhr.responseText.slice(0, 100);\n  }\n};\nxhr.send();\n</script></body>"
    },
    {
        "question": "If you know jQuery's $.getJSON, what is the native equivalent?",
        "options": [
            "fetch(url).json()",
            "fetch(url).then(r => JSON.parse(r))",
            "fetch(url).then(r => r.json())",
            "JSON.get(url)"
        ],
        "correctIndex": 2,
        "justification": "✓ $.getJSON(url) = fetch + .json(). The Response object has a .json() method that parses the body.\n\n✗ Option A — JSON.parse on a Response object fails; you need res.json().\n✗ Option B — .json() is on the response, not on the fetch return (the return is a Promise).\n✗ JSON.get — not a real static method.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\")\n  .then(r => r.json())\n  .then(data => { document.getElementById(\"o\").textContent = data.title; });\n</script></body>"
    },
    {
        "question": "How do you send a POST via XMLHttpRequest (the way $.ajax did)?",
        "options": [
            "xhr.body = obj then xhr.send()",
            "xhr.post(obj)",
            "xhr.send(JSON.stringify(obj)) with Content-Type header set",
            "xhr.send(obj) with no headers"
        ],
        "correctIndex": 2,
        "justification": "✓ XHR: open('POST', url), setRequestHeader('Content-Type', 'application/json'), send(JSON.stringify(obj)). Mirrors $.ajax({type:'POST', contentType:'application/json', data: JSON.stringify(obj)}).\n\n✗ 'send(obj)' — XHR sends strings; obj becomes [object Object].\n✗ 'xhr.post' — no such method.\n✗ 'xhr.body = obj' — not settable on XHR.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open(\"POST\", \"https://jsonplaceholder.typicode.com/posts\");\nxhr.setRequestHeader(\"Content-Type\", \"application/json\");\nxhr.onload = () => {\n  document.getElementById(\"o\").textContent = \"Status: \" + xhr.status + \"\\n\" + xhr.responseText;\n};\nxhr.send(JSON.stringify({ title: \"hi\", body: \"XHR POST\", userId: 1 }));\n</script></body>"
    },
    {
        "question": "What does setTimeout(fn, 0) do?",
        "options": [
            "Runs fn immediately in the current call stack",
            "Cancels fn if it hasn't run yet",
            "Runs fn on a separate worker thread after 0ms",
            "Schedules fn as a macrotask after the current stack finishes"
        ],
        "correctIndex": 3,
        "justification": "✓ setTimeout(fn, 0) does NOT run immediately. It queues fn as a macrotask — runs after the current synchronous stack AND after all pending microtasks (Promises).\n\n✗ Option A — the classic trap; it's queued, not immediate.\n✗ Option C — no worker thread involved.\n✗ Option D — that's clearTimeout.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst log = s => document.getElementById(\"o\").textContent += s + \"\\n\";\nlog(\"1\");\nsetTimeout(() => log(\"2 (setTimeout)\"), 0);\nPromise.resolve().then(() => log(\"3 (microtask)\"));\nlog(\"4\");\n</script></body>"
    },
    {
        "question": "Which runs first: promise .then() callbacks or setTimeout callbacks?",
        "options": [
            "setTimeout callbacks fire first",
            "Promise .then() callbacks fire first",
            "They run in the same tick with no guaranteed order",
            "Order depends on OS scheduling"
        ],
        "correctIndex": 1,
        "justification": "✓ Microtasks (Promise.then, await, queueMicrotask) always run BEFORE macrotasks (setTimeout, setInterval, I/O). That's why promises resolve 'before' a zero-delay timeout.\n\n✗ Option A — the opposite is true.\n✗ 'OS scheduling' — JS event loop is deterministic for this case.\n✗ 'Same tick' — different queues; microtasks always win.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst log = s => document.getElementById(\"o\").textContent += s + \"\\n\";\nsetTimeout(() => log(\"macrotask: setTimeout\"), 0);\nPromise.resolve().then(() => log(\"microtask: then()\"));\n</script></body>"
    },
    {
        "question": "How do you stop a setInterval?",
        "options": [
            "Return false from the callback",
            "clearTimeout(id)",
            "clearInterval(id)",
            "interval.stop()"
        ],
        "correctIndex": 2,
        "justification": "✓ setInterval returns an id; pass it to clearInterval(id). The setTimeout equivalent is clearTimeout(id).\n\n✗ clearTimeout — for setTimeout, not interval.\n✗ 'interval.stop()' — no such method.\n✗ 'Return false' — doesn't stop the interval.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p id=\"o\">0</p><script>\nlet n = 0;\nconst id = setInterval(() => {\n  n++;\n  document.getElementById(\"o\").textContent = n;\n  if (n >= 5) { clearInterval(id); document.getElementById(\"o\").textContent += \" — stopped\"; }\n}, 300);\n</script></body>"
    },
    {
        "question": "What is the difference between querySelector and getElementById?",
        "options": [
            "querySelector takes CSS selectors; getElementById takes an id",
            "querySelector returns all matches; getElementById returns the first",
            "getElementById is deprecated; querySelector replaces it",
            "Both accept CSS selectors; querySelector is faster"
        ],
        "correctIndex": 0,
        "justification": "✓ querySelector('.cls > p') takes any CSS selector and returns the first match. getElementById('id') is limited to ids but is generally faster.\n\n✗ Option A — getElementById doesn't take CSS.\n✗ Option C — that describes querySelectorAll.\n✗ Option D — getElementById is not deprecated.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p class=\"item\">A</p><p class=\"item\">B</p><div id=\"target\"></div><script>\nconst q = document.querySelector(\".item\");\nconst g = document.getElementById(\"target\");\ndocument.body.insertAdjacentHTML(\"beforeend\", \"<p>querySelector('.item'): \" + q.textContent + \"</p><p>getElementById: \" + g.tagName + \"</p>\");\n</script></body>"
    },
    {
        "question": "What is the difference between a NodeList and an HTMLCollection?",
        "options": [
            "Both are static — DOM changes affect neither",
            "querySelectorAll is static; getElementsByClassName is live",
            "querySelectorAll is live; getElementsByClassName is static",
            "Both are live — they auto-update"
        ],
        "correctIndex": 1,
        "justification": "✓ querySelectorAll returns a STATIC NodeList — a snapshot. getElementsBy* returns a LIVE HTMLCollection — updates as the DOM changes.\n\n✗ Option A — querySelectorAll is static, but getElementsBy* is live.\n✗ Option B — wrong; only HTMLCollection is live.\n✗ Option C — reversed.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>1</li></ul><script>\nconst live = document.getElementsByTagName(\"li\");\nconst stat = document.querySelectorAll(\"li\");\ndocument.body.insertAdjacentHTML(\"beforeend\", \"<p>Before: live=\" + live.length + \", static=\" + stat.length + \"</p>\");\nconst li = document.createElement(\"li\"); li.textContent = \"2\";\ndocument.getElementById(\"list\").appendChild(li);\ndocument.body.insertAdjacentHTML(\"beforeend\", \"<p>After: live=\" + live.length + \", static=\" + stat.length + \"</p>\");\n</script></body>"
    },
    {
        "question": "How do you create a new element and add it to the page?",
        "options": [
            "document.new('p') then appendChild",
            "new Element('p') then appendChild",
            "document.add('p') then appendChild",
            "document.createElement('p') then appendChild"
        ],
        "correctIndex": 3,
        "justification": "✓ document.createElement(tag) builds a detached element. Set textContent/className, then appendChild (or insertBefore).\n\n✗ 'new Element()' — no global Element constructor exposed this way.\n✗ 'document.new()' — not a method.\n✗ 'document.add()' — not a method.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\"></div><script>\nconst p = document.createElement(\"p\");\np.textContent = \"Created dynamically!\";\np.style.color = \"teal\";\ndocument.getElementById(\"box\").appendChild(p);\n</script></body>"
    },
    {
        "question": "What does insertAdjacentHTML do?",
        "options": [
            "Only works with text, not HTML",
            "Inserts HTML at a chosen position relative to the element",
            "Is deprecated in favor of innerHTML +=",
            "Replaces the parent's innerHTML with the new content"
        ],
        "correctIndex": 1,
        "justification": "✓ insertAdjacentHTML(position, html) inserts parsed HTML at 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'. Preserves existing listeners better than innerHTML +=.\n\n✗ Option A — that's direct innerHTML assignment.\n✗ Option C — not deprecated; often preferred over += for perf.\n✗ Option D — it definitely parses HTML.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"border:1px solid #888;padding:10px;\">Original content</div><script>\ndocument.getElementById(\"box\").insertAdjacentHTML(\"beforeend\", \"<p style='color:coral;'>Inserted at end</p>\");\ndocument.getElementById(\"box\").insertAdjacentHTML(\"afterbegin\", \"<p style='color:teal;'>Inserted at start</p>\");\n</script></body>"
    },
    {
        "question": "What is the difference between textContent and innerHTML?",
        "options": [
            "textContent only works on form fields",
            "Both render HTML identically; only performance differs",
            "textContent treats input as text; innerHTML parses it as HTML",
            "innerHTML is safe; textContent is vulnerable to XSS"
        ],
        "correctIndex": 2,
        "justification": "✓ textContent treats the string as plain text — safe, no HTML parsed. innerHTML parses HTML — never pass user input to it, or you open an XSS hole.\n\n✗ Option A — reversed: innerHTML is the vulnerable one.\n✗ Option B — very different behavior.\n✗ Option D — textContent works on any element.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"safe\"></div><div id=\"unsafe\"></div><script>\nconst input = \"<img src=x onerror=alert('XSS!')>hello\";\ndocument.getElementById(\"safe\").textContent = input;\ndocument.getElementById(\"unsafe\").innerHTML = input;\n</script></body>"
    },
    {
        "question": "How do you add, remove, and toggle CSS classes on an element?",
        "options": [
            "el.css('class', 'name')",
            "el.classList.add / .remove / .toggle",
            "el.classes.push('name')",
            "el.class = 'name'"
        ],
        "correctIndex": 1,
        "justification": "✓ classList is a DOMTokenList with add/remove/toggle/contains. The idiomatic modern way.\n\n✗ Option A — `class` isn't a settable property; use className.\n✗ Option B — `classes` isn't an array; use classList.\n✗ Option C is correct.\n✗ Option D — that's jQuery syntax.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Toggle</button><div id=\"box\" style=\"width:100px;height:100px;background:teal;transition:all 0.3s;margin-top:10px;\"></div><script>\ndocument.getElementById(\"b\").onclick = () => {\n  document.getElementById(\"box\").classList.toggle(\"active\");\n};\nconst style = document.createElement(\"style\");\nstyle.textContent = \".active{background:coral !important;transform:rotate(45deg);}\";\ndocument.head.appendChild(style);\n</script></body>"
    },
    {
        "question": "How do you remove an element from the DOM?",
        "options": [
            "el.delete()",
            "el.parentNode.delete()",
            "document.remove(el)",
            "el.remove()"
        ],
        "correctIndex": 3,
        "justification": "✓ el.remove() is the modern method. Older code used el.parentNode.removeChild(el). Both detach the node.\n\n✗ 'el.delete()' — no such method.\n✗ 'document.remove(el)' — not a document method.\n✗ 'parentNode.delete()' — not a method.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>One</li><li id=\"target\">Two (will be removed)</li><li>Three</li></ul><script>\nsetTimeout(() => document.getElementById(\"target\").remove(), 500);\n</script></body>"
    },
    {
        "question": "Why prefer addEventListener over onclick?",
        "options": [
            "onclick is deprecated and will be removed",
            "addEventListener allows many listeners; onclick overwrites",
            "Both allow multiple handlers; only performance differs",
            "addEventListener only works with external scripts"
        ],
        "correctIndex": 1,
        "justification": "✓ el.onclick = fn replaces any previous handler. addEventListener('click', fn) adds one — you can have several.\n\n✗ 'onclick deprecated' — still works, but the pattern is limited.\n✗ 'Multiple handlers with onclick' — no, onclick overwrites.\n✗ 'External scripts only' — works inline too (just not via attribute).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Click</button><p id=\"o\"></p><script>\nconst b = document.getElementById(\"b\");\nb.addEventListener(\"click\", () => { document.getElementById(\"o\").textContent += \"Listener A fired. \"; });\nb.addEventListener(\"click\", () => { document.getElementById(\"o\").textContent += \"Listener B fired. \"; });\n</script></body>"
    },
    {
        "question": "What is the difference between mouseenter and mouseover?",
        "options": [
            "mouseenter only works on mobile devices",
            "mouseenter fires on children too; mouseover does not",
            "mouseenter fires once on enter; mouseover also fires on children",
            "Both fire only on the target element — they are aliases"
        ],
        "correctIndex": 2,
        "justification": "✓ mouseenter/mouseleave don't bubble — they fire only on the element itself. mouseover/mouseout bubble and also fire when the pointer enters a child, causing flicker if used for hover styling.\n\n✗ Option A reverses the two.\n✗ Option B — different behaviors.\n✗ Option D — both work anywhere.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"width:200px;height:100px;background:teal;color:#fff;display:flex;align-items:center;justify-content:center;transition:background 0.2s;\">Hover me<span style=\"margin-left:5px;background:rgba(255,255,255,0.3);padding:2px 6px;\">child</span></div><script>\nconst b = document.getElementById(\"box\");\nb.addEventListener(\"mouseenter\", () => { b.style.background = \"coral\"; });\nb.addEventListener(\"mouseleave\", () => { b.style.background = \"teal\"; });\n</script></body>"
    },
    {
        "question": "Which events detect touch interactions on mobile?",
        "options": [
            "tap, swipe, pinch, hold",
            "touchstart, touchmove, touchend, touchcancel",
            "onTouch, onSwipe, onTap",
            "mousedown, mousemove, mouseup"
        ],
        "correctIndex": 1,
        "justification": "✓ The native Touch Events API is touchstart/touchmove/touchend/touchcancel. Pointer Events (pointerdown/move/up) also handle touch in modern browsers — a good alternative.\n\n✗ tap/swipe/pinch/hold — framework abstractions, not native.\n✗ onTouch/onSwipe — not real event names.\n✗ mousedown/mousemove — those are mouse events (though mobile browsers emulate them after touch).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p>Tap the box (works on touch devices):</p><div id=\"box\" style=\"width:200px;height:100px;background:teal;color:#fff;display:flex;align-items:center;justify-content:center;\">Touch me</div><script>\nconst b = document.getElementById(\"box\");\nb.addEventListener(\"touchstart\", () => { b.style.background = \"coral\"; });\nb.addEventListener(\"touchend\", () => { b.style.background = \"teal\"; });\nb.addEventListener(\"click\", () => { b.textContent = \"Touched!\"; });\n</script></body>"
    },
    {
        "question": "Which event fires on every key press inside an input?",
        "options": [
            "change",
            "keypress",
            "submit",
            "input"
        ],
        "correctIndex": 3,
        "justification": "✓ 'input' fires on every change to the value — typing, pasting, autofill. Best for live validation/search.\n\n✗ 'change' — fires only after the input loses focus.\n✗ 'keypress' — doesn't fire on paste, autofill, or many non-character keys.\n✗ 'submit' — fires on form submission, not per keystroke.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"t\" placeholder=\"Type here...\" style=\"padding:6px;width:200px;\"><p id=\"o\"></p><script>\ndocument.getElementById(\"t\").addEventListener(\"input\", (e) => {\n  document.getElementById(\"o\").textContent = \"Value: \" + e.target.value;\n});\n</script></body>"
    },
    {
        "question": "What does event.preventDefault() do?",
        "options": [
            "Stops the event from bubbling to parent elements",
            "Prevents the browser's default action",
            "Cancels the current promise chain",
            "Stops the listener from firing again on the same element"
        ],
        "correctIndex": 1,
        "justification": "✓ preventDefault stops the browser's default action — form submit, link navigation, checkbox toggle. It does NOT stop bubbling; use stopPropagation for that.\n\n✗ 'Stops bubbling' — that's stopPropagation.\n✗ 'Stops listener firing' — no such effect.\n✗ 'Cancels promises' — unrelated.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><form id=\"f\"><input required placeholder=\"type and submit\"><button>Submit</button></form><p id=\"o\"></p><script>\ndocument.getElementById(\"f\").addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  document.getElementById(\"o\").textContent = \"Form intercepted — no page reload!\";\n});\n</script></body>"
    },
    {
        "question": "What does event.stopPropagation() do?",
        "options": [
            "Prevents the browser's default action (like form submit)",
            "Stops the event from bubbling to parent elements",
            "Removes the element from the DOM permanently",
            "Cancels the current promise chain"
        ],
        "correctIndex": 1,
        "justification": "✓ stopPropagation halts the event's journey up the DOM tree — parent handlers won't fire. Use sparingly — it breaks delegation.\n\n✗ 'Prevents default' — that's preventDefault.\n✗ 'Removes element' — no.\n✗ 'Cancels promises' — unrelated.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"outer\" style=\"background:#eee;padding:20px;\"><button id=\"inner\">Click me</button></div><p id=\"o\"></p><script>\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => { document.getElementById(\"o\").textContent += \"outer fired. \"; });\ndocument.getElementById(\"inner\").addEventListener(\"click\", (e) => { e.stopPropagation(); document.getElementById(\"o\").textContent += \"inner fired (stopped). \"; });\n</script></body>"
    },
    {
        "question": "What is event delegation?",
        "options": [
            "Passing events to a server for analytics",
            "Adding a separate listener to each child for clarity",
            "Removing all listeners when a child is removed",
            "One parent listener handles events from many children"
        ],
        "correctIndex": 3,
        "justification": "✓ Delegation: attach ONE listener to a parent; use event.target to figure out which child fired. Great for dynamic content — new children are handled automatically.\n\n✗ Option A — unrelated concept.\n✗ Option B — the OPPOSITE of delegation.\n✗ Option D — different concern.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul><p id=\"o\"></p><script>\ndocument.getElementById(\"list\").addEventListener(\"click\", (e) => {\n  if (e.target.tagName === \"LI\") {\n    document.getElementById(\"o\").textContent = \"Clicked: \" + e.target.textContent;\n  }\n});\n</script></body>"
    },
    {
        "question": "What is the difference between event bubbling and capturing?",
        "options": [
            "Bubbling goes down; capturing goes up; capturing is default",
            "They only apply to form events",
            "Both go up to window; only the phase number differs",
            "Capturing goes down; bubbling goes up; bubbling is default"
        ],
        "correctIndex": 3,
        "justification": "✓ Capturing: window → target. Bubbling: target → window. Bubbling is the default; pass `true` as the third addEventListener arg for capture phase.\n\n✗ Option B reverses both phases.\n✗ Option C is wrong — they go in opposite directions.\n✗ Option D — applies to almost all events, not just forms.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"outer\" style=\"background:#eee;padding:20px;\"><button id=\"inner\">Click</button></div><p id=\"o\"></p><script>\nconst log = s => document.getElementById(\"o\").textContent += s + \" | \";\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => log(\"outer capture\"), true);\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => log(\"outer bubble\"));\ndocument.getElementById(\"inner\").addEventListener(\"click\", () => log(\"inner target\"));\n</script></body>"
    },
    {
        "question": "What does alert() do?",
        "options": [
            "Logs the message to the browser console",
            "Returns a promise resolving to user input",
            "Triggers a native OS notification",
            "Shows a blocking dialog with an OK button"
        ],
        "correctIndex": 3,
        "justification": "✓ alert() pauses script execution and shows a modal with an OK button. Returns undefined. For non-blocking, use a custom modal.\n\n✗ 'Logs to console' — that's console.log.\n✗ 'Promise' — alert doesn't return a promise; that's the modern Notification API.\n✗ 'OS notification' — that's the Notification API, not alert.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button onclick=\"alert('Hello from DeepSeek!')\">Show Alert</button></body>"
    },
    {
        "question": "What does confirm() return?",
        "options": [
            "true on OK, false on Cancel",
            "The entered text or null if cancelled",
            "undefined always",
            "A promise resolving to the user's choice"
        ],
        "correctIndex": 0,
        "justification": "✓ confirm(message) is a blocking dialog with OK/Cancel — returns true for OK, false for Cancel. Useful for destructive action confirmation.\n\n✗ 'Entered text' — that's prompt.\n✗ 'undefined' — confirm returns a boolean.\n✗ 'Promise' — confirm is synchronous (blocking).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Delete item</button><p id=\"o\"></p><script>\ndocument.getElementById(\"b\").onclick = () => {\n  const ok = confirm(\"Really delete this item?\");\n  document.getElementById(\"o\").textContent = ok ? \"Deleted (user chose OK)\" : \"Cancelled\";\n};\n</script></body>"
    },
    {
        "question": "What does prompt() return?",
        "options": [
            "A promise resolving to the input",
            "undefined always",
            "The entered string, or null if cancelled",
            "A boolean based on OK/Cancel"
        ],
        "correctIndex": 2,
        "justification": "✓ prompt(message, default) returns the user's input string, or null if they cancelled. Always returns a string (or null) — convert with Number()/parseInt() when needed.\n\n✗ 'Boolean' — that's confirm.\n✗ 'undefined' — prompt never returns undefined.\n✗ 'Promise' — prompt is synchronous.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Enter your name</button><p id=\"o\"></p><script>\ndocument.getElementById(\"b\").onclick = () => {\n  const name = prompt(\"Your name?\", \"Anonymous\");\n  document.getElementById(\"o\").textContent = name ? \"Hello, \" + name + \"!\" : \"You cancelled.\";\n};\n</script></body>"
    },
    {
        "question": "What is the difference between console.log, console.warn, and console.error?",
        "options": [
            "error stops execution; warn and log don't",
            "warn and error throw exceptions; log does not",
            "log is general; warn and error style differently but don't change flow",
            "They are identical in the console"
        ],
        "correctIndex": 2,
        "justification": "✓ console.log/warn/error all output to DevTools — warn adds a yellow warning icon and error adds a red error icon with a stack trace. None of them stop execution.\n\n✗ 'error stops execution' — it doesn't; use throw for that.\n✗ 'They throw' — none of them throw.\n✗ 'Identical' — visually different, though functionally similar.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p>Open DevTools Console (F12) and click:</p><button id=\"b\">Log everything</button><script>\ndocument.getElementById(\"b\").onclick = () => {\n  console.log(\"log: hello\");\n  console.warn(\"warn: careful\");\n  console.error(\"error: something failed\");\n  console.table([{name:\"A\",score:10},{name:\"B\",score:20}]);\n};\n</script></body>"
    },
    {
        "question": "What is the difference between localStorage and sessionStorage?",
        "options": [
            "Only localStorage works in private/incognito mode",
            "sessionStorage persists across tabs; localStorage is per-tab",
            "Both persist until manually cleared",
            "localStorage persists across sessions; sessionStorage ends with the tab"
        ],
        "correctIndex": 3,
        "justification": "✓ localStorage survives browser restarts; sessionStorage lives for the tab's lifetime. Both store strings up to ~5MB per origin. For large data, use IndexedDB.\n\n✗ Option A — reversed (sessionStorage is the per-tab one).\n✗ Option B — sessionStorage clears automatically.\n✗ Option D — both work in incognito (just isolated).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"s\">Save</button><button id=\"l\">Load</button><button id=\"c\">Clear</button><pre id=\"o\"></pre><script>\ndocument.getElementById(\"s\").onclick = () => { localStorage.setItem(\"name\",\"DeepSeek\"); sessionStorage.setItem(\"temp\",\"session-only\"); document.getElementById(\"o\").textContent = \"Saved both.\"; };\ndocument.getElementById(\"l\").onclick = () => { document.getElementById(\"o\").textContent = \"localStorage: \" + localStorage.getItem(\"name\") + \"\\nsessionStorage: \" + sessionStorage.getItem(\"temp\"); };\ndocument.getElementById(\"c\").onclick = () => { localStorage.clear(); sessionStorage.clear(); document.getElementById(\"o\").textContent = \"Cleared.\"; };\n</script></body>"
    },
    {
        "question": "How do you redirect the browser to another page?",
        "options": [
            "window.navigate(url)",
            "document.href = url",
            "window.redirect(url)",
            "window.location.href = url"
        ],
        "correctIndex": 3,
        "justification": "✓ window.location.href = 'url' navigates (adds history entry). Use location.replace(url) to navigate without history.\n\n✗ 'window.navigate' — no such method.\n✗ 'window.redirect' — no such method.\n✗ 'document.href' — not a settable property.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Go to example.com</button><script>\ndocument.getElementById(\"b\").onclick = () => { window.location.href = \"https://example.com\"; };\n</script></body>"
    },
    {
        "question": "What is the difference between a default export and a named export?",
        "options": [
            "Default exports work in Node.js only; named exports in browsers only",
            "Named exports must be lowercase; default exports use any case",
            "Many default exports allowed; only one named export per module",
            "One default export per module; many named exports allowed"
        ],
        "correctIndex": 3,
        "justification": "✓ Default export: export default X — one per module, imported without braces. Named export: export const a = 1 — many per module, imported with braces.\n\n✗ Option A — case is unrelated.\n✗ Option B — reversed.\n✗ Option D — both work in Node and browsers (with module support).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre>// math.js\nexport default function add(a,b){ return a+b; }\nexport const PI = 3.14;\nexport const sub = (a,b) => a-b;\n\n// app.js\nimport add, { PI, sub } from \"./math.js\";</pre></body>"
    },
    {
        "question": "What is the purpose of the finally block?",
        "options": [
            "Runs on success or error — cleanup code",
            "Runs on success or error but not on uncaught throws",
            "Runs only if try succeeds",
            "Runs only if try fails"
        ],
        "correctIndex": 0,
        "justification": "✓ finally runs unconditionally — whether try succeeded, threw and was caught, or threw and propagated. Perfect for cleanup: closing streams, hiding spinners, releasing resources.\n\n✗ Options A, B — it always runs, not just one path.\n✗ Option D — finally DOES run even on uncaught throws (the exception propagates AFTER finally).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\ntry {\n  document.getElementById(\"o\").textContent = \"try: running\\n\";\n  throw new Error(\"boom\");\n} catch (e) {\n  document.getElementById(\"o\").textContent += \"catch: \" + e.message + \"\\n\";\n} finally {\n  document.getElementById(\"o\").textContent += \"finally: cleanup runs always\";\n}\n</script></body>"
    },
    {
        "question": "How do you throw a custom error?",
        "options": [
            "throw new Error(\"msg\")",
            "error(\"msg\")",
            "raise Error(\"msg\")",
            "throw Error"
        ],
        "correctIndex": 0,
        "justification": "✓ throw new Error('msg') creates an Error object with a message and stack trace. Throwing Error instances is best practice — they carry stack traces.\n\n✗ 'error(...)' — no such global function.\n✗ 'raise' — that's Python syntax.\n✗ 'throw Error' — throws the Error CONSTRUCTOR itself, not an instance — no message, no stack.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Throw</button><p id=\"o\"></p><script>\ndocument.getElementById(\"b\").onclick = () => {\n  try {\n    throw new Error(\"Custom error message\");\n  } catch (e) {\n    document.getElementById(\"o\").textContent = \"Caught: \" + e.name + \" — \" + e.message;\n  }\n};\n</script></body>"
    },
    {
        "question": "What does the optional chaining operator ?. do?",
        "options": [
            "Short-circuits to undefined if a link is null or undefined",
            "Throws a TypeError if any link is null",
            "Skips the entire statement if any link is null",
            "Converts null to the string 'null'"
        ],
        "correctIndex": 0,
        "justification": "✓ user?.profile?.name returns undefined if any link is null/undefined — no TypeError. Combine with ?? for defaults: user?.name ?? 'Anonymous'.\n\n✗ Option A — the exact opposite; it prevents the throw.\n✗ Option C — no string coercion.\n✗ Option D — only the expression is short-circuited, not the statement.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst user = null;\nconst name = user?.profile?.name ?? \"Guest\";\ndocument.body.textContent = \"Name: \" + name + \" (no TypeError)\";\n</script></body>"
    },
    {
        "question": "What is the difference between || and ?? for defaults?",
        "options": [
            "|| falls back on any falsy value; ?? only on null or undefined",
            "?? falls back on any falsy value; || only on null/undefined",
            "They are aliases with different operator precedence",
            "Both check for null/undefined only — they are equivalent"
        ],
        "correctIndex": 0,
        "justification": "✓ value ?? default falls back ONLY on null/undefined. value || default also falls back on 0, '', false, NaN — often a bug when 0 or '' is a valid value.\n\n✗ Option A — very different behaviors, not aliases.\n✗ Option C — reversed.\n✗ Option D — not equivalent.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst a = 0;\ndocument.body.innerHTML = \"0 || 5 = \" + (a || 5) + \"<br>0 ?? 5 = \" + (a ?? 5);\n</script></body>"
    },
    {
        "question": "What does the spread operator ... do?",
        "options": [
            "Expands iterables into individual elements or properties",
            "Only works inside function calls, not array literals",
            "Combines two arrays, permanently mutating the first",
            "Iterates one element at a time and stops at null"
        ],
        "correctIndex": 0,
        "justification": "✓ ...arr spreads into function args; [...a, ...b] concatenates; {...a, ...b} merges objects shallowly. Great for immutable updates.\n\n✗ Option A — spread isn't iterative-yield; it's expand.\n✗ Option C — works in array and object literals too.\n✗ Option D — spread creates a new array; it doesn't mutate.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst a = [1,2,3], b = [4,5];\nconst merged = [...a, ...b];\nconst obj = {x:1, ...{y:2}};\ndocument.body.innerHTML = \"Array: \" + JSON.stringify(merged) + \"<br>Object: \" + JSON.stringify(obj);\n</script></body>"
    },
    {
        "question": "What are rest parameters ...args?",
        "options": [
            "Converts each argument to a separate parameter",
            "Must come first in the parameter list",
            "Are the same as the `arguments` object",
            "Collects remaining arguments into a real array"
        ],
        "correctIndex": 3,
        "justification": "✓ function f(a, ...rest) — rest is a REAL array (map/filter work) of remaining arguments. Unlike `arguments`, it only collects unnamed args.\n\n✗ Option A — no conversion; it collects.\n✗ Option C — similar but not identical; `arguments` is array-like, not a real array, and includes all args.\n✗ Option D — rest must be the LAST parameter, not first.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nfunction sum(...nums){ return nums.reduce((a,b)=>a+b, 0); }\ndocument.body.innerHTML = \"sum(1,2,3,4,5) = \" + sum(1,2,3,4,5);\n</script></body>"
    },
    {
        "question": "What is a Set in JavaScript?",
        "options": [
            "An ordered collection of key/value pairs",
            "A binary tree for fast lookups",
            "An array with a maximum size",
            "A collection of unique values"
        ],
        "correctIndex": 3,
        "justification": "✓ new Set([1,2,2,3]) → {1,2,3}. Has .add(), .has(), .delete(), .size. Great for deduping: [...new Set(arr)].\n\n✗ 'Key/value pairs' — that's Map.\n✗ 'Maximum size array' — not a thing.\n✗ 'Binary tree' — implementation detail, not the API.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,2,3,3,3,4];\nconst unique = [...new Set(nums)];\ndocument.body.innerHTML = \"Original: \" + JSON.stringify(nums) + \"<br>Unique: \" + JSON.stringify(unique);\n</script></body>"
    },
    {
        "question": "What is a Map in JavaScript?",
        "options": [
            "A key/value store where keys are strings only",
            "A sorted key/value collection by insertion order only",
            "A key/value store where keys can be any type",
            "A collection of unique values only"
        ],
        "correctIndex": 2,
        "justification": "✓ Map allows ANY key type — objects, functions, numbers. Has .get/.set/.has/.delete/.size. Iteration is insertion-ordered. Objects coerce keys to strings; Map does not.\n\n✗ 'Unique values only' — that's Set.\n✗ 'String keys only' — that's Object.\n✗ 'Sorted by insertion' — insertion-ordered ≠ sorted; and there's no sorting.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst m = new Map();\nconst keyObj = {};\nm.set(keyObj, \"value for object key\");\nm.set(\"name\", \"DeepSeek\");\ndocument.body.innerHTML = \"Map size: \" + m.size + \"<br>m.get('name'): \" + m.get(\"name\") + \"<br>object-key value: \" + m.get(keyObj);\n</script></body>"
    },
    {
        "question": "What is debounce?",
        "options": [
            "Force execution to run at most once per N ms",
            "Delay execution until input stops for N ms",
            "Cache results and return the same output for identical input",
            "Cancel execution permanently after the first call"
        ],
        "correctIndex": 1,
        "justification": "✓ Debounce waits for calls to STOP for N ms, then runs ONCE. Perfect for search-as-you-type, resize handlers.\n\n✗ 'Run at most once per N ms' — that's throttle.\n✗ 'Cache results' — that's memoization.\n✗ 'Cancel permanently' — debounce resets on each call, doesn't cancel.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"t\" placeholder=\"Type fast — only fires after you stop\" style=\"padding:6px;width:300px;\"><p id=\"o\">Count: 0</p><script>\nlet timer, count = 0;\nfunction debounce(fn, ms){ return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }; }\nconst handle = debounce((v) => { count++; document.getElementById(\"o\").textContent = \"Fired \" + count + \" times. Value: \" + v; }, 500);\ndocument.getElementById(\"t\").addEventListener(\"input\", e => handle(e.target.value));\n</script></body>"
    },
    {
        "question": "What is throttle?",
        "options": [
            "Delay until input stops for N ms",
            "Cancel all but the last event",
            "Run at most once every N milliseconds",
            "Run on every tick until the event stops"
        ],
        "correctIndex": 2,
        "justification": "✓ Throttle guarantees a maximum call rate — at most once per N ms, no matter how often the event fires. Use for scroll/touch/mousemove.\n\n✗ 'Delay until stops' — that's debounce.\n✗ 'Every tick' — that's no throttle at all.\n✗ 'Cancel all but last' — also debounce-ish behavior.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p id=\"o\">Scroll. Throttled handler:</p><div style=\"height:2000px;\"></div><script>\nlet last = 0, n = 0;\nfunction throttle(fn, ms){ return (...a) => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...a); } }; }\nwindow.addEventListener(\"scroll\", throttle(() => { n++; document.getElementById(\"o\").textContent = \"Throttled calls: \" + n; }, 200));\n</script></body>"
    },
    {
        "question": "What does the Promise constructor receive?",
        "options": [
            "A URL string to fetch",
            "A JSON object with status and value keys",
            "An array of promises to chain",
            "A callback function with resolve and reject"
        ],
        "correctIndex": 3,
        "justification": "✓ new Promise((resolve, reject) => { ... }) — the executor runs synchronously. Call resolve(value) or reject(error). A Promise settles ONCE.\n\n✗ 'URL' — Promise doesn't fetch; pass the URL to fetch.\n✗ 'JSON object' — the executor is a function, not data.\n✗ 'Array of promises' — that's Promise.all(arr).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst wait = (ms) => new Promise(res => setTimeout(() => res(\"done after \" + ms + \"ms\"), ms));\nwait(400).then(v => { document.getElementById(\"o\").textContent = v; });\n</script></body>"
    },
    {
        "question": "What is the difference between callbacks, Promises, and async/await?",
        "options": [
            "Promises are deprecated in favor of async/await",
            "Callbacks nest; Promises chain; async/await is sugar over Promises",
            "async/await replaces Promises internally with generators, not Promises",
            "They are three names for the same API"
        ],
        "correctIndex": 1,
        "justification": "✓ Three eras: callbacks (nest → callback hell), Promises (chainable .then/.catch), async/await (reads like sync code, uses Promises under the hood).\n\n✗ Option B — async/await compiles to Promise chains, not generators (that's the old `co` pattern).\n✗ Option C — Promises aren't deprecated.\n✗ Option D — different APIs and capabilities.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\n(async () => {\n  const a = await wait(200, \"A\");\n  const b = await wait(200, \"B\");\n  const c = await wait(200, \"C\");\n  document.getElementById(\"o\").textContent = \"Result: \" + a + b + c;\n})();\n</script></body>"
    }
];
