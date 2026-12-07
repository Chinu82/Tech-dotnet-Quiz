var quizData = [
    {
        "question": "What does HTML stand for?",
        "options": [
            "HyperText Markup Language",
            "Hyperlink Markup Language",
            "HyperText Machine Language",
            "Home Tool Markup Language"
        ],
        "correctIndex": 0,
        "justification": "✓ HTML = HyperText Markup Language — the standard language for structuring web pages.\n\n✗ 'Machine Language' — machine language is binary CPU instructions.\n✗ 'Hyperlink Markup Language' — the term is 'Markup', not 'Hyperlink'.\n✗ 'Home Tool Markup Language' — a made-up name."
    },
    {
        "question": "What must be the FIRST line of every HTML5 document?",
        "options": [
            "<!doctype HTML>",
            "<html>",
            "<!DOCTYPE HTML5>",
            "<!DOCTYPE html>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<!DOCTYPE html>` — exactly this, case-insensitive but HTML5 has no version number.\n\n✗ `<!DOCTYPE HTML5>` — a very common mistake; HTML5's doctype has NO '5'.\n✗ `<html>` — comes AFTER the doctype.\n✗ `<!doctype HTML>` — works in practice (case-insensitive) but the canonical form is lowercase `html`; the question wants the modern form."
    },
    {
        "question": "Which tag wraps the VISIBLE content of a page?",
        "options": [
            "<body>",
            "<content>",
            "<main>",
            "<page>"
        ],
        "correctIndex": 0,
        "justification": "✓ `<body>` — everything the user sees, including header/nav/main/footer.\n\n✗ `<main>` — wraps only the PRIMARY content (not headers, footers, or site nav).\n✗ `<content>` — not a real tag.\n✗ `<page>` — not a real tag."
    },
    {
        "question": "Where does the `<head>` section appear, and what does it hold?",
        "options": [
            "Inside `<body>` — visible content",
            "Inside `<html>`, BEFORE `<body>` — metadata like title, charset, CSS links",
            "After `</body>` — appended metadata",
            "Inside `<html>`, AFTER `<body>` — same purpose"
        ],
        "correctIndex": 1,
        "justification": "✓ `<head>` sits inside `<html>` and comes BEFORE `<body>`. It holds metadata: `<title>`, `<meta>`, `<link>`, `<script>`.\n\n✗ 'Inside body' — head is a sibling of body, not a child.\n✗ 'After </body>' — nothing goes there.\n✗ 'After <body>' — order is head, then body."
    },
    {
        "question": "Which heading is the LARGEST?",
        "options": [
            "<title>",
            "<h1>",
            "<header>",
            "<h6>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<h1>` is the largest heading level. h1→h6 decrease in size and importance.\n\n✗ `<h6>` — the SMALLEST heading.\n✗ `<title>` — sets the browser tab text, not a visible heading.\n✗ `<header>` — a page/section intro block, not a heading."
    },
    {
        "question": "Which tag forces a LINE BREAK within text?",
        "options": [
            "<lb>",
            "<br>",
            "<hr>",
            "<wbr>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<br>` — a hard line break.\n\n✗ `<hr>` — a HORIZONTAL rule (thematic divider), not a line break.\n✗ `<wbr>` — a WORD BREAK OPPORTUNITY (allows wrapping only when needed); it doesn't force a break.\n✗ `<lb>` — not a real tag."
    },
    {
        "question": "What does `<hr>` do?",
        "options": [
            "Adds a header row",
            "Inserts a line break",
            "Highlights text in yellow",
            "Draws a horizontal line, marking a thematic shift"
        ],
        "correctIndex": 3,
        "justification": "✓ `<hr>` = Horizontal Rule — a thematic divider (often rendered as a horizontal line).\n\n✗ 'Line break' — that's `<br>`.\n✗ 'Highlight yellow' — that's `<mark>`.\n✗ 'Header row' — that's `<th>`/`<thead>`."
    },
    {
        "question": "Which tag makes text BOLD but conveys NO semantic importance?",
        "options": [
            "<b>",
            "<big>",
            "<strong>",
            "<bold>"
        ],
        "correctIndex": 0,
        "justification": "✓ `<b>` — purely visual bold. Screen readers treat it as ordinary text.\n\n✗ `<strong>` — also bold, but signals IMPORTANCE to screen readers and search engines.\n✗ `<bold>` — not a real tag.\n✗ `<big>` — makes text larger, not bold."
    },
    {
        "question": "Which tag marks text as IMPORTANT so screen readers emphasise it?",
        "options": [
            "<strong>",
            "<mark>",
            "<b>",
            "<em>"
        ],
        "correctIndex": 0,
        "justification": "✓ `<strong>` — conveys importance; most browsers also render it bold.\n\n✗ `<b>` — visual bold only, no importance signal.\n✗ `<em>` — EMPHASIS (usually italic), not importance.\n✗ `<mark>` — highlights text (yellow background), used for search matches."
    },
    {
        "question": "Which tag italicises text for VISUAL styling only?",
        "options": [
            "<strong>",
            "<em>",
            "<italic>",
            "<i>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<i>` — visual italic only.\n\n✗ `<em>` — italic AND semantic emphasis (screen readers may stress the text).\n✗ `<italic>` — not a real tag.\n✗ `<strong>` — bold + importance, not italic."
    },
    {
        "question": "Which tag signals EMPHASIS (screen readers may change inflection)?",
        "options": [
            "<b>",
            "<em>",
            "<i>",
            "<mark>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<em>` — emphasis. Browsers render it italic; assistive tech treats it as stressed speech.\n\n✗ `<i>` — italic only, no semantics.\n✗ `<mark>` — highlighted text.\n✗ `<b>` — bold, not emphasis."
    },
    {
        "question": "Which tag highlights text like a marker pen (e.g., a search hit)?",
        "options": [
            "<highlight>",
            "<b>",
            "<mark>",
            "<strong>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<mark>` — yellow highlight, semantically 'marked for reference'.\n\n✗ `<highlight>` — not a real tag.\n✗ `<strong>` — bold + importance, no highlight.\n✗ `<b>` — bold only."
    },
    {
        "question": "Which tag renders text as SUBSCRIPT (H₂O)?",
        "options": [
            "<down>",
            "<sub>",
            "<sup>",
            "<small>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<sub>` — SUBSCRIPT (below the baseline).\n\n✗ `<sup>` — SUPERSCRIPT (above baseline, like x²).\n✗ `<small>` — smaller text (not positioned below).\n✗ `<down>` — not a real tag."
    },
    {
        "question": "Which tag creates a BULLET-POINT list (unordered)?",
        "options": [
            "<menu>",
            "<ol>",
            "<ul>",
            "<dl>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<ul>` = Unordered List — bullets, no sequence.\n\n✗ `<ol>` — Ordered List (numbered).\n✗ `<dl>` — Description List (terms + definitions).\n✗ `<menu>` — a list of COMMANDS (toolbar/context menu); renders like `<ul>` in some browsers but has different semantics."
    },
    {
        "question": "Which tag creates a NUMBERED list?",
        "options": [
            "<ul>",
            "<ol>",
            "<dl>",
            "<nl>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<ol>` = Ordered List — automatically numbered (1, 2, 3...).\n\n✗ `<ul>` — bullet list.\n✗ `<nl>` — not a real tag.\n✗ `<dl>` — description list."
    },
    {
        "question": "Which tag represents ONE item inside `<ul>` or `<ol>`?",
        "options": [
            "<item>",
            "<dt>",
            "<li>",
            "<dd>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<li>` = List Item — the only valid child of `<ul>` and `<ol>`.\n\n✗ `<item>` — not a real tag.\n✗ `<dt>` — Description Term (inside `<dl>`).\n✗ `<dd>` — Description Definition (inside `<dl>`)."
    },
    {
        "question": "Which tag creates a DESCRIPTION LIST?",
        "options": [
            "<ol>",
            "<ul>",
            "<desc>",
            "<dl>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<dl>` = Description List — pairs of term + definition (glossaries, FAQs).\n\n✗ `<ul>` — bullet list.\n✗ `<ol>` — numbered list.\n✗ `<desc>` — not a real tag."
    },
    {
        "question": "Inside a `<dl>`, which tag holds the TERM?",
        "options": [
            "<term>",
            "<dt>",
            "<dd>",
            "<li>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<dt>` = Description Term — the word being defined.\n\n✗ `<dd>` — the DESCRIPTION itself, comes AFTER `<dt>`.\n✗ `<li>` — valid only inside `<ul>`/`<ol>`.\n✗ `<term>` — not a real tag."
    },
    {
        "question": "Inside a `<dl>`, which tag holds the DEFINITION?",
        "options": [
            "<li>",
            "<dd>",
            "<dt>",
            "<def>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<dd>` = Description Definition — can be one or many per `<dt>`.\n\n✗ `<dt>` — the term, not the definition.\n✗ `<def>` — not a real tag.\n✗ `<li>` — only valid in `<ul>`/`<ol>`."
    },
    {
        "question": "Which tag creates a table ROW?",
        "options": [
            "<td>",
            "<tr>",
            "<th>",
            "<row>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<tr>` = Table Row — wraps cells horizontally.\n\n✗ `<td>` — a DATA cell inside a row.\n✗ `<th>` — a HEADER cell inside a row.\n✗ `<row>` — not a real tag."
    },
    {
        "question": "Which tag creates a regular DATA cell?",
        "options": [
            "<td>",
            "<tc>",
            "<th>",
            "<cell>"
        ],
        "correctIndex": 0,
        "justification": "✓ `<td>` = Table Data — regular cells.\n\n✗ `<th>` — a HEADER cell (bold, centered, semantic header).\n✗ `<tc>` — not a real tag.\n✗ `<cell>` — not a real tag."
    },
    {
        "question": "Which tag creates a HEADER cell (semantically linked to a column or row)?",
        "options": [
            "<thead>",
            "<th>",
            "<td>",
            "<caption>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<th>` = Table Header — announces header context to screen readers (paired with `scope=\"col\"` or `scope=\"row\"`).\n\n✗ `<thead>` — the ROW-GROUP wrapper, not a single cell.\n✗ `<td>` — regular data cell.\n✗ `<caption>` — table TITLE, not a cell."
    },
    {
        "question": "Which tag gives a table its TITLE?",
        "options": [
            "<caption>",
            "<title>",
            "<heading>",
            "<label>"
        ],
        "correctIndex": 0,
        "justification": "✓ `<caption>` — table's accessible name, first child of `<table>`.\n\n✗ `<title>` — the BROWSER TAB title, not a table title.\n✗ `<heading>` — not a real tag.\n✗ `<label>` — pairs with form controls."
    },
    {
        "question": "How do you make one cell span TWO COLUMNS?",
        "options": [
            "span=\"2\"",
            "colspan=\"2\"",
            "rowspan=\"2\"",
            "columns=\"2\""
        ],
        "correctIndex": 1,
        "justification": "✓ `colspan=\"2\"` — the cell stretches horizontally across 2 columns.\n\n✗ `rowspan=\"2\"` — stretches VERTICALLY across 2 rows.\n✗ `span=\"2\"` — not a valid attribute on `<td>`/`<th>`.\n✗ `columns=\"2\"` — not a valid attribute."
    },
    {
        "question": "How do you make one cell span TWO ROWS vertically?",
        "options": [
            "rows=\"2\"",
            "rowspan=\"2\"",
            "span=\"2\"",
            "colspan=\"2\""
        ],
        "correctIndex": 1,
        "justification": "✓ `rowspan=\"2\"` — stretches vertically across 2 rows.\n\n✗ `colspan=\"2\"` — stretches horizontally.\n✗ `rows=\"2\"` — not a valid attribute.\n✗ `span=\"2\"` — not valid on cells."
    },
    {
        "question": "Which tag groups the header rows of a table?",
        "options": [
            "<tbody>",
            "<thead>",
            "<tfoot>",
            "<th>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<thead>` — wraps the header row(s); improves accessibility and printing.\n\n✗ `<tbody>` — groups the BODY rows.\n✗ `<th>` — a single header CELL, not a group.\n✗ `<tfoot>` — groups FOOTER rows (totals/notes)."
    },
    {
        "question": "Which tag displays an image?",
        "options": [
            "<image>",
            "<figure>",
            "<picture>",
            "<img>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<img>` — self-closing image tag; requires `src` and `alt`.\n\n✗ `<image>` — SVG's tag, not HTML's; browsers sometimes alias it, but it's not the canonical HTML tag.\n✗ `<picture>` — a WRAPPER for responsive image candidates, not the image itself.\n✗ `<figure>` — a semantic figure wrapper (image + caption), not an image."
    },
    {
        "question": "Which attribute specifies the image FILE URL?",
        "options": [
            "src",
            "url",
            "link",
            "href"
        ],
        "correctIndex": 0,
        "justification": "✓ `src` = source URL — also used by `<script>` and `<iframe>`.\n\n✗ `href` — used by `<a>` (hyperlinks) and `<link>` (CSS).\n✗ `link` — not a valid attribute on `<img>`.\n✗ `url` — not a valid attribute."
    },
    {
        "question": "Which attribute provides ALTERNATE TEXT for screen readers?",
        "options": [
            "title",
            "text",
            "description",
            "alt"
        ],
        "correctIndex": 3,
        "justification": "✓ `alt` — the screen-reader-accessible description; also shown if the image fails to load.\n\n✗ `title` — shows a TOOLTIP on hover; unreliable for accessibility.\n✗ `text` — not a valid attribute.\n✗ `description` — not a valid attribute."
    },
    {
        "question": "What's the difference between `alt` and `title` on an `<img>`?",
        "options": [
            "`title` is required; `alt` is optional",
            "`alt` only works on decorative images",
            "`alt` is the accessible name (screen readers); `title` is a hover tooltip — `alt` is the one to use for a11y",
            "They are identical — either works for accessibility"
        ],
        "correctIndex": 2,
        "justification": "✓ `alt` is the accessible description and shows when the image fails. `title` is an advisory tooltip that many screen readers ignore.\n\n✗ 'Identical' — different purposes entirely.\n✗ 'title required' — `alt` is the required one on `<img>`.\n✗ 'Only decorative' — `alt` is for ALL images; decorative ones use `alt=\"\"`."
    },
    {
        "question": "How do you create a figure with a caption?",
        "options": [
            "<fig> with <caption> inside",
            "<img> with a `caption` attribute",
            "<figure> wrapping the image, with <figcaption> for the caption",
            "Just a <caption> tag"
        ],
        "correctIndex": 2,
        "justification": "✓ `<figure>` holds the content; `<figcaption>` (first or last child) is the caption.\n\n✗ 'caption attribute' — no such attribute.\n✗ `<fig>` — not a real tag.\n✗ `<caption>` — a table-only tag, not for figures."
    },
    {
        "question": "Which tag creates a clickable link?",
        "options": [
            "<link>",
            "<url>",
            "<a>",
            "<anchor>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<a>` — the anchor tag.\n\n✗ `<link>` — used only in `<head>` for external resources (CSS, favicon).\n✗ `<url>` — not a real tag.\n✗ `<anchor>` — not a real tag; `<a>` short for 'anchor' but the tag name is `<a>`."
    },
    {
        "question": "Which attribute holds the link's DESTINATION URL?",
        "options": [
            "url",
            "link",
            "href",
            "src"
        ],
        "correctIndex": 2,
        "justification": "✓ `href` = hypertext reference.\n\n✗ `src` — for embedded resources (images, scripts).\n✗ `url` — not a valid attribute.\n✗ `link` — not a valid attribute on `<a>`."
    },
    {
        "question": "How do you open a link in a NEW TAB?",
        "options": [
            "target=\"_top\"",
            "target=\"_new\"",
            "target=\"_blank\"",
            "target=\"new\""
        ],
        "correctIndex": 2,
        "justification": "✓ `target=\"_blank\"` — opens a new tab or window.\n\n✗ `target=\"_new\"` — `_new` is not a reserved keyword; it opens a window named '_new' (reused on repeat clicks).\n✗ `target=\"_top\"` — opens in the TOP frame, replacing the whole window.\n✗ `target=\"new\"` — like `_new`, just a window name, not a special value."
    },
    {
        "question": "Which `target` value opens the link in the PARENT frame?",
        "options": [
            "target=\"_self\"",
            "target=\"_top\"",
            "target=\"_blank\"",
            "target=\"_parent\""
        ],
        "correctIndex": 3,
        "justification": "✓ `_parent` — opens in the parent frame (one level up).\n\n✗ `_blank` — new tab/window.\n✗ `_self` — same frame (default).\n✗ `_top` — opens in the TOP frame (jumps out of all nested frames)."
    },
    {
        "question": "Which href creates a clickable EMAIL link?",
        "options": [
            "href=\"mail:me@example.com\"",
            "href=\"mailto:me@example.com\"",
            "href=\"sendto:me@example.com\"",
            "href=\"email:me@example.com\""
        ],
        "correctIndex": 1,
        "justification": "✓ `mailto:` — the standard email scheme, opens the user's mail client.\n\n✗ `email:` — not a valid scheme.\n✗ `sendto:` — not a valid scheme.\n✗ `mail:` — not a valid scheme."
    },
    {
        "question": "Which tag wraps the whole form?",
        "options": [
            "<fieldset>",
            "<form>",
            "<input>",
            "<formset>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<form>` — the outer form wrapper.\n\n✗ `<input>` — an individual input field inside a form.\n✗ `<fieldset>` — GROUPS related fields within a form (with `<legend>`).\n✗ `<formset>` — not a real tag."
    },
    {
        "question": "What's the DEFAULT `type` when you write `<input>` with no type?",
        "options": [
            "submit",
            "button",
            "text",
            "password"
        ],
        "correctIndex": 2,
        "justification": "✓ Default is `text` — a single-line text input.\n\n✗ `password` — must be explicit.\n✗ `submit` — must be explicit (though `<button>` inside a form defaults to submit).\n✗ `button` — must be explicit."
    },
    {
        "question": "Which input type hides characters and submits the value?",
        "options": [
            "password",
            "hidden",
            "secure",
            "text"
        ],
        "correctIndex": 0,
        "justification": "✓ `password` — hides characters as dots/asterisks; the value IS still submitted (use HTTPS).\n\n✗ `text` — shows characters.\n✗ `hidden` — doesn't display the field at all (no user input).\n✗ `secure` — not a real input type."
    },
    {
        "question": "Which input type creates a MULTI-LINE text box?",
        "options": [
            "<input type=\"textarea\">",
            "<input multiline>",
            "<multiline>",
            "<textarea>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<textarea>` — the dedicated multi-line element. Content sits between tags, not in a `value` attribute.\n\n✗ `type=\"textarea\"` — not a valid input type (falls back to text).\n✗ `<multiline>` — not a real tag.\n✗ `<input multiline>` — no such attribute."
    },
    {
        "question": "Which tag creates a DROPDOWN?",
        "options": [
            "<dropdown>",
            "<options>",
            "<select>",
            "<menu>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<select>` — the dropdown container; `<option>` children are the choices.\n\n✗ `<dropdown>` — not a real tag.\n✗ `<menu>` — a list of COMMANDS (toolbar), not a dropdown.\n✗ `<options>` — not a real tag; the singular `<option>` is valid."
    },
    {
        "question": "How do you link a `<label>` to an `<input>` for accessibility?",
        "options": [
            "Put the input inside the form element only",
            "Match the label's `for` with the input's `id`",
            "Match the label's `for` with the input's `name`",
            "Match both elements' `class` attributes"
        ],
        "correctIndex": 1,
        "justification": "✓ `<label for=\"x\">` + `<input id=\"x\">` — the `for` matches the `id`.\n\n✗ Match with `name` — `name` is for server submission, not labelling.\n✗ Match by `class` — class has no labelling meaning.\n✗ 'Inside form only' — form membership doesn't create label association."
    },
    {
        "question": "For RADIO BUTTONS to act as one group (only one can be picked), what must they share?",
        "options": [
            "The same `id`",
            "The same `class`",
            "The same `value`",
            "The same `name`"
        ],
        "correctIndex": 3,
        "justification": "✓ Same `name` — the browser handles mutual exclusion natively.\n\n✗ Same `id` — IDs must be unique per page; duplicates are invalid HTML.\n✗ Same `class` — class is for styling, not grouping.\n✗ Same `value` — same value means identical submission, not same group."
    },
    {
        "question": "Which input type creates CHECKBOXES (multiple selections allowed)?",
        "options": [
            "type=\"select\"",
            "type=\"check\"",
            "type=\"radio\"",
            "type=\"checkbox\""
        ],
        "correctIndex": 3,
        "justification": "✓ `type=\"checkbox\"` — independent toggles, many can be checked at once.\n\n✗ `radio` — only ONE per group can be checked.\n✗ `check` — not a real type.\n✗ `select` — not a real input type (that's the `<select>` tag)."
    },
    {
        "question": "What does `method=\"post\"` do differently from the DEFAULT `method=\"get\"`?",
        "options": [
            "POST sends data in the URL",
            "There is no difference",
            "POST sends data in the request BODY — better for sensitive or large data",
            "POST is faster"
        ],
        "correctIndex": 2,
        "justification": "✓ POST puts data in the request body — not visible in the URL, no size limit, suitable for passwords and file uploads.\n\n✗ 'In the URL' — that's GET.\n✗ 'Faster' — performance is unrelated.\n✗ 'No difference' — very different behaviours."
    },
    {
        "question": "Which type gives a numeric keypad on mobile AND min/max/step validation?",
        "options": [
            "type=\"number\"",
            "type=\"range\"",
            "type=\"tel\"",
            "type=\"text\""
        ],
        "correctIndex": 0,
        "justification": "✓ `type=\"number\"` — numeric keypad plus min/max/step validation.\n\n✗ `text` — no validation, standard keyboard.\n✗ `tel` — phone keypad but NO numeric validation (use `pattern`).\n✗ `range` — a slider, not free typing."
    },
    {
        "question": "Which input type is INVISIBLE to the user but STILL submits its value with the form?",
        "options": [
            "type=\"invisible\"",
            "type=\"password\"",
            "type=\"hidden\"",
            "type=\"masked\""
        ],
        "correctIndex": 2,
        "justification": "✓ `type=\"hidden\"` — invisible in the UI, sent on submit (e.g., CSRF tokens, IDs).\n\n✗ `password` — visible as dots/asterisks; user types the value.\n✗ `invisible` — not a real type.\n✗ `masked` — not a real type."
    },
    {
        "question": "Which tag wraps the PRIMARY content of the page (excluding headers/footers/nav)?",
        "options": [
            "<body>",
            "<main>",
            "<content>",
            "<article>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<main>` — the dominant content, exactly one visible per page, excludes repeated site chrome.\n\n✗ `<body>` — includes EVERYTHING (header, footer, nav, aside).\n✗ `<content>` — not a real tag.\n✗ `<article>` — a SELF-CONTAINED piece; the main can hold several articles."
    },
    {
        "question": "Which tag wraps the site's MAIN navigation menu?",
        "options": [
            "<menu>",
            "<navbar>",
            "<navigation>",
            "<nav>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<nav>` — the navigation landmark.\n\n✗ `<menu>` — a list of COMMANDS (toolbar/context menu), not site navigation.\n✗ `<navbar>` — not a real tag (Bootstrap's `.navbar` is a class).\n✗ `<navigation>` — not a real tag."
    },
    {
        "question": "Which tag represents the INTRODUCTORY section of a page (logo, title, top nav)?",
        "options": [
            "<top>",
            "<head>",
            "<title>",
            "<header>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<header>` — visible intro block at the top of a page or section.\n\n✗ `<head>` — the metadata section (invisible to the user).\n✗ `<top>` — not a real tag.\n✗ `<title>` — sets the browser tab text, not the intro block."
    },
    {
        "question": "Which tag represents a page/section FOOTER?",
        "options": [
            "<foot>",
            "<tfoot>",
            "<footer>",
            "<bottom>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<footer>` — page or section footer (copyright, contact, links).\n\n✗ `<tfoot>` — a TABLE-only footer group; not for page footers.\n✗ `<bottom>` — not a real tag.\n✗ `<foot>` — not a real tag."
    },
    {
        "question": "Which tag wraps SELF-CONTAINED content (a blog post, a comment, a card)?",
        "options": [
            "<div>",
            "<section>",
            "<aside>",
            "<article>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<article>` — standalone content that would make sense reprinted elsewhere.\n\n✗ `<section>` — a THEMATIC grouping within a larger whole (usually with a heading).\n✗ `<aside>` — SIDE content related to the main flow.\n✗ `<div>` — no semantic meaning at all."
    },
    {
        "question": "Which tag represents SIDE content like a sidebar or related links?",
        "options": [
            "<section>",
            "<extra>",
            "<aside>",
            "<sidebar>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<aside>` — tangential content related to the main flow.\n\n✗ `<section>` — for thematic blocks that are PART of the main flow.\n✗ `<sidebar>` — not a real tag.\n✗ `<extra>` — not a real tag."
    },
    {
        "question": "Which tag embeds ANOTHER WEBPAGE inside your page?",
        "options": [
            "<embed>",
            "<frame>",
            "<iframe>",
            "<include>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<iframe>` — inline frame for embedding full pages (maps, YouTube, ads).\n\n✗ `<frame>` — obsolete frame element removed in HTML5.\n✗ `<embed>` — for plugin/media content, not full HTML pages.\n✗ `<include>` — not a real HTML tag."
    },
    {
        "question": "Which attribute specifies the URL an `<iframe>` loads?",
        "options": [
            "href",
            "url",
            "link",
            "src"
        ],
        "correctIndex": 3,
        "justification": "✓ `src` — the same source attribute used by `<img>` and `<script>`.\n\n✗ `href` — for `<a>` and `<link>`.\n✗ `url` — not a valid attribute.\n✗ `link` — not valid on `<iframe>`."
    },
    {
        "question": "You want to embed a YouTube video. Which is the correct tag?",
        "options": [
            "<video>",
            "<iframe>",
            "<youtube>",
            "<embed>"
        ],
        "correctIndex": 1,
        "justification": "✓ `<iframe>` — YouTube's embed code uses `<iframe src=\"https://www.youtube.com/embed/...\">`.\n\n✗ `<video>` — for self-hosted files (.mp4, .webm), not YouTube pages.\n✗ `<youtube>` — not a real tag.\n✗ `<embed>` — old plugin mechanism; not YouTube's recommended approach."
    },
    {
        "question": "What happened to `<frameset>`, `<frame>`, and `<noframes>` in HTML5?",
        "options": [
            "They are still fully supported",
            "They are only for mobile",
            "They are deprecated but browsers still render them in standards mode",
            "They were REMOVED in HTML5 — use `<iframe>` instead"
        ],
        "correctIndex": 3,
        "justification": "✓ Frameset/frame/noframes were removed in HTML5 — they broke URLs, bookmarks, the back button, and printing. `<iframe>` replaces them.\n\n✗ 'Still supported' — removed from the HTML5 spec.\n✗ 'Mobile only' — never mobile-specific.\n✗ 'Deprecated but rendered' — they might still render in quirks mode for legacy pages, but they are NOT valid HTML5."
    },
    {
        "question": "Which tag creates a NATIVE expandable/collapsible block?",
        "options": [
            "<collapse>",
            "<summary>",
            "<details>",
            "<expand>"
        ],
        "correctIndex": 2,
        "justification": "✓ `<details>` — the outer collapsible wrapper; `<summary>` provides the visible clickable label.\n\n✗ `<summary>` — the CHILD that shows the label; not the wrapper.\n✗ `<expand>` — not a real tag.\n✗ `<collapse>` — not a real tag (Bootstrap's `.collapse` is a class)."
    },
    {
        "question": "Inside `<details>`, which tag provides the visible CLICKABLE LABEL?",
        "options": [
            "<header>",
            "<title>",
            "<label>",
            "<summary>"
        ],
        "correctIndex": 3,
        "justification": "✓ `<summary>` — the always-visible clickable label; must be the first child of `<details>`.\n\n✗ `<title>` — the browser tab text.\n✗ `<label>` — pairs with form inputs.\n✗ `<header>` — page/section intro block."
    },
    {
        "question": "How do you make a `<details>` element EXPANDED by default?",
        "options": [
            "open attribute",
            "visible attribute",
            "expanded attribute",
            "show attribute"
        ],
        "correctIndex": 0,
        "justification": "✓ `<details open>` — starts expanded; the `open` attribute is toggled automatically when the user clicks.\n\n✗ `expanded` — not a real attribute.\n✗ `show` — not a real attribute.\n✗ `visible` — not a real attribute."
    },
    {
        "question": "Which attribute MUST be UNIQUE across the entire page?",
        "options": [
            "id",
            "name",
            "data-*",
            "class"
        ],
        "correctIndex": 0,
        "justification": "✓ `id` — one per page. Used by CSS (`#name`), JS (`getElementById`), and fragment links (`#section`).\n\n✗ `class` — can be repeated freely.\n✗ `name` — radio/checkbox groups SHARE a `name`; not unique.\n✗ `data-*` — can be repeated across many elements."
    },
    {
        "question": "Which attribute is BEST for applying the SAME styling to MANY elements?",
        "options": [
            "class",
            "name",
            "id",
            "data-*"
        ],
        "correctIndex": 0,
        "justification": "✓ `class` — repeatable and targetable via `.className`.\n\n✗ `id` — must be unique; bad for grouping.\n✗ `name` — for form submission only.\n✗ `data-*` — for JS data, not primary styling (works but semantically off)."
    },
    {
        "question": "Which attribute stores CUSTOM DATA that JavaScript can read?",
        "options": [
            "attr-*",
            "meta",
            "data-*",
            "custom-attr"
        ],
        "correctIndex": 2,
        "justification": "✓ `data-*` — the standard convention. Read via `el.dataset.*` in JS.\n\n✗ `custom-attr` — not valid HTML; would fail validation.\n✗ `meta` — only valid on `<meta>` in `<head>`.\n✗ `attr-*` — not a valid attribute prefix."
    },
    {
        "question": "How do you read `data-user-id=\"42\"` on an element in vanilla JavaScript?",
        "options": [
            "`el.dataset.userId`",
            "`el.dataset.user-id`",
            "`el.dataUserId`",
            "`el.getAttribute(\"user-id\")`"
        ],
        "correctIndex": 0,
        "justification": "✓ `el.dataset.userId` — `data-user-id` becomes `userId` (dashes become camelCase).\n\n✗ `el.dataset.user-id` — invalid JS syntax; `-` is subtraction.\n✗ `el.getAttribute(\"user-id\")` — must include the `data-` prefix: `getAttribute(\"data-user-id\")`.\n✗ `el.dataUserId` — no such property."
    },
    {
        "question": "Where should the `<link>` tag that loads a CSS file go?",
        "options": [
            "At the bottom of `<body>`",
            "Before `<!DOCTYPE html>`",
            "Inside `<head>`",
            "Inside `<title>`"
        ],
        "correctIndex": 2,
        "justification": "✓ Inside `<head>` — CSS loads BEFORE the body renders, preventing unstyled flash.\n\n✗ Bottom of body — causes a flash of unstyled content while CSS downloads.\n✗ Inside `<title>` — that element only holds text.\n✗ Before the doctype — nothing may precede the doctype."
    },
    {
        "question": "How does CSS select an element by its `id`?",
        "options": [
            ".myId",
            "#myId",
            "@myId",
            "id(myId)"
        ],
        "correctIndex": 1,
        "justification": "✓ `#myId` — the hash-prefixed ID selector (high specificity).\n\n✗ `.myId` — the CLASS selector.\n✗ `id(...)` — not valid CSS syntax.\n✗ `@myId` — `@` starts at-rules (media, keyframes), not ID selection."
    },
    {
        "question": "In ASP.NET Core, how does an `<input>` value bind to a C# model property?",
        "options": [
            "The `id` attribute matches the property name",
            "The `name` attribute matches the property name",
            "The `data-bind` attribute matches the property name",
            "The `class` attribute matches the property name"
        ],
        "correctIndex": 1,
        "justification": "✓ `name` — model binding matches form field `name` to the parameter/DTO property (case-insensitive).\n\n✗ `id` — used for labels and JS, not binding.\n✗ `class` — styling only.\n✗ `data-bind` — not used by ASP.NET Core's model binder."
    },
    {
        "question": "How do you escape `<` inside HTML so it displays as a literal character?",
        "options": [
            "&#60; and &lt; both work",
            "&lt;",
            "<",
            "\\<"
        ],
        "correctIndex": 0,
        "justification": "✓ Both `&lt;` (named entity) and `&#60;` (numeric entity) render as `<`.\n\n✗ `\\<` — that's a JS/PHP escape; HTML doesn't recognise it.\n✗ `<` alone — the browser parses it as the start of a tag.\n✗ 'Both A and B' — B is correct, A is not."
    },
    {
        "question": "Which input type hints the mobile browser to show a phone-number keypad?",
        "options": [
            "type=\"phone\"",
            "type=\"text\"",
            "type=\"number\"",
            "type=\"tel\""
        ],
        "correctIndex": 3,
        "justification": "✓ `tel` — hints the phone keypad (no format validation; use `pattern` for that).\n\n✗ `text` — standard keyboard.\n✗ `number` — numeric keypad, but rejects `+`, `-`, `(` etc.\n✗ `phone` — not a real input type (falls back to text)."
    },
    {
        "question": "Which attribute is REQUIRED on `<img>` for accessibility?",
        "options": [
            "alt",
            "decoding",
            "loading",
            "title"
        ],
        "correctIndex": 0,
        "justification": "✓ `alt` — required for accessibility. Use `alt=\"\"` for purely decorative images.\n\n✗ `title` — advisory tooltip; not accessible.\n✗ `loading` — a performance hint (`lazy`/`eager`), not accessibility.\n✗ `decoding` — a decode-timing hint, not accessibility."
    }
];
