var quizData = [
    {
        "question": "What does the 'A' in AJAX actually stand for, and why is it often slightly inaccurate today?",
        "options": [
            "Application — the data is only used by client-side applications",
            "Automated — the browser retries the request automatically if it fails",
            "Asynchronous — the browser doesn't wait for the response before continuing other work",
            "Active — the request uses ActiveX objects exclusively"
        ],
        "correctIndex": 2,
        "justification": "✓ 'Asynchronous' — the core idea is that the request happens in the background while the page stays responsive.\n\n✗ 'Automated' — AJAX does not auto-retry; retries are manual or library-level.\n✗ 'Application' — the term describes the mechanism, not the caller.\n✗ 'Active' — ActiveX was only IE's old transport; the term predates and outlives it."
    },
    {
        "question": "In 'Asynchronous JavaScript And XML', why is the 'X' (XML) considered misleading today?",
        "options": [
            "JSON replaced XML as the dominant data format, but the acronym was kept for historical reasons",
            "XML was never actually supported by browsers — it was a marketing term",
            "Browsers removed XML parsing in 2018",
            "XML is forbidden by CORS — only JSON can cross origins"
        ],
        "correctIndex": 0,
        "justification": "✓ JSON overtook XML because it is lighter and parses natively in JS — but the acronym AJAX stuck.\n\n✗ 'XML never supported' — XML was actually the primary format in the early 2000s; XHR still parses it.\n✗ 'Forbidden by CORS' — CORS governs origins, not content types.\n✗ 'Removed in 2018' — XML parsing is alive (`responseXML`, `DOMParser`)."
    },
    {
        "question": "Compared to a full-page form submission, what does AJAX fundamentally avoid?",
        "options": [
            "HTTP entirely — AJAX uses WebSocket underneath",
            "A full document reload — only the targeted part of the DOM is updated",
            "The server response itself — AJAX responses are always empty",
            "Cookies being sent — AJAX is always cookie-less"
        ],
        "correctIndex": 1,
        "justification": "✓ AJAX updates part of the page by manipulating the DOM — no full navigation, no state loss.\n\n✗ 'No server response' — AJAX always receives a response (even if empty).\n✗ 'Uses WebSocket' — AJAX is HTTP; WebSocket is a different protocol.\n✗ 'Cookie-less' — cookies are sent based on credentials/same-origin rules, not because of AJAX."
    },
    {
        "question": "Which of these is NOT a native browser API for making AJAX requests?",
        "options": [
            "axios",
            "Both XMLHttpRequest and fetch() are native; axios is a library",
            "fetch()",
            "XMLHttpRequest"
        ],
        "correctIndex": 0,
        "justification": "✓ axios is a THIRD-PARTY library — it wraps XHR internally but ships separately.\n\n✗ XMLHttpRequest — native since the late 1990s.\n✗ fetch() — native since ~2015 in modern browsers.\n✗ 'Both XHR and fetch are native' — that statement is true, but the question asks which is NOT native; axios is the odd one out, not XHR or fetch."
    },
    {
        "question": "You click a 'Load more' button. What makes the experience different from a normal form submit?",
        "options": [
            "The response is cached forever, so no further requests are made",
            "The browser doesn't reload the page, so scroll position and form state are preserved",
            "The server receives no request until the user closes the page",
            "The browser bypasses HTTPS for speed"
        ],
        "correctIndex": 1,
        "justification": "✓ AJAX preserves page context — scroll, form fields, video playback, anything not replaced stays intact.\n\n✗ 'No request until close' — the request fires immediately on click.\n✗ 'Cached forever' — caching is controlled by headers, not by AJAX.\n✗ 'Bypasses HTTPS' — HTTPS is orthogonal to AJAX."
    },
    {
        "question": "What is the same-origin policy, and why does it exist?",
        "options": [
            "A server-side restriction that blocks cross-origin requests entirely — enforced by the server",
            "A CSS rule that hides cross-origin elements from view",
            "A restriction that all requests must hit the exact same URL path — designed to speed up routing",
            "A browser rule that blocks scripts from reading responses from a different (protocol + host + port) origin — to stop evil.com from reading your bank's data"
        ],
        "correctIndex": 3,
        "justification": "✓ Same-origin = same protocol + host + port. The browser blocks READS of cross-origin responses unless the server opts in via CORS.\n\n✗ 'Same URL path' — path is irrelevant; only protocol, host, and port define origin.\n✗ 'Server-enforced' — the BROWSER enforces it; the server cannot force a browser to block.\n✗ 'CSS rule' — same-origin policy is a JS/browser security model, not CSS."
    },
    {
        "question": "Which pairing describes the historical evolution of AJAX in the browser?",
        "options": [
            "fetch() first, then XMLHttpRequest as a fallback, then libraries",
            "XMLHttpRequest first (late 1990s), then fetch() (2015+), with libraries like jQuery.ajax and axios on top",
            "Promise-based fetch first, then callback-based XHR as legacy",
            "WebSocket first, then XHR, then fetch"
        ],
        "correctIndex": 1,
        "justification": "✓ XHR → fetch → libraries — that's the chronological order. jQuery's `$.ajax` arrived around 2006, axios around 2014, fetch was standardized in 2015.\n\n✗ 'fetch first' — impossible; fetch is much newer.\n✗ 'WebSocket first' — WebSocket came later than XHR.\n✗ 'Promise-based fetch first' — Promises themselves were only standardized in ES6 (2015)."
    },
    {
        "question": "What is the role of the browser when you call fetch() or XHR?",
        "options": [
            "The OS handles the request entirely — the browser just shows the loading spinner",
            "The browser opens a TCP connection to the server, sends the HTTP request, waits for the response, and returns the parsed result to JavaScript",
            "The server pushes the data directly into the DOM without JS involvement",
            "The browser immediately returns the final JSON so you never wait"
        ],
        "correctIndex": 1,
        "justification": "✓ The browser is the HTTP client — it handles DNS, TCP, TLS, HTTP framing, and passes the response to your JS code.\n\n✗ 'Returns JSON immediately' — you get a Promise; nothing is synchronous.\n✗ 'Server pushes to DOM' — servers don't touch the DOM; JS does.\n✗ 'OS handles entirely' — the OS provides networking primitives, but the browser composes the HTTP request."
    },
    {
        "question": "Which readyState values exist on XMLHttpRequest, in order?",
        "options": [
            "0 → 2 → 4 (even numbers only, odd numbers deprecated)",
            "0 → 1 → 2 → 3 → 4 → 5 (five is DONE)",
            "1 → 2 → 3 → 4 → 5 (starts at OPENED)",
            "0 → 1 → 2 → 3 → 4 only (four is DONE, five does not exist)"
        ],
        "correctIndex": 3,
        "justification": "✓ 0 (UNSENT) → 1 (OPENED) → 2 (HEADERS_RECEIVED) → 3 (LOADING) → 4 (DONE). There is no state 5.\n\n✗ 'Ends at 5' — a very common misconception; 4 is final.\n✗ 'Starts at 1' — 0 (UNSENT) is real; a fresh XHR starts there.\n✗ 'Even numbers only' — all five states exist and are all used."
    },
    {
        "question": "At readyState 0 (UNSENT), what is TRUE?",
        "options": [
            "An error occurred during the request",
            "The XHR object exists but `open()` has NOT been called yet",
            "The request has been opened but not sent",
            "The response body has been fully loaded"
        ],
        "correctIndex": 1,
        "justification": "✓ 0 = UNSENT — the object exists, but `open()` hasn't been called. This is the initial state.\n\n✗ 'Opened but not sent' — that's state 1 (OPENED).\n✗ 'Body loaded' — that's state 4 (DONE).\n✗ 'Error occurred' — errors do NOT change readyState; they fire events."
    },
    {
        "question": "After calling `xhr.open('GET', url)`, what is the readyState before `send()`?",
        "options": [
            "0 — UNSENT",
            "3 — LOADING",
            "1 — OPENED",
            "2 — HEADERS_RECEIVED"
        ],
        "correctIndex": 2,
        "justification": "✓ `open()` moves readyState to 1 (OPENED). The request is configured but not sent.\n\n✗ 0 — only before `open()`.\n✗ 2 — only after the server has responded with headers.\n✗ 3 — only while the response body is loading."
    },
    {
        "question": "At readyState 2 (HEADERS_RECEIVED), what is available to your code?",
        "options": [
            "Only the `status` property is set; headers are not accessible",
            "The full `responseText` is guaranteed complete",
            "Response headers via `getResponseHeader()` / `getAllResponseHeaders()`, but the body may still be loading",
            "Nothing yet — you must wait for state 4"
        ],
        "correctIndex": 2,
        "justification": "✓ State 2 means the server has sent status + headers. The body has not necessarily finished arriving.\n\n✗ 'Nothing yet' — headers and status are already available.\n✗ 'Full responseText guaranteed' — the body is still loading; `responseText` may be empty or partial.\n✗ 'Only status set' — headers are also available via `getResponseHeader()`."
    },
    {
        "question": "What does readyState 3 (LOADING) indicate?",
        "options": [
            "The response body is arriving — `responseText` may grow with each `onreadystatechange` firing",
            "The request has been sent but no response has started",
            "The connection is being established (DNS/TCP)",
            "The response has been fully received and parsed"
        ],
        "correctIndex": 0,
        "justification": "✓ State 3 is the streaming phase — the body arrives in chunks and `responseText` accumulates. Fires multiple times.\n\n✗ 'DNS/TCP' — that's opaque to JS; readyState never reflects the underlying connection.\n✗ 'No response started' — state 3 means the response HAS started.\n✗ 'Fully received' — that's state 4."
    },
    {
        "question": "At readyState 4 (DONE), which is NOT necessarily true?",
        "options": [
            "The response body is fully available in `responseText`",
            "The HTTP status code is available in `status`",
            "`onreadystatechange` (or `onload`) has fired",
            "The request succeeded with HTTP 200"
        ],
        "correctIndex": 3,
        "justification": "✓ DONE means the request FINISHED — not that it succeeded. A 404 or 500 also reaches state 4.\n\n✗ 'responseText available' — true; state 4 always has the full body.\n✗ 'status available' — true; `status` (e.g., 404) is set.\n✗ 'onload fired' — `onload` fires at state 4 for successful requests; `onerror` fires for network failures."
    },
    {
        "question": "Which event on XMLHttpRequest fires EVERY time readyState changes?",
        "options": [
            "onprogress",
            "onload",
            "onstatechange",
            "onreadystatechange"
        ],
        "correctIndex": 3,
        "justification": "✓ `onreadystatechange` fires for states 1, 2, 3, and 4 — you must inspect `xhr.readyState` inside it.\n\n✗ onload — fires ONCE at state 4 on success only.\n✗ onprogress — fires during body download (state 3), not on state transitions.\n✗ onstatechange — no such event exists."
    },
    {
        "question": "Which event fires ONCE when the request completes successfully, but NOT for a 404 or 500?",
        "options": [
            "onprogress (fires at every state)",
            "onload (fires only when readyState is 4 AND status is 2xx)",
            "onreadystatechange (fires even for 404)",
            "onerror (fires for 4xx/5xx)"
        ],
        "correctIndex": 1,
        "justification": "✓ `onload` fires only on HTTP success (2xx range) at state 4. For 4xx/5xx, `onload` does NOT fire — instead you must check `xhr.status` inside `onreadystatechange`.\n\n✗ onreadystatechange — fires for every state including 404 responses.\n✗ onprogress — fires during state 3 body transfer.\n✗ onerror — fires only on NETWORK errors (offline, DNS, CORS block), NOT for HTTP 4xx/5xx."
    },
    {
        "question": "You set `xhr.onload` and the server returns HTTP 404. What happens?",
        "options": [
            "`onerror` fires because 404 counts as an error",
            "`onload` does NOT fire — you must check status inside `onreadystatechange`",
            "`onload` fires but with status 0",
            "`onload` fires — 404 is a valid HTTP response and readyState reaches 4"
        ],
        "correctIndex": 1,
        "justification": "✓ `onload` fires only on 2xx. For 4xx/5xx, use `onreadystatechange` + `xhr.status` — or use `onloadend` (fires for both success and failure).\n\n✗ 'Fires for 404' — a common belief, but wrong.\n✗ 'Fires with status 0' — status 0 means the request never reached the server (network error).\n✗ 'onerror fires' — `onerror` is for network-level failures, not HTTP status codes."
    },
    {
        "question": "If you abort an XMLHttpRequest with `xhr.abort()`, what readyState ends up showing?",
        "options": [
            "1 — OPENED (returns to initial state)",
            "0 — UNSENT",
            "2 — HEADERS_RECEIVED (whatever was last reached)",
            "4 — DONE (state stays at 4 after abort, but `status` is 0 and `onabort` fires)"
        ],
        "correctIndex": 3,
        "justification": "✓ After `abort()`, readyState becomes 4 (DONE), `status` is 0, `responseText` is empty, and `onabort` fires.\n\n✗ 1 — `abort()` doesn't rewind to OPENED.\n✗ 2 — the state doesn't freeze mid-flight.\n✗ 0 — the XHR object isn't reset to UNSENT."
    },
    {
        "question": "Which call order is REQUIRED for a basic XMLHttpRequest?",
        "options": [
            "new XMLHttpRequest() → send() → open()",
            "send() → open() → onload",
            "open() → setRequestHeader() (if needed) → send() → wait for response",
            "open() → send() → setRequestHeader()"
        ],
        "correctIndex": 2,
        "justification": "✓ `open()` must come before `send()`. Headers must be set AFTER `open()` but BEFORE `send()`.\n\n✗ 'send → open' — `send()` throws if `open()` hasn't been called first.\n✗ 'send → open' (reordered) — same problem; send comes last.\n✗ 'send → setRequestHeader' — throws because headers must be set before send."
    },
    {
        "question": "What is the difference between `xhr.responseText` and `xhr.response`?",
        "options": [
            "`responseText` is always a string; `response` returns the parsed value according to `responseType`",
            "They are identical in all cases",
            "`responseText` works only for XML responses",
            "`response` is always a string; `responseText` can be a Blob"
        ],
        "correctIndex": 0,
        "justification": "✓ `responseText` is always the raw string. `response` respects `responseType` — `'json'` returns a parsed object, `'arraybuffer'` returns an ArrayBuffer, `'blob'` returns a Blob.\n\n✗ 'Identical' — differ whenever responseType is not '' or 'text'.\n✗ 'Reversed' — `responseText` is the string one.\n✗ 'Only XML' — `responseText` works for any text-based response."
    },
    {
        "question": "You set `xhr.responseType = 'json'` and call `xhr.send()`. How do you read the parsed data?",
        "options": [
            "`xhr.json()`",
            "`xhr.responseText` — the JSON is automatically in text form",
            "`xhr.response` — the parsed JSON object",
            "`JSON.parse(xhr.responseText)`"
        ],
        "correctIndex": 2,
        "justification": "✓ With `responseType = 'json'`, `xhr.response` is the parsed object. Calling `JSON.parse(xhr.responseText)` would fail (responseText is empty in json mode).\n\n✗ 'responseText' — empty when responseType is 'json'.\n✗ 'JSON.parse(responseText)' — double-parsing throws.\n✗ 'xhr.json()' — no such method on XHR (that's fetch)."
    },
    {
        "question": "How do you read a specific response header after the request completes?",
        "options": [
            "`xhr.header('Content-Type')`",
            "`xhr.responseHeaders['Content-Type']`",
            "`xhr.getResponseHeader('Content-Type')`",
            "`xhr.headers.get('Content-Type')`"
        ],
        "correctIndex": 2,
        "justification": "✓ `getResponseHeader(name)` returns the value or null. Also `getAllResponseHeaders()` for the raw string of all headers.\n\n✗ `.headers.get(...)` — that's fetch's API, not XHR's.\n✗ `.responseHeaders[...]` — no such property.\n✗ `.header(...)` — not a method on XHR."
    },
    {
        "question": "What does `xhr.upload.onprogress` track?",
        "options": [
            "The upload progress — how much of the request body has been sent to the server",
            "Both upload AND download progress combined",
            "The response download progress",
            "Neither — onprogress only fires on the XHR object"
        ],
        "correctIndex": 0,
        "justification": "✓ `xhr.upload.onprogress` fires while the request body is being sent to the server — useful for file uploads. `xhr.onprogress` tracks the response download.\n\n✗ 'Download progress' — that's `xhr.onprogress` (not `.upload.`).\n✗ 'Both' — they're separate.\n✗ 'Neither' — the upload object is a real, distinct event target."
    },
    {
        "question": "What is `xhr.withCredentials` for?",
        "options": [
            "It disables HTTPS verification",
            "It tells the browser to send cookies and HTTP auth headers on CROSS-ORIGIN requests",
            "It enables HTTP authentication popups",
            "It enables file uploads"
        ],
        "correctIndex": 1,
        "justification": "✓ By default, cross-origin XHR omits cookies. `withCredentials = true` includes them — and the server must respond with `Access-Control-Allow-Credentials: true` and a specific (non-*) origin.\n\n✗ 'Auth popups' — those are `401 + WWW-Authenticate` browser behaviour, unrelated.\n✗ 'File uploads' — that's FormData.\n✗ 'Disables HTTPS' — impossible; HTTPS is set by the URL."
    },
    {
        "question": "You set `xhr.timeout = 1000` and the server takes 3 seconds. What happens?",
        "options": [
            "The request keeps running until it completes; `timeout` is a soft suggestion",
            "The request retries automatically 3 times",
            "`ontimeout` fires at 1 second, the request is aborted, `status` is 0, and readyState becomes 4",
            "`onerror` fires with status 408"
        ],
        "correctIndex": 2,
        "justification": "✓ `timeout` is a hard cutoff — the request is aborted and `ontimeout` fires. Status is 0 because no response was received.\n\n✗ 'Soft suggestion' — it's enforced.\n✗ 'onerror with 408' — 408 is a server-side timeout status; XHR timeouts abort client-side.\n✗ 'Retries automatically' — no auto-retry; you must implement it."
    },
    {
        "question": "What does `xhr.getAllResponseHeaders()` return, and what's a common gotcha?",
        "options": [
            "A Map object; the gotcha is that it must be created before the request starts",
            "A string of headers separated by `\\r\\n`; the gotcha is that some headers are hidden cross-origin unless the server opts in via `Access-Control-Expose-Headers`",
            "An object with header names as keys; the gotcha is that values are always lowercase",
            "A JSON string; the gotcha is that you must call `JSON.parse()` on it"
        ],
        "correctIndex": 1,
        "justification": "✓ It returns a raw string (e.g., 'Content-Type: application/json\\r\\nX-Custom: foo'). Cross-origin, only safelisted headers are exposed unless the server sends `Access-Control-Expose-Headers`.\n\n✗ 'Object with lowercase keys' — that's fetch's Headers, not XHR.\n✗ 'Map object' — it's a string.\n✗ 'JSON string' — it's not JSON-formatted."
    },
    {
        "question": "Which XHR event fires LAST for a request, regardless of success or failure?",
        "options": [
            "onloadend",
            "onprogress",
            "onreadystatechange",
            "onload"
        ],
        "correctIndex": 0,
        "justification": "✓ `onloadend` fires after `onload`, `onerror`, or `onabort` — the universal 'this is finished' hook.\n\n✗ onreadystatechange — fires multiple times, the last at state 4, before onloadend.\n✗ onload — fires on success only; skipped for errors/aborts.\n✗ onprogress — fires during download (state 3), before completion."
    },
    {
        "question": "Which sequence correctly illustrates `onreadystatechange` firing for a successful GET?",
        "options": [
            "Twice: at readyStates 2 and 4",
            "Four times: at readyStates 1, 2, 3, and 4",
            "Once, at readyState 4 only",
            "Five times: at 0, 1, 2, 3, and 4"
        ],
        "correctIndex": 1,
        "justification": "✓ `onreadystatechange` fires for transitions to 1, 2, 3, and 4 — that's four times total for a full request (state 0 is skipped because it's the starting state, before any change).\n\n✗ 'Once at 4' — it fires at every state change.\n✗ 'Twice' — misses states 1 and 3.\n✗ 'Five times including 0' — state 0 is the initial state; no event fires for 'staying at' 0."
    },
    {
        "question": "Which HTTP method is idempotent and safe, and what does that mean?",
        "options": [
            "PUT — safe because it never creates anything",
            "GET — repeating the same request produces the same result and no side effects",
            "POST — repeats are safe because the server ignores duplicates",
            "DELETE — safe because it can be undone"
        ],
        "correctIndex": 1,
        "justification": "✓ GET is safe (no side effects) and idempotent (repeats produce the same state).\n\n✗ POST — neither safe nor idempotent; each call can create a new row.\n✗ PUT — idempotent (repeats same result), but NOT safe (it mutates state).\n✗ DELETE — idempotent (delete-then-delete leaves nothing), but NOT safe."
    },
    {
        "question": "Why is POST considered NOT idempotent?",
        "options": [
            "Because it always returns an error on retry",
            "Because it uses HTTPS only",
            "Because it can't be cached",
            "Because each call can create a new resource, so retrying a failed POST may create duplicates"
        ],
        "correctIndex": 3,
        "justification": "✓ POST creates state — retrying a timed-out POST might create two records. That's why payments use idempotency keys.\n\n✗ 'Can't be cached' — unrelated; GET is cached too.\n✗ 'Always error' — no auto-error on retry; only data duplication.\n✗ 'HTTPS only' — protocol is orthogonal to idempotency."
    },
    {
        "question": "What does HTTP status 201 Created indicate, and what should typically accompany it?",
        "options": [
            "The resource was created — with a `Location` header pointing to the new resource's URL",
            "A duplicate was detected and the request was rejected",
            "The request body was received but processing hasn't started",
            "The server has cached the request for later execution"
        ],
        "correctIndex": 0,
        "justification": "✓ 201 means a new resource exists. The `Location` header should be sent so the client knows where it lives.\n\n✗ 'Body received, not processed' — that's 102 Processing or 202 Accepted.\n✗ 'Duplicate rejected' — that's 409 Conflict.\n✗ 'Cached for later' — not a standard status meaning."
    },
    {
        "question": "A request returns HTTP 401. What does this mean, and how is it different from 403?",
        "options": [
            "401 = resource moved; 403 = resource deleted",
            "401 and 403 are synonyms in HTTP/2",
            "401 = server misconfigured; 403 = your request is malformed",
            "401 = authentication required or failed; 403 = authenticated but not authorized to access this resource"
        ],
        "correctIndex": 3,
        "justification": "✓ 401 = 'we don't know who you are' (log in). 403 = 'we know who you are, but you can't access this' (permissions).\n\n✗ 'Server misconfigured vs malformed' — that's not what either means.\n✗ 'Moved / deleted' — that's 301/308 and 410.\n✗ 'Synonyms' — distinct codes, different semantics."
    },
    {
        "question": "What does HTTP 204 No Content tell you?",
        "options": [
            "The request was redirected",
            "The server is offline and can't respond",
            "The response body is cached but hidden",
            "The response has no body — commonly returned for successful DELETE or PATCH requests"
        ],
        "correctIndex": 3,
        "justification": "✓ 204 = success with no body. Standard for DELETE, sometimes for PUT/PATCH, and for HEAD requests.\n\n✗ 'Server offline' — that's a network error, not a status code.\n✗ 'Cached but hidden' — caching semantics live in headers, not status.\n✗ 'Redirected' — that's 3xx."
    },
    {
        "question": "You send a JSON payload with an invalid field type to a REST API. Which status is most appropriate?",
        "options": [
            "500 Internal Server Error — the server failed",
            "503 Service Unavailable — the server couldn't process it",
            "422 Unprocessable Entity — the syntax is valid but semantically invalid",
            "401 Unauthorized — the request was not authenticated"
        ],
        "correctIndex": 2,
        "justification": "✓ 422 signals 'the body parsed fine, but the content is logically wrong' — the canonical response for validation failures in REST APIs.\n\n✗ 401 — authentication, not validation.\n✗ 503 — the server is down, not the request's fault.\n✗ 500 — internal failure; a client-fixable validation error isn't the server's fault."
    },
    {
        "question": "What is HTTP 429 Too Many Requests, and what header should the server include?",
        "options": [
            "Rate limit exceeded; include `Retry-After` with seconds (or a date) before the client may retry",
            "Permanent redirect; include `Cache-Control: no-store`",
            "Not Found; include `Location`",
            "Server crashed; include `Retry-After: 0`"
        ],
        "correctIndex": 0,
        "justification": "✓ 429 = rate-limited. `Retry-After` tells the client how long to wait — needed for correct exponential backoff.\n\n✗ 'Server crashed' — that's 500/503.\n✗ 'Not Found' — 404.\n✗ 'Permanent redirect' — 301/308."
    },
    {
        "question": "Which status code pair is often confused, and what's the actual difference?",
        "options": [
            "200 OK vs 204 No Content — 200 has a body, 204 doesn't (but both are success)",
            "All of the above pairs are frequently confused",
            "400 Bad Request vs 500 Internal Server Error — 400 means you sent bad data, 500 means the server blew up",
            "301 Moved Permanently vs 302 Found — 301 is permanent (cacheable), 302 is temporary"
        ],
        "correctIndex": 1,
        "justification": "✓ All three pairs are classic confusion points. Picking 'all of the above' acknowledges that status codes trip people up in multiple ways.\n\n✗ 200 vs 204 — genuinely confusing but not the only one.\n✗ 400 vs 500 — real distinction but not the only one.\n✗ 301 vs 302 — real distinction but not the only one."
    },
    {
        "question": "You send `Content-Type: application/x-www-form-urlencoded`. What does the body look like?",
        "options": [
            "name: A\\r\\nage: 30",
            "name=A&age=30 — key=value pairs joined with & and percent-encoded",
            "{\"name\":\"A\",\"age\":30}",
            "Multipart with a boundary"
        ],
        "correctIndex": 1,
        "justification": "✓ URL-encoded form: `key1=value1&key2=value2`, with special characters percent-encoded (spaces → + or %20).\n\n✗ JSON-shaped — that's `application/json`.\n✗ Header-shaped — not a valid body format.\n✗ Multipart — that has boundaries and is a different Content-Type."
    },
    {
        "question": "What's the practical difference between sending JSON and URL-encoded form data?",
        "options": [
            "URL-encoded can represent nested data; JSON cannot",
            "JSON can represent nested objects/arrays; URL-encoded is flat key-value only",
            "JSON is only for GET requests",
            "They're identical in every way except the header"
        ],
        "correctIndex": 1,
        "justification": "✓ JSON handles nested structures (`{a: {b: [1,2]}}`) elegantly; URL-encoded is flat (`a.b[0]=1&a.b[1]=2` — awkward but possible).\n\n✗ 'Identical except header' — very different capabilities.\n✗ 'Reversed' — JSON is the nesting-friendly one.\n✗ 'Only for GET' — GET usually has no body at all."
    },
    {
        "question": "Why should you prefer `response.json()` over `JSON.parse(response.text())` when using fetch?",
        "options": [
            "`.json()` caches the result",
            "`.json()` handles the streaming read and parsing in one step; calling `.text()` then `JSON.parse()` also works but adds a redundant step and doubles memory for large responses",
            "They're identical — no preference needed",
            "`.text()` is deprecated"
        ],
        "correctIndex": 1,
        "justification": "✓ Both work, but `.json()` is idiomatic and avoids keeping the whole string in memory before parsing.\n\n✗ 'Identical' — different memory profiles.\n✗ '.text() deprecated' — not deprecated; useful for non-JSON responses.\n✗ 'Caches result' — no caching; the body can only be read once."
    },
    {
        "question": "You build a URL query string by hand: `?q=hello world&sort=asc`. Why is this risky?",
        "options": [
            "Only `?` needs encoding",
            "The space is illegal in URLs — you must encode as `%20` or `+`. Same for `&`, `=`, `#`, and non-ASCII characters",
            "It works in Chrome but fails in Firefox",
            "It's actually fine — browsers auto-encode everything"
        ],
        "correctIndex": 1,
        "justification": "✓ Raw spaces, `&`, `=`, `#`, and Unicode break URL parsing. `URLSearchParams` or `encodeURIComponent()` handles this correctly.\n\n✗ 'Browsers auto-encode' — they encode SOME chars, but spaces and `&` in values will corrupt the query.\n✗ 'Only ? needs encoding' — many characters matter.\n✗ 'Chrome vs Firefox' — the bug exists in all browsers."
    },
    {
        "question": "What is `FormData` used for, and when should you NOT set `Content-Type` manually with it?",
        "options": [
            "It builds a multipart body for form/file uploads — never set `Content-Type` manually, because the browser adds the required boundary automatically",
            "It's only for text fields; never use it for files",
            "It's equivalent to `JSON.stringify()` for form data",
            "It's only valid in jQuery, not native fetch"
        ],
        "correctIndex": 0,
        "justification": "✓ `FormData` produces multipart/form-data. The browser inserts the multipart boundary — setting Content-Type manually wipes out the boundary and breaks the request.\n\n✗ 'Only text fields' — FormData is designed for file uploads.\n✗ 'Equivalent to JSON.stringify' — completely different encoding.\n✗ 'jQuery only' — native fetch supports FormData directly."
    },
    {
        "question": "What does `fetch()` return immediately, and what does that object resolve to?",
        "options": [
            "A Promise that resolves to a Response object once headers arrive",
            "An XMLHttpRequest instance",
            "The JSON response directly",
            "A string of the raw body"
        ],
        "correctIndex": 0,
        "justification": "✓ fetch returns Promise<Response>. The Response resolves when HEADERS arrive, not the full body — you then call `.json()`/`.text()`/`.blob()` to read the body.\n\n✗ 'JSON directly' — you must parse explicitly.\n✗ 'XHR instance' — fetch doesn't wrap XHR; it's a separate implementation.\n✗ 'Raw body' — the body requires another async call."
    },
    {
        "question": "You call fetch() and the server returns HTTP 500. Does the promise reject?",
        "options": [
            "Yes — any 5xx rejects",
            "No — fetch resolves for any HTTP response (including 4xx/5xx); only NETWORK failures reject",
            "Only 404 rejects",
            "It rejects only when the response body is empty"
        ],
        "correctIndex": 1,
        "justification": "✓ The most common fetch gotcha: HTTP errors do NOT reject. You must check `if (!res.ok) throw new Error(...)` manually.\n\n✗ 'Any 5xx rejects' — no; you get a resolved Response with `status: 500`.\n✗ '404 rejects' — no.\n✗ 'Empty body rejects' — body presence is unrelated to rejection."
    },
    {
        "question": "Which fetch config is correct for sending JSON?",
        "options": [
            "fetch(url, 'POST', obj)",
            "fetch.post(url, obj)",
            "fetch(url, {body: obj}) — fetch auto-serializes",
            "fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(obj)})"
        ],
        "correctIndex": 3,
        "justification": "✓ You must stringify the body AND set Content-Type. Fetch does not auto-serialize objects.\n\n✗ `{body: obj}` — sends `[object Object]`.\n✗ `.post()` — not a fetch method.\n✗ `fetch(url, 'POST', obj)` — wrong signature; the second arg is an options object."
    },
    {
        "question": "How do you abort an in-flight fetch()?",
        "options": [
            "Pass `{signal: controller.signal}` in the options, then call `controller.abort()` — where `controller = new AbortController()`",
            "Call `fetch.cancel()`",
            "Return `false` from the `.then()` handler",
            "Call `response.abort()`"
        ],
        "correctIndex": 0,
        "justification": "✓ AbortController + signal is the standard mechanism. The fetch promise rejects with a DOMException whose `.name` is 'AbortError'.\n\n✗ 'fetch.cancel()' — no such method.\n✗ 'response.abort()' — response is not the abort target.\n✗ 'Return false' — has no effect on an in-flight request."
    },
    {
        "question": "You need to distinguish 'request aborted by user' from 'actual failure' in fetch. What check reveals this?",
        "options": [
            "`if (error.code === 'CANCELLED')`",
            "`if (!response.ok)` — every abort sets ok to false",
            "`if (error.message === 'cancel')`",
            "`if (error.name === 'AbortError')`"
        ],
        "correctIndex": 3,
        "justification": "✓ Aborts produce a DOMException with `name === 'AbortError'` (or `TypeError` in some older browsers). Check `.name` — it's stable.\n\n✗ 'error.code' — no such property.\n✗ 'error.message === cancel' — messages vary by browser.\n✗ '!response.ok' — no response exists after abort; the promise rejects."
    },
    {
        "question": "What's the fetch equivalent of `xhr.upload.onprogress` for tracking upload progress?",
        "options": [
            "`fetch(url, {onprogress: fn})`",
            "Fetch has no upload progress in most browsers — use XMLHttpRequest or a library like axios",
            "`response.body.onprogress`",
            "`ReadableStream` via `response.body.getReader()` — but this is DOWNLOAD progress, not upload"
        ],
        "correctIndex": 1,
        "justification": "✓ Upload progress is a real limitation of fetch. If you need it, use XHR (or a library that wraps XHR). Download progress IS possible via `response.body` streaming.\n\n✗ 'response.body.onprogress' — that would be download progress if it existed.\n✗ 'ReadableStream = upload' — ReadableStream tracks download, not upload.\n✗ 'onprogress option' — not a fetch option."
    },
    {
        "question": "What does CORS actually do, and who enforces it?",
        "options": [
            "It blocks the server from receiving the request at all",
            "It blocks the request from leaving the browser — enforced by the OS",
            "It blocks your JS from READING the cross-origin response unless the server opted in via headers — enforced by the browser",
            "It encrypts cross-origin traffic"
        ],
        "correctIndex": 2,
        "justification": "✓ CORS is a browser-enforced READ restriction. The request usually reaches the server — but without the right headers, JS can't see the response.\n\n✗ 'Blocks the request' — the request is sent; only the response is hidden.\n✗ 'Server blocks it' — the server can't block a browser from asking.\n✗ 'Encrypts traffic' — CORS has nothing to do with encryption."
    },
    {
        "question": "Which header does a server send to allow a specific origin to read its response?",
        "options": [
            "`CORS-Enabled: true`",
            "`X-Frame-Options: *`",
            "`Allow-Origin: *`",
            "`Access-Control-Allow-Origin: *` (or a specific origin URL)"
        ],
        "correctIndex": 3,
        "justification": "✓ `Access-Control-Allow-Origin` is the canonical header. `*` allows any origin; a specific URL allows only that one.\n\n✗ X-Frame-Options — clickjacking protection.\n✗ Allow-Origin — not a real header.\n✗ CORS-Enabled — not a real header."
    },
    {
        "question": "Why does curl or Postman often succeed when fetch fails with a CORS error?",
        "options": [
            "CORS is a browser-only security feature — curl/Postman/Node don't enforce it, so they see the response the browser would hide",
            "They use HTTPS while the browser uses HTTP",
            "They retry automatically",
            "They send special headers to bypass CORS"
        ],
        "correctIndex": 0,
        "justification": "✓ CORS lives in the browser. If your browser fails but curl succeeds, the SERVER is missing CORS headers — the browser is protecting the user.\n\n✗ 'Special headers' — no such thing.\n✗ 'HTTPS vs HTTP' — unrelated.\n✗ 'Auto-retry' — irrelevant."
    },
    {
        "question": "A fetch to another domain has `Access-Control-Allow-Origin: *` and works. You now add `credentials: 'include'`. What happens?",
        "options": [
            "It works but cookies are silently dropped",
            "It still works — nothing changes",
            "It FAILS — `*` cannot be used with credentials; the server must send a specific origin URL instead of `*`",
            "It works if the fetch URL is HTTPS"
        ],
        "correctIndex": 2,
        "justification": "✓ Credentialed requests require `Access-Control-Allow-Origin: <specific-origin>`. The wildcard `*` is forbidden with credentials.\n\n✗ 'Still works' — this is the classic CORS-with-credentials trap.\n✗ 'Silently dropped' — not silent; the browser blocks the response read.\n✗ 'HTTPS' — HTTPS is necessary for cookies but doesn't fix the CORS policy."
    },
    {
        "question": "You need to search-as-you-type without hammering the API. What's the standard pattern?",
        "options": [
            "Debounce the input — wait ~300ms after the last keystroke, then send a single request",
            "Use `setTimeout` with a random delay between 0 and 1000ms",
            "Send a request on every keystroke — servers are fast",
            "Send requests only on Enter key"
        ],
        "correctIndex": 0,
        "justification": "✓ Debounce collapses rapid keystrokes into one call after the user pauses.\n\n✗ 'Every keystroke' — floods the server and returns out of order.\n✗ 'Random delay' — doesn't prevent storms; still sends a burst.\n✗ 'Only on Enter' — poor UX for search-as-you-type."
    },
    {
        "question": "The user types 'abc', the request for 'ab' returns AFTER the request for 'abc'. What goes wrong, and how do you fix it?",
        "options": [
            "A race condition — the stale 'ab' result overwrites the fresh 'abc' result. Fix: cancel prior requests with AbortController, or track a request ID and ignore stale responses",
            "Nothing — responses are always ordered by request time",
            "The browser re-orders requests automatically by timestamp",
            "The server caches the 'ab' response forever"
        ],
        "correctIndex": 0,
        "justification": "✓ Classic race condition in type-ahead. Two fixes: abort previous request (cleanest with AbortController) or ignore responses with an old ID.\n\n✗ 'Responses ordered by request' — never; network latency varies.\n✗ 'Server caches forever' — unrelated.\n✗ 'Browser re-orders' — browsers do not reorder by request time."
    },
    {
        "question": "You want a loading spinner to show while an AJAX call runs, and hide it whether the call succeeds or fails. Which structure?",
        "options": [
            "Show spinner → set a 5-second timeout → hide spinner",
            "Show spinner → try { await fetch } catch { log } finally { hide spinner } — the `finally` block guarantees cleanup",
            "Never hide it — the browser clears it",
            "Show spinner → call fetch → hide spinner in `.then()` only"
        ],
        "correctIndex": 1,
        "justification": "✓ `finally` runs after both success and failure — the correct place to hide the spinner and re-enable buttons.\n\n✗ 'Hide in .then' — never fires on error; spinner stays forever.\n✗ '5s timeout' — arbitrary; wrong for slow or fast responses.\n✗ 'Browser clears it' — no auto-clearing."
    },
    {
        "question": "Which is the recommended way to attach an authentication token to AJAX requests?",
        "options": [
            "Send the token in the `Authorization: Bearer <token>` header",
            "Put it in the body of every GET request",
            "Store it in `localStorage` and read it in the URL",
            "Append `?token=...` to every URL"
        ],
        "correctIndex": 0,
        "justification": "✓ Bearer tokens go in the Authorization header. Query strings leak into logs, caches, and Referer headers.\n\n✗ 'URL parameter' — leaks the token.\n✗ 'URL with localStorage' — same leakage.\n✗ 'Body of GET' — GET typically has no body."
    },
    {
        "question": "You have three independent API calls that can run in parallel. What's the fastest correct approach?",
        "options": [
            "Use `setTimeout` to stagger them by 100ms each",
            "Use a `for` loop with `await` inside",
            "`await fetch(a); await fetch(b); await fetch(c);` — one after another",
            "`await Promise.all([fetch(a), fetch(b), fetch(c)])` — all start simultaneously and resolve together"
        ],
        "correctIndex": 3,
        "justification": "✓ Promise.all starts all requests concurrently — total wait ≈ slowest request, not the sum.\n\n✗ Sequential awaits — total wait = sum of all latencies.\n✗ 'Staggered timeouts' — slower than parallel, no benefit.\n✗ 'Loop with await' — that's sequential."
    },
    {
        "question": "Which jQuery method is the direct equivalent of `fetch(url).then(r => r.json())`?",
        "options": [
            "`$.json(url)`",
            "`$.ajaxJSON(url)`",
            "`$.getJSON(url, callback)` — fetches and parses JSON in one call",
            "`$.get(url)` — returns text"
        ],
        "correctIndex": 2,
        "justification": "✓ `$.getJSON` combines the request and parsing, like fetch + .json().\n\n✗ `$.get` — returns text by default; needs a dataType hint to parse JSON.\n✗ `$.ajaxJSON` — doesn't exist.\n✗ `$.json` — doesn't exist."
    },
    {
        "question": "In `$.ajax({method:'POST', data: {name: 'A'}})`, how is the body encoded by default?",
        "options": [
            "As raw text",
            "As `application/json`",
            "As `application/x-www-form-urlencoded` — jQuery form-encodes objects by default",
            "As `multipart/form-data`"
        ],
        "correctIndex": 2,
        "justification": "✓ jQuery serializes plain objects to URL-encoded form by default. For JSON, you must explicitly set `contentType: 'application/json'` AND `data: JSON.stringify(obj)`.\n\n✗ 'JSON by default' — a very common misconception.\n✗ 'Multipart' — only when you pass FormData.\n✗ 'Raw text' — not how jQuery handles objects."
    },
    {
        "question": "What's the fetch equivalent of jQuery's `$.ajax({url, error: fn})` behaviour for HTTP 4xx?",
        "options": [
            "You must check `if (!res.ok) throw new Error(...)` — fetch does NOT reject on 4xx/5xx, so you build the equivalent manually",
            "fetch's `.catch()` — it fires for 4xx just like jQuery's error",
            "Return `fetch(url, {rejectOnHttpError: true})`",
            "`fetch.on('error', fn)`"
        ],
        "correctIndex": 0,
        "justification": "✓ jQuery's error callback fires for HTTP failures AND network failures. fetch only rejects on network failures — you must convert HTTP status into a throw yourself.\n\n✗ '.catch() fires for 4xx' — a very common fetch mistake.\n✗ 'fetch.on' — not a real method.\n✗ 'rejectOnHttpError' — no such option."
    },
    {
        "question": "Which jQuery function serializes a form into a query string for AJAX submission?",
        "options": [
            "`$(form).data()`",
            "`$(form).stringify()`",
            "`$(form).serialize()`",
            "`$(form).values()`"
        ],
        "correctIndex": 2,
        "justification": "✓ `.serialize()` builds `a=1&b=2` from successful form controls (with a `name`, not disabled, etc.).\n\n✗ `.data()` — reads data-* attributes.\n✗ `.values()` — doesn't exist.\n✗ `.stringify()` — doesn't exist."
    },
    {
        "question": "You have a `status` of 0 on an XHR — what does that indicate?",
        "options": [
            "The request hasn't been sent yet",
            "The response is empty",
            "The server responded with 200",
            "A network-level failure (offline, DNS, CORS block, or the request never reached a server) — HTTP status codes start at 100"
        ],
        "correctIndex": 3,
        "justification": "✓ Status 0 means no HTTP response was received. The `onerror` event usually fires for these.\n\n✗ 'Server returned 200' — that's `status: 200`.\n✗ 'Empty response' — an empty 200 is still status 200.\n✗ 'Not sent yet' — if not sent, the status is undefined, not 0."
    },
    {
        "question": "You set `Content-Type: application/json` on a fetch call but the server receives an empty body. What's the most likely bug?",
        "options": [
            "Content-Type is case-sensitive and must be lowercase",
            "You need `method: 'PUT'` for JSON",
            "The server doesn't support JSON",
            "You forgot `body: JSON.stringify(obj)` — fetch doesn't auto-serialize; the body must be a string"
        ],
        "correctIndex": 3,
        "justification": "✓ fetch does not stringify objects — `body: obj` sends `[object Object]`, which the server may reject as invalid JSON (appearing empty).\n\n✗ 'Server doesn't support JSON' — unlikely; usually the client is at fault.\n✗ 'PUT required for JSON' — any method can carry JSON.\n✗ 'Case-sensitive' — Content-Type values are case-insensitive."
    },
    {
        "question": "You call `response.json()` twice on the same fetch response. What happens?",
        "options": [
            "The second call re-fetches automatically",
            "The second call returns null",
            "Both calls succeed — the response is cached",
            "The second call throws — the body stream can only be read ONCE. Use `response.clone()` if you need two reads"
        ],
        "correctIndex": 3,
        "justification": "✓ The body is a one-shot stream. Calling `.json()`, `.text()`, or `.blob()` a second time throws `TypeError: Body has already been consumed`.\n\n✗ 'Both succeed' — a common belief that catches people out.\n✗ 'Returns null' — throws, doesn't return null.\n✗ 'Re-fetches' — no auto-refetch."
    },
    {
        "question": "What is the practical difference between an XMLHttpRequest `onerror` and a fetch `.catch()`?",
        "options": [
            "Both fire for every non-2xx status",
            "They are identical in scope",
            "XHR's `onerror` fires for HTTP errors (4xx/5xx); fetch's `.catch()` only fires for network errors",
            "XHR's `onerror` fires ONLY for network errors; fetch's `.catch()` fires for both network and HTTP errors"
        ],
        "correctIndex": 3,
        "justification": "✓ A subtle but important difference: XHR `onerror` fires only for NETWORK errors (not HTTP status); fetch `.catch()` also only fires for network errors. NEITHER fires for 4xx/5xx — you must check status/`res.ok` for HTTP errors.\n\n✗ 'Identical' — different APIs.\n✗ 'XHR fires for HTTP errors' — common belief, but wrong. XHR `onerror` is network-only.\n✗ 'Both fire for non-2xx' — neither does by default."
    },
    {
        "question": "You're fetching from `https://api.example.com` on a page served from `https://www.example.com`. Does CORS apply?",
        "options": [
            "Only if you send credentials",
            "Only for POST requests",
            "No — both are HTTPS and same root domain",
            "Yes — `api.example.com` and `www.example.com` are DIFFERENT hosts, so different origins (host is part of the origin)"
        ],
        "correctIndex": 3,
        "justification": "✓ Origin = protocol + host + port. `api.example.com` ≠ `www.example.com` — subdomains are different hosts, so it's a cross-origin request and CORS applies.\n\n✗ 'Same root domain' — subdomains are separate origins.\n✗ 'Only with credentials' — CORS applies regardless of credentials.\n✗ 'Only POST' — applies to all methods."
    }
];
