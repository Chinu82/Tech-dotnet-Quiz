var quizData = [
    {
        "question": "In an HTML5 document, where must the <title> element appear?",
        "options": [
            "Inside <body> only — it is the visible heading of the page.",
            "Anywhere inside <body>; it is valid in both <head> and <body>.",
            "Inside <head> — it is required there and cannot appear in <body>.",
            "Before <!DOCTYPE html> so the browser knows the page name first."
        ],
        "correctIndex": 2,
        "justification": "✓ Inside <head> — <title> is a metadata element; it must be a descendant of <head>, and every HTML document requires exactly one.\n\n✗ Before <!DOCTYPE html> — the DOCTYPE must always be the very first thing in the document.\n✗ Inside <body> only — <body> uses <h1> for the visible heading; a <title> in the body is invalid.\n✗ Anywhere — the HTML parser silently ignores <title> placed inside <body>."
    },
    {
        "question": "What does the viewport meta tag content=\"width=device-width, initial-scale=1\" actually do?",
        "options": [
            "Sets the viewport width to the device's physical screen width and locks zoom at 1x — the foundation of responsive design.",
            "Blocks users from pinching to zoom, improving reading experience on mobile.",
            "Sets the CSS layout viewport to the device's physical width; combined with initial-scale=1 it also sets the initial zoom level.",
            "Forces the desktop layout to render on mobile browsers by disabling media queries."
        ],
        "correctIndex": 2,
        "justification": "✓ The meta viewport sets the CSS layout viewport width and initial zoom. width=device-width sets it to the screen's CSS pixel width; initial-scale=1 sets the starting zoom. Together they make media queries behave predictably.\n\n✗ 'Locks zoom at 1x' — initial-scale=1 sets the starting zoom, but users can still pinch unless user-scalable=no is set (an accessibility anti-pattern).\n✗ 'Forces desktop layout' — the opposite; without the viewport tag, mobile browsers assume a ~980px layout viewport and scale it down.\n✗ 'Blocks pinch zoom' — user-scalable=no does that, not initial-scale=1. Removing zoom is bad for accessibility."
    },
    {
        "question": "Which statement about the lang attribute on the <html> element is MOST accurate?",
        "options": [
            "It is required for the page to be valid HTML5 and triggers WCAG compliance.",
            "It auto-translates the page content when the browser detects a different locale.",
            "It loads a language-specific stylesheet based on the browser's locale setting.",
            "It tells screen readers, spellcheckers, and search engines the primary language of the content — improving pronunciation and SEO."
        ],
        "correctIndex": 3,
        "justification": "✓ lang declares the natural language of the content. Screen readers pick the correct voice/pronunciation, spellcheckers stop flagging foreign words, and search engines match results to user locale.\n\n✗ 'Auto-translates' — lang never triggers translation; only Google Translate or similar tools do.\n✗ 'Loads a stylesheet' — no such mechanism exists; language is not a CSS feature.\n✗ 'Required for HTML5 validity' — lang is strongly recommended but not required by the validator. It helps WCAG Level A conformance but doesn't 'trigger' compliance automatically."
    },
    {
        "question": "Why do browsers require <meta charset=\"UTF-8\"> to appear within the first ~1024 bytes of the document?",
        "options": [
            "Because the parser must know the encoding before it reads any non-ASCII bytes — otherwise it would mis-decode the rest of the file.",
            "It's a legacy requirement from HTML 4 that HTML5 no longer enforces.",
            "Because the browser caches the meta tag early for faster rendering.",
            "It's required by the W3C validator but browsers don't actually care."
        ],
        "correctIndex": 0,
        "justification": "✓ Bytes are decoded into characters before the parser sees them. If the encoding declaration came late, the parser would have already mis-read the earlier bytes using an assumed encoding — leading to mojibake (garbled characters).\n\n✗ 'Legacy HTML 4 rule' — HTML5 still requires it and browsers enforce it (1000 bytes is the current limit).\n✗ 'Caches for speed' — caching has nothing to do with charset placement.\n✗ 'Only validator requirement' — browsers absolutely enforce this; a late charset declaration causes visible rendering bugs."
    },
    {
        "question": "What is the difference between <script defer> and <script async>?",
        "options": [
            "They are identical — both wait for HTML parsing to finish before running.",
            "defer waits for HTML parsing to finish then runs in order; async runs as soon as it downloads, in unpredictable order.",
            "Both block HTML parsing while the script downloads and executes.",
            "async waits for parsing to finish; defer runs immediately without blocking parsing."
        ],
        "correctIndex": 1,
        "justification": "✓ defer downloads in parallel, runs after parsing finishes, executes in document order. async downloads in parallel, executes immediately when ready, order is nondeterministic. Neither blocks the parser like a bare <script>.\n\n✗ 'Both wait for parsing' — only defer waits; async can fire mid-parse.\n✗ 'Reversed' — you've mixed up the two; async runs as soon as it's ready.\n✗ 'Both block parsing' — the opposite; that's a plain <script> with no attribute."
    },
    {
        "question": "You're building a blog post page. Which element best wraps the actual blog post content so a screen reader can announce it as a standalone item?",
        "options": [
            "<section>",
            "<main>",
            "<article>",
            "<div class=\"post\">"
        ],
        "correctIndex": 2,
        "justification": "✓ <article> — self-contained content that could be syndicated (RSS, print, repost) and makes sense on its own. Blog posts, comments, product cards are the canonical uses.\n\n✗ <section> — a thematic grouping with a heading; usually part of a larger whole, not standalone.\n✗ <main> — wraps the dominant content of the page once; contains articles, not one.\n✗ <div> — no semantic meaning; screen readers can't announce it as a landmark."
    },
    {
        "question": "Which tag should wrap tangential content like a sidebar, pull quote, or related links — content that is related but not essential to the main flow?",
        "options": [
            "<section>",
            "<article>",
            "<div class=\"sidebar\">",
            "<aside>"
        ],
        "correctIndex": 3,
        "justification": "✓ <aside> is a landmark for content tangentially related to the surrounding content — sidebars, ads, callouts, related links, author bios.\n\n✗ <div class=\"sidebar\"> — no semantic meaning; assistive tech can't jump to it as a landmark.\n✗ <section> — for thematic groupings that ARE part of the main flow.\n✗ <article> — for self-contained, syndicatable content that could stand alone."
    },
    {
        "question": "What is the required relationship between <section> and heading elements?",
        "options": [
            "<section> and headings are unrelated; headings are only used in <article>.",
            "Every <section> should have an accessible name — usually via a heading (h2–h6) or aria-label — so it isn't just a meaningless wrapper.",
            "Every <section> must contain an <h1>.",
            "Headings are prohibited inside <section>; use <header> instead."
        ],
        "correctIndex": 1,
        "justification": "✓ The HTML spec says a <section> should have an accessible name (typically a heading or aria-label). Otherwise it's a <div> with extra meaning.\n\n✗ 'Must contain h1' — any heading level works; which level depends on the document outline.\n✗ 'Headings prohibited' — headings are exactly what most sections use as their name.\n✗ 'Only in <article>' — headings belong anywhere; <article> is not special here."
    },
    {
        "question": "A <header> element placed inside an <article> is semantically different from a top-level <header>. What does it represent in that context?",
        "options": [
            "It makes the article's content display at the top of the viewport with position: sticky.",
            "It represents the article's introductory content (title, byline, metadata) — the same tag, but scoped to the article.",
            "It is invalid — only one <header> per page is allowed.",
            "It is ignored by assistive tech because only the page-level <header> is a landmark."
        ],
        "correctIndex": 1,
        "justification": "✓ <header> inside an <article> is the article's own header — its title, author, date. Multiple <header> tags per page are allowed, one per sectioning element.\n\n✗ 'Only one per page' — the spec allows one <header> per sectioning content (page, article, section).\n✗ 'Position: sticky' — headers have no default styling; only landmarks matter.\n✗ 'Ignored by assistive tech' — nested <header> still contributes structure; only the page-level one is a banner landmark."
    },
    {
        "question": "Which choice accurately describes the landmark role that <nav> contributes, and when NOT to use it?",
        "options": [
            "<nav> is a 'navigation' landmark — but only use it for major navigation blocks, not every link group. Footer link lists, for example, usually don't need <nav>.",
            "<nav> is a 'navigation' landmark — every group of links should be wrapped in one to maximize accessibility.",
            "<nav> is purely cosmetic and provides no accessibility benefit.",
            "<nav> is 'navigation' landmark — required on every page for WCAG compliance."
        ],
        "correctIndex": 0,
        "justification": "✓ <nav> marks major navigation blocks. Wrapping every link list (footer, in-article links) creates 'landmark pollution' and defeats the purpose — screen reader users want a short landmark list.\n\n✗ 'Every link group' — that's exactly the overuse that hurts.\n✗ 'Purely cosmetic' — <nav> IS exposed as a navigation landmark; screen readers jump to it by key.\n✗ 'Required for WCAG' — WCAG doesn't mandate <nav>; other landmarks may be more appropriate for some link sets."
    },
    {
        "question": "Which is TRUE about <main>?",
        "options": [
            "<main> automatically becomes a scrollable region with overflow: auto.",
            "Multiple <main> elements are allowed if each corresponds to a different layout column.",
            "<main> must be a child of <body>; nesting it inside a <div> is invalid.",
            "There should be exactly one visible <main> per page; it must not contain repeated content like site-wide navigation or footers."
        ],
        "correctIndex": 3,
        "justification": "✓ <main> wraps the primary content of the page — exactly one visible instance. It excludes repeated content like headers, footers, and sidebars.\n\n✗ 'Multiple allowed' — only one <main> should be visible per page (multiple hidden <main>s for templating are technically allowed but rare).\n✗ 'Must be child of <body>' — <main> can be nested inside a <div>; validators don't require a direct <body> child.\n✗ 'overflow: auto' — no default styling; scroll behaviour requires explicit CSS."
    },
    {
        "question": "Which tag should be used for a set of related links (like breadcrumbs or pagination) that IS part of the main flow?",
        "options": [
            "<menu> — the modern replacement for link lists.",
            "<nav> — navigation landmark for the set.",
            "<aside> — related links go in asides.",
            "<div> — links don't need a landmark."
        ],
        "correctIndex": 1,
        "justification": "✓ <nav> is appropriate for any meaningful navigation block, including breadcrumbs and pagination inside an article. The 'only major nav' rule applies to site-wide navigation, not to smaller flow-relevant navs.\n\n✗ <menu> — semantically a list of commands; some browsers style it oddly, and it's rarely the right choice.\n✗ <aside> — for tangential content; breadcrumbs and pagination are part of the flow.\n✗ <div> — works, but misses the navigation landmark."
    },
    {
        "question": "What is the difference between <section> and <div>?",
        "options": [
            "<section> is a themed block with a heading; <div> is a generic wrapper with no semantic meaning.",
            "<section> is deprecated in HTML5; use <div> plus a class instead.",
            "They are interchangeable — the choice is purely stylistic.",
            "<section> cannot be styled with CSS, but <div> can."
        ],
        "correctIndex": 0,
        "justification": "✓ <section> has meaning — it groups thematically related content, normally with a heading. <div> has no meaning and is used only when no semantic tag fits.\n\n✗ 'Interchangeable' — semantics differ; <section> shows up in the document outline and assistive tech exposes it.\n✗ 'Cannot be styled' — <section> styles exactly like <div>; both are generic boxes.\n✗ 'Deprecated' — <section> is a first-class HTML5 semantic element."
    },
    {
        "question": "Which tag has NO default styling in any major browser AND no accessibility landmark, making it the correct choice when no semantic fits?",
        "options": [
            "<span>",
            "<article>",
            "<section>",
            "<div>"
        ],
        "correctIndex": 3,
        "justification": "✓ <div> — a block-level generic container. No landmark, no default styles, no meaning. Use when you need a block wrapper and nothing semantic applies.\n\n✗ <section> — has landmark-like semantics; creates an entry in the document outline.\n✗ <article> — self-contained content semantics.\n✗ <span> — generic but inline-level, not block-level. Block layout requires different handling."
    },
    {
        "question": "Which pair of HTML5 elements is responsible for marking up the site-wide footer and the site-wide header respectively?",
        "options": [
            "<footer> and <header> — when they are direct children of <body>, they become 'contentinfo' and 'banner' landmarks.",
            "<contentinfo> and <banner> — HTML5 renamed them.",
            "<bottom> and <top> — the modern replacements.",
            "<div class=\"footer\"> and <div class=\"header\"> — the only valid pattern."
        ],
        "correctIndex": 0,
        "justification": "✓ <footer> and <header> — when direct children of <body> (or not nested in sectioning content), they map to the contentinfo and banner ARIA landmarks.\n\n✗ '<bottom>' / '<top>' — these tags do not exist in HTML.\n✗ '<div class=...>' — works visually but provides no landmark to assistive tech.\n✗ '<contentinfo>' / '<banner>' — these are ARIA roles, not HTML tags; the elements are <footer> and <header>."
    },
    {
        "question": "You want to emphasize that a warning is important so a screen reader changes its inflection. Which element should you use?",
        "options": [
            "<mark>",
            "<b>",
            "<strong>",
            "<span class=\"important\">"
        ],
        "correctIndex": 2,
        "justification": "✓ <strong> conveys strong importance — assistive tech may change emphasis, and it counts for document semantics.\n\n✗ <b> — purely visual bold; no semantic importance is conveyed.\n✗ <mark> — highlights text as relevant to the current context (search hits); doesn't imply importance.\n✗ <span class=\"important\"> — no built-in semantics; screen readers only 'hear' the class if the site maps it to a landmark, which most don't."
    },
    {
        "question": "Which element indicates the defining instance of a term in running text — the exact word being introduced or explained?",
        "options": [
            "<abbr>",
            "<cite>",
            "<var>",
            "<dfn>"
        ],
        "correctIndex": 3,
        "justification": "✓ <dfn> — 'definition' — wraps the term being defined. Often paired with <abbr> or <strong> for the full form.\n\n✗ <abbr> — for abbreviations/acronyms (with title=).\n✗ <var> — for variables in math/programming context.\n✗ <cite> — for the TITLE of a creative work (film, book, article) — not a defined term, and not a quotation."
    },
    {
        "question": "What is <cite> used for?",
        "options": [
            "The title of a work — book, film, article, song, etc.",
            "A short inline quotation.",
            "A block-level quotation.",
            "A reference to a source document via href."
        ],
        "correctIndex": 0,
        "justification": "✓ <cite> marks the title of a work. Browsers usually italicize it. It is NOT a quotation — that's <q> or <blockquote>.\n\n✗ 'Short quote' — that's <q>.\n✗ 'Reference with href' — no such use; <a> handles links, <cite> has no href.\n✗ 'Block quote' — that's <blockquote>."
    },
    {
        "question": "Which element should wrap user input typed on a keyboard, like Ctrl+C?",
        "options": [
            "<kbd>",
            "<var>",
            "<samp>",
            "<code>"
        ],
        "correctIndex": 0,
        "justification": "✓ <kbd> — keyboard input. Often used with <kbd> tags nested or alongside modifier keys.\n\n✗ <code> — for code (programmatic text), not keystrokes.\n✗ <var> — for variables, not keys.\n✗ <samp> — for program output ('sample output'), not user input."
    },
    {
        "question": "You want to show the output of a program in a doc page. Which tag best fits?",
        "options": [
            "<output>",
            "<samp>",
            "<code>",
            "<pre>"
        ],
        "correctIndex": 1,
        "justification": "✓ <samp> — 'sample output' — represents output produced by another program or system.\n\n✗ <output> — an HTML form element tied to a calculation result (e.g., a live sum), not for static documentation output.\n✗ <code> — represents code itself, not its output.\n✗ <pre> — preserves whitespace; often used WITH <samp> inside, but <pre> alone doesn't mark it as output."
    },
    {
        "question": "Which of the following is a BLOCK-level quote element that should usually include a cite attribute?",
        "options": [
            "<quote>",
            "<blockquote>",
            "<q>",
            "<em>"
        ],
        "correctIndex": 1,
        "justification": "✓ <blockquote> — a block quote (usually indented). The cite attribute carries the URL of the source, though browsers don't render it visibly.\n\n✗ <q> — an inline short quote; browsers add quotation marks around it automatically.\n✗ <quote> — not a valid HTML element.\n✗ <em> — emphasis, not a quote."
    },
    {
        "question": "What does <time datetime=\"2024-12-06T14:30\"> accomplish?",
        "options": [
            "It caches the element's rendering until that time — the browser doesn't show it before.",
            "It renders the human-readable label next to a machine-readable value — search engines and screen readers can parse the datetime attribute reliably.",
            "It applies CSS that formats the text into ISO 8601 automatically.",
            "It schedules the element to be hidden after that datetime passes."
        ],
        "correctIndex": 1,
        "justification": "✓ The visible text can be anything; the datetime attribute carries the canonical machine-readable value for parsing by search engines, screen readers, and scripts.\n\n✗ 'CSS formats ISO 8601' — no CSS applies to datetime; the visible text is what you write.\n✗ 'Hidden after datetime passes' — no such behaviour; only JS can implement that.\n✗ 'Delayed rendering' — no browser delays element rendering based on <time>."
    },
    {
        "question": "Which is TRUE about <b> vs <strong>, and <i> vs <em>?",
        "options": [
            "<b> and <i> have been removed from HTML5 — only <strong> and <em> are valid.",
            "The first letter versions are deprecated and will stop rendering soon.",
            "The lowercase and uppercase versions differ: <B> is bold, <b> is only styling.",
            "<b>/<i> are purely presentational; <strong>/<em> carry semantic meaning. Both pairs remain valid HTML5 and should be chosen based on meaning, not just looks."
        ],
        "correctIndex": 3,
        "justification": "✓ <b>/<i> are presentational (bold/italic with no semantics) but still valid HTML5. <strong>/<em> convey importance and emphasis. Pick based on meaning, not appearance.\n\n✗ 'Deprecated soon' — both pairs are valid; nothing is being removed.\n✗ 'Removed in HTML5' — <b> and <i> are explicitly defined in HTML5.\n✗ 'Case matters' — HTML tags are case-insensitive; <B> and <b> are identical."
    },
    {
        "question": "You want an ordered list starting at 5. Which is correct?",
        "options": [
            "<ol first=\"5\">",
            "<ol value=\"5\">",
            "<ol start=\"5\">",
            "<ol begin=\"5\">"
        ],
        "correctIndex": 2,
        "justification": "✓ <ol start=\"5\"> sets the initial counter value. Valid on <ol>. Type (1, A, a, I, i) controls the numbering style.\n\n✗ begin — no such attribute.\n✗ value — applies to <li>, not <ol>. Setting value on <ol> is invalid.\n✗ first — no such attribute."
    },
    {
        "question": "What is the CORRECT nesting of a description list with multiple definitions for one term?",
        "options": [
            "<dl><dd>Word</dd><dt>Meaning 1</dt></dl>",
            "<dl><dt>Word</dt><dd>Meaning 1</dd><dd>Meaning 2</dd></dl>",
            "<dl><li>Word</li><li>Meaning</li></dl>",
            "<dl><dt>Word</dt><dt>Meaning 1</dt><dd>Meaning 2</dd></dl>"
        ],
        "correctIndex": 1,
        "justification": "✓ <dl> contains one or more <dt>+<dd> groups. A single <dt> may be followed by multiple <dd> elements — one per meaning.\n\n✗ Two <dt> followed by one <dd> — valid structure, but means 'two terms share one definition', not 'one term has two meanings'.\n✗ <dd> before <dt> — the order is <dt> (term) then <dd> (definition), not reversed.\n✗ <li> inside <dl> — <li> only lives inside <ul>/<ol>."
    },
    {
        "question": "What does the reversed attribute on <ol> do?",
        "options": [
            "Displays the list from the last item to the first.",
            "Renders the items right-to-left.",
            "Numbers the list in descending order (n, n-1, …, 1).",
            "Applies text-transform: reverse (invalid CSS)."
        ],
        "correctIndex": 2,
        "justification": "✓ reversed reverses the numbering sequence, so a 5-item list numbers 5, 4, 3, 2, 1. Combined with start=n, you can number down from any value.\n\n✗ 'Right-to-left' — that's dir=\"rtl\".\n✗ 'Reorders items' — items stay in source order; only the counters descend.\n✗ 'text-transform' — reversed is an HTML attribute, not CSS."
    },
    {
        "question": "Which is TRUE about <ul> containing arbitrary elements (not just <li>)?",
        "options": [
            "Any block element is allowed as a direct child — the browser inserts implicit <li> wrappers.",
            "<div> is allowed if the list has no visual markers.",
            "Only <li> is allowed as a direct child of <ul>, <ol>, or <menu>.",
            "<li> and <div> are both allowed as direct children."
        ],
        "correctIndex": 2,
        "justification": "✓ Only <li> is valid as a direct child of <ul>/<ol>/<menu>. Even <div> wrappers between <ul> and <li> are invalid.\n\n✗ 'Implicit wrapping' — HTML has no such rule.\n✗ '<div> allowed' — invalid; validators flag it.\n✗ 'Both allowed' — only <li>; not <div>."
    },
    {
        "question": "What is <menu> in modern HTML5?",
        "options": [
            "A deprecated element — replaced by <nav>.",
            "Semantically equivalent to <ul> but intended for lists of commands or interactive items.",
            "A block-level container for site-wide navigation only.",
            "A CSS-only concept with no HTML counterpart."
        ],
        "correctIndex": 1,
        "justification": "✓ <menu> is essentially a semantic <ul> for lists of commands. Many browsers render it exactly like <ul>; use it when the list represents a toolbar, context menu, or set of actions.\n\n✗ 'Deprecated' — the HTML5.1 specification brought <menu> back, and it remains valid.\n✗ 'CSS-only' — <menu> is a real HTML element.\n✗ 'Site-wide nav only' — that's <nav>. <menu> is for command lists."
    },
    {
        "question": "What does href=\"#\" actually do when clicked?",
        "options": [
            "Scrolls to the top of the current page (navigates to the empty fragment).",
            "Throws an error because the fragment is empty.",
            "Nothing — it is the recommended 'no-op' link.",
            "Reloads the current page."
        ],
        "correctIndex": 0,
        "justification": "✓ href=\"#\" navigates to the empty fragment — which browsers treat as the top of the document, so the page scrolls up. Many developers think it 'does nothing'.\n\n✗ 'Does nothing' — the common misconception. If you truly want a no-op, use href=\"javascript:void(0)\" or a <button>.\n✗ 'Reloads' — reload requires href=\"\" or href=\".\" — a bare # does not reload.\n✗ 'Error' — no error; # is a valid fragment."
    },
    {
        "question": "Which pair of attributes together is the recommended safe pattern for opening a link in a new tab?",
        "options": [
            "target=\"_parent\" and rel=\"noopener\"",
            "target=\"blank\" and rel=\"_new\"",
            "target=\"_blank\" and rel=\"noopener\"",
            "target=\"_new\" and rel=\"external\""
        ],
        "correctIndex": 2,
        "justification": "✓ target=\"_blank\" opens a new tab. rel=\"noopener\" prevents the new page from accessing window.opener — protecting against reverse tabnabbing. rel=\"noreferrer\" is a common companion but not strictly required.\n\n✗ _new — not a special target name; it's treated as a named frame.\n✗ blank — without the underscore, it becomes a named window, not a new tab.\n✗ _parent — targets the parent frame, not a new tab."
    },
    {
        "question": "What does the download attribute on <a> do?",
        "options": [
            "Compresses the file before downloading.",
            "Forces the browser to save the linked file instead of navigating to it, optionally with a suggested filename.",
            "Only works with same-origin files — that is why it can seem to fail cross-origin.",
            "Marks the file as offline-available via a service worker."
        ],
        "correctIndex": 1,
        "justification": "✓ download hints the browser to save rather than open the file. The optional value suggests the filename: download=\"report.pdf\".\n\n✗ 'Compresses' — no compression is applied.\n✗ 'Offline-available' — that's a service worker feature, not download.\n✗ 'Only same-origin' — that's a real limitation of download, but this option phrases the definition as 'that's the whole point', which is wrong. download is genuinely useful for same-origin files."
    },
    {
        "question": "What does the mailto: scheme in an href do?",
        "options": [
            "Sends an email directly from the browser without a mail client.",
            "Opens the user's default email client with a new message — optionally pre-filled with to, subject, cc, and body parameters.",
            "Uploads the page's content to a server.",
            "Validates the user's email address before sending."
        ],
        "correctIndex": 1,
        "justification": "✓ mailto: hands off to the OS default mail client. Supports query parameters: ?subject=...&body=...&cc=.... It does not send anything itself.\n\n✗ 'Sends directly' — mailto never sends; it only composes.\n✗ 'Uploads' — no such thing.\n✗ 'Validates' — no validation is performed."
    },
    {
        "question": "Which is TRUE about anchor links to a specific fragment (like href=\"#section-2\")?",
        "options": [
            "Only work on the same page; cross-page fragments are not supported.",
            "Target elements must have a matching class attribute.",
            "Target elements must have a matching id attribute (name also worked in HTML4 but is obsolete).",
            "Require JavaScript to scroll."
        ],
        "correctIndex": 2,
        "justification": "✓ The fragment matches an element's id. Cross-page fragments work too (page.html#section-2). The old <a name=\"section-2\"> pattern is obsolete.\n\n✗ 'Same-page only' — cross-page fragments work fine.\n✗ 'class matches' — fragments match id, not class.\n✗ 'Requires JS' — native browser behaviour, no JS needed."
    },
    {
        "question": "What is the effect of rel=\"nofollow\" on an <a> element?",
        "options": [
            "It signals to search engines that the link should not pass ranking credit — used for paid links and untrusted user content.",
            "The browser refuses to follow the link.",
            "Disables the link's href attribute.",
            "Opens the link in the same tab always."
        ],
        "correctIndex": 0,
        "justification": "✓ nofollow is an SEO hint. Google and others use it to avoid passing PageRank — used for user-generated content and paid links to comply with Google's guidelines.\n\n✗ 'Browser refuses' — browsers ignore nofollow entirely; users can still click.\n✗ 'Same tab' — that's the default; rel doesn't affect target.\n✗ 'Disables href' — href still works for users."
    },
    {
        "question": "What does tel: do in an href?",
        "options": [
            "Sends an SMS message via the OS.",
            "Opens the phone dialer on supported devices (mobile), pre-filling the number — a no-op on desktops without telephony.",
            "Only works inside <form> elements.",
            "Validates that the number is a real E.164 number."
        ],
        "correctIndex": 1,
        "justification": "✓ tel:+15551234567 triggers the OS dialer. On phones, tapping the link offers to call. On desktops, usually nothing happens.\n\n✗ 'Sends SMS' — that's sms:.\n✗ 'Validates E.164' — no validation; anything after tel: is passed through.\n✗ 'Only inside <form>' — works anywhere an <a> works."
    },
    {
        "question": "Which is TRUE about alt=\"\" (empty alt) versus omitting alt entirely?",
        "options": [
            "alt=\"\" is only for icons under 32px; larger images need descriptions.",
            "alt=\"\" tells assistive tech 'this image is decorative, skip it'; omitting alt causes screen readers to announce the filename or say 'image' with no context.",
            "They are equivalent — both fail to describe the image.",
            "Omitting alt is invalid HTML5; alt=\"\" is required for all images."
        ],
        "correctIndex": 1,
        "justification": "✓ alt=\"\" marks an image as decorative — screen readers skip it. Missing alt is a fallback case; screen readers may read the filename or emit 'image'. The two are NOT equivalent.\n\n✗ 'Equivalent' — they behave very differently for users.\n✗ 'alt required for all' — alt is required on <img> only when the image conveys information; decorative images use alt=\"\".\n✗ 'Only for small icons' — decorative images of any size use alt=\"\"."
    },
    {
        "question": "What does loading=\"lazy\" on <img> actually do?",
        "options": [
            "Defers loading until the image is near the viewport — improves initial page load but can hurt LCP (Largest Contentful Paint) if applied to the hero image.",
            "Blocks the page from rendering until the image is loaded.",
            "Prevents the image from being cached, so it always loads fresh.",
            "Loads the image at reduced quality until the user hovers."
        ],
        "correctIndex": 0,
        "justification": "✓ loading=\"lazy\" delays the network request until the image is close to the viewport. Great for off-screen images; harmful for above-the-fold hero images (they become LCP-blocking).\n\n✗ 'Reduced quality' — no quality change; only timing of the request.\n✗ 'Prevents caching' — caching is independent of loading.\n✗ 'Blocks rendering' — the opposite; lazy defers, doesn't block."
    },
    {
        "question": "What problem do srcset and sizes on <img> actually solve?",
        "options": [
            "They create a slideshow of images that transition based on breakpoints.",
            "They let the browser pick the best-sized image file for the current viewport and DPR — saving bandwidth on small screens while getting crisp images on retina displays.",
            "They crop the image server-side based on the viewport.",
            "They compress the image to WebP on the fly."
        ],
        "correctIndex": 1,
        "justification": "✓ srcset lists candidate images with width or density descriptors; sizes describes how wide the image will be rendered. The browser chooses the cheapest candidate that fits.\n\n✗ 'Crops server-side' — no cropping; no server involvement.\n✗ 'Slideshow' — srcset isn't about animation.\n✗ 'WebP conversion' — that's the server's job (or <picture> with <source type>); srcset doesn't convert formats."
    },
    {
        "question": "When should you use <picture> instead of a plain <img>?",
        "options": [
            "For art direction (different crops per breakpoint) or to serve modern formats like WebP/AVIF with a fallback.",
            "When you want a slideshow effect.",
            "Whenever you have more than one image on a page.",
            "Only when the image is animated."
        ],
        "correctIndex": 0,
        "justification": "✓ <picture> lets you specify multiple <source> candidates with media queries and format types. Ideal for art direction (mobile gets a portrait crop, desktop gets landscape) and modern-format fallback.\n\n✗ 'Slideshow' — no animation in <picture>.\n✗ 'More than one image' — every image can use <img>; <picture> is for <source> fallback cases.\n✗ 'Animated only' — animation is a GIF/APNG/WebP concern, not a <picture> concern."
    },
    {
        "question": "What is the correct relationship between <figure> and <figcaption>?",
        "options": [
            "<figure> goes inside <figcaption> so the caption can sit around the image.",
            "<figcaption> is the first or last child of <figure>, providing its caption; any other position is invalid.",
            "<figcaption> must be the very first child of <figure> only.",
            "They are unrelated — <figcaption> works anywhere on the page."
        ],
        "correctIndex": 1,
        "justification": "✓ <figcaption> must be the first OR last child of <figure>. The middle position is invalid HTML.\n\n✗ '<figure> inside <figcaption>' — backwards; <figure> is the outer wrapper.\n✗ 'Unrelated' — <figcaption> is only valid inside <figure>.\n✗ 'First only' — last is also valid and common."
    },
    {
        "question": "Why specify width and height attributes on <img> even when CSS controls the rendered size?",
        "options": [
            "They give the browser an intrinsic aspect ratio to reserve space for, preventing layout shift (CLS) — CSS can override the rendered size while the ratio is preserved.",
            "They override any CSS applied to the image, so you always get the correct size.",
            "They are required for the image to load.",
            "They increase the image quality on high-DPI displays."
        ],
        "correctIndex": 0,
        "justification": "✓ width and height set the intrinsic aspect ratio. Even with CSS width:100%; height:auto, the browser reserves space before the image loads, preventing Cumulative Layout Shift (CLS).\n\n✗ 'Required to load' — not required; browsers render without them but with layout shift.\n✗ 'Overrides CSS' — CSS wins; the attributes only feed the ratio calculation.\n✗ 'High-DPI quality' — quality is chosen via srcset, not width/height attributes."
    },
    {
        "question": "What does the decoding attribute on <img> control?",
        "options": [
            "The maximum file size the browser will decode.",
            "Whether the browser decodes the image synchronously (blocking rendering) or asynchronously (off the critical path) — a hint, not a requirement.",
            "Whether the image is compressed server-side.",
            "Which image format to serve."
        ],
        "correctIndex": 1,
        "justification": "✓ decoding=\"sync\" or \"async\" is a hint to the renderer about when to decode. async decodes off the critical path; sync decodes before rendering. It is advisory — browsers may ignore.\n\n✗ 'Format selection' — that's <picture><source type> or srcset.\n✗ 'Server compression' — not client-controlled here.\n✗ 'Max size' — no such limit."
    },
    {
        "question": "Which is the REQUIRED role of <caption> in an accessible table?",
        "options": [
            "It automatically becomes a column header for the first column.",
            "It must be the first child of <table>; it provides a programmatic name so screen readers can announce what the table is about.",
            "It can appear anywhere in the table and acts like a title.",
            "It is optional and rarely used — tables are described by their heading outside."
        ],
        "correctIndex": 1,
        "justification": "✓ <caption> must be the first child of <table>. It gives the table a programmatic name — crucial for screen reader users navigating complex tables.\n\n✗ 'Anywhere' — first-child position is required by the spec.\n✗ 'Optional/rarely used' — required for accessibility best practice on data tables.\n✗ 'Column header' — captions describe the whole table; they don't act as a column header."
    },
    {
        "question": "A cell spans two columns horizontally. What is correct?",
        "options": [
            "<td rowspan='horizontal-2'>",
            "<td rowspan=\"2\">",
            "<th span=\"2\">",
            "<td colspan=\"2\">"
        ],
        "correctIndex": 3,
        "justification": "✓ colspan spans horizontally (across columns). The rows below must omit the corresponding cell to keep the grid rectangular.\n\n✗ rowspan — spans vertically, not horizontally.\n✗ <th span> — span isn't a valid attribute on <th>; only colspan and rowspan.\n✗ 'horizontal-2' — not a value rowspan accepts."
    },
    {
        "question": "Why is the scope attribute on <th> important?",
        "options": [
            "It marks the cell as a sticky header.",
            "It explicitly tells assistive tech whether the header applies to a column (col) or a row (row) — improving table navigation for screen reader users.",
            "It limits the header cell's width to the column.",
            "It prevents the cell from being selectable with the mouse."
        ],
        "correctIndex": 1,
        "justification": "✓ scope=\"col\" or scope=\"row\" declares the header's coverage. Screen readers use this to announce 'Score: 95' correctly when reading a data cell.\n\n✗ 'Limits width' — scope has no visual effect.\n✗ 'Sticky header' — that's position: sticky via CSS.\n✗ 'Not selectable' — irrelevant; that would be user-select CSS."
    },
    {
        "question": "What does <colgroup> enable that CSS alone cannot do as easily?",
        "options": [
            "Adding decorative borders to the table only.",
            "Enabling sorting of the table's data.",
            "Applying widths and limited styles (background, border, visibility) to entire columns without styling each <td> individually — useful for large tables.",
            "Hiding rows based on viewport size."
        ],
        "correctIndex": 2,
        "justification": "✓ <colgroup> with <col> children applies a small set of CSS properties (width, background, border, visibility) to whole columns at once — no per-cell styling needed.\n\n✗ 'Decorative borders only' — it does much more than borders.\n✗ 'Hiding rows' — <col> affects columns, not rows.\n✗ 'Sorting' — sorting requires JS; <colgroup> is purely visual."
    },
    {
        "question": "Which element correctly contains the table's header rows?",
        "options": [
            "<tbody>",
            "<thead>",
            "<th>",
            "<head>"
        ],
        "correctIndex": 1,
        "justification": "✓ <thead> groups header rows. It improves accessibility, allows CSS to style headers separately, and lets the browser repeat headers across pages when printing.\n\n✗ <tbody> — for body rows.\n✗ <th> — an individual header CELL, not a row group.\n✗ <head> — for document metadata; not valid inside <table>."
    },
    {
        "question": "Why should layout tables (using <table> to arrange page content) be avoided?",
        "options": [
            "They trigger a HTML5 validator error that blocks rendering.",
            "Screen readers announce them as data tables, confusing users; they also complicate responsive layouts and add unnecessary DOM noise.",
            "CSS cannot style <table> elements, so layout is impossible.",
            "Browsers no longer support <table>."
        ],
        "correctIndex": 1,
        "justification": "✓ Layout tables are anti-patterns: assistive tech tries to navigate them as data tables, responsive reflow is painful, and modern CSS (Flexbox, Grid) does the job better.\n\n✗ 'No longer supported' — <table> is fully supported; the issue is semantics.\n✗ 'CSS cannot style' — tables style fine; the problem is accessibility.\n✗ 'Blocks rendering' — validators warn but don't block."
    },
    {
        "question": "What does <tfoot> actually contribute beyond visual grouping?",
        "options": [
            "A semantic footer for the table (totals, footnotes), often repeated across printed pages, and usable as a landmark for assistive tech navigation.",
            "It automatically applies bold styling to the bottom row.",
            "It must be placed before <tbody> in the HTML source, otherwise the table breaks.",
            "Nothing — it's purely cosmetic."
        ],
        "correctIndex": 0,
        "justification": "✓ <tfoot> groups footer content — totals, source notes. Browsers may repeat it when printing. Its position in the source can be before or after <tbody>, though historically the spec allowed it before <tbody> for parsing reasons.\n\n✗ 'Cosmetic only' — semantic value exists.\n✗ 'Must be before tbody' — HTML5 allows both orders; visual rendering is same.\n✗ 'Auto bold' — no automatic styling."
    },
    {
        "question": "A user pastes a table into a screen reader. Which combination gives the BEST experience?",
        "options": [
            "<table border=\"1\"> with implicit <tr> / <td> only — most compact.",
            "<caption> + <th scope> + well-structured <thead>/<tbody> + no <td> spanning without adjusting rows below.",
            "<th scope> without <caption> — captions are optional.",
            "<caption> alone — it's enough."
        ],
        "correctIndex": 1,
        "justification": "✓ Full structure matters: caption names the table, scope explains header coverage, thead/tbody separates metadata from data, and row spans must be adjusted to keep the grid rectangular.\n\n✗ 'Caption alone' — you still need scope for proper cell-to-header association.\n✗ 'Without caption' — caption is strongly recommended for accessibility.\n✗ 'border=1' — the border attribute is deprecated for styling; use CSS."
    },
    {
        "question": "What is the relationship between <label for=\"x\"> and the input it labels?",
        "options": [
            "The for value must match the input's class attribute.",
            "The for value is optional — clicking anywhere on the form focuses the input.",
            "The for value must match the input's id attribute — that id must be unique on the page.",
            "The for value must match the input's name attribute."
        ],
        "correctIndex": 2,
        "justification": "✓ for must reference the input's id. Matching name attribute is a common mistake — that's for form submission, not labelling.\n\n✗ 'Matches name' — the most common misconception. name is for server submission.\n✗ 'Matches class' — invalid; classes can repeat.\n✗ 'Optional' — for is optional only if you nest the input inside the label."
    },
    {
        "question": "In a <form>, what is the DEFAULT HTTP method when none is specified?",
        "options": [
            "POST",
            "GET",
            "PUT",
            "HEAD"
        ],
        "correctIndex": 1,
        "justification": "✓ The default method is GET — data is appended to the URL as a query string, visible to the user and search engines. Always specify method=\"post\" for sensitive or mutating operations.\n\n✗ POST — must be explicit; not the default.\n✗ PUT — not valid on <form>.\n✗ HEAD — no request body; not relevant for forms."
    },
    {
        "question": "What does enctype=\"multipart/form-data\" enable, and when is it REQUIRED?",
        "options": [
            "Encrypts the form data end-to-end.",
            "Encodes the form so binary file uploads work — required whenever the form contains <input type=\"file\">. The default application/x-www-form-urlencoded cannot carry file bytes.",
            "Compresses form data before submission.",
            "Adds a CORS header to the request."
        ],
        "correctIndex": 1,
        "justification": "✓ multipart/form-data is required for file uploads. The default encoding (urlencoded) cannot represent binary content. The browser also auto-sets the correct Content-Type with the boundary.\n\n✗ 'Compresses' — encoding is not compression.\n✗ 'Encrypts' — encryption requires HTTPS; multipart only changes encoding.\n✗ 'CORS header' — CORS is a server-side concern; enctype has no CORS role."
    },
    {
        "question": "Which is TRUE about the required attribute on an <input>?",
        "options": [
            "It disables the field until a value is entered.",
            "It guarantees the server will reject the form if the field is empty.",
            "It only works for <input type=\"text\">.",
            "It blocks form submission and shows a native error message when the field is empty — a client-side hint, not a security guarantee."
        ],
        "correctIndex": 3,
        "justification": "✓ required is client-side only. It prevents submission in the browser and shows a native error. Malicious users (or API callers) bypass it — server-side validation is mandatory.\n\n✗ 'Server-side guarantee' — required does nothing on the server.\n✗ 'Text-only' — works on email, url, tel, number, date, file, and more.\n✗ 'Disables field' — it doesn't disable; it blocks submission if empty."
    },
    {
        "question": "A user can type a value that isn't in your <datalist>. What does this tell you about <datalist>?",
        "options": [
            "<datalist> provides autocomplete suggestions but does NOT restrict the input. If you must restrict, use <select>.",
            "<datalist> only works with <input type=\"email\">.",
            "<datalist> works only on mobile browsers.",
            "<datalist> is malfunctioning — it should reject custom values."
        ],
        "correctIndex": 0,
        "justification": "✓ <datalist> offers suggestions while allowing any value — a form of 'soft constraint'. Use <select> for 'must be one of these' behaviour.\n\n✗ 'Malfunctioning' — allowing free text is the point of datalist.\n✗ 'Email only' — works with text, search, url, tel, number, range, and more.\n✗ 'Mobile only' — works on desktop too."
    },
    {
        "question": "What is the difference between <button type=\"button\"> and <button> (no type attribute) inside a <form>?",
        "options": [
            "They are identical — both act as buttons.",
            "A <button> without a type attribute inside a <form> defaults to type=\"submit\" — the form submits when clicked. type=\"button\" does nothing by default.",
            "type=\"button\" makes the button larger.",
            "Only type=\"button\" is valid inside a <form>."
        ],
        "correctIndex": 1,
        "justification": "✓ The missing type defaults to submit inside a form — the classic reason a form submits when you click a 'Cancel' button that forgot its type. Always set type explicitly on any non-submit button.\n\n✗ 'Identical' — the difference is critical.\n✗ 'Larger' — visual size is unaffected.\n✗ 'Only type=button valid' — all three (button, submit, reset) are valid."
    },
    {
        "question": "Which input type gives a numeric spinner UI with validation for min/max/step?",
        "options": [
            "<input type=\"text\">",
            "<input type=\"number\">",
            "<input type=\"tel\">",
            "<input type=\"range\">"
        ],
        "correctIndex": 1,
        "justification": "✓ type=\"number\" shows a spinner, validates numeric input, and supports min/max/step. Browsers vary on spinner visibility.\n\n✗ text — no numeric validation.\n✗ range — a slider, not free typing.\n✗ tel — keyboard hint for phone numbers; no numeric validation."
    },
    {
        "question": "What is <output> actually for in HTML5?",
        "options": [
            "A replacement for <samp> in forms.",
            "A container for console.log output.",
            "The visible form submission confirmation message.",
            "A form element that displays the result of a calculation — e.g., the sum of two inputs — with a for attribute listing related inputs."
        ],
        "correctIndex": 3,
        "justification": "✓ <output> is a form-associated element for computation results. for lists the input ids whose values were used.\n\n✗ 'Console output' — unrelated.\n✗ 'Replaces <samp>' — different purposes; <samp> is sample output in prose.\n✗ 'Submission confirmation' — submission is handled by the server response, not <output>."
    },
    {
        "question": "When is the pattern attribute checked by the browser?",
        "options": [
            "Only when JavaScript calls checkValidity() manually.",
            "When the form is submitted — the browser blocks submission and shows the title attribute as a hint if the value doesn't match the regular expression.",
            "Never — pattern is a legacy attribute browsers ignore.",
            "On every keystroke, with immediate visual feedback."
        ],
        "correctIndex": 1,
        "justification": "✓ pattern is checked at submit time (also when :invalid pseudo-class is queried). The title attribute is shown to the user as a hint. Not every keystroke.\n\n✗ 'Every keystroke' — too expensive; the browser doesn't do this.\n✗ 'Only via checkValidity' — submit automatically validates. checkValidity is for JS-driven flows.\n✗ 'Ignored' — pattern is well supported."
    },
    {
        "question": "What is the ACTUAL effect of autocomplete=\"off\" on a form field?",
        "options": [
            "It's a hint — most browsers still offer autofill for password managers and may ignore the attribute; some now require autocomplete=\"new-password\" on password fields.",
            "Only works on Chrome, not Firefox.",
            "Browsers must not remember or suggest any value — enforced by spec.",
            "Adds an X button to clear the field."
        ],
        "correctIndex": 0,
        "justification": "✓ autocomplete is advisory. Browsers often honor it for regular fields but ignore it for password fields (user choice). Use more specific tokens like new-password for password managers.\n\n✗ 'Enforced' — never guaranteed; browsers can ignore.\n✗ 'Chrome-only' — all browsers vary, not just Chrome.\n✗ 'X button' — that's input[type=search]'s native clear button."
    },
    {
        "question": "Which input type provides a slider UI between two values?",
        "options": [
            "<input type=\"number\">",
            "<input type=\"range\">",
            "<input type=\"integer\">",
            "<input type=\"slider\">"
        ],
        "correctIndex": 1,
        "justification": "✓ type=\"range\" renders a slider. Add min, max, step, and pair with <output> to display the selected value.\n\n✗ number — spinner + text box.\n✗ slider — not a valid input type; falls back to text.\n✗ integer — invalid; falls back to text."
    },
    {
        "question": "Which input type hides the value from view but still submits it with the form?",
        "options": [
            "<input type=\"invisible\">",
            "<input type=\"password\">",
            "<input type=\"masked\">",
            "<input type=\"hidden\">"
        ],
        "correctIndex": 1,
        "justification": "✓ type=\"password\" shows dots — the value IS submitted and readable on the wire (use HTTPS). It's for user-entered passwords, not machine-generated tokens.\n\n✗ hidden — doesn't render at all; used for CSRF tokens, IDs. Value is visible in DevTools.\n✗ invisible — not a valid type.\n✗ masked — not a valid type. Note: hidden fields are technically a second correct answer here — see caveat below."
    },
    {
        "question": "Which is TRUE about <input type=\"hidden\">?",
        "options": [
            "It stores a value invisible to the user but VISIBLE in the page source and DevTools — do not trust hidden fields for security.",
            "It is server-side only and never submitted to the browser.",
            "The value is encrypted and cannot be tampered with.",
            "It only works with type=\"submit\" forms."
        ],
        "correctIndex": 0,
        "justification": "✓ Hidden inputs are just invisible form fields. The value is in the HTML, editable in DevTools, and can be tampered with via a crafted request. Never trust them for security — validate on the server.\n\n✗ 'Encrypted' — no encryption; plain text in source.\n✗ 'Server-only' — the input renders in HTML for the browser.\n✗ 'Submit-only forms' — hidden inputs work with any method."
    },
    {
        "question": "What does <fieldset disabled> do to its contained inputs?",
        "options": [
            "Disables only the first <input>.",
            "Disables ALL descendant form controls — they become non-focusable, non-editable, and are NOT submitted with the form.",
            "Clears all values in the fieldset.",
            "Only styles them with reduced opacity."
        ],
        "correctIndex": 1,
        "justification": "✓ A disabled <fieldset> cascades disabled state to every descendant form control. They're removed from submission and keyboard tab order — great for 'whole section unavailable'.\n\n✗ 'Only styles' — actual behaviour, not just visual.\n✗ 'Only first input' — every descendant is disabled.\n✗ 'Clears values' — values persist; they just aren't submitted."
    },
    {
        "question": "How should a group of related radio buttons be named?",
        "options": [
            "Each radio gets a unique name attribute; they group by DOM order.",
            "Each radio must have a matching id, which does the grouping.",
            "All radios in the group share the SAME name attribute — the name identifies the group, and only one can be checked at a time.",
            "Radios group automatically when placed in a <fieldset>."
        ],
        "correctIndex": 2,
        "justification": "✓ Same name attribute = same radio group. Only one radio per group can be checked. The browser handles the mutual exclusion natively.\n\n✗ 'Unique names' — independent radios, not grouped.\n✗ 'id groups' — ids link to labels, not radios to each other.\n✗ 'fieldset auto-groups' — fieldset is semantic grouping; the name attribute does the mutual exclusion."
    },
    {
        "question": "What does the sandbox attribute on <iframe> do by default?",
        "options": [
            "Makes the iframe invisible until clicked.",
            "Prevents the iframe from scrolling.",
            "Blocks ALL capabilities — scripts, forms, top navigation, popups, same-origin access — until explicitly re-enabled via tokens like allow-scripts.",
            "Restricts the iframe to a specific host."
        ],
        "correctIndex": 2,
        "justification": "✓ Empty sandbox is strictest: no scripts, no forms, no top navigation, treated as unique origin. Re-enable selectively with allow-scripts, allow-same-origin, allow-forms, etc.\n\n✗ 'Invisible until clicked' — sandbox is capability control, not visibility.\n✗ 'Restricts host' — no host restriction; iframes can load any URL.\n✗ 'Prevents scrolling' — that's scrolling=\"no\"."
    },
    {
        "question": "What does the srcdoc attribute on <iframe> do?",
        "options": [
            "Embeds inline HTML content directly into the iframe — no external file needed.",
            "Overrides the iframe's CORS policy.",
            "Sets the URL of the iframe's source document.",
            "Adds a title attribute for accessibility."
        ],
        "correctIndex": 0,
        "justification": "✓ srcdoc holds the entire HTML document inline as a string attribute. Great for sandboxed previews or small embedded documents without network requests.\n\n✗ 'Sets URL' — that's src.\n✗ 'Overrides CORS' — CORS is server-controlled; srcdoc uses a unique origin by default.\n✗ 'title' — that's a separate attribute."
    },
    {
        "question": "What does the allow attribute on <iframe> control?",
        "options": [
            "It is a Permissions Policy — controls which powerful browser features the iframe can use (camera, microphone, geolocation, fullscreen).",
            "It enables CORS.",
            "It lists URLs the iframe may load.",
            "It sets the iframe's title for screen readers."
        ],
        "correctIndex": 0,
        "justification": "✓ allow=\"camera; microphone; fullscreen\" grants specific powerful features to the embedded document. Without it, features are denied by default for cross-origin iframes.\n\n✗ 'URLs it may load' — URLs are set via src.\n✗ 'title' — that's a separate attribute.\n✗ 'CORS' — different mechanism; CORS is headers on the response."
    },
    {
        "question": "Why is loading=\"lazy\" on an iframe sometimes dangerous?",
        "options": [
            "It prevents the iframe from appearing in the DOM.",
            "Lazy-loading is fine for off-screen iframes but harmful if the iframe is above the fold or contains the LCP element — it delays loading exactly when it matters most.",
            "It disables scripts in the iframe permanently.",
            "It always breaks the iframe."
        ],
        "correctIndex": 1,
        "justification": "✓ Same trade-off as lazy images: great for below-the-fold embeds (YouTube lower on a page), harmful for hero videos or ads at the top.\n\n✗ 'Always breaks' — works correctly when used appropriately.\n✗ 'Disables scripts' — unrelated.\n✗ 'Not in DOM' — the element exists; only the network load is deferred."
    },
    {
        "question": "Why was <frameset> removed in HTML5?",
        "options": [
            "It conflicted with CSS Grid.",
            "It caused browser crashes.",
            "It broke URL semantics — each frame was a separate document, so bookmarks, back button, printing, and deep linking all failed. <iframe> solves the same problem without breaking the page's single URL.",
            "It was too slow on modern browsers."
        ],
        "correctIndex": 2,
        "justification": "✓ Frameset fragmented a page into separate URLs, breaking essential browser behaviours. <iframe> embeds a document within a single addressable page.\n\n✗ 'Browser crashes' — no crashes; the issue was semantics.\n✗ 'Too slow' — performance wasn't the reason.\n✗ 'Conflicts with CSS Grid' — frameset was removed before modern CSS."
    },
    {
        "question": "What was the role of <noframes> in a frameset document?",
        "options": [
            "It blocked all frame content.",
            "It provided fallback content for browsers that did not support frames — a progressive-enhancement pattern.",
            "It listed the frames' URLs.",
            "It defined CSS for the frames."
        ],
        "correctIndex": 1,
        "justification": "✓ <noframes> held HTML shown only to non-frame-capable browsers. Modern equivalent: content between <iframe> tags.\n\n✗ 'Blocked content' — no such role.\n✗ 'Listed URLs' — that was <frame src>.\n✗ 'Defined CSS' — no CSS role."
    },
    {
        "question": "What is the modern replacement for a legacy <frame src=\"menu.html\"> element?",
        "options": [
            "<div src=\"menu.html\">",
            "<include src=\"menu.html\">",
            "<iframe src=\"menu.html\">",
            "<section src=\"menu.html\">"
        ],
        "correctIndex": 2,
        "justification": "✓ <iframe> is the standard replacement — it embeds another document within the page and is fully supported.\n\n✗ <section src> — src is not a valid attribute.\n✗ <include> — no such HTML element.\n✗ <div src> — src is not valid on <div>; nothing would load."
    },
    {
        "question": "What is the required structure of <details>?",
        "options": [
            "<details> must contain exactly one <p> element.",
            "One <summary> as the FIRST child, followed by any content — <summary> is optional but if present must be first.",
            "Only <summary> is allowed inside <details>.",
            "One <summary> anywhere inside, as long as it's the only one."
        ],
        "correctIndex": 1,
        "justification": "✓ <summary> is optional but if present must be the first child. Without <summary>, browsers show a default label like 'Details'.\n\n✗ 'Anywhere' — first-child position is required.\n✗ 'Must contain <p>' — any flow content is allowed; <p> is optional.\n✗ 'Only summary' — details can contain any content after summary."
    },
    {
        "question": "How can CSS style a <details> element specifically when it is open?",
        "options": [
            "details.open { ... }",
            "details[open] { ... }",
            "details:opened { ... }",
            "details:visible { ... }"
        ],
        "correctIndex": 1,
        "justification": "✓ The open attribute is added when details is expanded. Attribute selectors like details[open] and details[open] > summary work.\n\n✗ :opened — not a pseudo-class.\n✗ .open — that's a class selector; details doesn't get a class automatically.\n✗ :visible — not a CSS pseudo-class (jQuery has one, but it's not CSS)."
    },
    {
        "question": "What accessibility benefit does <details>/<summary> provide over a JS-built accordion?",
        "options": [
            "The native widget communicates expanded/collapsed state, keyboard operation, and content association to assistive tech automatically — no ARIA attributes needed.",
            "The native widget is faster to render.",
            "None — both work identically with screen readers.",
            "The native widget requires no CSS."
        ],
        "correctIndex": 0,
        "justification": "✓ Native <details> exposes role=group with expanded state, keyboard support (Enter/Space toggles), and proper association — all free. A JS accordion must replicate this with ARIA (aria-expanded, aria-controls, role=button) manually.\n\n✗ 'Identical' — JS accordions are a common accessibility failure.\n✗ 'Faster' — performance isn't the point.\n✗ 'No CSS' — you can style it; the value is the built-in semantics."
    },
    {
        "question": "What does the <track kind=\"captions\"> element provide?",
        "options": [
            "A subtitle track for translation only.",
            "A song lyric synchronizer.",
            "A text track (from a WebVTT file) shown to deaf/hard-of-hearing users — including dialogue and important sounds; essential for WCAG compliance.",
            "An audio-only descriptive track."
        ],
        "correctIndex": 2,
        "justification": "✓ kind=\"captions\" is for accessibility — includes speech and sound effects like [door slams]. Subtitles (kind=\"subtitles\") are for translation. Descriptions (kind=\"descriptions\") are audio descriptions for visually impaired users.\n\n✗ 'Translation only' — that's kind=\"subtitles\".\n✗ 'Lyric sync' — possible with captions but not the spec purpose.\n✗ 'Audio description' — that's kind=\"descriptions\"."
    },
    {
        "question": "What does the <source> child of <video> enable when there are multiple?",
        "options": [
            "Preventing the video from loading.",
            "Selecting the highest-resolution video automatically.",
            "Playing all sources at once.",
            "A fallback chain — the browser picks the FIRST source whose type it can play. Order matters."
        ],
        "correctIndex": 3,
        "justification": "✓ Browser walks the <source> list top-to-bottom and picks the first supported format. Put the best quality first, fallbacks after.\n\n✗ 'All at once' — only one source is loaded.\n✗ 'Highest-res auto' — the browser uses source order, not resolution.\n✗ 'Prevents loading' — opposite; sources enable loading."
    },
    {
        "question": "What does the poster attribute on <video> do?",
        "options": [
            "Displays a still image while the video hasn't started playing — acts as the 'cover' image.",
            "Automatically generates subtitles.",
            "Adds a watermark overlay.",
            "Sets the video's downloadable thumbnail for social media."
        ],
        "correctIndex": 0,
        "justification": "✓ poster is the initial still image shown before playback — often the title card or a frame. It fades once playback starts.\n\n✗ 'Social thumbnail' — that's og:image meta tags.\n✗ 'Auto subtitles' — subtitles come from <track>.\n✗ 'Watermark' — no overlay; poster only shows before playback."
    },
    {
        "question": "What does data-* enable, and where does it bridge into CSS and JavaScript?",
        "options": [
            "It renders the value visibly on the page.",
            "It encrypts the value.",
            "It stores custom data on an element readable by CSS (via [data-x] selectors) and JavaScript (via element.dataset.x) — used for configuration, state, and jQuery's .data() method.",
            "It is server-side only and never touches the DOM."
        ],
        "correctIndex": 2,
        "justification": "✓ data-* attributes hold custom data for the browser ecosystem. CSS attribute selectors, vanilla JS `element.dataset.key`, and jQuery `.data('key')` all read them. Bootstrap, Alpine.js, htmx, and Stimulus are built on this pattern.\n\n✗ 'Renders visibly' — value is not displayed unless you print it via CSS content.\n✗ 'Server-side only' — they live in the DOM; servers never see them unless JS sends them.\n✗ 'Encrypts' — plain text in the HTML."
    },
    {
        "question": "What is the difference between id and class?",
        "options": [
            "id is for CSS; class is for JavaScript.",
            "class is unique; id can repeat.",
            "class is only for forms; id is only for headings.",
            "id must be unique per document and is targeted by CSS #name; class can repeat and is targeted by .name."
        ],
        "correctIndex": 3,
        "justification": "✓ id must be unique — one per document (HTML enforces on validation; browsers tolerate duplicates but the DOM API returns the first). class can repeat across elements. Both are used by CSS and JS.\n\n✗ 'Reversed' — that's the classic mix-up.\n✗ 'Different purposes' — both are used by CSS and JS.\n✗ 'Scoped to tags' — neither is scoped."
    },
    {
        "question": "What does tabindex=\"0\" do, and when would you use tabindex=\"-1\"?",
        "options": [
            "tabindex=\"0\" and tabindex=\"-1\" both add the element at the front of the tab order.",
            "tabindex=\"0\" removes the element from keyboard focus; tabindex=\"-1\" adds it.",
            "tabindex=\"0\" makes the element invisible; tabindex=\"-1\" makes it visible.",
            "tabindex=\"0\" puts the element in the natural tab order; tabindex=\"-1\" makes it focusable only via JS (el.focus()), keeping it out of the Tab sequence."
        ],
        "correctIndex": 3,
        "justification": "✓ tabindex=\"0\" makes a non-native-focusable element enter the natural tab order. tabindex=\"-1\" makes it focusable programmatically (e.g., for a modal), without joining the Tab cycle. Positive tabindex (1+) is a known anti-pattern that breaks order.\n\n✗ 'Reversed' — the opposite.\n✗ 'Visibility' — unrelated.\n✗ 'Both in front' — only positive values force front placement; 0 is natural order."
    },
    {
        "question": "What is the difference between the hidden attribute and aria-hidden=\"true\"?",
        "options": [
            "hidden removes the element from both rendering and the accessibility tree; aria-hidden=\"true\" hides from assistive tech but leaves it VISIBLE to sighted users.",
            "hidden is CSS-only; aria-hidden is HTML-only.",
            "hidden can be applied to any element; aria-hidden only to <div>.",
            "They are identical — both hide the element."
        ],
        "correctIndex": 0,
        "justification": "✓ hidden = display:none (removed from visual and AT). aria-hidden=\"true\" = visually visible but invisible to screen readers — used for icons, decorative SVGs, duplicated labels.\n\n✗ 'Identical' — completely different.\n✗ 'CSS vs HTML' — hidden is an HTML attribute that maps to display:none; aria-hidden is ARIA.\n✗ 'Tag restrictions' — both work on almost any element."
    },
    {
        "question": "What does the title attribute on any element actually provide?",
        "options": [
            "The default window size when opening a link.",
            "The page title for the browser tab.",
            "A required accessibility label equivalent to alt.",
            "An advisory tooltip on hover — unreliable on touch devices, often ignored by screen readers, and NOT a substitute for proper accessible names (aria-label, aria-labelledby, or visible text)."
        ],
        "correctIndex": 3,
        "justification": "✓ title shows a tooltip on hover. It is poorly supported on touch, inconsistently announced by screen readers, and depends on mouse — never rely on it for critical information. Use <label>, aria-label, or aria-labelledby for accessible names.\n\n✗ 'Required alt equivalent' — no; alt is for images; title is advisory.\n✗ 'Page title' — that's <title>.\n✗ 'Window size' — unrelated."
    },
    {
        "question": "What does contenteditable=\"true\" do?",
        "options": [
            "Makes an element read-only.",
            "Applies spellchecking only.",
            "Makes the element's content user-editable in the browser — the foundation for rich-text editors. Changes to the DOM are visible but not persisted without JS.",
            "Enables drag-and-drop."
        ],
        "correctIndex": 2,
        "justification": "✓ contenteditable turns any element into an editable region. Commonly used for inline editing UIs and rich-text editors (TipTap, ProseMirror, Quill). Persistence requires JS to read innerHTML/textContent.\n\n✗ 'Read-only' — opposite; readonly is for form inputs.\n✗ 'Drag-and-drop' — that's draggable.\n✗ 'Spellcheck only' — separate attribute."
    },
    {
        "question": "What is the purpose of translate=\"no\" on an element?",
        "options": [
            "It is a required attribute for multilingual sites.",
            "It hints to machine translators (like Google Translate) NOT to translate the element's content — useful for brand names, code, or legal strings that must not change.",
            "It switches the page language to English.",
            "It disables screen readers for that element."
        ],
        "correctIndex": 1,
        "justification": "✓ translate=\"no\" tells browser translations to leave the content alone. Use for product names, code, or proper nouns that would break if translated.\n\n✗ 'Required' — optional; used selectively.\n✗ 'Switch to English' — that's lang.\n✗ 'Disables screen readers' — no such effect."
    },
    {
        "question": "Which is TRUE about the dir attribute?",
        "options": [
            "dir sets the text direction for the element (ltr, rtl, or auto); auto uses the first strong character to guess. It affects not just text but layout direction, scrollbar position, and form alignment.",
            "dir only works on <html>.",
            "dir is deprecated in favor of CSS writing-mode.",
            "dir=\"rtl\" only reverses the visual order of letters, keeping layout intact."
        ],
        "correctIndex": 0,
        "justification": "✓ dir controls the directionality of text and layout. `auto` lets the browser decide based on the first strong bidirectional character — perfect for user-generated content. writing-mode handles vertical text, not direction.\n\n✗ 'Only reverses letters' — it affects layout, not just letters.\n✗ 'Only on html' — works on any element.\n✗ 'Deprecated' — still valid and important for RTL languages."
    },
    {
        "question": "You have <input type=\"text\" required>. How can CSS target ONLY invalid, empty text inputs?",
        "options": [
            "input[type=\"text\"][required]:invalid { ... } (or :user-invalid for after interaction)",
            "input[type=\"text\"]:invalid { ... }",
            "input:valid[required] { ... }",
            "input:required:empty { ... }"
        ],
        "correctIndex": 0,
        "justification": "✓ :invalid on a required empty input is styled, but it fires on load — use :user-invalid (modern) or add extra selectors. Combining attribute selectors [required] with :invalid is precise.\n\n✗ 'type=text :invalid' — also matches type=email etc. that fail validation.\n✗ ':valid[required]' — that styles valid inputs, the opposite.\n✗ ':empty' — not a form pseudo-class; :empty only matches elements with no children/text."
    },
    {
        "question": "How does CSS use the HTML class attribute in ways that differ from id?",
        "options": [
            "class is targeted by .name and can repeat across many elements — ideal for reusable styles. id is targeted by #name and must be unique — used for one-off styling or JS lookups.",
            "They are interchangeable in CSS.",
            "class is JavaScript-only; id is CSS-only.",
            "class can only be styled by a single selector; id can be styled by any."
        ],
        "correctIndex": 0,
        "justification": "✓ .name targets classes (repeatable, low specificity — 0,1,0). #name targets ids (unique, higher specificity — 1,0,0). Overusing #id leads to specificity wars — that's why modern CSS prefers classes.\n\n✗ 'class single-selector only' — nonsense; classes compose with other selectors freely.\n✗ 'JS/CSS split' — both work in CSS and JS.\n✗ 'Interchangeable' — different selectors, different specificity, different semantics."
    },
    {
        "question": "How does the HTML style attribute interact with an external CSS rule that targets the same element?",
        "options": [
            "External CSS always wins because it's loaded later.",
            "The style attribute is ignored if any stylesheet is present.",
            "The style attribute has higher specificity than any selector — it wins UNLESS the CSS uses !important.",
            "The two are merged with external CSS winning by alphabetical order."
        ],
        "correctIndex": 2,
        "justification": "✓ The style attribute is inline-level specificity — it beats any external selector. Only !important overrides it (which is why !important is a maintenance hazard).\n\n✗ 'External wins' — load order doesn't beat inline.\n✗ 'Ignored' — inline always applies.\n✗ 'Alphabetical' — not how the cascade works."
    },
    {
        "question": "How does the hidden attribute interact with CSS display?",
        "options": [
            "hidden sets display:none by default, but any CSS rule with display: block/flex/etc. OVERRIDES it (except in some accessibility edge cases).",
            "hidden only works on <div>.",
            "hidden is unstoppable — CSS cannot override it.",
            "hidden is a synonym for visibility: hidden."
        ],
        "correctIndex": 0,
        "justification": "✓ hidden maps to display:none in the user-agent stylesheet. Author CSS with a display value overrides it. This is why some frameworks use [hidden] { display: none !important; } to enforce it.\n\n✗ 'Unstoppable' — author CSS can override.\n✗ 'Only on div' — global attribute.\n✗ 'Same as visibility: hidden' — hidden removes from layout; visibility:hidden keeps space."
    },
    {
        "question": "Which is TRUE about inline onclick=\"doThing()\" on an element?",
        "options": [
            "It is the recommended modern pattern for event handling.",
            "It only works on <button>, not other elements.",
            "It works, but is discouraged — mixes markup with logic, breaks Content Security Policy (CSP) that blocks 'unsafe-inline', and is harder to test and maintain than addEventListener.",
            "It is removed in HTML5."
        ],
        "correctIndex": 2,
        "justification": "✓ Inline handlers work but are an anti-pattern — CSP with script-src 'self' blocks them outright, they pollute global scope, and they're hard to debug. Use addEventListener with a module script.\n\n✗ 'Recommended' — the opposite.\n✗ 'Only button' — works on any element (also onload on body, etc.).\n✗ 'Removed in HTML5' — still valid, just discouraged."
    },
    {
        "question": "How do you read a data-user-id=\"42\" attribute in vanilla JavaScript?",
        "options": [
            "element.data(\"user-id\")",
            "element.attributes.user-id",
            "element.getAttribute(\"user-id\")",
            "element.dataset.userId (camelCase: data-user-id → userId)"
        ],
        "correctIndex": 3,
        "justification": "✓ The dataset API converts data-user-id → userId automatically. Multi-dash names camelCase each segment: data-user-full-name → userFullName.\n\n✗ 'getAttribute(\"user-id\")' — misses the data- prefix; should be getAttribute(\"data-user-id\").\n✗ '.data()' — that's jQuery, not native.\n✗ '.attributes.user-id' — the attributes collection uses bracket access: attributes['data-user-id']."
    },
    {
        "question": "Why do jQuery's .data() and the browser's element.dataset sometimes disagree?",
        "options": [
            "jQuery can't read data-* attributes at all.",
            "They are identical — dataset is just the modern API.",
            "jQuery .data() caches values in its own store, so subsequent updates to the HTML attribute are NOT reflected. dataset reads the live attribute.",
            "dataset is read-only; jQuery is writable."
        ],
        "correctIndex": 2,
        "justification": "✓ jQuery .data() reads the attribute once and caches it — changing the attribute later doesn't update .data(). dataset always reflects the live attribute. This is a classic debugging trap when mixing jQuery and vanilla JS.\n\n✗ 'Identical' — caching difference is real and documented.\n✗ 'readonly' — both are writable.\n✗ 'Cannot read' — jQuery reads data-* — that's its feature."
    },
    {
        "question": "What is the effect of <script type=\"module\"> versus a classic <script>?",
        "options": [
            "Modules are deprecated in favor of import maps.",
            "Modules execute in the global scope, just like classic scripts.",
            "Modules execute in their own scope, are deferred by default, and support import/export — running only once per page.",
            "Modules block parsing like classic scripts do."
        ],
        "correctIndex": 2,
        "justification": "✓ Modules: deferred by default (like defer), scoped (no global pollution), support import/export, and are cached — a second identical import doesn't re-execute. Classic scripts run immediately unless async/defer.\n\n✗ 'Global scope' — modules are isolated.\n✗ 'Block parsing' — modules defer by default.\n✗ 'Deprecated' — modules are the modern standard."
    },
    {
        "question": "What does <noscript> actually do?",
        "options": [
            "It is a JavaScript comment.",
            "It holds HTML displayed only when JavaScript is disabled in the browser — rarely shown today but still useful as a graceful-degradation hint.",
            "It defines alternate content for search engines.",
            "It runs fallback JS if a script fails."
        ],
        "correctIndex": 1,
        "justification": "✓ <noscript> content renders when JS is off. It does NOT run if a JS file 404s — only if JS is disabled entirely by the user. Modern SPAs increasingly ignore it; progressive enhancement is the better pattern.\n\n✗ 'JS comment' — that's /* */.\n✗ 'For search engines' — Google renders JS nowadays; noscript is user-facing.\n✗ 'Fallback on failure' — no; only when JS is disabled."
    },
    {
        "question": "Why does <canvas> require JavaScript to display anything?",
        "options": [
            "Canvas requires a CSS animation to render.",
            "Canvas is deprecated — use <svg>.",
            "Canvas only works with WebGL, not 2D.",
            "Canvas is a low-level drawing surface — it exposes a bitmap you paint on via JS (2D or WebGL context). Without JS, it's a blank box of width×height."
        ],
        "correctIndex": 3,
        "justification": "✓ Canvas has no declarative content — its bitmap is drawn entirely via JS (ctx.fillRect, etc.). For static graphics that need to render without JS, use SVG.\n\n✗ 'WebGL only' — 2D context is the common case.\n✗ 'Deprecated' — very much alive; used for games, charts, image editing.\n✗ 'Requires CSS animation' — irrelevant to rendering."
    },
    {
        "question": "In jQuery, $(form).serialize() turns a <form> into a query string. Which HTML attributes does it read?",
        "options": [
            "Only attributes starting with data-*.",
            "Every successful form control's name attribute and value — excluding disabled, unchecked, or submit controls. Without name, a field is not included in the submission.",
            "Only <input type=\"text\"> values.",
            "Only readonly fields."
        ],
        "correctIndex": 1,
        "justification": "✓ serialize() matches HTML's native form submission: fields with a name that are 'successful' (not disabled, not unchecked radio/checkbox, not buttons) are encoded. No name = excluded.\n\n✗ 'Text inputs only' — all controls are included.\n✗ 'data-* only' — data-* is not part of form submission at all.\n✗ 'readonly only' — readonly IS submitted (disabled is not)."
    },
    {
        "question": "Bootstrap 5 components use data-bs-toggle=\"modal\". How does this relate to jQuery's original pattern?",
        "options": [
            "Bootstrap 5 dropped jQuery; data-bs-* replaced Bootstrap 4's data-toggle to avoid conflicts. Bootstrap 4 used jQuery internally to read data-toggle attributes.",
            "data-bs-toggle is invalid HTML5.",
            "Bootstrap 5 still requires jQuery — data-bs-* is a jQuery convention.",
            "data-bs-toggle is a jQuery plugin shortcut."
        ],
        "correctIndex": 0,
        "justification": "✓ Bootstrap 5 is pure vanilla JS. The data-bs- prefix avoids conflicts with other libraries. Bootstrap 4 (and 3) required jQuery — that's a common point of confusion when migrating.\n\n✗ 'Still requires jQuery' — Bootstrap 5's core selling point is dropping it.\n✗ 'Invalid HTML5' — data-* attributes are valid for any name.\n✗ 'jQuery shortcut' — unrelated to jQuery."
    },
    {
        "question": "You have <a href=\"/products\" data-ajax=\"true\">. What does this pattern usually accomplish when combined with jQuery?",
        "options": [
            "The link is disabled.",
            "It adds a hover tooltip.",
            "It opens a new tab.",
            "A progressive-enhancement pattern: without JS the link navigates normally; with JS enabled, jQuery intercepts the click (e.preventDefault()), fetches /products via AJAX, and injects the response without a full page reload."
        ],
        "correctIndex": 3,
        "justification": "✓ data-ajax or data-remote flags a link for AJAX interception. This preserves the link's native behaviour when JS is off (graceful degradation) while improving UX when JS is on. Rails' old `link_to ..., remote: true` used exactly this pattern.\n\n✗ 'Disabled' — no such effect.\n✗ 'Tooltip' — that's title.\n✗ 'New tab' — that's target."
    },
    {
        "question": "In an ASP.NET Core MVC or Razor Page, how does a <form> field's name attribute connect to a C# DTO on the server?",
        "options": [
            "Binding only works if names are lowercase.",
            "The server reads only the first form field regardless of name.",
            "Model binding requires the data-* prefix on every field.",
            "Model binding matches form field names to C# property names (case-insensitive). <input name=\"Email\"> binds to public string Email { get; set; } on the action's parameter type."
        ],
        "correctIndex": 3,
        "justification": "✓ ASP.NET Core model binding uses the name attribute to set DTO properties. Nested types use dot notation: name=\"Address.City\". Collections use name=\"Items[0].Name\". This is the fundamental contract between HTML forms and C# models.\n\n✗ 'Only first field' — every named field is considered.\n✗ 'data-* required' — data-* plays no role in binding.\n✗ 'Lowercase only' — case-insensitive by default."
    },
    {
        "question": "A Razor <form> typically includes a hidden input for anti-forgery. Which HTML attribute ensures the browser submits it alongside user-visible fields?",
        "options": [
            "The display:none CSS property.",
            "The hidden attribute on the input.",
            "The aria-hidden attribute.",
            "The type=\"hidden\" on the input — invisible to the user but part of the form data. ASP.NET Core's <form> tag helper auto-injects this."
        ],
        "correctIndex": 3,
        "justification": "✓ type=\"hidden\" makes the input invisible but submitted. ASP.NET Core's <form> tag helper injects a __RequestVerificationToken hidden input to defend against CSRF.\n\n✗ 'hidden attribute' — the HTML hidden attribute would exclude it from the accessibility tree and typically its value isn't submitted (depends). type=\"hidden\" is the correct choice for token fields.\n✗ 'aria-hidden' — accessibility only; doesn't affect submission.\n✗ 'display:none' — hides visually; value still submits, but using type=hidden is clearer."
    },
    {
        "question": "When would you use [FromBody] on a C# API action parameter rather than relying on form binding?",
        "options": [
            "Only for GET requests.",
            "Only when using jQuery.",
            "Whenever the client sends JSON in the request body — fetch/axios typically POST application/json, which form binding cannot read. [FromBody] tells ASP.NET Core to deserialize JSON into the parameter's type.",
            "Only when the form uses enctype=\"multipart/form-data\"."
        ],
        "correctIndex": 2,
        "justification": "✓ Form binding reads application/x-www-form-urlencoded and multipart. JSON requests (application/json) require [FromBody] (or the automatic inference with [ApiController]). [ApiController] auto-injects [FromBody] on complex parameters.\n\n✗ 'Only GET' — GET has no body.\n✗ 'Only jQuery' — jQuery can send form-encoded or JSON depending on config.\n✗ 'multipart only' — multipart IS form data; [FromForm] handles it."
    },
    {
        "question": "Define 'semantic HTML' as precisely as you can.",
        "options": [
            "Using only HTML5 tags — HTML4 tags are non-semantic.",
            "Choosing tags that describe the MEANING of the content (article, nav, time, figure) rather than the appearance (b, i, font). This aids accessibility, SEO, and maintainability.",
            "Using only <div> and <span>.",
            "Using any HTML tags — semantics are automatic in HTML."
        ],
        "correctIndex": 1,
        "justification": "✓ Semantic HTML = meaning-first markup. The browser, screen readers, and search engines understand what each block is — not just how it looks. Styling is CSS's job.\n\n✗ 'Automatic' — every tag has (or lacks) semantics; the developer chooses.\n✗ 'div/span only' — both are explicitly NON-semantic.\n✗ 'Only HTML5' — semantic tags existed in HTML4 (e.g., <em>, <cite>); HTML5 added more."
    },
    {
        "question": "What does the 'content model' of an element define?",
        "options": [
            "How the element renders visually.",
            "The element's CSS box model.",
            "Which elements are allowed as its children — e.g., <ul> accepts only <li>; <p> is phrasing content only. Validators enforce content models.",
            "The element's default ARIA role."
        ],
        "correctIndex": 2,
        "justification": "✓ Content model = the rules of what children an element can contain. <ul> → zero or more <li>. <p> → phrasing content (no <div>, no <p>). <a> → transparent. Violating it produces invalid HTML that may still 'work' but breaks accessibility and semantics.\n\n✗ 'CSS box model' — unrelated.\n✗ 'Visual rendering' — separate concern.\n✗ 'Default ARIA role' — related but distinct concept."
    },
    {
        "question": "What is 'progressive enhancement'?",
        "options": [
            "Loading CSS before HTML.",
            "Writing the fanciest version first, then adding fallbacks.",
            "Starting with a working baseline (semantic HTML, forms, links) that functions without JS or modern CSS, then layering enhancements for capable browsers. The opposite is 'graceful degradation'.",
            "Only supporting modern browsers."
        ],
        "correctIndex": 2,
        "justification": "✓ Progressive enhancement: baseline works everywhere (e.g., a form posts normally without JS), then JS adds live validation and async submission. Accessible, resilient, SEO-friendly.\n\n✗ 'Fancy first' — that's the anti-pattern.\n✗ 'Modern only' — the opposite philosophy.\n✗ 'CSS order' — unrelated."
    },
    {
        "question": "What does ARIA (Accessible Rich Internet Applications) primarily provide?",
        "options": [
            "A CSS framework for high-contrast sites.",
            "Faster rendering for accessible pages.",
            "A JavaScript library for screen readers.",
            "A set of attributes (role, aria-label, aria-expanded, aria-live, etc.) that add missing semantics to elements or expose complex widget state to assistive tech — a supplement, NOT a replacement for native HTML semantics."
        ],
        "correctIndex": 3,
        "justification": "✓ ARIA fills gaps where HTML semantics are missing (custom widgets) or augments native semantics. First rule of ARIA: don't use ARIA — prefer native elements; ARIA is a fallback when nothing native fits.\n\n✗ 'Faster rendering' — no performance effect.\n✗ 'JS library' — ARIA is attributes, not code.\n✗ 'CSS framework' — unrelated."
    },
    {
        "question": "What is 'the document outline' in HTML5?",
        "options": [
            "The visible table of contents generated by the browser.",
            "The order of <script> tags in the DOM.",
            "The CSS reset applied to documents.",
            "The theoretical hierarchy of sections, articles, and headings that defines the page's structure. (Note: the algorithm was never fully implemented by browsers, but the concept still shapes accessibility.)"
        ],
        "correctIndex": 3,
        "justification": "✓ The outline algorithm would have produced a page outline from <section>, <article>, <h1>–<h6>. Browsers never implemented it, so today you should use proper heading hierarchy (h1 → h2 → h3, no skipping) rather than relying on implicit section nesting.\n\n✗ 'Auto TOC' — browsers don't generate visible TOCs.\n✗ 'CSS reset' — unrelated.\n✗ 'Script order' — unrelated."
    }
];
