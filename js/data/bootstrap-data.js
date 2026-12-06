var quizData = [

    /* ============ GRID & LAYOUT ============ */
    {
        question: "What is the difference between .container and .container-fluid?",
        options: ["They are identical.", ".container is fixed-width and responsive (snaps at breakpoints); .container-fluid always spans 100% width.", ".container-fluid is deprecated.", ".container has no padding."],
        correctIndex: 1,
        justification: ".container has max-width that changes at each breakpoint (576, 768, 992, 1200, 1400px). .container-fluid is always full-width. Use .container-{breakpoint} for a container that is 100% up to that breakpoint, then fixed.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container bg-primary text-white p-2 mb-2">.container</div>\n<div class="container-fluid bg-success text-white p-2">.container-fluid</div>\n</body>\n</html>`
    },
    {
        question: "How many columns does the Bootstrap grid system use?",
        options: ["10", "12", "16", "24"],
        correctIndex: 1,
        justification: "Bootstrap's grid is based on 12 columns. .col-4 spans 4, .col-6 spans 6, .col-12 spans the full width. Wrap columns in .row, and rows in a .container.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container">\n  <div class="row g-2 text-white text-center">\n    <div class="col-4"><div class="bg-primary p-3">4</div></div>\n    <div class="col-4"><div class="bg-success p-3">4</div></div>\n    <div class="col-4"><div class="bg-warning p-3">4</div></div>\n  </div>\n</div>\n</body>\n</html>`
    },
    {
        question: "What does the class col-md-6 mean?",
        options: ["Always 6 columns wide.", "At md breakpoint (768px+) and above, the column spans 6 of 12; below it, full width (default auto).", "6px wide on md screens.", "Is deprecated."],
        correctIndex: 1,
        justification: "Bootstrap is mobile-first: default classes apply at all sizes, breakpoint classes override at that breakpoint and up. .col-md-6 makes it 50% from 768px upward, full-width below.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container">\n  <div class="row g-2">\n    <div class="col-12 col-md-6"><div class="bg-primary text-white p-3">Full → Half at md</div></div>\n    <div class="col-12 col-md-6"><div class="bg-success text-white p-3">Full → Half at md</div></div>\n  </div>\n</div>\n</body>\n</html>`
    },
    {
        question: "Which breakpoint is 'lg' in Bootstrap 5?",
        options: ["576px", "768px", "992px", "1200px"],
        correctIndex: 2,
        justification: "Bootstrap 5 breakpoints: sm=576px, md=768px, lg=992px, xl=1200px, xxl=1400px. (xs is implicit — no infix.)",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container">\n  <div class="row g-1 text-white text-center">\n    <div class="col-sm bg-info p-2">sm ≥576</div>\n    <div class="col-md bg-primary p-2">md ≥768</div>\n    <div class="col-lg bg-success p-2">lg ≥992</div>\n    <div class="col-xl bg-warning p-2">xl ≥1200</div>\n    <div class="col-xxl bg-danger p-2">xxl ≥1400</div>\n  </div>\n</div>\n</body>\n</html>`
    },
    {
        question: "What does .g-3 on a .row do?",
        options: ["Sets row height to 3.", "Adds a gap (gutter) of size 3 between columns.", "Adds 3 columns.", "Is deprecated."],
        correctIndex: 1,
        justification: ".g-{0..5} sets the gutter size on a row — it replaces the old margin/padding approach. .gx-3 is horizontal-only, .gy-3 vertical-only. .g-0 removes gutters entirely.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container">\n  <p class="mb-1">g-0 (no gap):</p>\n  <div class="row g-0 mb-3">\n    <div class="col-4"><div class="bg-primary text-white p-2">A</div></div>\n    <div class="col-4"><div class="bg-success text-white p-2">B</div></div>\n    <div class="col-4"><div class="bg-warning text-white p-2">C</div></div>\n  </div>\n  <p class="mb-1">g-4 (big gap):</p>\n  <div class="row g-4">\n    <div class="col-4"><div class="bg-primary text-white p-2">A</div></div>\n    <div class="col-4"><div class="bg-success text-white p-2">B</div></div>\n    <div class="col-4"><div class="bg-warning text-white p-2">C</div></div>\n  </div>\n</div>\n</body>\n</html>`
    },
    {
        question: "What does the auto-layout .col class (no number) do?",
        options: ["Takes zero width.", "Equal-width auto-sizing — all .col siblings share the row equally.", "Takes 12 columns.", "Is deprecated."],
        correctIndex: 1,
        justification: ".col (no number) divides the row equally among all .col siblings. .col-auto takes only as much space as its content needs. Mixed .col-4 + .col gives remaining space to .col.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container">\n  <div class="row g-2 text-white text-center mb-2">\n    <div class="col"><div class="bg-primary p-2">.col</div></div>\n    <div class="col"><div class="bg-success p-2">.col</div></div>\n    <div class="col"><div class="bg-warning p-2">.col</div></div>\n  </div>\n  <div class="row g-2 text-white text-center">\n    <div class="col-auto"><div class="bg-info p-2">.col-auto</div></div>\n    <div class="col"><div class="bg-primary p-2">.col (takes rest)</div></div>\n  </div>\n</div>\n</body>\n</html>`
    },
    {
        question: "What does .offset-md-3 do?",
        options: ["Moves the column down 3 rows.", "Pushes the column right by 3 column-widths on md and up.", "Adds 3px margin.", "Is deprecated."],
        correctIndex: 1,
        justification: ".offset-{bp}-{n} shifts a column right by n columns. Used to center content or align without empty placeholder columns. Alternative: .justify-content-center on the row.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="container">\n  <div class="row g-2 text-white">\n    <div class="col-6 offset-md-3 bg-primary p-3">Centered col-6</div>\n  </div>\n</div>\n</body>\n</html>`
    },

    /* ============ BUTTONS ============ */
    {
        question: "Which class creates a solid blue primary button?",
        options: [".button-blue", ".btn .btn-primary", ".btn-blue", ".primary-btn"],
        correctIndex: 1,
        justification: "Every Bootstrap button needs .btn plus a variant: .btn-primary, .btn-secondary, .btn-success, .btn-danger, .btn-warning, .btn-info, .btn-light, .btn-dark. Add .btn-outline-* for an outlined style.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary">Primary</button>\n<button class="btn btn-success">Success</button>\n<button class="btn btn-danger">Danger</button>\n<button class="btn btn-outline-primary">Outline</button>\n</body>\n</html>`
    },
    {
        question: "What is the difference between .btn-primary and .btn-outline-primary?",
        options: ["They are identical.", ".btn-primary is filled; .btn-outline-primary has a border and transparent background, filling on hover.", "outline is deprecated.", "outline is smaller."],
        correctIndex: 1,
        justification: "Outlined buttons only have a colored border/text by default, filling with color on hover or active. Great for secondary actions to reduce visual noise.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary">Filled</button>\n<button class="btn btn-outline-primary">Outline</button>\n</body>\n</html>`
    },
    {
        question: "How do you create a small button?",
        options: [".btn-small", ".btn-sm", ".btn-xs", ".btn-mini"],
        correctIndex: 1,
        justification: ".btn-sm reduces padding/font. .btn-lg enlarges. Both combine with any variant class: class=\"btn btn-primary btn-sm\".",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary btn-sm">Small</button>\n<button class="btn btn-primary">Default</button>\n<button class="btn btn-primary btn-lg">Large</button>\n</body>\n</html>`
    },
    {
        question: "How do you group multiple buttons tightly together?",
        options: [".btn-toolbar", ".btn-group", ".btn-row", ".btn-together"],
        correctIndex: 1,
        justification: ".btn-group wraps .btn elements to attach them border-to-border. Use .btn-group-sm / .btn-group-lg for size. .btn-toolbar groups multiple .btn-groups with spacing.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="btn-group" role="group">\n  <button class="btn btn-primary">Left</button>\n  <button class="btn btn-primary">Middle</button>\n  <button class="btn btn-primary">Right</button>\n</div>\n</body>\n</html>`
    },

    /* ============ CARDS ============ */
    {
        question: "What is the basic structure of a Bootstrap card?",
        options: [".card > .card-header + .card-body + .card-footer (body is required, header/footer optional).", ".card > .card-content.", "Just .card.", ".card needs <article>."],
        correctIndex: 0,
        justification: "A card is .card containing .card-body (with .card-title and .card-text). Optional: .card-header, .card-footer, .card-img-top, .card-img-bottom.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="card" style="max-width: 22rem;">\n  <div class="card-header">Header</div>\n  <div class="card-body">\n    <h5 class="card-title">Card Title</h5>\n    <p class="card-text">This is a basic card.</p>\n    <a href="#" class="btn btn-primary">Action</a>\n  </div>\n  <div class="card-footer text-muted">Footer</div>\n</div>\n</body>\n</html>`
    },

    /* ============ ALERTS & BADGES ============ */
    {
        question: "Which class creates a dismissible alert box?",
        options: [".alert .alert-dismissible with a .btn-close button.", ".alert-close", ".dismiss", ".alert-dismiss"],
        correctIndex: 0,
        justification: ".alert-dismissible adds right padding for the close button. Add <button class=\"btn-close\" data-bs-dismiss=\"alert\"></button> — no custom JS required, Bootstrap's bundle handles it.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="alert alert-warning alert-dismissible fade show">\n  <strong>Heads up!</strong> You can close this.\n  <button type="button" class="btn-close" data-bs-dismiss="alert"></button>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "How do you create a small count badge next to a heading?",
        options: [".badge .bg-primary inside a heading, optionally with .rounded-pill.", ".count", ".tag", ".label"],
        correctIndex: 0,
        justification: ".badge .bg-{color} makes a pill-shaped label. Add .rounded-pill for fully rounded. Position inside buttons with .position-absolute .top-0 .start-100 .translate-middle.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<h4>Messages <span class="badge bg-primary">4</span></h4>\n<button class="btn btn-primary">\n  Inbox <span class="badge bg-danger rounded-pill">99+</span>\n</button>\n</body>\n</html>`
    },

    /* ============ NAVBAR & NAV ============ */
    {
        question: "What is the difference between .navbar-brand and .nav-link?",
        options: ["They are identical.", ".navbar-brand is the site logo/name; .nav-link is a clickable link in the nav or navbar.", "brand is deprecated.", "brand only works in sidebars."],
        correctIndex: 1,
        justification: ".navbar-brand shows the site name/logo. .nav-link is for navigational links inside .navbar-nav or .nav. Combine with .active for the current page.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body>\n<nav class="navbar navbar-expand navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">MyApp</a>\n    <ul class="navbar-nav">\n      <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>\n      <li class="nav-item"><a class="nav-link" href="#">Docs</a></li>\n    </ul>\n  </div>\n</nav>\n</body>\n</html>`
    },

    /* ============ MODAL, DROPDOWN, TOOLTIPS ============ */
    {
        question: "How do you open a Bootstrap modal via a button?",
        options: ["data-toggle=\"modal\"", "data-bs-toggle=\"modal\" data-bs-target=\"#myModal\"", "onclick=\"openModal()\"", "modal=\"show\""],
        correctIndex: 1,
        justification: "Bootstrap 5 uses data-bs-toggle and data-bs-target (no jQuery). Bootstrap's JS bundle reads these attributes and manages the modal. Bootstrap 4 used data-toggle — Bootstrap 5 renamed it to data-bs-toggle to avoid clashing with other libs.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#demoModal">Open Modal</button>\n<div class="modal fade" id="demoModal" tabindex="-1">\n  <div class="modal-dialog">\n    <div class="modal-content">\n      <div class="modal-header">\n        <h5 class="modal-title">Modal Title</h5>\n        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>\n      </div>\n      <div class="modal-body">Hello from the modal!</div>\n      <div class="modal-footer">\n        <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>\n      </div>\n    </div>\n  </div>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "How do you trigger a Bootstrap dropdown?",
        options: ["data-dropdown=\"true\"", "data-bs-toggle=\"dropdown\" on the trigger, inside .dropdown", "onchange event", "Only via JS"],
        correctIndex: 1,
        justification: "Wrap the toggle and menu in .dropdown. Add data-bs-toggle=\"dropdown\" to the button. Menu items use .dropdown-item inside .dropdown-menu. No JS required.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="dropdown">\n  <button class="btn btn-secondary" data-bs-toggle="dropdown">Menu ▼</button>\n  <ul class="dropdown-menu show position-static">\n    <li><a class="dropdown-item" href="#">Action</a></li>\n    <li><a class="dropdown-item" href="#">Another</a></li>\n    <li><hr class="dropdown-divider"></li>\n    <li><a class="dropdown-item" href="#">Something else</a></li>\n  </ul>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "Why do Bootstrap tooltips require JavaScript initialization?",
        options: ["They are CSS-only.", "Tooltips use Popper.js for positioning and must be initialized via JS — data attributes alone don't activate them for performance reasons.", "They are deprecated.", "They auto-activate always."],
        correctIndex: 1,
        justification: "Unlike modals and dropdowns, tooltips are not auto-initialized. Loop over [data-bs-toggle=\"tooltip\"] elements and call new bootstrap.Tooltip(el). Same applies to popovers.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary" data-bs-toggle="tooltip" data-bs-title="I'm a tooltip!">Hover me</button>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n<script>\n  document.querySelectorAll('[data-bs-toggle="tooltip"]')\n    .forEach(el => new bootstrap.Tooltip(el));\n<\/script>\n</body>\n</html>`
    },
    {
        question: "What does data-bs-dismiss=\"modal\" do?",
        options: ["Opens the modal.", "Closes the modal — Bootstrap's JS wires a click handler that hides it.", "Disables the modal.", "Is required to open a modal."],
        correctIndex: 1,
        justification: "Any element inside a modal with data-bs-dismiss=\"modal\" closes it when clicked. Similarly data-bs-dismiss=\"alert\" closes alerts, data-bs-dismiss=\"offcanvas\" closes offcanvas.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#m">Open</button>\n<div class="modal fade" id="m"><div class="modal-dialog"><div class="modal-content">\n  <div class="modal-header"><h5>Try the buttons</h5></div>\n  <div class="modal-body">Click either button to dismiss.</div>\n  <div class="modal-footer">\n    <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>\n    <button class="btn btn-primary" data-bs-dismiss="modal">OK</button>\n  </div>\n</div></div></div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },

    /* ============ ACCORDION, COLLAPSE, OFFCANVAS ============ */
    {
        question: "What is the difference between .accordion and .collapse?",
        options: ["They are identical.", ".collapse toggles one panel; .accordion chains multiple collapsible panels where only one can be open at a time (via data-bs-parent).", "accordion is deprecated.", ".collapse is only for navbars."],
        correctIndex: 1,
        justification: ".collapse toggles a single panel. .accordion uses data-bs-parent to enforce 'one open at a time' behavior — the classic accordion pattern.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="accordion" id="acc">\n  <div class="accordion-item">\n    <h2 class="accordion-header">\n      <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#c1" data-bs-parent="#acc">Section 1</button>\n    </h2>\n    <div id="c1" class="accordion-collapse collapse show">\n      <div class="accordion-body">Content 1</div>\n    </div>\n  </div>\n  <div class="accordion-item">\n    <h2 class="accordion-header">\n      <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#c2" data-bs-parent="#acc">Section 2</button>\n    </h2>\n    <div id="c2" class="accordion-collapse collapse">\n      <div class="accordion-body">Content 2</div>\n    </div>\n  </div>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "How do you open an offcanvas panel from the right?",
        options: ["Use .offcanvas.offcanvas-end", "Use .offcanvas-right", "Use .side-panel", "Use .drawer"],
        correctIndex: 0,
        justification: ".offcanvas positions from left by default. Modifiers: .offcanvas-start (left), .offcanvas-end (right), .offcanvas-top, .offcanvas-bottom. Trigger with data-bs-toggle=\"offcanvas\" data-bs-target=\"#id\".",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary" data-bs-toggle="offcanvas" data-bs-target="#side">Open Right Panel</button>\n<div class="offcanvas offcanvas-end" id="side" tabindex="-1">\n  <div class="offcanvas-header">\n    <h5 class="offcanvas-title">Sidebar</h5>\n    <button class="btn-close" data-bs-dismiss="offcanvas"></button>\n  </div>\n  <div class="offcanvas-body">Content slides in from the right.</div>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "How do you show a Bootstrap toast programmatically?",
        options: ["new bootstrap.Toast(el).show();", "toast.show()", "Just add .show class.", "toasts auto-show on load."],
        correctIndex: 0,
        justification: "Toasts are hidden by default. Initialize with new bootstrap.Toast(toastEl, {autohide: true, delay: 3000}) then call .show(). Add .toast-container.position-fixed to place them (usually top-right or bottom-right).",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary" onclick="showToast()">Show Toast</button>\n<div class="toast-container position-fixed top-0 end-0 p-3">\n  <div id="myToast" class="toast">\n    <div class="toast-header"><strong class="me-auto">Notification</strong><button class="btn-close" data-bs-dismiss="toast"></button></div>\n    <div class="toast-body">Saved successfully!</div>\n  </div>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n<script>function showToast(){ new bootstrap.Toast(document.getElementById('myToast')).show(); }<\/script>\n</body>\n</html>`
    },

    /* ============ FORMS ============ */
    {
        question: "Which class styles a text input?",
        options: [".input", ".form-control", ".text-input", ".input-field"],
        correctIndex: 1,
        justification: ".form-control makes an input full-width with Bootstrap styling. .form-select styles <select>. .form-check wraps checkboxes/radios. Wrap each field in .mb-3 for spacing.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="mb-3">\n  <label class="form-label">Email</label>\n  <input type="email" class="form-control" placeholder="you@example.com">\n</div>\n<div class="mb-3">\n  <label class="form-label">Country</label>\n  <select class="form-select">\n    <option>Choose…</option>\n    <option>India</option>\n    <option>USA</option>\n  </select>\n</div>\n</body>\n</html>`
    },
    {
        question: "How do you group an input with a button or label?",
        options: [".input-wrapper", ".input-group with .input-group-text / .btn inside.", ".form-row", ".field-group"],
        correctIndex: 1,
        justification: ".input-group attaches child elements side-by-side without gaps. Add .input-group-text for non-clickable add-ons (@, https://), or a .btn as the last child for an attached action.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="input-group mb-3">\n  <span class="input-group-text">@</span>\n  <input type="text" class="form-control" placeholder="username">\n</div>\n<div class="input-group">\n  <input type="text" class="form-control" placeholder="Search...">\n  <button class="btn btn-primary">Go</button>\n</div>\n</body>\n</html>`
    },
    {
        question: "How do you enable Bootstrap form validation styling?",
        options: ["Add .is-invalid / .is-valid to inputs.", "Add .needs-validation to the form and let Bootstrap check validity on submit.", "Both A and B work.", "Validation is not supported."],
        correctIndex: 2,
        justification: "Manual: add .is-invalid or .is-valid to inputs, and add .invalid-feedback / .valid-feedback siblings. Auto: add .needs-validation to the <form> and call form.checkValidity() before submit — Bootstrap uses :invalid / :valid pseudo-classes.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<form class="row g-3">\n  <div class="col-md-6">\n    <label class="form-label">Valid</label>\n    <input class="form-control is-valid" value="ok">\n    <div class="valid-feedback">Looks good!</div>\n  </div>\n  <div class="col-md-6">\n    <label class="form-label">Invalid</label>\n    <input class="form-control is-invalid" value="">\n    <div class="invalid-feedback">Required field.</div>\n  </div>\n</form>\n</body>\n</html>`
    },

    /* ============ TABLES, IMAGES, RATIO ============ */
    {
        question: "Which class makes a table look modern with padding and borders?",
        options: [".table", ".table-modern", ".grid-table", ".data-table"],
        correctIndex: 0,
        justification: ".table adds base styling. Modifiers: .table-striped (zebra), .table-hover, .table-bordered, .table-sm, .table-dark, .table-responsive (wraps for horizontal scroll).",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<table class="table table-striped table-hover">\n  <thead><tr><th>#</th><th>Name</th><th>Role</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>Ann</td><td>Admin</td></tr>\n    <tr><td>2</td><td>Bob</td><td>User</td></tr>\n    <tr><td>3</td><td>Cat</td><td>User</td></tr>\n  </tbody>\n</table>\n</body>\n</html>`
    },
    {
        question: "What does .img-fluid do?",
        options: ["Adds a border.", "Makes the image responsive: max-width:100%; height:auto.", "Adds a watermark.", "Is deprecated."],
        correctIndex: 1,
        justification: ".img-fluid prevents images from overflowing their parent. Also: .rounded, .rounded-circle, .img-thumbnail (adds border + padding), and .figure / .figure-caption for semantic figures.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<img class="img-fluid rounded" src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='200'%3E%3Crect width='600' height='200' fill='teal'/%3E%3Ctext x='300' y='110' text-anchor='middle' fill='white' font-size='24'%3EResponsive Image%3C/text%3E%3C/svg%3E" alt="responsive">\n</body>\n</html>`
    },
    {
        question: "What does the .ratio utility do?",
        options: ["Resizes text.", "Maintains a fixed aspect ratio via an ::before padding trick — perfect for embedding videos.", "Adds borders.", "Is deprecated."],
        correctIndex: 1,
        justification: ".ratio .ratio-16x9 wraps an iframe/video and keeps 16:9. Modifiers: .ratio-1x1, .ratio-4x3, .ratio-21x9. No extra JS needed.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="ratio ratio-16x9 bg-dark">\n  <div class="d-flex align-items-center justify-content-center text-white">16:9 Video Box</div>\n</div>\n</body>\n</html>`
    },

    /* ============ UTILITIES — SPACING, TEXT, COLORS ============ */
    {
        question: "What does the .mt-3 class do?",
        options: ["Sets margin-top to size 3 (1rem).", "Sets margin to 3px.", "Is a custom class.", "Adds a border."],
        correctIndex: 0,
        justification: "Spacing utilities: {property}{sides}-{size}. m=margin, p=padding. Sides: t,b,s,e,x,y,(blank=all). Sizes: 0,1,2,3,4,5, auto. mt-3 = margin-top: 1rem. mx-auto = horizontal centering for block elements.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="bg-primary text-white p-2 mb-2">p-2</div>\n<div class="bg-success text-white p-4">p-4</div>\n</body>\n</html>`
    },
    {
        question: "How do you center content horizontally using Flexbox utilities?",
        options: ["d-flex justify-content-center", "text-center", "mx-auto", "align-center"],
        correctIndex: 0,
        justification: "d-flex + justify-content-center centers horizontally. align-items-center centers vertically. flex-column changes to vertical. text-center only centers text, not blocks.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="d-flex justify-content-center align-items-center bg-light" style="height: 120px;">\n  <div class="bg-primary text-white p-3">Centered</div>\n</div>\n</body>\n</html>`
    },
    {
        question: "What does .d-none .d-md-block do?",
        options: ["Always hides the element.", "Hides below md (768px), shows as block at md and up — responsive display toggle.", "Hides only on mobile.", "Is deprecated."],
        correctIndex: 1,
        justification: "Display utilities chain across breakpoints: .d-none hides by default, .d-md-block shows as block from md up. Common for hiding desktop-only nav on mobile. Siblings: d-flex, d-inline, d-inline-block, d-grid.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="d-none d-md-block bg-primary text-white p-3">Shows only on md+ (768px)</div>\n<div class="d-block d-md-none bg-success text-white p-3 mt-2">Shows only below md</div>\n</body>\n</html>`
    },
    {
        question: "What is the difference between .text-muted and .text-secondary?",
        options: ["They are identical.", ".text-muted was the Bootstrap 4 name; Bootstrap 5 uses .text-body-secondary / .text-body-tertiary. But .text-muted still works as an alias.", "secondary is deprecated.", "muted is deprecated."],
        correctIndex: 1,
        justification: "Bootstrap 5 renamed many text utilities: .text-muted → .text-body-secondary, .font-weight-bold → .fw-bold, .text-left → .text-start. Old names often still work but new code should use the new names.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<p class="text-body-secondary">Secondary text (muted look)</p>\n<p class="text-body-tertiary">Tertiary text</p>\n<p class="fw-bold">Bold (was font-weight-bold)</p>\n</body>\n</html>`
    },
    {
        question: "Which class makes text truncate with an ellipsis?",
        options: [".text-ellipsis", ".text-truncate", ".text-overflow", ".cut-text"],
        correctIndex: 1,
        justification: ".text-truncate adds overflow:hidden, text-overflow:ellipsis, white-space:nowrap. Must be applied to a block or inline-block element with a defined width.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="text-truncate bg-light" style="max-width: 200px;">\n  This is a very long line of text that will be truncated with an ellipsis.\n</div>\n</body>\n</html>`
    },

    /* ============ POSITION, SIZING, BORDERS ============ */
    {
        question: "How do you absolutely position a badge on top of a button?",
        options: ["position-absolute top-0 start-100 translate-middle", "absolute-top-right", "float-right", "position-top-right"],
        correctIndex: 0,
        justification: "Parent needs .position-relative. Badge uses .position-absolute .top-0 .start-100 .translate-middle to sit on the top-right corner. Utilities exist for all sides and edges.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-5">\n<button class="btn btn-primary position-relative">\n  Inbox\n  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">9+</span>\n</button>\n</body>\n</html>`
    },
    {
        question: "Which classes create a shadow on a card?",
        options: [".shadow-sm, .shadow, .shadow-lg", ".box-shadow", ".drop-shadow", ".elevation"],
        correctIndex: 0,
        justification: "Bootstrap shadow utilities: .shadow-sm, .shadow, .shadow-lg, .shadow-none. They apply box-shadow with progressively stronger values.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="d-flex gap-4">\n  <div class="p-3 bg-white shadow-sm">shadow-sm</div>\n  <div class="p-3 bg-white shadow">shadow</div>\n  <div class="p-3 bg-white shadow-lg">shadow-lg</div>\n</div>\n</body>\n</html>`
    },
    {
        question: "How do you make an element 50% width using Bootstrap utilities?",
        options: [".w-50", ".width-half", ".col-50", ".half"],
        correctIndex: 0,
        justification: "Width utilities: .w-25, .w-50, .w-75, .w-100, .w-auto. Height: .h-25, .h-50, .h-75, .h-100, .vh-100 (viewport height).",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="w-50 bg-primary text-white p-2 mb-2">w-50</div>\n<div class="w-75 bg-success text-white p-2">w-75</div>\n</body>\n</html>`
    },
    {
        question: "How do you add rounded corners to an element?",
        options: [".rounded, .rounded-3, .rounded-circle, .rounded-pill", ".border-round", ".radius", ".corner"],
        correctIndex: 0,
        justification: ".rounded uses a small default radius. Scale: .rounded-0 (none) … .rounded-5 (largest). Special: .rounded-circle for circular, .rounded-pill for pill shape.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="d-flex gap-3">\n  <div class="bg-primary text-white p-3 rounded">rounded</div>\n  <div class="bg-primary text-white p-3 rounded-pill px-4">pill</div>\n  <div class="bg-primary text-white rounded-circle" style="width:60px;height:60px;"></div>\n</div>\n</body>\n</html>`
    },

    /* ============ DARK MODE & ICONS ============ */
    {
        question: "How do you enable Bootstrap 5.3's built-in dark mode?",
        options: ["Add data-bs-theme=\"dark\" to <html> or <body>.", "Include dark.css.", "Add .dark class.", "Dark mode needs JS."],
        correctIndex: 0,
        justification: "Bootstrap 5.3 introduced color modes via the data-bs-theme attribute. Set to \"dark\" for dark, \"light\" for light — or omit for user-preference default. Components adapt automatically.",
        demoCode: `<!DOCTYPE html>\n<html data-bs-theme="dark">\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="card">\n  <div class="card-body">\n    <h5 class="card-title">Dark Mode Card</h5>\n    <p class="card-text">Rendered with data-bs-theme=\"dark\".</p>\n    <button class="btn btn-primary">Action</button>\n  </div>\n</div>\n</body>\n</html>`
    },
    {
        question: "How do you include Bootstrap Icons?",
        options: ["<link rel=\"stylesheet\" href=\"https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css\"> then use <i class=\"bi bi-heart\">", "Only via npm.", "Icons are built into bootstrap.css.", "Icons are separate but require JS."],
        correctIndex: 0,
        justification: "Bootstrap Icons is a separate package. Load its CSS from a CDN, then use <i class=\"bi bi-{name}\"> for any of 1800+ icons. No JS needed.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">\n</head>\n<body class="p-3 fs-3">\n<i class="bi bi-heart-fill text-danger"></i>\n<i class="bi bi-star-fill text-warning"></i>\n<i class="bi bi-check-circle-fill text-success"></i>\n<i class="bi bi-person-circle text-primary"></i>\n</body>\n</html>`
    },

    /* ============ BOOTSTRAP 5 VS 4 & MODERN ============ */
    {
        question: "What is the biggest architectural change in Bootstrap 5 vs Bootstrap 4?",
        options: ["Different colors.", "Bootstrap 5 dropped jQuery — all components use vanilla JS.", "New grid system.", "Bootstrap 5 requires React."],
        correctIndex: 1,
        justification: "Bootstrap 5 removed jQuery entirely. data-* attributes became data-bs-* to avoid clashes. The JS bundle is smaller, faster, and works without a dependency.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#x">Open (no jQuery needed)</button>\n<div class="modal fade" id="x"><div class="modal-dialog"><div class="modal-content"><div class="modal-body">No jQuery!</div></div></div></div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "How do you override Bootstrap's primary color for a custom brand?",
        options: ["Edit the CSS file directly.", "Use SASS variables ($primary) at build time — the recommended way — or CSS custom properties like --bs-primary for runtime overrides.", "Use !important everywhere.", "Cannot be done."],
        correctIndex: 1,
        justification: "Bootstrap is built with SASS. Import its source, override $primary (and related theme colors) before @import \"bootstrap\". For runtime theming, override CSS variables: :root { --bs-primary: #ff5722; }.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n<style>:root { --bs-primary: #ff5722; --bs-primary-rgb: 255,87,34; }\n.btn-primary { --bs-btn-bg: var(--bs-primary); --bs-btn-border-color: var(--bs-primary); --bs-btn-hover-bg: #e64a19; }</style>\n</head>\n<body class="p-3">\n<button class="btn btn-primary">Custom Brand Orange</button>\n</body>\n</html>`
    },
    {
        question: "What is the Bootstrap Utility API?",
        options: ["A REST API.", "A SASS feature to generate custom utility classes (colors, spacing, etc.) that match your design system.", "A JS API for buttons.", "Deprecated."],
        correctIndex: 1,
        justification: "Configure $utilities in SASS to extend or trim the utility classes Bootstrap generates. E.g., add custom spacing values, disabled properties, or brand-colored utilities — all without hand-writing CSS.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n<style>\n  .opacity-15 { opacity: 0.15; }\n  .opacity-35 { opacity: 0.35; }\n  .opacity-65 { opacity: 0.65; }\n</style>\n</head>\n<body class="p-3">\n<div class="bg-primary text-white p-2 mb-2 opacity-15">opacity-15</div>\n<div class="bg-primary text-white p-2 mb-2 opacity-35">opacity-35</div>\n<div class="bg-primary text-white p-2 opacity-65">opacity-65</div>\n</body>\n</html>`
    },
    {
        question: "Why include bootstrap.bundle.min.js instead of just bootstrap.min.js?",
        options: ["bundle includes Popper — required for dropdowns, tooltips, popovers, and modals.", "bundle is smaller.", "They are the same.", "bundle is older."],
        correctIndex: 0,
        justification: "bootstrap.bundle.min.js includes Popper.js (positioning engine). Without Popper, dropdowns/tooltips/popovers won't position correctly. If you use another positioning lib, use the non-bundle version.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="dropdown">\n  <button class="btn btn-primary" data-bs-toggle="dropdown">Dropdown (needs Popper)</button>\n  <ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Item</a></li></ul>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>\n</body>\n</html>`
    },
    {
        question: "What is the .visually-hidden class for?",
        options: ["Removes the element.", "Hides the element visually but keeps it accessible to screen readers — for skip links and form labels.", "Is deprecated.", "Adds a border."],
        correctIndex: 1,
        justification: ".visually-hidden (and .visually-hidden-focusable) are accessibility utilities — used for screen-reader-only labels, \"skip to content\" links that appear on focus, and similar patterns.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<a href="#main" class="visually-hidden-focusable btn btn-primary">Skip to main content</a>\n<label class="visually-hidden" for="srch">Search</label>\n<input id="srch" class="form-control" placeholder="Search (label is screen-reader-only)">\n<main id="main" class="mt-3">Main content here.</main>\n</body>\n</html>`
    },
    {
        question: "Which class centres a child element inside a flexbox parent vertically?",
        options: [".align-items-center on the parent", ".align-center", ".vertical-center", ".m-auto"],
        correctIndex: 0,
        justification: ".align-items-center sets align-items:center on the flex parent. For horizontal: .justify-content-center. For both: both classes. Or .m-auto on the child for auto-margins.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="d-flex align-items-center justify-content-center bg-light" style="height: 150px;">\n  <div class="bg-primary text-white p-3">Perfectly centered</div>\n</div>\n</body>\n</html>`
    },
    {
        question: "What is the .vstack / .hstack shortcut?",
        options: ["Bootstrap 5.0 shorthand for vertical/horizontal flex stacks with gap.", "HTML tags.", "Deprecated.", "Only for navbars."],
        correctIndex: 0,
        justification: ".vstack creates a column flex with default gap; .hstack creates a row flex. Both are simpler than d-flex flex-column gap-2. Introduced in Bootstrap 5.0.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="hstack gap-3 bg-light p-2 mb-3">\n  <div class="bg-primary text-white p-2">A</div>\n  <div class="bg-success text-white p-2">B</div>\n  <div class="bg-warning text-white p-2">C</div>\n</div>\n<div class="vstack gap-2 bg-light p-2" style="width: 120px;">\n  <div class="bg-primary text-white p-2">1</div>\n  <div class="bg-success text-white p-2">2</div>\n  <div class="bg-warning text-white p-2">3</div>\n</div>\n</body>\n</html>`
    },
    {
        question: "Which class adds a vertical divider line between flex items?",
        options: [".vr", ".vertical-rule", ".divider", ".separator"],
        correctIndex: 0,
        justification: ".vr adds a vertical rule — a 1px line sized to its container. Useful in navbars and flex rows. Only works inside a flex container or a stacked layout.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="hstack gap-3" style="height: 60px;">\n  <span>Home</span>\n  <div class="vr"></div>\n  <span>Docs</span>\n  <div class="vr"></div>\n  <span>About</span>\n</div>\n</body>\n</html>`
    },
    {
        question: "How do you prevent an element from being clickable but still visible?",
        options: [".pe-none (pointer-events: none)", ".disabled", ".no-click", ".inert"],
        correctIndex: 0,
        justification: ".pe-none = pointer-events:none on the element. .pe-auto restores it. Different from .disabled which only applies to form controls and buttons (visually disables but block is still technically rendered).",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<a href="#" class="btn btn-primary pe-none">Disabled link (pe-none)</a>\n<a href="#" class="btn btn-secondary ms-2 disabled">.disabled</a>\n</body>\n</html>`
    },
    {
        question: "How do you create a responsive image gallery grid with varied heights using only utilities?",
        options: ["row-cols-{n} with g-{gap} and .img-fluid in each cell", "table", "flex-wrap only", "Not possible."],
        correctIndex: 0,
        justification: ".row-cols-2 .row-cols-md-3 .row-cols-lg-4 quickly makes a responsive gallery grid. Each cell is a .col. Combine with gap for spacing.",
        demoCode: `<!DOCTYPE html>\n<html>\n<head>\n<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body class="p-3">\n<div class="row row-cols-2 row-cols-md-4 g-2">\n  <div class="col"><div class="bg-primary text-white p-4 text-center">1</div></div>\n  <div class="col"><div class="bg-success text-white p-4 text-center">2</div></div>\n  <div class="col"><div class="bg-warning text-white p-4 text-center">3</div></div>\n  <div class="col"><div class="bg-danger text-white p-4 text-center">4</div></div>\n</div>\n</body>\n</html>`
    }

];