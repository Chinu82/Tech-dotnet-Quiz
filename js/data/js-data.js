var quizData = [
    {
        "question": "What is the difference between let and var?",
        "options": [
            "let is block-scoped; var is function-scoped.",
            "let is deprecated.",
            "var is block-scoped; let is function-scoped.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "let (and const) are block-scoped — they exist only inside the nearest {}. var is function-scoped and hoisted with an initial value of undefined. Prefer let/const.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nif(true){ var v=\"var leaks out of block\"; let l=\"let stays inside\"; out.push(l); }\nout.push(v);\ntry{ out.push(l); }catch(e){ out.push(\"ReferenceError: l is not defined\"); }\ndocument.body.innerHTML = \"<pre>\" + out.join(\"\\n\") + \"</pre>\";\n</script></body>"
    },
    {
        "question": "Can you mutate a const object or array?",
        "options": [
            "Only arrays.",
            "Yes — const prevents reassignment of the binding, but object contents can be mutated.",
            "Only primitives.",
            "No, const makes it fully immutable."
        ],
        "correctIndex": 1,
        "justification": "const makes the reference unchangeable, not the value. You cannot do obj = {} but you can do obj.newProp = 1. For true immutability use Object.freeze().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst arr=[1,2,3];\narr.push(4);\ntry{ arr=[5]; }catch(e){ document.body.innerHTML += \"<p>Reassignment blocked: \" + e.message + \"</p>\"; }\ndocument.body.innerHTML = \"<pre>\" + JSON.stringify(arr) + \"</pre>\" + document.body.innerHTML;\n</script></body>"
    },
    {
        "question": "What is hoisting?",
        "options": [
            "Caching variables.",
            "A performance trick.",
            "Declarations (var, function) are moved to the top of their scope before code runs.",
            "Moving files to a server."
        ],
        "correctIndex": 2,
        "justification": "var declarations and function declarations are hoisted to the top. Only the declaration is hoisted — var assignments stay where they are, giving undefined before initialization. let/const are hoisted too but stay in the 'temporal dead zone' until declared.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"x before declaration: \" + x);\nvar x = 10;\nout.push(\"x after: \" + x);\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What does typeof null return?",
        "options": [
            "\"boolean\"",
            "\"object\"",
            "\"null\"",
            "\"undefined\""
        ],
        "correctIndex": 1,
        "justification": "typeof null returns \"object\" — a historical JavaScript bug kept for backwards compatibility. To reliably test for null, use value === null.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\ndocument.body.innerHTML = \"typeof null = <b>\" + typeof null + \"</b><br>null === null: \" + (null === null);\n</script></body>"
    },
    {
        "question": "What is the difference between === and ==?",
        "options": [
            "=== only works on numbers.",
            "== is stricter.",
            "They are the same.",
            "=== compares value AND type (strict); == allows type coercion."
        ],
        "correctIndex": 3,
        "justification": "=== is strict equality — no coercion. == performs type coercion, which causes surprising results like '1' == 1 and '' == 0. Always prefer === unless you specifically need coercion.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"0 == \"0\" &rarr; \" + (0==\"0\"));\nout.push(\"0 === \"0\" &rarr; \" + (0===\"0\"));\nout.push(\"null == undefined &rarr; \" + (null==undefined));\nout.push(\"null === undefined &rarr; \" + (null===undefined));\nout.push(\"NaN == NaN &rarr; \" + (NaN==NaN));\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "Which values are falsy in JavaScript?",
        "options": [
            "Only false.",
            "false, 0, \"0\", [], {}",
            "Only null and undefined.",
            "false, 0, \"\", null, undefined, NaN"
        ],
        "correctIndex": 3,
        "justification": "The 6 falsy values: false, 0, \"\" (empty string), null, undefined, NaN. Everything else — including \"0\", [], {}, and \"false\" — is truthy.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst vals = [false, 0, \"\", null, undefined, NaN, \"0\", [], {}, \"false\"];\nconst out = vals.map(v => String(v) + \" &rarr; \" + Boolean(v));\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "Why does NaN === NaN return false?",
        "options": [
            "NaN is undefined.",
            "NaN is not equal to any value, including itself — use Number.isNaN() to test it.",
            "NaN is a string.",
            "It actually returns true."
        ],
        "correctIndex": 1,
        "justification": "NaN is the only value in JS not equal to itself. Use Number.isNaN(x) (or Object.is(x, NaN)) to test. typeof NaN is 'number' — another quirk.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"NaN === NaN &rarr; \" + (NaN === NaN));\nout.push(\"Number.isNaN(NaN) &rarr; \" + Number.isNaN(NaN));\nout.push(\"Object.is(NaN, NaN) &rarr; \" + Object.is(NaN, NaN));\nout.push(\"typeof NaN &rarr; \" + typeof NaN);\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is the difference between a function declaration and a function expression?",
        "options": [
            "Expressions are hoisted; declarations are not.",
            "Declarations cannot take parameters.",
            "Declarations are hoisted (callable before defined); expressions are not.",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": "function foo() {} is hoisted — you can call it before the definition. const foo = function() {} is not hoisted — calling it before initialization throws.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"Call declaration before definition: \" + decl());\ntry { out.push(\"Call expr before definition: \" + expr()); } catch(e) { out.push(\"Expression: \" + e.message); }\nfunction decl(){ return \"OK (hoisted)\"; }\nconst expr = function(){ return \"OK\"; };\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is the main difference between an arrow function and a regular function?",
        "options": [
            "Arrow functions do NOT have their own 'this' — they inherit it from the enclosing scope.",
            "Arrow functions cannot take parameters.",
            "Arrow functions have their own 'this'; regular ones don't.",
            "Regular functions are deprecated."
        ],
        "correctIndex": 0,
        "justification": "Arrow functions inherit `this` lexically from the surrounding code. This makes them ideal for callbacks (setTimeout, event handlers, array methods) where you want `this` to stay consistent. Arrow functions also cannot be constructors and have no arguments object.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst obj = {\n  name: \"DeepSeek\",\n  regular: function(){ return this.name; },\n  arrow: () => { return this.name; }\n};\nconst out=[];\nout.push(\"regular(): \" + obj.regular());\nout.push(\"arrow(): \" + obj.arrow() + \" (inherits outer this)\");\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is an IIFE?",
        "options": [
            "A deprecated feature.",
            "A JavaScript framework.",
            "A type of loop.",
            "An Immediately Invoked Function Expression — runs immediately after definition."
        ],
        "correctIndex": 3,
        "justification": "An IIFE — (function(){ ... })() — runs immediately, creating a private scope. Historically used to avoid polluting the global namespace before modules existed. Still useful for one-off initialization code.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst result = (function(){ const secret = 42; return \"Inside IIFE: \" + secret; })();\ndocument.body.innerHTML = result + \"<br>window.secret: \" + (typeof window.secret);\n</script></body>"
    },
    {
        "question": "What is a closure?",
        "options": [
            "A function that has access to its outer function's scope even after the outer function has returned.",
            "A way to close the browser window.",
            "A syntax for defining private variables inside a class.",
            "A method to prevent default event behavior."
        ],
        "correctIndex": 0,
        "justification": "A closure gives a function access to its lexical scope, allowing it to remember variables from where it was created, even when executed outside that scope.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nfunction outer(){ let count = 0; return function inner(){ count++; return count; }; }\nconst c = outer();\nconst out=[];\nout.push(\"c() = \" + c());\nout.push(\"c() = \" + c());\nout.push(\"c() = \" + c());\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is a higher-order function?",
        "options": [
            "A function that takes another function as an argument or returns a function.",
            "A function that runs on the server.",
            "A deprecated function type.",
            "A function with more than 3 params."
        ],
        "correctIndex": 0,
        "justification": "Higher-order functions accept functions as arguments or return them. Array methods (map, filter, reduce), setTimeout, and addEventListener are all higher-order.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst makeAdder = (n) => (x) => x + n;\nconst add5 = makeAdder(5);\nconst doubled = [1,2,3,4].map(x => x*2);\ndocument.body.innerHTML = \"add5(10) = \" + add5(10) + \"<br>map([1,2,3,4], x*2) = \" + JSON.stringify(doubled);\n</script></body>"
    },
    {
        "question": "What does 'this' refer to inside a regular method called as obj.method()?",
        "options": [
            "The nearest parent class.",
            "window",
            "undefined",
            "The obj itself."
        ],
        "correctIndex": 3,
        "justification": "In a regular method called via obj.method(), `this` refers to obj. But if you extract the method (const f = obj.method; f()), `this` becomes undefined (strict mode) or window (sloppy mode).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst obj = { name: \"Alice\", greet: function(){ return \"Hi, I'm \" + this.name; } };\nconst detached = obj.greet;\ndocument.body.innerHTML = \"obj.greet(): \" + obj.greet() + \"<br>detached(): \" + detached();\n</script></body>"
    },
    {
        "question": "What does 'this' refer to inside an arrow function used as an event handler?",
        "options": [
            "The enclosing lexical scope (outer this), not the element.",
            "The window.",
            "The clicked element.",
            "undefined always."
        ],
        "correctIndex": 0,
        "justification": "Arrow functions don't bind their own `this`. Inside an event handler arrow function, `this` refers to whatever it was outside — often window or undefined. Use the event.target property instead of `this`.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"btn\">Click me</button><p id=\"o\"></p><script>\ndocument.getElementById(\"btn\").addEventListener(\"click\", (e) => {\n  document.getElementById(\"o\").textContent = \"event.target.tagName = \" + e.target.tagName + \" (use target, not this)\";\n});\n</script></body>"
    },
    {
        "question": "What is the difference between map() and forEach()?",
        "options": [
            "map() cannot take a callback.",
            "map() returns a new array of the same length; forEach() returns undefined and is used for side effects.",
            "forEach() returns a new array.",
            "They are identical."
        ],
        "correctIndex": 1,
        "justification": "Use map when you want to transform each element and get a new array. Use forEach when you want to do something for each element (like logging or calling an API) and don't need the result.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,3];\nconst mapped = nums.map(n => n*2);\nconst forEachResult = nums.forEach(n => {});\ndocument.body.innerHTML = \"map: \" + JSON.stringify(mapped) + \"<br>forEach return: \" + forEachResult;\n</script></body>"
    },
    {
        "question": "What does filter() return?",
        "options": [
            "undefined.",
            "The count of matches.",
            "The first match.",
            "A new array of elements that pass the test callback."
        ],
        "correctIndex": 3,
        "justification": "filter() returns a new array containing only elements for which the callback returns truthy. The original array is not mutated.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,3,4,5,6];\nconst evens = nums.filter(n => n % 2 === 0);\ndocument.body.innerHTML = \"Original: \" + JSON.stringify(nums) + \"<br>Evens: \" + JSON.stringify(evens);\n</script></body>"
    },
    {
        "question": "What does reduce() do?",
        "options": [
            "Iterates over an array, accumulating a single value from each element.",
            "Removes duplicates.",
            "Shrinks an array by removing elements.",
            "Sorts the array."
        ],
        "correctIndex": 0,
        "justification": "reduce(callback, initialValue) calls callback(accumulator, currentValue) for each element, returning the final accumulator. Powerful for sums, products, grouping, and building objects.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,3,4,5];\nconst sum = nums.reduce((a,n) => a + n, 0);\ndocument.body.innerHTML = \"Sum of \" + JSON.stringify(nums) + \" = \" + sum;\n</script></body>"
    },
    {
        "question": "How do you correctly check if a value is an array?",
        "options": [
            "x.length !== undefined",
            "Array.isArray(x)",
            "x instanceof Array only",
            "typeof x === \"array\""
        ],
        "correctIndex": 1,
        "justification": "Array.isArray() is the reliable cross-realm way. typeof [] returns \"object\" — useless. instanceof Array fails for arrays from other iframes/realms.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst out=[];\nout.push(\"typeof [] = \" + typeof []);\nout.push(\"Array.isArray([]) = \" + Array.isArray([]));\nout.push(\"Array.isArray(\"hi\") = \" + Array.isArray(\"hi\"));\ndocument.body.innerHTML = out.join(\"<br>\");\n</script></body>"
    },
    {
        "question": "What is the difference between find() and findIndex()?",
        "options": [
            "find() returns the first matching element; findIndex() returns its index (or -1 if not found).",
            "find() mutates the array.",
            "They are identical.",
            "findIndex() returns an array."
        ],
        "correctIndex": 0,
        "justification": "find() returns the value of the first match (or undefined). findIndex() returns its index (or -1). Both stop at the first match and do not mutate.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst users = [{id:1,name:\"A\"},{id:2,name:\"B\"},{id:3,name:\"C\"}];\nconst found = users.find(u => u.id === 2);\nconst idx = users.findIndex(u => u.id === 2);\ndocument.body.innerHTML = \"find(): \" + JSON.stringify(found) + \"<br>findIndex(): \" + idx;\n</script></body>"
    },
    {
        "question": "What is the difference between Object.assign and object spread?",
        "options": [
            "They are identical.",
            "Object.assign is deprecated.",
            "Spread is deep.",
            "Both merge shallowly; spread ({...obj}) is newer syntax, Object.assign(target, ...sources) mutates target."
        ],
        "correctIndex": 3,
        "justification": "Both are shallow. Object.assign mutates the first argument (unless you pass {}), spread always creates a new object. Spread is more concise and preferred.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst a = {x:1,y:2};\nconst b = {y:3,z:4};\nconst spread = {...a, ...b};\nconst assigned = Object.assign({}, a, b);\ndocument.body.innerHTML = \"spread: \" + JSON.stringify(spread) + \"<br>assign: \" + JSON.stringify(assigned);\n</script></body>"
    },
    {
        "question": "What does JSON.stringify() do?",
        "options": [
            "Converts a JavaScript value to a JSON string.",
            "Parses JSON to an object.",
            "Sends an API request.",
            "Validates JSON."
        ],
        "correctIndex": 0,
        "justification": "JSON.stringify(obj) converts an object to a JSON string. Use JSON.parse(str) to go the other way. Neither handles functions or cycles.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst obj = {name:\"DeepSeek\", score:100};\nconst json = JSON.stringify(obj);\nconst back = JSON.parse(json);\ndocument.body.innerHTML = \"String: <code>\" + json + \"</code><br>Parsed back: name=\" + back.name + \", score=\" + back.score;\n</script></body>"
    },
    {
        "question": "What does Object.entries() return?",
        "options": [
            "An array of values.",
            "An array of [key, value] pairs.",
            "An array of keys.",
            "A JSON string."
        ],
        "correctIndex": 1,
        "justification": "Object.entries(obj) returns [[k1, v1], [k2, v2], ...] — perfect for iterating or converting to a Map. Object.keys returns keys; Object.values returns values.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst user = {name:\"Alice\", age:30};\ndocument.body.innerHTML = \"keys: \" + Object.keys(user).join(\", \") + \"<br>values: \" + Object.values(user).join(\", \") + \"<br>entries: \" + JSON.stringify(Object.entries(user));\n</script></body>"
    },
    {
        "question": "How do you destructure the first two elements of an array?",
        "options": [
            "const a, b = arr;",
            "const {a, b} = arr;",
            "const (a, b) = arr;",
            "const [a, b] = arr;"
        ],
        "correctIndex": 3,
        "justification": "Square brackets destructure arrays positionally: const [a, b] = [1, 2, 3]. Curly braces destructure objects by key name: const {a, b} = obj.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst [first, second, ...rest] = [10, 20, 30, 40, 50];\ndocument.body.innerHTML = \"first=\" + first + \"<br>second=\" + second + \"<br>rest=\" + JSON.stringify(rest);\n</script></body>"
    },
    {
        "question": "How do you rename a property while destructuring?",
        "options": [
            "const {name: n} = obj;",
            "const {name as n} = obj;",
            "const {rename name to n} = obj;",
            "const {name -> n} = obj;"
        ],
        "correctIndex": 0,
        "justification": "Use {originalName: newName} to rename during destructuring. Combine with a default: const {name: n = \"unknown\"} = obj.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst user = {name:\"DeepSeek\", age: 100};\nconst {name: userName, age = 0, country = \"Earth\"} = user;\ndocument.body.innerHTML = \"userName=\" + userName + \"<br>age=\" + age + \"<br>country (default)=\" + country;\n</script></body>"
    },
    {
        "question": "What are the three states of a Promise?",
        "options": [
            "pending, fulfilled, rejected",
            "loading, done, error",
            "started, running, stopped",
            "wait, resolve, done"
        ],
        "correctIndex": 0,
        "justification": "A Promise starts pending, then settles once as either fulfilled (resolved) or rejected. After settling, the state and value cannot change.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst p = new Promise((res) => setTimeout(() => res(\"done\"), 100));\ndocument.body.innerHTML = \"Initial state: pending<br>\";\np.then(v => { document.body.innerHTML += \"After resolve: \" + v; });\n</script></body>"
    },
    {
        "question": "What is the difference between Promise.all and Promise.allSettled?",
        "options": [
            "allSettled rejects on first error.",
            "Promise.all rejects on the first rejection; Promise.allSettled always resolves with an array of results.",
            "They are identical.",
            "Promise.all never rejects."
        ],
        "correctIndex": 1,
        "justification": "Promise.all fails fast — one rejection rejects the whole thing. Promise.allSettled waits for all and gives you {status, value|reason} per promise. Use allSettled when you want every result regardless of failure.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst ok = Promise.resolve(\"ok\");\nconst bad = Promise.reject(\"boom\");\nPromise.allSettled([ok, bad]).then(r => {\n  document.getElementById(\"o\").textContent = JSON.stringify(r, null, 2);\n});\n</script></body>"
    },
    {
        "question": "What does await do?",
        "options": [
            "Pauses the current async function until the promise settles, then returns its value.",
            "Creates a new thread.",
            "Blocks the browser.",
            "Pauses the entire JavaScript runtime."
        ],
        "correctIndex": 0,
        "justification": "await pauses only the enclosing async function, not the whole page. The browser can continue with other work. If the promise rejects, await throws — so wrap it in try/catch.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\n(async () => {\n  document.getElementById(\"o\").textContent = \"Start...\\n\";\n  const v = await wait(500, \"Hello after 500ms\");\n  document.getElementById(\"o\").textContent += v + \"\\n\";\n})();\n</script></body>"
    },
    {
        "question": "How do you handle errors in async/await?",
        "options": [
            "Use throw only.",
            "Use .catch() only.",
            "Wrap awaited calls in try/catch.",
            "Errors are automatically logged."
        ],
        "correctIndex": 2,
        "justification": "await rejects like throw, so wrap awaited calls in try/catch. Alternatively chain a .catch() to the returned promise. Both work — try/catch is more common in async functions.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nasync function demo(){\n  try {\n    await Promise.reject(new Error(\"Something failed\"));\n  } catch (e) {\n    document.getElementById(\"o\").textContent = \"Caught: \" + e.message;\n  } finally {\n    document.getElementById(\"o\").textContent += \"\\nFinished.\";\n  }\n}\ndemo();\n</script></body>"
    },
    {
        "question": "What does fetch() return?",
        "options": [
            "A Promise that resolves to a Response object.",
            "A string.",
            "A Promise that resolves to JSON.",
            "The response body directly."
        ],
        "correctIndex": 0,
        "justification": "fetch() returns a Promise<Response>. The Response represents the whole HTTP response — status, headers, and body stream. You then call .json(), .text(), or .blob() to read the body.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\")\n  .then(res => { document.getElementById(\"o\").textContent = \"Response object: \" + res.constructor.name + \"\\nStatus: \" + res.status; return res.json(); })\n  .then(data => { document.getElementById(\"o\").textContent += \"\\nTitle: \" + data.title; });\n</script></body>"
    },
    {
        "question": "Why is .json() an async method?",
        "options": [
            "It's a bug.",
            "It only works with JSON files.",
            "It caches the response.",
            "It reads the response body stream — which may arrive in chunks — and returns a Promise of the parsed object."
        ],
        "correctIndex": 3,
        "justification": "The body is a stream. .json() reads it and returns a Promise. That's why you always await it (or chain .then). .text(), .blob(), and .arrayBuffer() are similarly async.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\n(async () => {\n  const res = await fetch(\"https://jsonplaceholder.typicode.com/posts/1\");\n  const data = await res.json();\n  document.getElementById(\"o\").textContent = \"Title: \" + data.title + \"\\nId: \" + data.id;\n})();\n</script></body>"
    },
    {
        "question": "How do you POST JSON with fetch()?",
        "options": [
            "fetch(url, 'POST', obj)",
            "fetch(url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(obj)})",
            "fetch(url, {method: 'POST', body: obj})",
            "fetch.post(url, obj)"
        ],
        "correctIndex": 1,
        "justification": "POST bodies must be strings (or FormData/Blob). For JSON: set method: 'POST', a Content-Type header, and body: JSON.stringify(obj). Fetch does not auto-serialize objects.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\n(async () => {\n  const res = await fetch(\"https://jsonplaceholder.typicode.com/posts\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ title: \"Hello\", body: \"DeepSeek\", userId: 1 })\n  });\n  const data = await res.json();\n  document.getElementById(\"o\").textContent = \"Server echoed:\\n\" + JSON.stringify(data, null, 2);\n})();\n</script></body>"
    },
    {
        "question": "How do you add a custom header to a fetch() request?",
        "options": [
            "fetch(url, {header: 'value'})",
            "fetch(url).header()",
            "Headers cannot be set.",
            "fetch(url, {headers: {'Authorization': 'Bearer token'}})"
        ],
        "correctIndex": 3,
        "justification": "Pass headers as an object of key/value pairs in the second argument. You can also use the Headers class. Some headers are forbidden by the browser (e.g., Host, Origin) for security.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\", {\n  headers: { \"X-Custom-Header\": \"deepseek\", \"Accept\": \"application/json\" }\n}).then(r => r.json()).then(d => {\n  document.getElementById(\"o\").textContent = \"Sent custom headers. Got title: \" + d.title;\n});\n</script></body>"
    },
    {
        "question": "Does fetch() reject when the server returns 404 or 500?",
        "options": [
            "Yes, always.",
            "Only for 404.",
            "No — fetch only rejects on network errors. Check response.ok or response.status manually.",
            "Only for 500."
        ],
        "correctIndex": 2,
        "justification": "fetch resolves for any HTTP response, even 4xx and 5xx. Only network failures (DNS, offline) reject. Always check `if (!res.ok) throw new Error(...)` after fetching.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/nonexistent\")\n  .then(res => {\n    document.getElementById(\"o\").textContent = \"res.ok = \" + res.ok + \"\\nstatus = \" + res.status + \"\\n(no rejection yet!)\";\n    if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  })\n  .catch(e => { document.getElementById(\"o\").textContent += \"\\nCaught: \" + e.message; });\n</script></body>"
    },
    {
        "question": "How do you cancel an in-flight fetch()?",
        "options": [
            "Use AbortController and pass its signal to fetch.",
            "You cannot cancel it.",
            "Call fetch.cancel().",
            "fetch(url, {cancel: true})"
        ],
        "correctIndex": 0,
        "justification": "Create const controller = new AbortController(); pass {signal: controller.signal} to fetch; call controller.abort() to cancel. The fetch promise rejects with an AbortError.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"start\">Start</button> <button id=\"cancel\">Cancel</button><pre id=\"o\"></pre><script>\nlet ctrl;\ndocument.getElementById(\"start\").onclick = async () => {\n  ctrl = new AbortController();\n  document.getElementById(\"o\").textContent = \"Loading...\\n\";\n  try {\n    const res = await fetch(\"https://jsonplaceholder.typicode.com/posts\", { signal: ctrl.signal });\n    const data = await res.json();\n    document.getElementById(\"o\").textContent = \"Loaded \" + data.length + \" posts\";\n  } catch (e) {\n    document.getElementById(\"o\").textContent += \"Cancelled: \" + e.name;\n  }\n};\ndocument.getElementById(\"cancel\").onclick = () => ctrl && ctrl.abort();\n</script></body>"
    },
    {
        "question": "What does AJAX stand for?",
        "options": [
            "Async JSON And XHR",
            "Asynchronous JavaScript And XML",
            "Automated JavaScript Application Exchange",
            "A JavaScript And XML"
        ],
        "correctIndex": 1,
        "justification": "AJAX = Asynchronous JavaScript And XML — the pattern of fetching data without reloading the page. XML was the original format; JSON is dominant today. Native implementation: XMLHttpRequest (XHR), then fetch. jQuery: $.ajax.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open(\"GET\", \"https://jsonplaceholder.typicode.com/posts/1\");\nxhr.onload = () => {\n  document.getElementById(\"o\").textContent = \"Status: \" + xhr.status + \"\\nBody: \" + xhr.responseText;\n};\nxhr.send();\n</script></body>"
    },
    {
        "question": "Which lifecycle property of XMLHttpRequest tells you the request is done?",
        "options": [
            "Both onload and readyState === 4",
            "onload",
            "readyState === 4",
            "onready"
        ],
        "correctIndex": 0,
        "justification": "readyState goes 0→1→2→3→4. State 4 (DONE) fires after responseText is available. onload fires at the same time. Use onload for clarity, or check xhr.readyState === 4 in onreadystatechange.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open(\"GET\", \"https://jsonplaceholder.typicode.com/posts/1\");\nxhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) {\n    document.getElementById(\"o\").textContent = \"DONE state, status \" + xhr.status + \"\\n\" + xhr.responseText.slice(0, 100);\n  }\n};\nxhr.send();\n</script></body>"
    },
    {
        "question": "If you know jQuery's $.getJSON, what is the native equivalent?",
        "options": [
            "window.getJSON(url)",
            "JSON.get(url)",
            "There is no native equivalent.",
            "fetch(url).then(r => r.json())"
        ],
        "correctIndex": 3,
        "justification": "$.getJSON(url) fetches and parses JSON in one call. The fetch equivalent: fetch(url).then(r => r.json()). The jQuery version wraps XMLHttpRequest; fetch is the modern standard.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\n// jQuery style (conceptual): $.getJSON(url).done(data => ...)\n// Native fetch:\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\")\n  .then(r => r.json())\n  .then(data => { document.getElementById(\"o\").textContent = data.title; });\n</script></body>"
    },
    {
        "question": "How do you send a POST via XMLHttpRequest (the way $.ajax did)?",
        "options": [
            "xhr.body = obj",
            "xhr.post(obj)",
            "xhr.send(JSON.stringify(obj)) with Content-Type header set",
            "xhr.send(obj)"
        ],
        "correctIndex": 2,
        "justification": "XHR: open('POST', url), setRequestHeader('Content-Type', 'application/json'), send(JSON.stringify(obj)). This mirrors jQuery's $.ajax({type:'POST', contentType:'application/json', data: JSON.stringify(obj)}).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open(\"POST\", \"https://jsonplaceholder.typicode.com/posts\");\nxhr.setRequestHeader(\"Content-Type\", \"application/json\");\nxhr.onload = () => {\n  document.getElementById(\"o\").textContent = \"Status: \" + xhr.status + \"\\n\" + xhr.responseText;\n};\nxhr.send(JSON.stringify({ title: \"hi\", body: \"XHR POST\", userId: 1 }));\n</script></body>"
    },
    {
        "question": "What does setTimeout(fn, 0) do?",
        "options": [
            "Cancels fn.",
            "Runs fn immediately and synchronously.",
            "Runs fn on another thread.",
            "Queues fn to run after the current call stack finishes (in the macrotask queue)."
        ],
        "correctIndex": 3,
        "justification": "setTimeout(fn, 0) does NOT run immediately — it schedules fn as a macrotask. It runs after the current synchronous code and after all pending microtasks (promises).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst log = s => document.getElementById(\"o\").textContent += s + \"\\n\";\nlog(\"1\");\nsetTimeout(() => log(\"2 (setTimeout)\"), 0);\nPromise.resolve().then(() => log(\"3 (microtask)\"));\nlog(\"4\");\n</script></body>"
    },
    {
        "question": "Which runs first: promise .then() callbacks or setTimeout callbacks?",
        "options": [
            "Order is random.",
            "Promise .then() callbacks (microtasks run before macrotasks).",
            "They run simultaneously.",
            "setTimeout callbacks"
        ],
        "correctIndex": 1,
        "justification": "Microtasks (Promise.then, queueMicrotask, await) run before macrotasks (setTimeout, setInterval, I/O). This is why promises resolve 'before' a zero-delay timeout.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst log = s => document.getElementById(\"o\").textContent += s + \"\\n\";\nsetTimeout(() => log(\"macrotask: setTimeout\"), 0);\nPromise.resolve().then(() => log(\"microtask: then()\"));\n</script></body>"
    },
    {
        "question": "How do you stop a setInterval?",
        "options": [
            "clearTimeout(id)",
            "interval.stop()",
            "return false",
            "clearInterval(id)"
        ],
        "correctIndex": 3,
        "justification": "setInterval returns an id. Pass it to clearInterval(id) to stop. Same pattern for setTimeout — clearTimeout(id). In browsers, the id is a number; in Node.js it is a Timeout object.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p id=\"o\">0</p><script>\nlet n = 0;\nconst id = setInterval(() => {\n  n++;\n  document.getElementById(\"o\").textContent = n;\n  if (n >= 5) { clearInterval(id); document.getElementById(\"o\").textContent += \" — stopped\"; }\n}, 300);\n</script></body>"
    },
    {
        "question": "What is the difference between querySelector and getElementById?",
        "options": [
            "getElementById accepts CSS.",
            "querySelector accepts any CSS selector and returns the first match; getElementById only accepts an id and is slightly faster.",
            "They are identical.",
            "querySelector returns all matches."
        ],
        "correctIndex": 1,
        "justification": "querySelector('.cls > p') is more flexible. getElementById('id') is limited to ids but is faster. For all matches, use querySelectorAll — it returns a static NodeList.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p class=\"item\">A</p><p class=\"item\">B</p><div id=\"target\"></div><script>\nconst q = document.querySelector(\".item\");\nconst g = document.getElementById(\"target\");\ndocument.body.insertAdjacentHTML(\"beforeend\", \"<p>querySelector('.item'): \" + q.textContent + \"</p><p>getElementById: \" + g.tagName + \"</p>\");\n</script></body>"
    },
    {
        "question": "What is the difference between a NodeList and an HTMLCollection?",
        "options": [
            "Both are static.",
            "Both are live.",
            "They are identical.",
            "querySelectorAll returns a static NodeList; getElementsByClassName returns a live HTMLCollection."
        ],
        "correctIndex": 3,
        "justification": "A NodeList from querySelectorAll is a snapshot — it does not update when the DOM changes. HTMLCollection from getElementsBy* is live — it updates in real time.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>1</li></ul><script>\nconst live = document.getElementsByTagName(\"li\");\nconst stat = document.querySelectorAll(\"li\");\ndocument.body.insertAdjacentHTML(\"beforeend\", \"<p>Before: live=\" + live.length + \", static=\" + stat.length + \"</p>\");\nconst li = document.createElement(\"li\"); li.textContent = \"2\";\ndocument.getElementById(\"list\").appendChild(li);\ndocument.body.insertAdjacentHTML(\"beforeend\", \"<p>After: live=\" + live.length + \", static=\" + stat.length + \"</p>\");\n</script></body>"
    },
    {
        "question": "How do you create a new element and add it to the page?",
        "options": [
            "new Element('p')",
            "document.add('p')",
            "document.new('<p>')",
            "document.createElement('p') then appendChild"
        ],
        "correctIndex": 3,
        "justification": "document.createElement(tag) builds a detached element. Set its properties (textContent, className), then append it via parent.appendChild(el) or parent.insertBefore(el, ref).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\"></div><script>\nconst p = document.createElement(\"p\");\np.textContent = \"Created dynamically!\";\np.style.color = \"teal\";\ndocument.getElementById(\"box\").appendChild(p);\n</script></body>"
    },
    {
        "question": "What does insertAdjacentHTML do?",
        "options": [
            "Nothing useful.",
            "Replaces innerHTML.",
            "Parses an HTML string and inserts the resulting nodes at a position: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'.",
            "Is deprecated."
        ],
        "correctIndex": 2,
        "justification": "insertAdjacentHTML is like innerHTML += but preserves existing listeners and is often faster — it parses the string and inserts sibling/child nodes at the specified position without re-rendering the whole subtree.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"border:1px solid #888;padding:10px;\">Original content</div><script>\ndocument.getElementById(\"box\").insertAdjacentHTML(\"beforeend\", \"<p style='color:coral;'>Inserted at end</p>\");\ndocument.getElementById(\"box\").insertAdjacentHTML(\"afterbegin\", \"<p style='color:teal;'>Inserted at start</p>\");\n</script></body>"
    },
    {
        "question": "What is the difference between textContent and innerHTML?",
        "options": [
            "They are identical.",
            "innerHTML is safer.",
            "textContent sets text safely (no HTML parsed); innerHTML parses HTML — which can lead to XSS if you pass user input.",
            "textContent is deprecated."
        ],
        "correctIndex": 2,
        "justification": "Use textContent for plain text — no HTML parsing, no XSS risk, faster. innerHTML parses HTML, so never use it with untrusted input. For user comments, product names, etc., always textContent.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"safe\"></div><div id=\"unsafe\"></div><script>\nconst input = \"<img src=x onerror=alert('XSS!')>hello\";\ndocument.getElementById(\"safe\").textContent = input;\ndocument.getElementById(\"unsafe\").innerHTML = input;\n</script></body>"
    },
    {
        "question": "How do you add, remove, and toggle CSS classes on an element?",
        "options": [
            "el.classList.add / .remove / .toggle",
            "el.css('class')",
            "el.class = 'name'",
            "el.classes.push('name')"
        ],
        "correctIndex": 0,
        "justification": "classList is a DOMTokenList with add(), remove(), toggle(), replace(), and contains(). toggle() flips a class on/off — perfect for showing/hiding elements or active states.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Toggle</button><div id=\"box\" style=\"width:100px;height:100px;background:teal;transition:all 0.3s;margin-top:10px;\"></div><script>\ndocument.getElementById(\"b\").onclick = () => {\n  document.getElementById(\"box\").classList.toggle(\"active\");\n};\nconst style = document.createElement(\"style\");\nstyle.textContent = \".active{background:coral !important;transform:rotate(45deg);}\";\ndocument.head.appendChild(style);\n</script></body>"
    },
    {
        "question": "How do you remove an element from the DOM?",
        "options": [
            "el.parentNode.delete()",
            "document.remove(el)",
            "el.remove()",
            "el.delete()"
        ],
        "correctIndex": 2,
        "justification": "Modern browsers support el.remove() — clean and simple. Older code used el.parentNode.removeChild(el). Both detach the node from the document.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>One</li><li id=\"target\">Two (will be removed)</li><li>Three</li></ul><script>\nsetTimeout(() => document.getElementById(\"target\").remove(), 500);\n</script></body>"
    },
    {
        "question": "Why prefer addEventListener over onclick?",
        "options": [
            "addEventListener is faster.",
            "onclick is deprecated.",
            "addEventListener allows multiple listeners for the same event and can be removed; onclick overwrites any previous handler.",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": "el.onclick = fn replaces any previous handler. addEventListener('click', fn) adds one — you can have several. To remove, save the reference and use removeEventListener('click', fn).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Click</button><p id=\"o\"></p><script>\nconst b = document.getElementById(\"b\");\nb.addEventListener(\"click\", () => { document.getElementById(\"o\").textContent += \"Listener A fired. \"; });\nb.addEventListener(\"click\", () => { document.getElementById(\"o\").textContent += \"Listener B fired. \"; });\n</script></body>"
    },
    {
        "question": "What is the difference between mouseenter and mouseover?",
        "options": [
            "mouseover is deprecated.",
            "mouseenter bubbles; mouseover does not.",
            "They are identical.",
            "mouseenter fires once when entering; mouseover fires every time the pointer crosses into a child element too."
        ],
        "correctIndex": 3,
        "justification": "mouseenter/mouseleave do NOT bubble and only fire on the element itself — cleaner for hover effects. mouseover/mouseout bubble and fire on children too, often causing flicker when used for hover styling.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"width:200px;height:100px;background:teal;color:#fff;display:flex;align-items:center;justify-content:center;transition:background 0.2s;\">Hover me<span style=\"margin-left:5px;background:rgba(255,255,255,0.3);padding:2px 6px;\">child</span></div><script>\nconst b = document.getElementById(\"box\");\nb.addEventListener(\"mouseenter\", () => { b.style.background = \"coral\"; });\nb.addEventListener(\"mouseleave\", () => { b.style.background = \"teal\"; });\n</script></body>"
    },
    {
        "question": "Which events detect touch interactions on mobile?",
        "options": [
            "touchstart, touchmove, touchend, touchcancel",
            "mousetouch",
            "click only",
            "tap, swipe"
        ],
        "correctIndex": 0,
        "justification": "The Touch Events API: touchstart, touchmove, touchend, touchcancel. Also pointer events (pointerdown/move/up) unify mouse + touch + pen in modern browsers. For simple taps, 'click' also works on mobile with a delay.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p>Tap the box (works on touch devices):</p><div id=\"box\" style=\"width:200px;height:100px;background:teal;color:#fff;display:flex;align-items:center;justify-content:center;\">Touch me</div><script>\nconst b = document.getElementById(\"box\");\nb.addEventListener(\"touchstart\", () => { b.style.background = \"coral\"; });\nb.addEventListener(\"touchend\", () => { b.style.background = \"teal\"; });\nb.addEventListener(\"click\", () => { b.textContent = \"Touched!\"; });\n</script></body>"
    },
    {
        "question": "Which event fires on every key press inside an input?",
        "options": [
            "input",
            "keypress (only)",
            "change",
            "submit"
        ],
        "correctIndex": 0,
        "justification": "The 'input' event fires on every change to the input value (typing, pasting, autofill) — best for live validation/search. 'change' fires only after blur. 'keydown'/'keyup' give you the key but not always the resulting value.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"t\" placeholder=\"Type here...\" style=\"padding:6px;width:200px;\"><p id=\"o\"></p><script>\ndocument.getElementById(\"t\").addEventListener(\"input\", (e) => {\n  document.getElementById(\"o\").textContent = \"Value: \" + e.target.value;\n});\n</script></body>"
    },
    {
        "question": "What does event.preventDefault() do?",
        "options": [
            "Removes the listener.",
            "Prevents the browser's default action (form submit, link navigation, checkbox toggle).",
            "Stops bubbling.",
            "Cancels the current promise."
        ],
        "correctIndex": 1,
        "justification": "preventDefault stops the browser's built-in behavior — useful to prevent form submission for client-side handling, or to prevent an <a> from navigating. It does NOT stop event bubbling; use stopPropagation for that.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><form id=\"f\"><input required placeholder=\"type and submit\"><button>Submit</button></form><p id=\"o\"></p><script>\ndocument.getElementById(\"f\").addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  document.getElementById(\"o\").textContent = \"Form intercepted — no page reload!\";\n});\n</script></body>"
    },
    {
        "question": "What does event.stopPropagation() do?",
        "options": [
            "Removes the element.",
            "Prevents the default action.",
            "Stops the event from bubbling to parent elements.",
            "Cancels the event entirely."
        ],
        "correctIndex": 2,
        "justification": "stopPropagation halts the event's bubbling/capturing journey — parent handlers will not fire. Use sparingly — it can break delegation and analytics. preventDefault handles the default action.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"outer\" style=\"background:#eee;padding:20px;\"><button id=\"inner\">Click me</button></div><p id=\"o\"></p><script>\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => { document.getElementById(\"o\").textContent += \"outer fired. \"; });\ndocument.getElementById(\"inner\").addEventListener(\"click\", (e) => { e.stopPropagation(); document.getElementById(\"o\").textContent += \"inner fired (stopped). \"; });\n</script></body>"
    },
    {
        "question": "What is event delegation?",
        "options": [
            "Passing events to a server.",
            "Attaching one listener to a parent that handles events from many children via event.target.",
            "Using setTimeout for events.",
            "Removing all event listeners."
        ],
        "correctIndex": 1,
        "justification": "Delegate events by listening on a parent. Child elements can be added/removed without touching listeners. Great for lists, tables, and dynamic content — the pattern jQuery's .on() popularized.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul><p id=\"o\"></p><script>\ndocument.getElementById(\"list\").addEventListener(\"click\", (e) => {\n  if (e.target.tagName === \"LI\") {\n    document.getElementById(\"o\").textContent = \"Clicked: \" + e.target.textContent;\n  }\n});\n</script></body>"
    },
    {
        "question": "What is the difference between event bubbling and capturing?",
        "options": [
            "Capturing goes from window down to the target; bubbling goes from target up to window. Bubbling is the default.",
            "Capturing is deprecated.",
            "They are identical.",
            "Bubbling only works on forms."
        ],
        "correctIndex": 0,
        "justification": "Capturing phase runs outermost-to-target; target phase runs on the element; bubbling phase runs target-to-outermost. Add `true` as the third argument of addEventListener to listen during capture. Most code uses bubbling (default).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"outer\" style=\"background:#eee;padding:20px;\"><button id=\"inner\">Click</button></div><p id=\"o\"></p><script>\nconst log = s => document.getElementById(\"o\").textContent += s + \" | \";\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => log(\"outer capture\"), true);\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => log(\"outer bubble\"));\ndocument.getElementById(\"inner\").addEventListener(\"click\", () => log(\"inner target\"));\n</script></body>"
    },
    {
        "question": "What does alert() do?",
        "options": [
            "Logs to the console.",
            "Shows a blocking browser dialog with a message and an OK button.",
            "Returns a boolean.",
            "Sends data to a server."
        ],
        "correctIndex": 1,
        "justification": "alert() pauses script execution and shows a modal dialog. It returns undefined. For non-blocking UI, use a custom modal — alerts block and annoy users, so use sparingly.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button onclick=\"alert('Hello from DeepSeek!')\">Show Alert</button></body>"
    },
    {
        "question": "What does confirm() return?",
        "options": [
            "A string.",
            "undefined",
            "true if the user clicks OK, false if Cancel.",
            "A promise."
        ],
        "correctIndex": 2,
        "justification": "confirm(message) is a blocking dialog with OK/Cancel. Returns true for OK, false for Cancel. Useful for destructive action confirmation — but consider a custom modal for styling.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Delete item</button><p id=\"o\"></p><script>\ndocument.getElementById(\"b\").onclick = () => {\n  const ok = confirm(\"Really delete this item?\");\n  document.getElementById(\"o\").textContent = ok ? \"Deleted (user chose OK)\" : \"Cancelled\";\n};\n</script></body>"
    },
    {
        "question": "What does prompt() return?",
        "options": [
            "A boolean.",
            "The entered string, or null if cancelled.",
            "An object.",
            "undefined always."
        ],
        "correctIndex": 1,
        "justification": "prompt(message, default) returns the user's input string — or null if the user clicked Cancel. It always returns a string, so convert with Number()/parseInt() when needed.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Enter your name</button><p id=\"o\"></p><script>\ndocument.getElementById(\"b\").onclick = () => {\n  const name = prompt(\"Your name?\", \"Anonymous\");\n  document.getElementById(\"o\").textContent = name ? \"Hello, \" + name + \"!\" : \"You cancelled.\";\n};\n</script></body>"
    },
    {
        "question": "What is the difference between console.log, console.warn, and console.error?",
        "options": [
            "error stops execution.",
            "console.log is general output; warn shows yellow with warning icon; error shows red with error stack — all useful for debugging.",
            "They are identical.",
            "Only console.log works."
        ],
        "correctIndex": 1,
        "justification": "console.log/warn/error all output to DevTools with different styling and filtering. console.error also prints a stack trace. console.table renders arrays/objects as a table — great for debugging lists.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p>Open DevTools Console (F12) and click:</p><button id=\"b\">Log everything</button><script>\ndocument.getElementById(\"b\").onclick = () => {\n  console.log(\"log: hello\");\n  console.warn(\"warn: careful\");\n  console.error(\"error: something failed\");\n  console.table([{name:\"A\",score:10},{name:\"B\",score:20}]);\n};\n</script></body>"
    },
    {
        "question": "What is the difference between localStorage and sessionStorage?",
        "options": [
            "localStorage only stores numbers.",
            "They are identical.",
            "localStorage persists until explicitly cleared; sessionStorage is cleared when the tab closes.",
            "sessionStorage persists longer."
        ],
        "correctIndex": 2,
        "justification": "Both store strings up to ~5MB per origin. localStorage outlives tabs and browser restarts; sessionStorage lives for the tab's lifetime. Both are synchronous — for large data use IndexedDB.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"s\">Save</button><button id=\"l\">Load</button><button id=\"c\">Clear</button><pre id=\"o\"></pre><script>\ndocument.getElementById(\"s\").onclick = () => { localStorage.setItem(\"name\",\"DeepSeek\"); sessionStorage.setItem(\"temp\",\"session-only\"); document.getElementById(\"o\").textContent = \"Saved both.\"; };\ndocument.getElementById(\"l\").onclick = () => { document.getElementById(\"o\").textContent = \"localStorage: \" + localStorage.getItem(\"name\") + \"\\nsessionStorage: \" + sessionStorage.getItem(\"temp\"); };\ndocument.getElementById(\"c\").onclick = () => { localStorage.clear(); sessionStorage.clear(); document.getElementById(\"o\").textContent = \"Cleared.\"; };\n</script></body>"
    },
    {
        "question": "How do you redirect the browser to another page?",
        "options": [
            "window.go(url)",
            "window.redirect(url)",
            "window.location.href = url (or location.assign(url))",
            "document.navigate(url)"
        ],
        "correctIndex": 2,
        "justification": "Setting window.location.href = 'url' navigates (adds history entry). location.replace(url) navigates without history. location.reload() reloads the current page.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Go to example.com</button><script>\ndocument.getElementById(\"b\").onclick = () => { window.location.href = \"https://example.com\"; };\n</script></body>"
    },
    {
        "question": "What is the difference between a default export and a named export?",
        "options": [
            "Named exports are one per module.",
            "They are identical.",
            "Default export is one per module (import x from './m'); named exports are many (import {a, b} from './m').",
            "Default exports cannot be imported."
        ],
        "correctIndex": 2,
        "justification": "Default export: export default function() {} — imported without braces, one per module. Named export: export const a = 1 — imported with braces, many per module. You can mix both in one file.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre>// math.js\nexport default function add(a,b){ return a+b; }\nexport const PI = 3.14;\nexport const sub = (a,b) => a-b;\n\n// app.js\nimport add, { PI, sub } from \"./math.js\";\n\nconsole.log(add(1,2), PI, sub(5,3));</pre><p>Modules need type=\"module\" in the script tag.</p></body>"
    },
    {
        "question": "What is the purpose of the finally block?",
        "options": [
            "Always runs, whether try succeeds or throws.",
            "Runs only if try succeeds.",
            "Runs only if try fails.",
            "Is optional and unused."
        ],
        "correctIndex": 0,
        "justification": "finally runs unconditionally — after try (whether or not catch ran). Perfect for cleanup: closing streams, stopping spinners, releasing resources.",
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
        "justification": "throw new Error('msg') creates an Error object with a message and stack trace. throw alone can throw anything (strings, numbers), but throwing Error objects is best practice — they carry stack traces.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Throw</button><p id=\"o\"></p><script>\ndocument.getElementById(\"b\").onclick = () => {\n  try {\n    throw new Error(\"Custom error message\");\n  } catch (e) {\n    document.getElementById(\"o\").textContent = \"Caught: \" + e.name + \" — \" + e.message;\n  }\n};\n</script></body>"
    },
    {
        "question": "What does the optional chaining operator ?. do?",
        "options": [
            "Is a syntax error.",
            "Returns undefined if the object/chain is null/undefined instead of throwing.",
            "Throws if the object is null.",
            "Skips the line."
        ],
        "correctIndex": 1,
        "justification": "user?.profile?.name safely accesses deeply nested properties. If any link is null/undefined, the entire expression short-circuits to undefined. Combine with ?? for a default: user?.name ?? 'Anonymous'.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst user = null;\nconst name = user?.profile?.name ?? \"Guest\";\ndocument.body.textContent = \"Name: \" + name + \" (no TypeError)\";\n</script></body>"
    },
    {
        "question": "What is the difference between || and ?? for defaults?",
        "options": [
            "They are identical.",
            "|| falls back on ANY falsy value (0, '', false); ?? only on null or undefined.",
            "|| only works on strings.",
            "?? is deprecated."
        ],
        "correctIndex": 1,
        "justification": "value ?? default uses default only if value is null or undefined. value || default also uses default for 0, '', false, NaN — often a bug when 0 is a valid value.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst a = 0;\ndocument.body.innerHTML = \"0 || 5 = \" + (a || 5) + \"<br>0 ?? 5 = \" + (a ?? 5);\n</script></body>"
    },
    {
        "question": "What does the spread operator ... do?",
        "options": [
            "Expands an iterable (array, string, object) into individual elements or properties.",
            "Only works with strings.",
            "Is deprecated.",
            "Comments out code."
        ],
        "correctIndex": 0,
        "justification": "...arr in a function call spreads as arguments; in an array literal [...a, ...b] concatenates; in an object {...a, ...b} merges shallowly. Great for immutable updates.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst a = [1,2,3], b = [4,5];\nconst merged = [...a, ...b];\nconst obj = {x:1, ...{y:2}};\ndocument.body.innerHTML = \"Array: \" + JSON.stringify(merged) + \"<br>Object: \" + JSON.stringify(obj);\n</script></body>"
    },
    {
        "question": "What are rest parameters ...args?",
        "options": [
            "Only accept objects.",
            "Collect all remaining function arguments into an array.",
            "Are deprecated.",
            "Same as spread."
        ],
        "correctIndex": 1,
        "justification": "function f(a, ...rest) — rest is an array of all remaining arguments. Unlike arguments, it is a real array (map/filter work) and only collects unnamed args.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nfunction sum(...nums){ return nums.reduce((a,b)=>a+b, 0); }\ndocument.body.innerHTML = \"sum(1,2,3,4,5) = \" + sum(1,2,3,4,5);\n</script></body>"
    },
    {
        "question": "What is a Set in JavaScript?",
        "options": [
            "A collection of unique values.",
            "A type of Promise.",
            "A DOM method.",
            "A CSS selector."
        ],
        "correctIndex": 0,
        "justification": "new Set([1,2,2,3]) automatically removes duplicates → {1,2,3}. Has .add(), .has(), .delete(), .size. Very useful for deduping arrays: [...new Set(arr)].",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst nums = [1,2,2,3,3,3,4];\nconst unique = [...new Set(nums)];\ndocument.body.innerHTML = \"Original: \" + JSON.stringify(nums) + \"<br>Unique: \" + JSON.stringify(unique);\n</script></body>"
    },
    {
        "question": "What is a Map in JavaScript?",
        "options": [
            "A CSS function.",
            "Same as an Array.",
            "A geographic element.",
            "A key/value collection where keys can be any type (not just strings)."
        ],
        "correctIndex": 3,
        "justification": "Map allows any key type — including objects and functions. Has .get/.set/.has/.delete/.size. Iteration is insertion-ordered. Object keys are always coerced to strings; Map does not coerce.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><script>\nconst m = new Map();\nconst keyObj = {};\nm.set(keyObj, \"value for object key\");\nm.set(\"name\", \"DeepSeek\");\ndocument.body.innerHTML = \"Map size: \" + m.size + \"<br>m.get('name'): \" + m.get(\"name\") + \"<br>object-key value: \" + m.get(keyObj);\n</script></body>"
    },
    {
        "question": "What is debounce?",
        "options": [
            "Ignore calls within a time window.",
            "Delay execution until input stops for a given time.",
            "Deletes events.",
            "Runs faster."
        ],
        "correctIndex": 1,
        "justification": "Debounce delays the function until calls stop for N ms — perfect for search-as-you-type, resize, or form validation. Throttle, by contrast, runs at most once per N ms regardless.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"t\" placeholder=\"Type fast — only fires after you stop\" style=\"padding:6px;width:300px;\"><p id=\"o\">Count: 0</p><script>\nlet timer, count = 0;\nfunction debounce(fn, ms){ return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }; }\nconst handle = debounce((v) => { count++; document.getElementById(\"o\").textContent = \"Fired \" + count + \" times. Value: \" + v; }, 500);\ndocument.getElementById(\"t\").addEventListener(\"input\", e => handle(e.target.value));\n</script></body>"
    },
    {
        "question": "What is throttle?",
        "options": [
            "Same as debounce.",
            "Delay forever.",
            "Stop events entirely.",
            "Run at most once per N milliseconds, even if the event fires faster."
        ],
        "correctIndex": 3,
        "justification": "Throttle guarantees a maximum call rate. Debounce waits for silence; throttle fires at intervals. Use throttle for scroll/touch/mousemove handlers that must stay responsive but not overwhelm the CPU.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p id=\"o\">Scroll. Throttled handler:</p><div style=\"height:2000px;\"></div><script>\nlet last = 0, n = 0;\nfunction throttle(fn, ms){ return (...a) => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...a); } }; }\nwindow.addEventListener(\"scroll\", throttle(() => { n++; document.getElementById(\"o\").textContent = \"Throttled calls: \" + n; }, 200));\n</script></body>"
    },
    {
        "question": "What does the Promise constructor receive?",
        "options": [
            "A URL.",
            "An executor function (resolve, reject) that runs immediately.",
            "Nothing.",
            "A JSON string."
        ],
        "correctIndex": 1,
        "justification": "new Promise((resolve, reject) => { ... }) — the executor runs synchronously. Call resolve(value) or reject(error) to settle the promise. Promises can only settle once.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst wait = (ms) => new Promise(res => setTimeout(() => res(\"done after \" + ms + \"ms\"), ms));\nwait(400).then(v => { document.getElementById(\"o\").textContent = v; });\n</script></body>"
    },
    {
        "question": "What is the difference between callbacks, Promises, and async/await?",
        "options": [
            "Callbacks nest (callback hell); Promises chain with .then; async/await is syntactic sugar over Promises that reads like sync code.",
            "Promises are deprecated.",
            "async/await replaces Promises.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "Three eras: callbacks (2000s), Promises (ES6), async/await (ES2017). async/await does not replace Promises — it uses them under the hood. It just makes chained async flows easier to read.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\n(async () => {\n  const a = await wait(200, \"A\");\n  const b = await wait(200, \"B\");\n  const c = await wait(200, \"C\");\n  document.getElementById(\"o\").textContent = \"Result: \" + a + b + c;\n})();\n</script></body>"
    }
];
