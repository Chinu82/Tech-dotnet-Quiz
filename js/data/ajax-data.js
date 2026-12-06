var quizData = [

    /* ============ AJAX FUNDAMENTALS ============ */
    {
        question: "What does AJAX stand for?",
        options: ["A JavaScript And XML", "Asynchronous JavaScript And XML", "Automated JavaScript Application Exchange", "Async JSON And XHR"],
        correctIndex: 1,
        justification: "AJAX = Asynchronous JavaScript And XML. It is the pattern of exchanging data with a server without reloading the page. Despite 'XML' in the name, JSON has become the dominant format.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Loading...</pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").textContent="AJAX success!\\nTitle: "+d.title;});\n<\/script></body>`
    },
    {
        question: "What is the main advantage of AJAX over traditional form submission?",
        options: ["It is faster to code.", "It updates only part of the page without a full reload.", "It works offline.", "It doesn't need a server."],
        correctIndex: 1,
        justification: "Traditional submits reload the whole page. AJAX fetches data behind the scenes and updates just the part that changed — faster, smoother UX, preserves scroll and form state.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><button id="b">Load data (no reload!)</button><div id="o" style="margin-top:10px;"></div><script>\ndocument.getElementById("b").onclick = () => {\n  document.getElementById("o").textContent = "Loading...";\n  fetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").innerHTML="<b>"+d.title+"</b><p>"+d.body+"</p>";});\n};\n<\/script></body>`
    },
    {
        question: "Which is NOT a valid way to make an AJAX request in the browser?",
        options: ["XMLHttpRequest", "fetch()", "axios", "document.ajax()"],
        correctIndex: 3,
        justification: "XMLHttpRequest is the original browser API. fetch() is the modern standard. axios is a popular library built on XHR. document.ajax() does not exist — that was a fake option.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><p>Open console (F12) and see 3 real ways:</p><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "1. XMLHttpRequest — original (2000s)\\n2. fetch() — modern standard\\n3. axios — library built on XHR\\n\\nAll three end up making HTTP requests.";\n<\/script></body>`
    },
    {
        question: "What is the same-origin policy?",
        options: ["All requests must be on the same server.", "A browser rule that blocks scripts from reading responses from a different origin (protocol + host + port).", "A CSS rule.", "An HTTP method."],
        correctIndex: 1,
        justification: "Same-origin = same protocol + host + port. Scripts can only read responses from the same origin unless the server explicitly allows cross-origin (CORS). This stops evil.com from reading your bank's data.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst same = (a,b) => { const x=new URL(a), y=new URL(b); return x.protocol===y.protocol && x.host===y.host; };\ndocument.getElementById("o").textContent =\n  "example.com vs example.com/page &rarr; " + same("https://example.com","https://example.com/page") + "\\n" +\n  "example.com vs api.example.com &rarr; " + same("https://example.com","https://api.example.com") + "\\n" +\n  "http vs https &rarr; " + same("http://example.com","https://example.com");\n<\/script></body>`
    },

    /* ============ HTTP METHODS & STATUS ============ */
    {
        question: "Which HTTP method is used to retrieve data without modifying anything?",
        options: ["POST", "GET", "PUT", "DELETE"],
        correctIndex: 1,
        justification: "GET is safe and idempotent — it retrieves data without side effects. GET requests can be cached, bookmarked, and repeated without consequence.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Loading...</pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").textContent="GET returned:\\n"+JSON.stringify(d,null,2);});\n<\/script></body>`
    },
    {
        question: "What is the difference between PUT and PATCH?",
        options: ["They are identical.", "PUT replaces the entire resource; PATCH updates only specified fields.", "PATCH is deprecated.", "PUT only works for files."],
        correctIndex: 1,
        justification: "PUT replaces the entire resource — if you omit a field, it is cleared. PATCH sends only the fields you want to change. PATCH is more common in APIs for partial updates.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Sending PATCH...</pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1",{\n  method:"PATCH",\n  headers:{"Content-Type":"application/json"},\n  body:JSON.stringify({title:"Only title updated"})\n}).then(r=>r.json()).then(d=>{document.getElementById("o").textContent="PATCH result:\\n"+JSON.stringify(d,null,2);});\n<\/script></body>`
    },
    {
        question: "What does HTTP 200 mean?",
        options: ["Not Found", "Internal Server Error", "OK — request succeeded.", "Moved Permanently"],
        correctIndex: 2,
        justification: "2xx = success. 200 OK is the most common. 201 = created, 204 = no content. 3xx = redirects, 4xx = client error, 5xx = server error.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst codes={200:"OK — success",201:"Created",301:"Moved Permanently",304:"Not Modified (cached)",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",500:"Internal Server Error",503:"Service Unavailable"};\ndocument.getElementById("o").textContent = Object.entries(codes).map(([k,v])=>k+" = "+v).join("\\n");\n<\/script></body>`
    },
    {
        question: "Which status code means 'the request succeeded but there is no content to return'?",
        options: ["200", "201", "204", "404"],
        correctIndex: 2,
        justification: "204 No Content is used for successful requests that don't need a body — common for DELETE and PATCH operations where nothing needs to be returned.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1",{method:"DELETE"}).then(r=>{document.getElementById("o").textContent="Status: "+r.status+"\\nBody length: "+(r.status===204?"0 (204 No Content)":"unknown");});\n<\/script></body>`
    },
    {
        question: "What does HTTP 401 mean, and how does it differ from 403?",
        options: ["They are identical.", "401 = unauthenticated (not logged in); 403 = authenticated but not authorized (no permission).", "401 = not found; 403 = forbidden.", "401 is deprecated."],
        correctIndex: 1,
        justification: "401 Unauthorized means you need to authenticate (missing or invalid credentials). 403 Forbidden means your identity is known but you lack permission. 401 → 'log in'; 403 → 'you don't have access.'",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>{document.getElementById("o").textContent="Real API returned: "+r.status+"\\n\\n401 = not logged in (add credentials)\\n403 = logged in, but no permission\\n404 = resource doesn't exist\\n500 = server crashed";});\n<\/script></body>`
    },
    {
        question: "What does HTTP 429 mean?",
        options: ["Not Found", "Too Many Requests — rate limit hit. Retry after the Retry-After header time.", "Server crashed", "Unauthorized"],
        correctIndex: 1,
        justification: "429 Too Many Requests means you hit the API's rate limit. Check the Retry-After header for how many seconds to wait. Implement exponential backoff before retrying.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n// Simulate: many APIs return 429 + Retry-After\ndocument.getElementById("o").textContent = "429 Too Many Requests means:\\n• You made too many calls in a window\\n• Check response.headers.get('Retry-After')\\n• Wait that many seconds, then retry\\n• Use exponential backoff:\\n  1s, 2s, 4s, 8s, ...";\n<\/script></body>`
    },

    /* ============ XMLHTTPREQUEST ============ */
    {
        question: "What are the five readyState values of XMLHttpRequest?",
        options: ["start, load, done", "0=UNSENT, 1=OPENED, 2=HEADERS_RECEIVED, 3=LOADING, 4=DONE", "1,2,3,4,5", "pending, loading, done, error, cancelled"],
        correctIndex: 1,
        justification: "0 (UNSENT), 1 (OPENED), 2 (HEADERS_RECEIVED), 3 (LOADING), 4 (DONE). The response is fully available at 4. Most code listens to onload which fires at readyState 4.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open("GET","https://jsonplaceholder.typicode.com/posts/1");\nxhr.onreadystatechange = () => {\n  document.getElementById("o").textContent += "readyState = " + xhr.readyState + "\\n";\n  if (xhr.readyState === 4 && xhr.status === 200) {\n    document.getElementById("o").textContent += "\\nDONE — status " + xhr.status + "\\nTitle: " + JSON.parse(xhr.responseText).title;\n  }\n};\nxhr.send();\n<\/script></body>`
    },
    {
        question: "How do you set a custom header on an XMLHttpRequest?",
        options: ["xhr.setHeader('X-Token','abc')", "xhr.setRequestHeader('X-Token','abc')", "xhr.headers.push('X-Token','abc')", "xhr.addHeader('X-Token','abc')"],
        correctIndex: 1,
        justification: "xhr.setRequestHeader(name, value) sets a request header. Must be called after open() but before send(). Some headers (like Content-Type) are restricted by the browser for security.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open("GET","https://jsonplaceholder.typicode.com/posts/1");\nxhr.setRequestHeader("X-Custom-Header","deepseek");\nxhr.onload = () => { document.getElementById("o").textContent = "Status: " + xhr.status + "\\nSent X-Custom-Header: deepseek"; };\nxhr.send();\n<\/script></body>`
    },
    {
        question: "How do you send JSON data via XMLHttpRequest?",
        options: ["xhr.send(obj)", "xhr.send(JSON.stringify(obj)) with Content-Type header set", "xhr.post(obj)", "xhr.body = obj"],
        correctIndex: 1,
        justification: "XHR sends strings, not objects. Set Content-Type: application/json and call send(JSON.stringify(obj)). This is exactly what jQuery's $.ajax({data: JSON.stringify(obj)}) does internally.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open("POST","https://jsonplaceholder.typicode.com/posts");\nxhr.setRequestHeader("Content-Type","application/json");\nxhr.onload = () => { document.getElementById("o").textContent = "Status: " + xhr.status + "\\n" + xhr.responseText; };\nxhr.send(JSON.stringify({title:"XHR JSON POST",body:"hi",userId:1}));\n<\/script></body>`
    },
    {
        question: "How do you abort an XMLHttpRequest?",
        options: ["xhr.stop()", "xhr.abort()", "xhr.cancel()", "xhr.kill()"],
        correctIndex: 1,
        justification: "xhr.abort() cancels the request. The onabort handler fires. For fetch, use AbortController. Both patterns are essential for preventing race conditions and cleaning up when a user navigates away.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><button id="s">Start</button> <button id="c">Abort</button><pre id="o"></pre><script>\nlet xhr;\ndocument.getElementById("s").onclick = () => {\n  xhr = new XMLHttpRequest();\n  xhr.open("GET","https://jsonplaceholder.typicode.com/posts");\n  xhr.onload = () => { document.getElementById("o").textContent = "Loaded: " + JSON.parse(xhr.responseText).length + " posts"; };\n  xhr.onabort = () => { document.getElementById("o").textContent = "Aborted!"; };\n  xhr.send();\n  document.getElementById("o").textContent = "Loading...";\n};\ndocument.getElementById("c").onclick = () => xhr && xhr.abort();\n<\/script></body>`
    },
    {
        question: "How do you set a timeout on an XMLHttpRequest?",
        options: ["xhr.timeout = 5000 and xhr.ontimeout handler", "xhr.setTimeout(5000)", "xhr.wait(5000)", "Timeouts are automatic."],
        correctIndex: 0,
        justification: "xhr.timeout = ms (milliseconds) and xhr.ontimeout = handler. If the request takes longer, it is automatically aborted. fetch does not have built-in timeout — use AbortController + setTimeout.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst xhr = new XMLHttpRequest();\nxhr.open("GET","https://jsonplaceholder.typicode.com/posts");\nxhr.timeout = 100; // 100ms — likely too short\nxhr.ontimeout = () => { document.getElementById("o").textContent = "Timed out after 100ms"; };\nxhr.onload = () => { document.getElementById("o").textContent = "Loaded in time"; };\nxhr.send();\n<\/script></body>`
    },

    /* ============ FETCH API BASICS ============ */
    {
        question: "What does fetch() return?",
        options: ["The response JSON directly.", "A Promise that resolves to a Response object.", "A string.", "XMLHttpRequest instance."],
        correctIndex: 1,
        justification: "fetch() returns Promise<Response>. The Response represents the whole HTTP response (status, headers, body stream). Use .json(), .text(), or .blob() to read the body — each returns another Promise.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(res=>{document.getElementById("o").textContent="Response type: "+res.constructor.name+"\\nStatus: "+res.status+"\\nOK: "+res.ok+"\\nContent-Type: "+res.headers.get("Content-Type");});\n<\/script></body>`
    },
    {
        question: "Why is response.json() asynchronous?",
        options: ["It's a bug.", "The response body is a stream — it must be read asynchronously before parsing.", "It fetches data again.", "It only works with .json files."],
        correctIndex: 1,
        justification: "The body is a ReadableStream — the data arrives in chunks. .json(), .text(), and .blob() all return Promises because they read the stream. This is why you must await them.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n(async()=>{\n  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");\n  const text = await res.text();\n  document.getElementById("o").textContent = "First 200 chars of raw body:\\n" + text.slice(0,200);\n})();\n<\/script></body>`
    },
    {
        question: "Does fetch() reject when the server returns 404 or 500?",
        options: ["Yes, always.", "No — fetch only rejects on network failures. Check response.ok manually.", "Only for 500.", "Only for 404."],
        correctIndex: 1,
        justification: "This is a common bug! fetch resolves for ANY HTTP response — even 4xx and 5xx. Only network errors (offline, DNS, CORS) reject. Always check `if (!res.ok) throw new Error(...)`.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/nonexistent").then(res=>{\n  document.getElementById("o").textContent = "res.ok = " + res.ok + "\\nstatus = " + res.status + "\\n\\n(no rejection! must check res.ok)";\n  if (!res.ok) throw new Error("HTTP " + res.status);\n}).catch(e=>{document.getElementById("o").textContent += "\\n\\nCaught manually: " + e.message;});\n<\/script></body>`
    },
    {
        question: "How do you POST JSON with fetch()?",
        options: ["fetch(url, {method:'POST', body: obj})", "fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(obj)})", "fetch.post(url, obj)", "fetch(url, 'POST', obj)"],
        correctIndex: 1,
        justification: "The body must be a string (or FormData/Blob). For JSON, set method:'POST', Content-Type:'application/json', and body: JSON.stringify(obj). Fetch does not auto-serialize objects.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts",{\n  method:"POST",\n  headers:{"Content-Type":"application/json"},\n  body:JSON.stringify({title:"DeepSeek",body:"fetch POST works",userId:1})\n}).then(r=>r.json()).then(d=>{document.getElementById("o").textContent="Server responded:\\n"+JSON.stringify(d,null,2);});\n<\/script></body>`
    },
    {
        question: "How do you set custom headers in fetch?",
        options: ["fetch(url,{header:'value'})", "fetch(url,{headers:{'Authorization':'Bearer token'}})", "fetch(url).header('X','Y')", "Not possible."],
        correctIndex: 1,
        justification: "Pass headers as an object in the init parameter. You can also use the Headers class. Some headers (Host, Origin) are forbidden — the browser controls them.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1",{\n  headers:{"X-Custom":"deepseek","Accept":"application/json"}\n}).then(r=>r.json()).then(d=>{document.getElementById("o").textContent="Sent custom headers.\\nTitle: "+d.title;});\n<\/script></body>`
    },
    {
        question: "How do you read response headers from fetch?",
        options: ["response.header('name')", "response.headers.get('name')", "response.name", "response['headers']"],
        correctIndex: 1,
        justification: "response.headers is a Headers object. .get('name') returns the value or null. Note: only CORS-safelisted response headers are readable cross-origin unless the server sends Access-Control-Expose-Headers.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>{\n  document.getElementById("o").textContent = "Content-Type: " + r.headers.get("Content-Type") + "\\nCache-Control: " + (r.headers.get("Cache-Control") || "(not exposed)");\n});\n<\/script></body>`
    },

    /* ============ FETCH — ERRORS, ABORT, TIMEOUT ============ */
    {
        question: "How do you add a timeout to a fetch() call?",
        options: ["fetch(url,{timeout:5000})", "Use AbortController with setTimeout to call controller.abort().", "fetch has built-in timeout.", "Wrap in Promise.race with setTimeout"],
        correctIndex: 1,
        justification: "fetch has no timeout option. Create an AbortController, pass its signal to fetch, and schedule controller.abort() with setTimeout. The fetch promise rejects with AbortError.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst ctrl = new AbortController();\nconst timer = setTimeout(() => ctrl.abort(), 50);\nfetch("https://jsonplaceholder.typicode.com/posts",{signal:ctrl.signal}).then(r=>r.json()).then(d=>{clearTimeout(timer);document.getElementById("o").textContent="Loaded "+d.length+" posts";}).catch(e=>{document.getElementById("o").textContent="Cancelled by timeout: "+e.name;});\n<\/script></body>`
    },
    {
        question: "What error name does fetch throw when you call abort()?",
        options: ["CancelError", "AbortError", "TimeoutError", "NetworkError"],
        correctIndex: 1,
        justification: "The rejection is a DOMException with name 'AbortError'. Check e.name === 'AbortError' to distinguish intentional cancellation from real errors.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst ctrl = new AbortController();\nfetch("https://jsonplaceholder.typicode.com/posts",{signal:ctrl.signal}).catch(e=>{document.getElementById("o").textContent="Error name: "+e.name+"\\nMessage: "+e.message;});\nctrl.abort();\n<\/script></body>`
    },
    {
        question: "How do you retry a failed fetch with exponential backoff?",
        options: ["Call fetch in a loop.", "Wrap fetch in an async function with retry count, catching errors and waiting 2^n * base ms before retrying.", "Use fetch(url,{retry:3}).", "fetch auto-retries."],
        correctIndex: 1,
        justification: "fetch does not retry. Write a helper: loop N times, try fetch, on failure await new Promise(r => setTimeout(r, 2^attempt * 500)), then throw after all attempts fail. Add jitter to prevent thundering herd.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst wait = ms => new Promise(r => setTimeout(r, ms));\nasync function fetchRetry(url, attempts=3){\n  for (let i=0; i<attempts; i++){\n    try {\n      const r = await fetch(url);\n      if (!r.ok) throw new Error("HTTP " + r.status);\n      document.getElementById("o").textContent += "Attempt " + (i+1) + ": success\\n";\n      return await r.json();\n    } catch (e) {\n      document.getElementById("o").textContent += "Attempt " + (i+1) + ": failed (" + e.message + ")\\n";\n      if (i === attempts-1) throw e;\n      await wait(Math.pow(2, i) * 300);\n    }\n  }\n}\nfetchRetry("https://jsonplaceholder.typicode.com/posts/1", 3).then(d=>{document.getElementById("o").textContent += "\\nGot: " + d.title;}).catch(e=>{document.getElementById("o").textContent += "\\nFinal: " + e.message;});\n<\/script></body>`
    },
    {
        question: "What is a network error versus an HTTP error?",
        options: ["They are the same.", "Network error = no response (offline, DNS, CORS). HTTP error = response arrived but with 4xx/5xx status. fetch rejects only on network errors.", "HTTP errors reject fetch.", "Network errors are 500."],
        correctIndex: 1,
        justification: "Network errors reject the fetch promise. HTTP error statuses (4xx/5xx) resolve normally — you must check response.ok. Distinguish with try/catch (network) and if (!res.ok) (HTTP).",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/nonexistent").then(res=>{\n  document.getElementById("o").textContent = "HTTP error — resolved! status=" + res.status + ", ok=" + res.ok;\n  if (!res.ok) throw new Error("HTTP " + res.status);\n}).catch(e=>{document.getElementById("o").textContent += "\\nThrown manually: " + e.message;});\n<\/script></body>`
    },

    /* ============ CORS ============ */
    {
        question: "What is CORS?",
        options: ["A caching mechanism.", "Cross-Origin Resource Sharing — a browser mechanism that allows servers to authorize cross-origin requests via HTTP headers.", "A CSS framework.", "A type of cookie."],
        correctIndex: 1,
        justification: "CORS is enforced by the browser. When you fetch a different origin, the server must respond with Access-Control-Allow-Origin (and related) headers. Without them, the browser blocks reading the response.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Testing cross-origin fetch...</pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").textContent="SUCCESS — server sent Access-Control-Allow-Origin: *\\n\\nTitle: "+d.title;}).catch(e=>{document.getElementById("o").textContent="CORS blocked: "+e.message;});\n<\/script></body>`
    },
    {
        question: "Which header does the server send to allow cross-origin access?",
        options: ["X-Allowed", "Access-Control-Allow-Origin", "Allow-Cross-Domain", "Cors-Enabled"],
        correctIndex: 1,
        justification: "Access-Control-Allow-Origin: * (any origin) or a specific origin. Related headers: Access-Control-Allow-Methods, Access-Control-Allow-Headers, Access-Control-Allow-Credentials.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n// You can't read ACAO from cross-origin JS, but you CAN see the request succeeds:\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").textContent="Cross-origin fetch succeeded.\\nServer sent Access-Control-Allow-Origin: *\\n\\nTitle: " + d.title;});\n<\/script></body>`
    },
    {
        question: "What is a CORS preflight request?",
        options: ["An OPTIONS request the browser sends automatically before 'complex' cross-origin requests.", "A form submission.", "A cache check.", "A DNS lookup."],
        correctIndex: 0,
        justification: "Preflight is an OPTIONS request that asks the server if the real request is allowed. Triggered by: non-simple methods (PUT/PATCH/DELETE), custom headers, or Content-Type other than form/urlencoded/multipart/text-plain.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n// This triggers a preflight — custom X-Custom header + PATCH method\nfetch("https://jsonplaceholder.typicode.com/posts/1",{method:"PATCH",headers:{"Content-Type":"application/json","X-Custom":"demo"},body:JSON.stringify({title:"hi"})}).then(r=>r.json()).then(d=>{document.getElementById("o").textContent="Preflight succeeded, then PATCH ran.\\nResult: " + JSON.stringify(d).slice(0,100);}).catch(e=>{document.getElementById("o").textContent="Preflight failed: " + e.message;});\n<\/script></body>`
    },
    {
        question: "How do you send cookies with a cross-origin fetch?",
        options: ["Automatic.", "Pass credentials: 'include' and the server must respond with Access-Control-Allow-Credentials: true and a specific (non-*) origin.", "Cookies cannot be sent.", "Use document.cookie manually."],
        correctIndex: 1,
        justification: "By default, cross-origin fetch omits cookies. Add credentials: 'include' — but the server MUST send Access-Control-Allow-Credentials: true AND Access-Control-Allow-Origin with a specific origin (not *).",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n// Same-origin fetch sends cookies by default. Cross-origin needs credentials:'include'.\ndocument.getElementById("o").textContent = "Patterns:\\n\\nfetch(url, {credentials:'omit'})      // default — no cookies\\nfetch(url, {credentials:'same-origin'})  // cookies on same origin\\nfetch(url, {credentials:'include'})  // cookies on cross-origin too\\n\\nServer must reply:\\nAccess-Control-Allow-Credentials: true\\nAccess-Control-Allow-Origin: https://your-site.com  (NOT *)";\n<\/script></body>`
    },
    {
        question: "Why does Postman often succeed where fetch fails with a CORS error?",
        options: ["Postman is faster.", "Postman is not a browser and is not subject to CORS. The browser enforces CORS; Postman/curl do not.", "Postman proxies requests.", "Postman uses a different HTTP version."],
        correctIndex: 1,
        justification: "CORS is a BROWSER security feature. Postman, curl, and Node.js don't enforce it. If your fetch fails but Postman works, the server is not sending CORS headers — the API owner needs to fix it.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "Rule of thumb:\\n\\n• Postman works + fetch fails = server missing CORS headers\\n• Both fail = server down or wrong URL\\n• Both succeed = all good\\n\\nCORS is browser-only. It is not the server blocking you — it is YOUR browser.";\n<\/script></body>`
    },

    /* ============ FETCH + ASYNC/AWAIT ============ */
    {
        question: "What is the cleanest way to handle errors in async/await fetch?",
        options: ["Try/catch around awaited calls, plus check response.ok.", ".then().catch() only.", "Ignore errors.", "Use process.on('error')."],
        correctIndex: 0,
        justification: "try/catch handles network errors (rejections). But 4xx/5xx still need `if (!res.ok) throw new Error(...)` inside the try. Both layers are needed for robust error handling.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n(async()=>{\n  try {\n    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    const data = await res.json();\n    document.getElementById("o").textContent = "Success: " + data.title;\n  } catch (e) {\n    document.getElementById("o").textContent = "Error: " + e.message;\n  } finally {\n    document.getElementById("o").textContent += "\\nDone (always runs)";\n  }\n})();\n<\/script></body>`
    },
    {
        question: "How do you fetch multiple URLs in parallel and wait for all?",
        options: ["await sequentially in a loop.", "await Promise.all([fetch(a), fetch(b), fetch(c)]) — resolves when all succeed, rejects if any fails.", "Use setInterval.", "Not possible."],
        correctIndex: 1,
        justification: "Promise.all starts all requests simultaneously (much faster than sequential) and resolves with an array of results. If any one rejects, the whole Promise.all rejects. Use Promise.allSettled to get all results regardless.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Fetching 3 in parallel...</pre><script>\n(async()=>{\n  const t0 = performance.now();\n  const [a,b,c] = await Promise.all([\n    fetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()),\n    fetch("https://jsonplaceholder.typicode.com/posts/2").then(r=>r.json()),\n    fetch("https://jsonplaceholder.typicode.com/posts/3").then(r=>r.json())\n  ]);\n  const ms = Math.round(performance.now()-t0);\n  document.getElementById("o").textContent = "Parallel fetch done in " + ms + "ms\\n\\nTitles:\\n1. " + a.title + "\\n2. " + b.title + "\\n3. " + c.title;\n})();\n<\/script></body>`
    },
    {
        question: "How do you cancel an in-flight fetch()?",
        options: ["fetch(url,{cancel:true})", "Create an AbortController, pass its signal to fetch, call controller.abort().", "fetch.cancel()", "Not possible."],
        correctIndex: 1,
        justification: "AbortController is the modern way. const ctrl = new AbortController(); fetch(url, {signal: ctrl.signal}); ctrl.abort(). The fetch rejects with AbortError. Essential for cancel-on-navigate and cancel-previous-search.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><button id="s">Search</button> <button id="c">Cancel</button><pre id="o"></pre><script>\nlet ctrl;\ndocument.getElementById("s").onclick = async () => {\n  ctrl = new AbortController();\n  document.getElementById("o").textContent = "Searching...\\n";\n  try {\n    const r = await fetch("https://jsonplaceholder.typicode.com/posts",{signal:ctrl.signal});\n    const d = await r.json();\n    document.getElementById("o").textContent = "Loaded " + d.length + " posts";\n  } catch(e) { document.getElementById("o").textContent += "Cancelled: " + e.name; }\n};\ndocument.getElementById("c").onclick = () => ctrl && ctrl.abort();\n<\/script></body>`
    },

    /* ============ SENDING DATA ============ */
    {
        question: "How do you send form data via fetch?",
        options: ["Just pass the <form> element.", "Create a FormData from the form and pass it as the body — do NOT set Content-Type (browser handles boundary).", "Convert to JSON.", "Only via POST."],
        correctIndex: 1,
        justification: "new FormData(form) grabs all form fields. Pass it as body — the browser sets multipart/form-data with the correct boundary. Never set Content-Type manually when using FormData.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><form id="f"><input name="name" placeholder="Your name" value="DeepSeek"><input name="email" placeholder="Email" value="hi@example.com"></form><button id="b">Submit</button><pre id="o"></pre><script>\ndocument.getElementById("b").onclick = async () => {\n  const fd = new FormData(document.getElementById("f"));\n  // Show what would be sent\n  const entries = [...fd.entries()].map(([k,v]) => k + ": " + v);\n  document.getElementById("o").textContent = "FormData prepared:\\n" + entries.join("\\n") + "\\n\\n(In a real call: fetch(url, {method:'POST', body: fd}))";\n};\n<\/script></body>`
    },
    {
        question: "How do you send a file upload via fetch?",
        options: ["fetch(url,{body:file})", "Wrap the file in FormData and pass it as body: fetch(url,{method:'POST', body: formData})", "Encode as base64 always.", "Not possible."],
        correctIndex: 1,
        justification: "Files must go in FormData. formData.append('file', fileInput.files[0]). Then POST with body: formData. Do NOT set Content-Type — the browser adds the multipart boundary.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><input type="file" id="f"><button id="b">Upload</button><pre id="o"></pre><script>\ndocument.getElementById("b").onclick = () => {\n  const file = document.getElementById("f").files[0];\n  if (!file) { document.getElementById("o").textContent = "Choose a file first"; return; }\n  const fd = new FormData();\n  fd.append("file", file);\n  document.getElementById("o").textContent = "Ready to POST:\\n  FormData with file: " + file.name + " (" + file.size + " bytes)\\n\\nPattern:\\n  fetch(url, {method:'POST', body: fd})";\n};\n<\/script></body>`
    },
    {
        question: "How do you upload files with progress tracking?",
        options: ["fetch has a progress event.", "Use XMLHttpRequest — fetch does not expose upload progress in most browsers.", "Use FormData hooks.", "Not possible."],
        correctIndex: 1,
        justification: "fetch has no upload progress event (only download streaming). XHR has xhr.upload.onprogress. Many libraries (axios) fall back to XHR for this reason. It's a known fetch limitation.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Choose a file to simulate upload progress:</pre><input type="file" id="f"><script>\ndocument.getElementById("f").onchange = (e) => {\n  const file = e.target.files[0];\n  if (!file) return;\n  let p = 0;\n  const timer = setInterval(() => {\n    p += 10;\n    document.getElementById("o").textContent = "Uploading " + file.name + ": " + p + "%";\n    if (p >= 100) { clearInterval(timer); document.getElementById("o").textContent += "\\n\\nDone! (in real code, listen to xhr.upload.onprogress)"; }\n  }, 150);\n};\n<\/script></body>`
    },
    {
        question: "How do you add URL query parameters safely?",
        options: ["String concatenation manually.", "Use URLSearchParams or URL: const u = new URL(url); u.searchParams.set('q','x').", "Use encodeURIComponent only.", "Query params are automatic."],
        correctIndex: 1,
        justification: "URLSearchParams handles encoding properly. new URLSearchParams({q:'hi there', page:2}).toString() → 'q=hi+there&page=2'. Combine with URL to modify existing query strings safely.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst params = new URLSearchParams({q:"hello world", page:2, sort:"asc"});\nconst url = new URL("https://api.example.com/search");\nurl.search = params;\ndocument.getElementById("o").textContent = "URL: " + url.toString() + "\\n\\nEncoding handled automatically:\\n  spaces → +\\n  special chars → %xx";\n<\/script></body>`
    },

    /* ============ JQUERY BRIDGE ============ */
    {
        question: "How does jQuery's $.getJSON(url) map to native fetch?",
        options: ["$.getJSON === fetch", "fetch(url).then(r => r.json()) — jQuery auto-parses JSON, so must call .json() with fetch.", "Both return XHR objects.", "$.getJSON uses WebSocket."],
        correctIndex: 1,
        justification: "$.getJSON(url, cb) fetches and parses JSON in one call. Native equivalent: fetch(url).then(r => r.json()).then(cb). jQuery wraps XMLHttpRequest, not fetch, but the result is the same.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n// jQuery: $.getJSON(url).done(d => ...)\n// fetch:\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").textContent="fetch equivalent of $.getJSON:\\nTitle: " + d.title;});\n<\/script></body>`
    },
    {
        question: "How does $.ajax({type:'POST', data: obj}) map to fetch?",
        options: ["fetch(url,{method:'POST', data: obj})", "fetch(url,{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(obj)})", "Both auto-serialize.", "Not equivalent."],
        correctIndex: 1,
        justification: "$.ajax with contentType:'application/json' auto-stringifies with JSON.stringify. fetch requires you to stringify AND set Content-Type manually. jQuery does more magic; fetch is lower-level.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts",{\n  method:"POST",\n  headers:{"Content-Type":"application/json"},\n  body:JSON.stringify({title:"hi",body:"fetch version of $.ajax POST",userId:1})\n}).then(r=>r.json()).then(d=>{document.getElementById("o").textContent="fetch equivalent of $.ajax POST:\\n" + JSON.stringify(d,null,2);});\n<\/script></body>`
    },
    {
        question: "How does $.ajax's 'error' callback map to fetch?",
        options: ["fetch has an error callback.", "fetch rejects only on network errors — you must check response.ok and throw manually for HTTP errors.", "Use fetch.onerror.", "Not possible."],
        correctIndex: 1,
        justification: "$.ajax's error fires for both network AND HTTP errors (4xx/5xx). fetch only rejects on network errors — the HTTP status handling is YOUR job. This is the biggest behavioral difference.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/nonexistent").then(res=>{\n  document.getElementById("o").textContent = "jQuery would fire error here. fetch resolved!\\nstatus=" + res.status + ", ok=" + res.ok + "\\n\\nNow we must throw manually:";\n  if (!res.ok) throw new Error("HTTP " + res.status);\n}).catch(e=>{document.getElementById("o").textContent += "\\nCaught: " + e.message;});\n<\/script></body>`
    },
    {
        question: "How does $.ajax's dataType:'json' map to fetch?",
        options: ["{dataType:'json'}", "Call .json() on the response.", "Both auto-parse.", "Use r.text() then JSON.parse."],
        correctIndex: 1,
        justification: "jQuery's dataType:'json' auto-parses. With fetch, call await res.json() (or res.text() then JSON.parse). fetch does not auto-parse — this is a common gotcha when migrating from jQuery.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1").then(r=>r.json()).then(d=>{document.getElementById("o").textContent="jQuery dataType:'json' auto-parses.\\nfetch requires explicit .json():\\n\\nTitle: " + d.title;});\n<\/script></body>`
    },

    /* ============ JSON ============ */
    {
        question: "What is the difference between JSON.stringify and JSON.parse?",
        options: ["They are the same.", "stringify converts object → JSON string; parse converts JSON string → object.", "parse converts to a string.", "stringify is deprecated."],
        correctIndex: 0,
        justification: "stringify: {a:1} → '{\"a\":1}'. parse: '{\"a\":1}' → {a:1}. Both throw on invalid input (parse) or ignore functions/cycles (stringify). Use them together to safely send/receive JSON.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst obj = {name:"DeepSeek", score:100};\nconst str = JSON.stringify(obj);\nconst back = JSON.parse(str);\ndocument.getElementById("o").textContent = "stringify: " + str + "\\nparse: name=" + back.name + ", score=" + back.score;\n<\/script></body>`
    },
    {
        question: "Why is JSON the most common AJAX format today over XML?",
        options: ["JSON is older.", "JSON is lighter, natively parseable in JS, and easier to read than XML.", "XML is deprecated by HTTP.", "They are the same."],
        correctIndex: 1,
        justification: "JSON is more compact than XML (no closing tags), parses natively via JSON.parse (no DOM parsing), and maps directly to JS objects. XML is still used in SOAP and some enterprise APIs.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "Same data, two formats:\\n\\nXML:\\n<user>\\n  <name>DeepSeek</name>\\n  <score>100</score>\\n</user>\\n\\nJSON:\\n{\"name\":\"DeepSeek\",\"score\":100}\\n\\nJSON is ~50% smaller and parses with one call.";\n<\/script></body>`
    },
    {
        question: "How do you send JSON via jQuery's $.ajax?",
        options: ["data: obj", "data: JSON.stringify(obj), contentType: 'application/json'", "json: obj", "data: {json: obj}"],
        correctIndex: 1,
        justification: "jQuery does not auto-stringify objects (it form-encodes them). For JSON you must JSON.stringify AND set contentType: 'application/json'. This trips up people new to jQuery.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "jQuery $.ajax JSON POST (equivalent to fetch):\\n\\n$.ajax({\\n  url: '/api',\\n  type: 'POST',\\n  contentType: 'application/json',\\n  data: JSON.stringify({a:1}),\\n  dataType: 'json'\\n})\\n\\nfetch('/api', {\\n  method: 'POST',\\n  headers: {'Content-Type': 'application/json'},\\n  body: JSON.stringify({a:1})\\n}).then(r => r.json())";\n<\/script></body>`
    },

    /* ============ POLLING, SSE, WEBSOCKET ============ */
    {
        question: "What is polling in the context of AJAX?",
        options: ["Sending the same request repeatedly.", "Repeatedly calling the server at fixed intervals to check for updates.", "Caching.", "A type of HTTP method."],
        correctIndex: 1,
        justification: "Polling calls the API on a timer (e.g., every 5s). Simple but wastes bandwidth — most requests return no changes. Use it when you need near-real-time but cannot use WebSocket/SSE.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nlet n = 0;\nconst id = setInterval(()=>{\n  n++;\n  document.getElementById("o").textContent += "Poll " + n + ": " + new Date().toLocaleTimeString() + "\\n";\n  if (n >= 3) { clearInterval(id); document.getElementById("o").textContent += "\\nStopped after 3 polls"; }\n}, 1000);\n<\/script></body>`
    },
    {
        question: "What is Server-Sent Events (SSE)?",
        options: ["A browser API for receiving a one-way stream of events from the server over HTTP.", "A form encoding.", "A CSS media type.", "A WebSocket replacement."],
        correctIndex: 0,
        justification: "SSE (EventSource) is a one-way (server → client) stream over HTTP. Great for live feeds, notifications, stock tickers. Simpler than WebSocket for one-way data. Content-Type: text/event-stream.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">SSE pattern (server pushes data):</pre><script>\ndocument.getElementById("o").textContent += "\\n\\nconst es = new EventSource('/stream');\\nes.onmessage = e => console.log(e.data);\\nes.onerror = () => es.close();\\n\\n• Auto-reconnects on disconnect\\n• Works over plain HTTP (no upgrade)\\n• One-way: server → client only";\n<\/script></body>`
    },
    {
        question: "When should you use WebSocket instead of AJAX?",
        options: ["Never.", "When you need real-time two-way communication: chat, live collaboration, multiplayer games.", "For static sites.", "Only with jQuery."],
        correctIndex: 1,
        justification: "WebSocket is a persistent two-way channel — both client and server can send anytime. AJAX is request/response. Choose WebSocket when messages are frequent, small, and bidirectional.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "WebSocket vs AJAX:\\n\\nAJAX/fetch:\\n  • Request/response\\n  • New connection per request (or pooled)\\n  • Good for CRUD, forms, one-time fetches\\n\\nWebSocket:\\n  • Persistent connection\\n  • Bidirectional\\n  • Good for chat, live cursors, games, collaboration";\n<\/script></body>`
    },

    /* ============ CACHING ============ */
    {
        question: "What does the Cache-Control: no-cache response header mean?",
        options: ["The browser never stores the response.", "The browser must revalidate with the server before using the cached copy.", "The browser caches for one hour.", "Disables HTTPS."],
        correctIndex: 1,
        justification: "no-cache means 'revalidate before use'. The browser CAN store it but must confirm with the server (via ETag / Last-Modified). no-store means 'never store'. max-age=3600 caches for an hour without asking.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "Common Cache-Control values:\\n\\nno-store          Never store\\nno-cache          Store but revalidate each time\\nmax-age=0         Same as no-cache, effectively\\nmax-age=3600      Cache for 1 hour\\npublic             Shared caches (CDN) may store\\nprivate            Only the browser may store";\n<\/script></body>`
    },
    {
        question: "How do you bypass the browser cache in a fetch request?",
        options: ["fetch has no cache control.", "Pass cache: 'no-store' or 'reload' in the fetch init, or append a cache-busting query param.", "Use GET only.", "Caching is bypassed by default."],
        correctIndex: 1,
        justification: "cache: 'no-store' means 'don't read from cache, don't write'. cache: 'reload' means 'bypass cache, but store the fresh response'. Appending ?_t=Date.now() also works but pollutes URLs.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/posts/1",{cache:"no-store"}).then(r=>r.json()).then(d=>{document.getElementById("o").textContent="Fetched with cache:'no-store'.\\nTitle: " + d.title + "\\n\\nValues: 'default', 'no-store', 'reload', 'no-cache', 'force-cache', 'only-if-cached'";});\n<\/script></body>`
    },

    /* ============ INTERCEPTORS & AXIOS PATTERN ============ */
    {
        question: "What is an axios interceptor in simple terms?",
        options: ["A type of HTTP header.", "Middleware that runs before every request or after every response — used for auth tokens, logging, error handling.", "A caching layer.", "A CORS header."],
        correctIndex: 1,
        justification: "Interceptors wrap the fetch/axios call so you can inject auth headers, show/hide spinners, refresh tokens, or normalize errors centrally. In native fetch, you'd create a wrapper function.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\n// Simple fetch wrapper — axios interceptor pattern in native JS\nasync function apiFetch(url, options={}) {\n  options.headers = {...options.headers, "X-Auth": "token-123", "X-Request-ID": Date.now()};\n  const res = await fetch(url, options);\n  if (!res.ok) throw new Error("API error " + res.status);\n  return res.json();\n}\napiFetch("https://jsonplaceholder.typicode.com/posts/1").then(d=>{document.getElementById("o").textContent="Interceptor-injected headers sent.\\nTitle: " + d.title;});\n<\/script></body>`
    },
    {
        question: "What is the purpose of a loading indicator during an AJAX call?",
        options: ["To make the page prettier.", "To communicate that a request is in progress — improving perceived performance and preventing duplicate submissions.", "To slow the app.", "Required by HTTP."],
        correctIndex: 1,
        justification: "Users should always know something is happening. Show a spinner or skeleton, disable submit buttons to prevent double-submits, and hide the indicator in finally (both success and error).",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><button id="b">Load</button><p id="s" style="color:teal;display:none;">Loading...</p><pre id="o"></pre><script>\ndocument.getElementById("b").onclick = async () => {\n  const btn = document.getElementById("b"), status = document.getElementById("s");\n  btn.disabled = true; status.style.display = "block";\n  try {\n    const r = await fetch("https://jsonplaceholder.typicode.com/posts/1");\n    const d = await r.json();\n    document.getElementById("o").textContent = d.title;\n  } catch (e) { document.getElementById("o").textContent = e.message; }\n  finally { btn.disabled = false; status.style.display = "none"; }\n};\n<\/script></body>`
    },
    {
        question: "What is a race condition in AJAX?",
        options: ["An animation glitch.", "When two requests return out of order, causing stale data to overwrite fresh data.", "A type of HTTP error.", "A caching bug."],
        correctIndex: 1,
        justification: "Classic example: type-ahead search where 'ab' returns after 'abc' — the UI shows 'ab' results even though 'abc' is the current query. Fix with AbortController (cancel previous) or by tracking a request ID.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><input id="q" placeholder="Type to search" style="padding:6px;width:300px;"><pre id="o"></pre><script>\nlet lastId = 0;\ndocument.getElementById("q").oninput = async (e) => {\n  const id = ++lastId;\n  const delay = Math.random() * 1000;\n  await new Promise(r => setTimeout(r, delay));\n  if (id !== lastId) { document.getElementById("o").textContent += "Discarded stale result for '" + e.target.value + "' (took " + Math.round(delay) + "ms)\\n"; return; }\n  document.getElementById("o").textContent += "Showing result for '" + e.target.value + "' (took " + Math.round(delay) + "ms)\\n";\n};\n<\/script></body>`
    },

    /* ============ BINARY & STREAMING ============ */
    {
        question: "How do you download an image via fetch and display it?",
        options: ["fetch(url).then(r => r.blob()) then URL.createObjectURL(blob)", "fetch(url).then(r => r.text())", "fetch(url).then(r => r.json())", "fetch(url).then(r => r.image())"],
        correctIndex: 0,
        justification: "Use .blob() for binary data. Then URL.createObjectURL(blob) gives you a blob: URL you can set on <img>. Download programmatically: create an <a download>, set its href, and click it.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><button id="b">Fetch SVG and display</button><br><img id="img" style="margin-top:10px;max-width:200px;"><script>\ndocument.getElementById("b").onclick = async () => {\n  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><circle cx="50" cy="50" r="40" fill="teal"/></svg>';\n  const blob = new Blob([svg], {type:"image/svg+xml"});\n  document.getElementById("img").src = URL.createObjectURL(blob);\n};\n<\/script></body>`
    },
    {
        question: "How do you stream a large response chunk-by-chunk?",
        options: ["res.body is a ReadableStream — use getReader() and read() in a loop.", "Use res.text() only.", "Not possible with fetch.", "Use JSON.parse."],
        correctIndex: 0,
        justification: "res.body.getReader() gives you a ReadableStreamDefaultReader. read() returns {done, value} chunks. Perfect for streaming LLM responses, large files, or progress display.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o">Streaming...</pre><script>\n(async()=>{\n  const res = await fetch("https://jsonplaceholder.typicode.com/posts");\n  const reader = res.body.getReader();\n  const decoder = new TextDecoder();\n  let total = 0, chunks = 0;\n  while (true) {\n    const {done, value} = await reader.read();\n    if (done) break;\n    total += value.length; chunks++;\n    document.getElementById("o").textContent = "Chunks received: " + chunks + "\\nBytes: " + total;\n  }\n  document.getElementById("o").textContent += "\\n\\nDone streaming.";\n})();\n<\/script></body>`
    },

    /* ============ MISC BEST PRACTICES ============ */
    {
        question: "Why should you debounce search-as-you-type AJAX calls?",
        options: ["To make it slower.", "To reduce server load and prevent race conditions — only send the request after typing pauses.", "Debouncing is required.", "Only for POST."],
        correctIndex: 1,
        justification: "Without debounce, typing 'hello' sends 5 requests and could return out of order. Debounce waits ~300ms after the last keystroke before firing, cutting server load by up to 80%.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><input id="q" placeholder="Type fast..." style="padding:6px;width:300px;"><pre id="o"></pre><script>\nlet timer, n = 0;\ndocument.getElementById("q").oninput = (e) => {\n  clearTimeout(timer);\n  timer = setTimeout(() => {\n    n++;\n    document.getElementById("o").textContent += "API call #" + n + ": search('" + e.target.value + "')\\n";\n  }, 400);\n};\n<\/script></body>`
    },
    {
        question: "How do you handle authentication tokens in AJAX requests?",
        options: ["Send them as query parameters.", "Send in the Authorization header: `Authorization: Bearer <token>`", "Store them in the URL.", "Use cookies only."],
        correctIndex: 1,
        justification: "Bearer tokens go in the Authorization header. For same-site cookie sessions, use credentials: 'include'. Query strings leak tokens in logs and are considered insecure.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst token = "eyJhbGci...";\ndocument.getElementById("o").textContent = "Pattern:\\n\\nfetch(url, {\\n  headers: {\\n    'Authorization': 'Bearer " + token.slice(0,10) + "...'\\n  }\\n})\\n\\nServer reads: request.headers['authorization']\\nVerifies and grants access.";\n<\/script></body>`
    },
    {
        question: "What is the purpose of an API base URL configuration?",
        options: ["To slow requests.", "To avoid repeating the host in every call and easily swap between dev/staging/prod.", "To add CORS.", "Required by HTTP."],
        correctIndex: 1,
        justification: "Define a base URL once (const API = 'https://api.example.com') and prefix every call. Easier to change environments and keeps code DRY. Many apps use env vars: process.env.API_URL.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst API = "https://jsonplaceholder.typicode.com";\ndocument.getElementById("o").textContent = "BASE: " + API + "\\n\\nCalls:\\n  fetch(API + '/posts')\\n  fetch(API + '/posts/1')\\n  fetch(API + '/users')";\n<\/script></body>`
    },
    {
        question: "What is idempotency and why does it matter for retries?",
        options: ["Same request = same result (no side effect change). GET, PUT, DELETE are idempotent; POST is not — retrying POST can create duplicates.", "It is about caching.", "It only applies to PUT.", "Same as CORS."],
        correctIndex: 0,
        justification: "If a POST fails mid-flight, retrying might create two records. GET/PUT/DELETE are safe to retry. For POST retries, use an idempotency key (a unique ID header) that the server uses to deduplicate.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "Idempotency:\\n\\nGET     Safe to retry\\nPUT     Safe to retry\\nDELETE  Safe to retry (usually)\\nPOST    NOT safe — creates duplicates\\n\\nFix for POST: send Idempotency-Key header.\\nfetch('/pay', {\\n  method: 'POST',\\n  headers: {'Idempotency-Key': crypto.randomUUID()},\\n  body: JSON.stringify(order)\\n})";\n<\/script></body>`
    },
    {
        question: "Why should you check response.ok before calling response.json()?",
        options: ["response.json() will throw on non-JSON bodies (like HTML error pages).", "response.ok is required for all reads.", "It is faster.", "It is not necessary."],
        correctIndex: 0,
        justification: "Error responses often return HTML (e.g., nginx 502 pages). response.json() tries to parse HTML as JSON and throws a confusing SyntaxError. Always check response.ok first (or wrap in try/catch with content-type check).",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nfetch("https://jsonplaceholder.typicode.com/nonexistent").then(async (res) => {\n  document.getElementById("o").textContent = "status: " + res.status + "\\nContent-Type: " + res.headers.get("Content-Type");\n  if (!res.ok) { document.getElementById("o").textContent += "\\n\\nSkipped .json() — would have thrown."; return; }\n  const data = await res.json();\n  document.getElementById("o").textContent += "\\nData: " + JSON.stringify(data);\n});\n<\/script></body>`
    },

    /* ============ FORM DATA & MULTIPART ============ */
    {
        question: "What is the difference between application/json and multipart/form-data?",
        options: ["They are the same.", "JSON sends one JSON string; multipart splits the body into parts (fields + files) with boundaries.", "Multipart is only for text.", "JSON is deprecated."],
        correctIndex: 1,
        justification: "application/json: body is a single JSON string. multipart/form-data: body has parts separated by boundaries — required for file uploads and often used for mixed text + file payloads.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\ndocument.getElementById("o").textContent = "application/json body:\\n  {\\\"name\\\":\\\"A\\\",\\\"file\\\":\\\"...\\\"}\\n\\nmultipart/form-data body:\\n  --boundary\\n  Content-Disposition: form-data; name=\\\"name\\\"\\n  A\\n  --boundary\\n  Content-Disposition: form-data; name=\\\"file\\\"; filename=\\\"a.png\\\"\\n  <binary>\\n  --boundary--";\n<\/script></body>`
    },
    {
        question: "When using FormData with fetch, should you set the Content-Type header?",
        options: ["Yes, always set application/json.", "No — the browser sets multipart/form-data with the correct boundary automatically.", "Yes, set text/plain.", "Only for POST."],
        correctIndex: 1,
        justification: "Manually setting Content-Type breaks the boundary. Fetch detects FormData and generates the correct header. Just pass {method:'POST', body: formData} and let the browser handle it.",
        demoCode: `<body style="font-family:sans-serif;padding:20px;"><pre id="o"></pre><script>\nconst fd = new FormData();\nfd.append("name", "DeepSeek");\nfd.append("score", "100");\ndocument.getElementById("o").textContent = "Correct:\\n  fetch(url, {method:'POST', body: fd})\\n  // browser adds: Content-Type: multipart/form-data; boundary=----...\\n\\nWrong:\\n  fetch(url, {method:'POST', body: fd, headers:{'Content-Type':'multipart/form-data'}})\\n  // breaks because boundary is missing";\n<\/script></body>`
    }

];