var quizData = [

    /* ============ DOCUMENT STRUCTURE & META ============ */
    {
        question: "Which DOCTYPE declaration is correct for an HTML5 document?",
        options: ["<!DOCTYPE html5>", "<!DOCTYPE HTML PUBLIC \"-//W3C//DTD HTML 5.0//EN\">", "<!DOCTYPE html>", "<!doctype html5.0>"],
        correctIndex: 2,
        justification: "HTML5 uses a simple, case-insensitive doctype: <!DOCTYPE html>. It forces the browser into standards mode instead of quirks mode.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><title>Doctype Demo</title></head>\n<body>\n  <h1>Standards Mode</h1>\n  <p>This document uses the correct HTML5 doctype.</p>\n</body>\n</html>`
    },
    {
        question: "Which meta tag correctly sets the character encoding for an HTML5 page?",
        options: ["<meta charset=\"UTF-8\">", "<meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\">", "<meta encoding=\"utf-8\">", "<meta type=\"utf-8\">"],
        correctIndex: 0,
        justification: "The HTML5 shorthand <meta charset=\"UTF-8\"> is the preferred minimal way to declare encoding. Option B is the older HTML4 syntax. Options C and D are invalid.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>Charset Demo</title>\n</head>\n<body>\n  <p>Unicode test: stars, accents, symbols.</p>\n</body>\n</html>`
    },
    {
        question: "What does the viewport meta tag do for mobile pages?",
        options: ["It blocks the browser from zooming.", "It sets the viewport width to the device width and initial zoom, enabling responsive layouts.", "It forces the desktop layout on mobile.", "It changes the page's background color."],
        correctIndex: 1,
        justification: "The viewport meta tag tells mobile browsers to use the device width as the viewport and set initial zoom to 1. CSS media queries then behave correctly.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Viewport Demo</title>\n  <style>body{font-family:sans-serif;padding:20px;}.box{background:#3498db;color:white;padding:20px;}</style>\n</head>\n<body>\n  <div class="box">This box scales on mobile.</div>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of the lang attribute on the html element?",
        options: ["It translates the page automatically.", "It tells screen readers and search engines the primary language of the content.", "It loads a language-specific stylesheet.", "It is required for the page to validate."],
        correctIndex: 1,
        justification: "The lang attribute declares the primary language. It improves screen reader pronunciation and helps search engines. It does not auto-translate.",
        demoCode: `<!DOCTYPE html>\n<html lang="en">\n<head><meta charset="UTF-8"><title>Lang Demo</title></head>\n<body>\n  <p>The page is declared as English.</p>\n  <p lang="fr">Bonjour, ceci est un texte en francais.</p>\n</body>\n</html>`
    },

    /* ============ TEXT & INLINE ============ */
    {
        question: "When should you use <strong> instead of <b>?",
        options: ["They are identical.", "Use <strong> when the text has semantic importance, not just visual boldness.", "Use <strong> for headings only.", "Use <b> for accessibility."],
        correctIndex: 1,
        justification: "<b> is purely visual bold. <strong> conveys semantic importance to screen readers and search engines. Use <strong> when the content is genuinely important.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Strong vs B</title></head>\n<body>\n  <p>This is <b>bold visually</b> only.</p>\n  <p><strong>Warning:</strong> This action is irreversible!</p>\n</body>\n</html>`
    },
    {
        question: "What is the semantic difference between <br> and <hr>?",
        options: ["They are the same.", "<br> inserts a line break; <hr> represents a thematic break between sections.", "<br> is deprecated.", "<hr> inserts a line break."],
        correctIndex: 1,
        justification: "<br> breaks a line within text (poems, addresses). <hr> represents a thematic shift between sections; the visual line is a side effect of that meaning.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>br vs hr</title></head>\n<body>\n  <p>Roses are red,<br>Violets are blue.</p>\n  <hr>\n  <p>A new section begins here.</p>\n</body>\n</html>`
    },
    {
        question: "Which element is correct for a short inline quotation?",
        options: ["<blockquote>", "<q>", "<quote>", "<cite>"],
        correctIndex: 1,
        justification: "<q> is for short inline quotations and browsers add quotation marks. <blockquote> is for block-level quotes. <cite> is for the title of a work.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Quote Demo</title></head>\n<body>\n  <p>She said <q>Hello, world</q> and left.</p>\n  <blockquote cite="https://example.com">\n    A longer block quotation here.\n  </blockquote>\n</body>\n</html>`
    },
    {
        question: "Why use <pre><code>...</code></pre> for displaying code?",
        options: ["It auto-highlights syntax.", "It preserves whitespace and marks content as computer code.", "It runs the code.", "It makes text bold."],
        correctIndex: 1,
        justification: "<pre> preserves whitespace and line breaks; <code> marks content as computer code semantically. Neither executes nor highlights code.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Pre Code</title>\n<style>code{background:#f4f4f4;padding:2px 4px;}pre{background:#2d2d2d;color:#f8f8f2;padding:15px;}</style></head>\n<body>\n  <p>Use <code>const</code> to declare a constant.</p>\n  <pre><code>function greet() {\n  console.log("Hi");\n}</code></pre>\n</body>\n</html>`
    },

    /* ============ LISTS & DL/DT/DD ============ */
    {
        question: "When should you use <ol> instead of <ul>?",
        options: ["When order of items matters.", "When you want numbers instead of bullets.", "When the list has more than 5 items.", "When the list contains links."],
        correctIndex: 0,
        justification: "<ol> implies a meaningful sequence (steps, ranking). <ul> is for unordered collections. Order is a semantic choice, not a visual one.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Lists Demo</title></head>\n<body>\n  <h3>Steps:</h3>\n  <ol><li>Boil water</li><li>Add tea</li><li>Steep 3 min</li></ol>\n  <h3>Groceries:</h3>\n  <ul><li>Apples</li><li>Bread</li><li>Milk</li></ul>\n</body>\n</html>`
    },
    {
        question: "Which is the correct structure for a description list?",
        options: ["<dl><list><term>...</term></list></dl>", "<dl><dt>Term</dt><dd>Description</dd></dl>", "<dl><dd>Term</dd><dt>Description</dt></dl>", "<list><item>Term</item></list>"],
        correctIndex: 1,
        justification: "<dl> wraps the list, <dt> is the term, <dd> is the description. Order is always dt followed by dd.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>DL Demo</title></head>\n<body>\n  <dl>\n    <dt>HTML</dt>\n    <dd>HyperText Markup Language.</dd>\n    <dt>CSS</dt>\n    <dd>Stylesheet language for presentation.</dd>\n  </dl>\n</body>\n</html>`
    },
    {
        question: "Can a single <dt> be followed by multiple <dd> elements?",
        options: ["No, only one is allowed.", "Yes, one term can have multiple descriptions.", "Only inside a <div>.", "Only in HTML 4."],
        correctIndex: 1,
        justification: "A single <dt> may have one or more <dd> descriptions — useful when a term has multiple definitions or values.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Multi DD</title></head>\n<body>\n  <dl>\n    <dt>HTTP</dt>\n    <dd>HyperText Transfer Protocol.</dd>\n    <dd>The protocol of the World Wide Web.</dd>\n  </dl>\n</body>\n</html>`
    },
    {
        question: "Which is a valid semantic use of <dl> besides glossaries?",
        options: ["An FAQ where <dt> is the question and <dd> is the answer.", "Navigation menus using <dt> for links.", "Table headers.", "Image captions."],
        correctIndex: 0,
        justification: "<dl> describes name-value pairs. FAQs, metadata, and specifications are ideal. Tables use <table>; menus use <nav>.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>FAQ DL</title></head>\n<body>\n  <dl>\n    <dt>Is the service free?</dt>\n    <dd>Yes, the basic tier is free.</dd>\n    <dt>Can I cancel anytime?</dt>\n    <dd>Yes, from your account page.</dd>\n  </dl>\n</body>\n</html>`
    },

    /* ============ LINKS ============ */
    {
        question: "Why pair target=\"_blank\" with rel=\"noopener\"?",
        options: ["noopener closes the tab automatically.", "Without noopener, the new page can access window.opener and redirect your original tab (reverse tabnabbing).", "noopener enables scripts in the new tab.", "They are unrelated."],
        correctIndex: 1,
        justification: "target=\"_blank\" opens a new context. Without rel=\"noopener\", that page gets a window.opener reference and can navigate your original tab. Always pair them.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Safe Link</title></head>\n<body>\n  <a href="https://example.com" target="_blank" rel="noopener noreferrer">Open Example (safe)</a>\n</body>\n</html>`
    },
    {
        question: "How do you create a clickable email link?",
        options: ["<a href=\"email:me@example.com\">Email</a>", "<a href=\"mailto:me@example.com\">Email</a>", "<a href=\"sendto:me@example.com\">Email</a>", "<a mail=\"me@example.com\">Email</a>"],
        correctIndex: 1,
        justification: "The mailto: scheme opens the user's email client. Similarly, tel: creates clickable phone numbers on mobile.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Contact</title></head>\n<body>\n  <p><a href="mailto:me@example.com?subject=Hello">Email me</a></p>\n  <p><a href="tel:+15551234567">Call (555) 123-4567</a></p>\n</body>\n</html>`
    },
    {
        question: "How do you link to a section on the same page?",
        options: ["<a href=\"#section-id\">Jump</a>", "<a href=\"section-id\">Jump</a>", "<a link=\"section-id\">Jump</a>", "<a anchor=\"section-id\">Jump</a>"],
        correctIndex: 0,
        justification: "A fragment identifier starts with #: href=\"#section-id\". The target element must have a matching id attribute.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Anchor</title></head>\n<body>\n  <a href="#bottom">Jump to bottom</a>\n  <div style="height:600px;background:#f4f4f4;padding:20px;">Scroll down.</div>\n  <h2 id="bottom">You arrived!</h2>\n</body>\n</html>`
    },

    /* ============ IMAGES ============ */
    {
        question: "Why is the alt attribute on <img> important?",
        options: ["It is purely decorative.", "It provides a text alternative for screen readers and shows when the image fails to load.", "It is required to render the image.", "It changes the image color."],
        correctIndex: 1,
        justification: "alt is essential for accessibility. Screen readers announce it; it appears if the image fails. Purely decorative images should have alt=\"\" (empty).",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Alt Demo</title></head>\n<body>\n  <img src="missing.jpg" alt="A red apple on a table" width="200">\n  <p>Broken images show the alt text.</p>\n</body>\n</html>`
    },
    {
        question: "What problem do srcset and sizes solve?",
        options: ["They compress images.", "They let the browser pick the best image for the viewport and pixel density.", "They create a slideshow.", "They set the aspect ratio."],
        correctIndex: 1,
        justification: "srcset lists candidate images with width or density descriptors; sizes tells the browser the rendered width. The browser chooses the best one, saving bandwidth on mobile and improving quality on high-DPI.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Srcset</title></head>\n<body>\n  <img src="image-800.jpg" srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w" sizes="(max-width: 600px) 400px, 800px" alt="Responsive image">\n  <p>Browser picks the best candidate.</p>\n</body>\n</html>`
    },
    {
        question: "What is the correct relationship between <figure> and <figcaption>?",
        options: ["<figure> goes inside <figcaption>.", "<figcaption> is the first or last child of <figure>, providing a caption.", "They are unrelated.", "<figcaption> only holds images."],
        correctIndex: 1,
        justification: "<figure> groups self-contained content (image, chart, code). <figcaption> must be the first or last child of the figure.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Figure</title></head>\n<body>\n  <figure>\n    <img src="photo.jpg" alt="Sample photo" width="200">\n    <figcaption>A sample photo caption.</figcaption>\n  </figure>\n</body>\n</html>`
    },
    {
        question: "What does loading=\"lazy\" on <img> do?",
        options: ["Loads a low-quality version.", "Defers loading off-screen images until the user scrolls near them.", "Prevents caching.", "Blocks rendering."],
        correctIndex: 1,
        justification: "Native lazy loading defers off-screen images, improving initial load performance. Do not use it on the above-the-fold hero image.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Lazy</title></head>\n<body>\n  <h1>Scroll down</h1>\n  <img src="image.jpg" alt="Lazy" loading="lazy" style="margin-top:1500px;">\n  <p>Image loads when scrolled near.</p>\n</body>\n</html>`
    },
    {
        question: "Why specify width and height on <img>?",
        options: ["They are decorative.", "They reserve space to prevent layout shift when images load.", "They are required in HTML5.", "They override CSS."],
        correctIndex: 1,
        justification: "The browser uses width/height to reserve space, preventing Cumulative Layout Shift (CLS). Combined with CSS width:100%; height:auto, aspect ratio is preserved.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Width Height</title></head>\n<body>\n  <img src="photo.jpg" alt="Reserved" width="300" height="200" style="max-width:100%;height:auto;">\n  <p>Space is reserved before load.</p>\n</body>\n</html>`
    },

    /* ============ TABLES ============ */
    {
        question: "Which is the correct nesting hierarchy for a data table?",
        options: ["<table><tr><td></td></tr></table>", "<table><thead><tr><th></th></tr></thead><tbody><tr><td></td></tr></tbody></table>", "<table><row><cell></cell></row></table>", "<table><header><row></row></header></table>"],
        correctIndex: 1,
        justification: "Recommended structure: <table> with <thead>, <tbody>, optional <tfoot>. Rows are <tr>; headers are <th>; cells are <td>.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Table</title>\n<style>table{border-collapse:collapse;}th,td{border:1px solid #333;padding:6px 12px;}th{background:#3498db;color:white;}</style></head>\n<body>\n  <table>\n    <thead><tr><th>Name</th><th>Age</th></tr></thead>\n    <tbody><tr><td>Alice</td><td>30</td></tr></tbody>\n  </table>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of <caption> in a table?",
        options: ["It adds a tooltip.", "It provides a title for the table, placed immediately after <table>.", "It is an alias for <th>.", "It creates a summary row."],
        correctIndex: 1,
        justification: "<caption> gives the table a programmatic name, improving accessibility. It must be the first child of <table>.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Caption</title>\n<style>table{border-collapse:collapse;}th,td{border:1px solid #333;padding:6px 12px;}caption{font-weight:bold;padding-bottom:6px;}</style></head>\n<body>\n  <table>\n    <caption>Monthly Sales 2024</caption>\n    <tr><th>Month</th><th>Revenue</th></tr>\n    <tr><td>Jan</td><td>10000</td></tr>\n  </table>\n</body>\n</html>`
    },
    {
        question: "What does colspan=\"2\" on a <td> do?",
        options: ["Spans the cell across 2 columns.", "Spans the cell across 2 rows.", "Creates 2 cells.", "Sets padding to 2."],
        correctIndex: 0,
        justification: "colspan merges the cell horizontally across multiple columns. rowspan merges vertically. Total cells per row must account for spans.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Colspan</title>\n<style>table{border-collapse:collapse;}th,td{border:1px solid #333;padding:6px 12px;}</style></head>\n<body>\n  <table>\n    <tr><th colspan="2">Full Name</th><th>Age</th></tr>\n    <tr><td>Ada</td><td>Lovelace</td><td>36</td></tr>\n  </table>\n</body>\n</html>`
    },
    {
        question: "What does rowspan=\"3\" on a <td> do?",
        options: ["Repeats content 3 times.", "Merges the cell vertically across 3 rows.", "Sets row height to 3em.", "Creates 3 nested rows."],
        correctIndex: 1,
        justification: "rowspan merges the cell vertically across multiple rows. Rows below must omit the corresponding <td> to keep the grid valid.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Rowspan</title>\n<style>table{border-collapse:collapse;}th,td{border:1px solid #333;padding:6px 12px;}</style></head>\n<body>\n  <table>\n    <tr><th>Category</th><th>Item</th></tr>\n    <tr><td rowspan="3">Fruit</td><td>Apple</td></tr>\n    <tr><td>Banana</td></tr>\n    <tr><td>Cherry</td></tr>\n  </table>\n</body>\n</html>`
    },
    {
        question: "Why is the scope attribute on <th> important?",
        options: ["It limits the cell to a data type.", "It tells assistive technology which cells the header applies to (col or row).", "It is required for styling.", "It makes the header sticky."],
        correctIndex: 1,
        justification: "scope=\"col\" means the header labels its entire column; scope=\"row\" labels its row. This dramatically improves screen reader navigation.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Scope</title>\n<style>table{border-collapse:collapse;}th,td{border:1px solid #333;padding:6px 12px;}th{background:#eee;}</style></head>\n<body>\n  <table>\n    <tr><th scope="col">Name</th><th scope="col">Score</th></tr>\n    <tr><th scope="row">Alice</th><td>95</td></tr>\n  </table>\n</body>\n</html>`
    },
    {
        question: "Why is the deprecated border attribute on <table> discouraged?",
        options: ["It does nothing.", "Presentation belongs in CSS (border-collapse, border). HTML should carry structure only.", "It breaks layout.", "It only works in Chrome."],
        correctIndex: 1,
        justification: "Separating structure (HTML) from presentation (CSS) is a core principle. Use table { border-collapse: collapse; } and CSS borders on cells.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Styled Table</title>\n<style>table{border-collapse:collapse;}th,td{border:1px solid #888;padding:8px 12px;}th{background:#eee;}</style></head>\n<body>\n  <table>\n    <tr><th>A</th><th>B</th></tr>\n    <tr><td>1</td><td>2</td></tr>\n  </table>\n</body>\n</html>`
    },

    /* ============ FORMS & INPUTS ============ */
    {
        question: "What is the difference between method=\"get\" and method=\"post\" on a form?",
        options: ["They are identical.", "GET appends data to the URL; POST sends it in the request body.", "GET encrypts data; POST does not.", "POST is required for all forms."],
        correctIndex: 1,
        justification: "GET puts data in the URL query string (visible, size-limited, idempotent). POST sends data in the body (hidden, larger, for state changes). Never use GET for passwords.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Methods</title></head>\n<body>\n  <form action="/search" method="get">\n    <label>Search: <input type="text" name="q"></label>\n    <button>Search (GET)</button>\n  </form>\n  <form action="/login" method="post">\n    <label>User: <input type="text" name="user"></label>\n    <button>Login (POST)</button>\n  </form>\n</body>\n</html>`
    },
    {
        question: "Which input type should be used for an email field?",
        options: ["type=\"text\"", "type=\"email\"", "type=\"string\"", "type=\"mail\""],
        correctIndex: 1,
        justification: "type=\"email\" gives mobile keyboards an @ key, adds built-in validation, and improves autofill. The others are invalid and fall back to text.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Email</title></head>\n<body>\n  <form>\n    <label>Email: <input type="email" name="email" required></label>\n    <button>Submit</button>\n  </form>\n</body>\n</html>`
    },
    {
        question: "Why should every form input have an associated <label>?",
        options: ["Labels are decorative.", "Labels provide an accessible name, enlarge the click target, and help screen readers.", "Labels validate input.", "Labels are required for submission."],
        correctIndex: 1,
        justification: "Use <label for=\"id\"> matching the input's id, or wrap the input. Labels are announced by screen readers and let users click the text to focus the input.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Label</title></head>\n<body>\n  <form>\n    <label for="user">Username:</label>\n    <input id="user" name="user" type="text">\n    <br><br>\n    <label>Email: <input type="email" name="email"></label>\n  </form>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of <fieldset> and <legend>?",
        options: ["They are decorative.", "They group related form controls and give the group a caption for accessibility.", "They validate the form.", "They create a table."],
        correctIndex: 1,
        justification: "<fieldset> groups related inputs; <legend> is the group caption. Screen readers announce the legend before each control in the group.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Fieldset</title>\n<style>fieldset{margin:10px 0;border:1px solid #888;padding:10px;}legend{font-weight:bold;}</style></head>\n<body>\n  <form>\n    <fieldset>\n      <legend>Contact Preference</legend>\n      <label><input type="radio" name="contact" value="email"> Email</label><br>\n      <label><input type="radio" name="contact" value="phone"> Phone</label>\n    </fieldset>\n  </form>\n</body>\n</html>`
    },
    {
        question: "How do you create a dropdown with grouped options?",
        options: ["<select><option group=\"A\"><option>One</option></select>", "<select><optgroup label=\"Group A\"><option>One</option></optgroup></select>", "<dropdown><list></list></dropdown>", "<select><group label=\"A\"></group></select>"],
        correctIndex: 1,
        justification: "<optgroup label=\"...\"> groups related <option> elements inside a <select>. The label is shown as a non-selectable header.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Optgroup</title></head>\n<body>\n  <form>\n    <label>Fruit:\n      <select name="fruit">\n        <optgroup label="Citrus">\n          <option>Orange</option>\n          <option>Lemon</option>\n        </optgroup>\n        <optgroup label="Berries">\n          <option>Strawberry</option>\n        </optgroup>\n      </select>\n    </label>\n  </form>\n</body>\n</html>`
    },
    {
        question: "How do you create a multi-line text input?",
        options: ["<input type=\"textarea\">", "<textarea rows=\"4\" cols=\"40\"></textarea>", "<input type=\"text\" multiline>", "<textbox></textbox>"],
        correctIndex: 1,
        justification: "<textarea> is the dedicated multi-line element. It has no value attribute; put initial content between the tags.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Textarea</title></head>\n<body>\n  <form>\n    <label for="msg">Message:</label><br>\n    <textarea id="msg" name="message" rows="4" cols="40" placeholder="Type here..."></textarea>\n  </form>\n</body>\n</html>`
    },
    {
        question: "What does the required attribute do?",
        options: ["It only styles the field red.", "It prevents form submission if the field is empty (browser-enforced).", "It sends the value twice.", "It is only for textarea."],
        correctIndex: 1,
        justification: "required blocks submission and shows a native error if the field is empty. It is client-side only — always validate on the server too.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Required</title></head>\n<body>\n  <form>\n    <label>Name: <input type="text" name="name" required></label>\n    <button>Submit</button>\n  </form>\n  <p>Try submitting empty — the browser blocks it.</p>\n</body>\n</html>`
    },
    {
        question: "What does the pattern attribute on an input do?",
        options: ["It sets a background pattern.", "It validates the value against a JavaScript regular expression.", "It repeats the input.", "It caches the value."],
        correctIndex: 1,
        justification: "pattern takes a regex that the browser enforces on submission. Pair it with title to guide the user. Not a replacement for server-side validation.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Pattern</title></head>\n<body>\n  <form>\n    <label>ZIP (5 digits):\n      <input type="text" name="zip" pattern="[0-9]{5}" title="Exactly 5 digits" required>\n    </label>\n    <button>Submit</button>\n  </form>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of <datalist>?",
        options: ["It replaces <select> entirely.", "It provides suggested values for an <input> while allowing custom text.", "It stores data server-side.", "It creates a multi-select."],
        correctIndex: 1,
        justification: "<datalist id=\"...\"> is referenced via an input's list attribute. It shows autocomplete suggestions while still allowing free text.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Datalist</title></head>\n<body>\n  <form>\n    <label>Browser:\n      <input list="browsers" name="browser">\n    </label>\n    <datalist id="browsers">\n      <option value="Chrome">\n      <option value="Firefox">\n      <option value="Safari">\n      <option value="Edge">\n    </datalist>\n  </form>\n</body>\n</html>`
    },
    {
        question: "When is enctype=\"multipart/form-data\" required?",
        options: ["For all forms.", "When the form contains file uploads via <input type=\"file\">.", "For fast submission.", "For compression."],
        correctIndex: 1,
        justification: "Default encoding is application/x-www-form-urlencoded. File uploads require multipart/form-data and method must be POST.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>File Upload</title></head>\n<body>\n  <form action="/upload" method="post" enctype="multipart/form-data">\n    <label>Choose a file:\n      <input type="file" name="myfile">\n    </label>\n    <button>Upload</button>\n  </form>\n</body>\n</html>`
    },

    /* ============ IFRAME (SPECIAL FOCUS) ============ */
    {
        question: "What is the primary purpose of the <iframe> element?",
        options: ["To embed images inline.", "To embed another HTML document inside the current page in a rectangular frame.", "To split the page into panes.", "To define a form input."],
        correctIndex: 1,
        justification: "<iframe> embeds a browsing context (another document) inside the current page. Used for videos, maps, ads, and sandboxed widgets.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Iframe</title></head>\n<body>\n  <h2>Embedded:</h2>\n  <iframe srcdoc="<h3>Hello from the iframe!</h3><p>Separate document.</p>" width="400" height="150" style="border:2px solid #3498db;"></iframe>\n</body>\n</html>`
    },
    {
        question: "What does the sandbox attribute on <iframe> do?",
        options: ["It colors the iframe.", "It restricts capabilities (blocks scripts, forms, top navigation) by default; you can re-enable specific ones.", "It makes the iframe transparent.", "It is required."],
        correctIndex: 1,
        justification: "sandbox applies a strict security policy. By default scripts, forms, and top navigation are blocked, and the iframe is treated as a unique origin. Opt in with tokens like allow-scripts.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Sandbox</title></head>\n<body>\n  <h3>Scripts are blocked inside this sandboxed iframe:</h3>\n  <iframe sandbox srcdoc="<button onclick='alert(1)'>Click (won't work)</button>" width="300" height="80" style="border:2px solid #e67e22;"></iframe>\n</body>\n</html>`
    },
    {
        question: "What does the srcdoc attribute on <iframe> do?",
        options: ["It sets the source URL.", "It embeds inline HTML content directly into the iframe.", "It sets the iframe title.", "It caches content."],
        correctIndex: 1,
        justification: "srcdoc lets you put the entire HTML document inline as an attribute value. Great for sandboxed previews and small embedded documents.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Srcdoc</title></head>\n<body>\n  <iframe srcdoc="<h2 style='color:green'>Inline HTML</h2><p>From srcdoc.</p>" width="400" height="120" style="border:1px solid #888;"></iframe>\n</body>\n</html>`
    },
    {
        question: "Why are iframes a security consideration for the embedding page?",
        options: ["They steal cookies by default.", "A malicious embedded page can attempt clickjacking or navigate the top window unless sandboxed.", "They always execute code in the parent.", "They cannot be sandboxed."],
        correctIndex: 1,
        justification: "Iframes run in their own origin (can't read your cookies) but can trick users with clickjacking or navigate the top window. Mitigate with sandbox, allow policies, and CSP frame-ancestors.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Iframe Security</title></head>\n<body>\n  <p>Always add sandbox to untrusted iframes:</p>\n  <iframe sandbox="allow-scripts" srcdoc="<p>Scripts run, top navigation blocked.</p>" width="400" height="80" style="border:1px solid #888;"></iframe>\n</body>\n</html>`
    },
    {
        question: "How does a link in the parent page target a specific named iframe?",
        options: ["<a href=\"url\" target=\"iframeName\">", "<a href=\"url\" iframe=\"iframeName\">", "<a href=\"url\" for=\"iframeName\">", "It is not possible."],
        correctIndex: 0,
        justification: "Give the iframe a name attribute, then use target=\"thatName\" on the anchor. The link opens inside the iframe instead of the parent window.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Target Iframe</title></head>\n<body>\n  <p><a href="https://example.com" target="myframe">Load example.com in iframe</a></p>\n  <iframe name="myframe" width="100%" height="200" style="border:1px solid #888;"></iframe>\n</body>\n</html>`
    },
    {
        question: "What does the allow attribute on <iframe> control?",
        options: ["It lists permitted URLs.", "It is a Permissions Policy controlling which browser features the iframe can use (camera, microphone, fullscreen).", "It sets CORS.", "It enables form submission."],
        correctIndex: 1,
        justification: "allow=\"camera; microphone; fullscreen\" grants powerful features to the embedded document. Without it, features are denied by default.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Allow</title></head>\n<body>\n  <iframe srcdoc="<p>Fullscreen allowed, camera denied.</p>" allow="fullscreen" width="300" height="100" style="border:1px solid #888;"></iframe>\n</body>\n</html>`
    },

    /* ============ FRAMESET (HISTORICAL) ============ */
    {
        question: "What was <frameset> used for historically?",
        options: ["To embed videos.", "To split the browser window into independently scrollable panels, each loading a separate document.", "To style with grids.", "To define tables."],
        correctIndex: 1,
        justification: "<frameset> (HTML 4) split the window into panes via <frame> children. It preceded iframes and was widely used in the 1990s. Obsolete since HTML5.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Frameset Historical</title>\n<style>body{font-family:monospace;padding:20px;background:#f4f4f4;}</style></head>\n<body>\n  <h2>HTML 4 Frameset (OBSOLETE)</h2>\n  <pre>&lt;frameset cols="25%,75%"&gt;\n  &lt;frame src="menu.html"&gt;\n  &lt;frame src="content.html"&gt;\n&lt;/frameset&gt;</pre>\n  <p>This syntax no longer works in HTML5. Use iframe instead.</p>\n</body>\n</html>`
    },
    {
        question: "Is <frameset> valid in HTML5?",
        options: ["Yes, in strict mode.", "No, it is obsolete and removed from HTML5.", "Yes, with a special doctype.", "Only for internal use."],
        correctIndex: 1,
        justification: "HTML5 removed <frameset>, <frame>, and <noframes>. Use <iframe> for embedding documents.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>No Frameset</title>\n<style>body{font-family:sans-serif;padding:20px;}</style></head>\n<body>\n  <h2>Frameset is gone in HTML5</h2>\n  <p>The modern equivalent: two iframes in a flex container.</p>\n  <div style="display:flex;gap:10px;height:150px;">\n    <iframe srcdoc="<h3>Left</h3>" style="flex:1;border:1px solid #888;"></iframe>\n    <iframe srcdoc="<h3>Right</h3>" style="flex:3;border:1px solid #888;"></iframe>\n  </div>\n</body>\n</html>`
    },
    {
        question: "What was the role of <noframes> in a frameset document?",
        options: ["It listed frame URLs.", "It provided fallback content for browsers without frame support.", "It blocked frame content.", "It defined frame CSS."],
        correctIndex: 1,
        justification: "<noframes> wrapped HTML shown only to browsers without frameset support — a progressive-enhancement fallback. Also obsolete in HTML5.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Noframes</title>\n<style>body{font-family:monospace;padding:20px;background:#f4f4f4;}</style></head>\n<body>\n  <h2>Historical noframes</h2>\n  <pre>&lt;frameset&gt;\n  &lt;frame src="a.html"&gt;\n  &lt;frame src="b.html"&gt;\n  &lt;noframes&gt;\n    &lt;h1&gt;Frames not supported&lt;/h1&gt;\n  &lt;/noframes&gt;\n&lt;/frameset&gt;</pre>\n  <p>Modern fallback: content between iframe tags.</p>\n</body>\n</html>`
    },
    {
        question: "Which is the correct replacement for a legacy <frame> element?",
        options: ["<iframe>", "<embed>", "<object>", "<div>"],
        correctIndex: 0,
        justification: "<iframe> is the standard replacement for <frame> — it embeds another HTML document and is fully supported in HTML5.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Frame to Iframe</title></head>\n<body>\n  <h2>Use iframe</h2>\n  <iframe srcdoc="<p>Modern equivalent of frame.</p>" style="width:100%;height:100px;border:1px solid #888;"></iframe>\n</body>\n</html>`
    },

    /* ============ DETAILS / SUMMARY ============ */
    {
        question: "What does the <details> element do?",
        options: ["It displays metadata.", "It creates a native disclosure widget that expands/collapses to show more content.", "It fetches data.", "It is the same as <div>."],
        correctIndex: 1,
        justification: "<details> is a built-in, accessible accordion. Clicking the <summary> toggles the visibility of the remaining children. No JavaScript needed.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Details</title></head>\n<body>\n  <details>\n    <summary>What is HTML?</summary>\n    <p>HTML stands for HyperText Markup Language.</p>\n  </details>\n</body>\n</html>`
    },
    {
        question: "What is the role of <summary> inside <details>?",
        options: ["It sums numeric data.", "It provides the visible heading the user clicks to toggle the disclosure.", "It is deprecated.", "It holds hidden content."],
        correctIndex: 1,
        justification: "<summary> is the first child of <details> and is always visible. Clicking it toggles the open state.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Summary</title></head>\n<body>\n  <details>\n    <summary>Click for more</summary>\n    <ul><li>Hidden item 1</li><li>Hidden item 2</li></ul>\n  </details>\n</body>\n</html>`
    },
    {
        question: "What does the open attribute do on <details>?",
        options: ["Opens a new tab.", "Renders the details expanded by default.", "Prevents collapsing.", "Closes the details."],
        correctIndex: 1,
        justification: "<details open> starts expanded. Without it, the details starts collapsed. Users can still toggle it.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Open Details</title></head>\n<body>\n  <details open>\n    <summary>Already open</summary>\n    <p>Starts expanded due to the open attribute.</p>\n  </details>\n</body>\n</html>`
    },
    {
        question: "How can you style a <details> element that is currently open?",
        options: ["Use :checked", "Use the CSS attribute selector details[open]", "Details cannot be styled.", "Only with a class."],
        correctIndex: 1,
        justification: "The open state is reflected as an [open] attribute. Use details[open] > summary or similar CSS selectors to style the open state.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Open Style</title>\n<style>\n  details { border:1px solid #888; padding:10px; border-radius:6px; margin-bottom:10px; }\n  summary { cursor:pointer; font-weight:bold; }\n  details[open] summary { color:#2980b9; }\n  details[open] { background:#f0f8ff; }\n</style></head>\n<body>\n  <details>\n    <summary>Click to expand</summary>\n    <p>Color changes when open.</p>\n  </details>\n</body>\n</html>`
    },

    /* ============ AUDIO / VIDEO ============ */
    {
        question: "Which attribute on <video> displays the browser's native playback controls?",
        options: ["autoplay", "controls", "player", "ui"],
        correctIndex: 1,
        justification: "The boolean controls attribute shows the native play/pause, volume, seek, and fullscreen UI. autoplay is unrelated and often blocked without muted.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Video</title></head>\n<body>\n  <video controls width="400">\n    <source src="sample.mp4" type="video/mp4">\n    Your browser does not support the video tag.\n  </video>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of <source> inside <audio> or <video>?",
        options: ["It lists the author.", "It provides multiple candidate media files in different formats; the browser picks the first it supports.", "It sets the title.", "It downloads for offline use."],
        correctIndex: 1,
        justification: "Multiple <source> children with different type values form a fallback chain. If the browser does not support one format, it tries the next.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Source</title></head>\n<body>\n  <video controls width="400">\n    <source src="movie.webm" type="video/webm">\n    <source src="movie.mp4" type="video/mp4">\n    Your browser does not support this video.\n  </video>\n</body>\n</html>`
    },

    /* ============ SEMANTIC LAYOUT ============ */
    {
        question: "Which element should wrap the primary navigation links of a site?",
        options: ["<div class=\"nav\">", "<nav>", "<menu>", "<navigation>"],
        correctIndex: 1,
        justification: "<nav> is a semantic landmark for major navigation blocks. Screen readers and search engines treat it specially.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Nav</title>\n<style>nav a{margin-right:12px;}</style></head>\n<body>\n  <nav>\n    <a href="#">Home</a>\n    <a href="#">About</a>\n    <a href="#">Contact</a>\n  </nav>\n</body>\n</html>`
    },
    {
        question: "What is the difference between <article> and <section>?",
        options: ["They are interchangeable.", "<article> is self-contained (e.g., a blog post); <section> is a thematic grouping within a larger whole.", "<section> is for images.", "<article> is deprecated."],
        correctIndex: 1,
        justification: "<article> = standalone and syndicatable. <section> = a thematic block within the page, usually with a heading. Do not use <section> as a generic wrapper.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Article vs Section</title></head>\n<body>\n  <section>\n    <h2>Latest Posts</h2>\n    <article>\n      <h3>Post One</h3>\n      <p>Self-contained post.</p>\n    </article>\n  </section>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of the <aside> element?",
        options: ["It is the same as <div>.", "It contains content indirectly related to the main content — sidebars, related links, pull quotes.", "It hides content.", "It is the footer."],
        correctIndex: 1,
        justification: "<aside> is tangential to the main content: sidebars, callouts, related articles. It is a landmark and can be used inside <article>.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Aside</title>\n<style>.layout{display:flex;gap:20px;}aside{background:#f4f4f4;padding:10px;flex:1;}</style></head>\n<body>\n  <div class="layout">\n    <main style="flex:3;">\n      <h2>Main article</h2>\n      <p>Primary content.</p>\n    </main>\n    <aside>\n      <h3>Related</h3>\n      <ul><li>Link A</li><li>Link B</li></ul>\n    </aside>\n  </div>\n</body>\n</html>`
    },
    {
        question: "Which element is designed for machine-readable date/time values?",
        options: ["<date>", "<time>", "<datetime>", "<calendar>"],
        correctIndex: 1,
        justification: "<time datetime=\"2024-12-25T10:00\">Christmas</time> gives both a human-readable label and a machine-readable value, which search engines can parse.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Time</title></head>\n<body>\n  <p>Published on <time datetime="2024-12-25">December 25, 2024</time>.</p>\n  <p>Event starts at <time datetime="2024-12-25T10:00">10:00 AM</time>.</p>\n</body>\n</html>`
    },

    /* ============ GLOBAL & MISC ============ */
    {
        question: "What are data-* attributes used for?",
        options: ["They are reserved for the browser.", "They store custom data on an element that JavaScript can read via element.dataset.", "They set CSS.", "They replace ID attributes."],
        correctIndex: 1,
        justification: "data-* lets you attach arbitrary data to elements without breaking HTML validity. Access it via element.dataset.myValue for data-my-value.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Data Attr</title></head>\n<body>\n  <button data-user-id="42" data-role="admin" onclick="this.textContent='ID='+this.dataset.userId+', role='+this.dataset.role;">Click me</button>\n</body>\n</html>`
    },
    {
        question: "What is the difference between hidden and style=\"display:none\"?",
        options: ["They are identical.", "hidden is a semantic attribute indicating the element is not relevant; CSS display:none removes it from layout. CSS can override hidden.", "hidden cannot be undone.", "display:none is deprecated."],
        correctIndex: 1,
        justification: "hidden is a boolean attribute with meaning (not currently relevant). It is applied as display:none by default but CSS can override it.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Hidden</title></head>\n<body>\n  <button onclick="document.getElementById('x').hidden = !document.getElementById('x').hidden;">Toggle</button>\n  <p id="x" hidden>Now you see me!</p>\n</body>\n</html>`
    },
    {
        question: "What is the difference between <div> and <span>?",
        options: ["They are identical.", "<div> is block-level; <span> is inline.", "<span> is for text only.", "<div> is deprecated."],
        correctIndex: 1,
        justification: "<div> is block-level (starts on a new line, can contain block content). <span> is inline (flows with text). Both have no semantic meaning.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Div vs Span</title></head>\n<body>\n  <div style="background:#f0f0f0;padding:8px;">Block-level div</div>\n  <p>Inline with a <span style="color:red;">red span</span> inside.</p>\n</body>\n</html>`
    },
    {
        question: "Which tags are obsolete in HTML5?",
        options: ["<font>, <center>, <marquee>, <blink>", "<strong>, <em>, <mark>", "<header>, <footer>, <nav>", "<article>, <section>, <aside>"],
        correctIndex: 0,
        justification: "<font>, <center>, <marquee>, and <blink> were deprecated in HTML5. Their effects belong in CSS. The other options are valid modern semantic elements.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Deprecated</title>\n<style>.center{text-align:center;}.red{color:red;font-weight:bold;}</style></head>\n<body>\n  <p class="center">Centered (was center tag)</p>\n  <p class="red">Red bold (was font tag)</p>\n  <p>Modern: semantic HTML + CSS.</p>\n</body>\n</html>`
    },
    {
        question: "What is the purpose of the <template> element?",
        options: ["It is a server-side include.", "It holds HTML that is not rendered at load time but can be cloned and used by JavaScript.", "It styles the page.", "It is a script tag alias."],
        correctIndex: 1,
        justification: "<template> content is inert — not rendered, images not loaded. Use it as a blueprint: clone its content.content in JS and append it to the DOM.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Template</title></head>\n<body>\n  <template id="card-tpl">\n    <div style="border:1px solid #888;padding:8px;margin:4px;">\n      <h3>Card title</h3>\n      <p>Card body</p>\n    </div>\n  </template>\n  <button onclick="const tpl=document.getElementById('card-tpl');document.body.appendChild(tpl.content.cloneNode(true));">Add card</button>\n</body>\n</html>`
    }

];