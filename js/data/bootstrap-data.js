var quizData = [
    {
        "question": "What does `.container-xl` do differently from `.container` and `.container-fluid`?",
        "options": [
            "It is fixed-width at every breakpoint except xl, where it becomes fluid",
            "It is 100% wide up to the xl breakpoint, then becomes fixed-width at xl and above",
            "It sets width to exactly 1140px regardless of viewport",
            "It centers content inside a `.container-fluid` parent"
        ],
        "correctIndex": 1,
        "justification": "✓ `.container-xl` is 100% wide (fluid) up to 1200px, then fixed-width at ≥1200px. Same pattern applies to `.container-sm/md/lg/xxl`.\n\n✗ 'Fixed except xl, then fluid' — backwards; it is fluid below, fixed above.\n✗ 'Centers inside fluid parent' — it doesn't nest specially; it is its own container.\n✗ 'Exactly 1140px' — xl max-width is 1140px at xl, but it is not fixed at that width on smaller screens."
    },
    {
        "question": "A row has three children: `.col-4`, `.col-4`, `.col-4`. You add a fourth child with class `.col`. What happens?",
        "options": [
            "All four children shrink to share the row — `.col-4` items can shrink below 4 columns",
            "The `.col` item moves to a new row and takes 12 columns",
            "The fourth child wraps to a new row — the row is already full",
            "The row overflows horizontally because 4+4+4+1 exceeds 12"
        ],
        "correctIndex": 0,
        "justification": "✓ Bootstrap is flexbox-based — `.col-4 + .col-4 + .col-4 + .col` fits by shrinking the three `.col-4` items. `.col` (auto) grabs remaining space. The row does not force-wrap by default.\n\n✗ 'Wraps to new row' — a common assumption, but flexbox lets items shrink.\n✗ 'Moves to new row' — only wraps if `flex-wrap` forces it or widths exceed 100% non-shrinkable.\n✗ 'Overflows' — no; flex items shrink to fit unless `flex-shrink: 0`."
    },
    {
        "question": "What is the practical difference between `.col-md-6` and `.col-6 .col-md-6`?",
        "options": [
            "`.col-6 .col-md-6` overrides to full-width below md",
            "`.col-md-6` requires an explicit `.col-12` fallback to work on mobile",
            "They behave identically — the second class is redundant",
            "`.col-md-6` is full-width below md and half-width at md+; `.col-6 .col-md-6` is ALWAYS half-width (both below and above md)"
        ],
        "correctIndex": 3,
        "justification": "✓ Classes cascade mobile-up. `.col-md-6` alone = full-width below md. Adding `.col-6` makes it half-width at ALL breakpoints (below md uses .col-6, md+ uses .col-md-6 which matches the same 50%).\n\n✗ 'Identical' — a common mistake; the mobile behaviour differs.\n✗ '`.col-6 .col-md-6` overrides to full' — no; `.col-6` below-md already sets half-width.\n✗ '`.col-md-6` needs explicit `.col-12`' — no; without any base class, columns default to full-width."
    },
    {
        "question": "Which pairing correctly centers a single column inside a row?",
        "options": [
            "`.row.mx-auto` containing `.col-6`",
            "`.row.text-center` containing `.col-6`",
            "`.row.centered` containing `.col-6`",
            "`.row.justify-content-center` containing `.col-6`"
        ],
        "correctIndex": 3,
        "justification": "✓ `.justify-content-center` on the row centers its flex children horizontally — standard grid approach.\n\n✗ `.text-center` — centers text inside columns, not the columns themselves.\n✗ `.centered` — no such Bootstrap class.\n✗ `.mx-auto` on the row — auto-margins center the row, not the column within it."
    },
    {
        "question": "What does `.g-3` on a `.row` control?",
        "options": [
            "Gutter size — horizontal AND vertical spacing between columns",
            "The grid column count — sets to 3-column layout",
            "Row width as a percentage of the container",
            "The row's fixed height in rem units"
        ],
        "correctIndex": 0,
        "justification": "✓ `.g-*` sets both `--bs-gutter-x` and `--bs-gutter-y`. `.gx-*` for horizontal only, `.gy-*` for vertical only.\n\n✗ 'Grid column count' — that's `.row-cols-3`, different utility.\n✗ 'Fixed height' — no height control; that's `.h-*` or inline CSS.\n✗ 'Row width percentage' — that's `.w-*` utilities or column sizing."
    },
    {
        "question": "You want the FIRST column to be twice as wide as the second on medium screens. Which is correct?",
        "options": [
            "`<div class=\"col-md-8\">` then `<div class=\"col-md-4\">`",
            "`<div class=\"col-md\">` then `<div class=\"col\">`",
            "`<div class=\"col-md-6\">` then `<div class=\"col-md-3\">`",
            "`<div class=\"col-md-4\">` then `<div class=\"col-md-2\">`"
        ],
        "correctIndex": 0,
        "justification": "✓ `.col-md-8` + `.col-md-4` gives 8:4 = 2:1 ratio at md+.\n\n✗ `6 + 3` — 2:1 ratio but leaves 3 columns empty; works but doesn't fill the row.\n✗ `4 + 2` — same 2:1 but leaves 6 columns empty — a valid ratio but poor layout.\n✗ `col + col` — equal widths (1:1), not 2:1."
    },
    {
        "question": "What does `.row-cols-md-3` on a `.row` do?",
        "options": [
            "Sets row height to 3 rows tall",
            "Creates 3 equal-width columns per row on md+, regardless of individual `.col-*` classes",
            "Adds 3 columns of gap between items",
            "Sets each column to span 3 of 12 on md+"
        ],
        "correctIndex": 1,
        "justification": "✓ `.row-cols-*` controls how many items fit per row — much simpler than per-column `.col-*` for uniform grids (galleries, cards).\n\n✗ 'Span 3 of 12' — that's `.col-md-3`.\n✗ 'Height 3 rows' — no height concept.\n✗ 'Adds 3 gap' — that's `.gap-3` or `.g-3`."
    },
    {
        "question": "Which Bootstrap 5 breakpoint is `lg`?",
        "options": [
            "768px and up",
            "992px and up",
            "576px and up",
            "1200px and up"
        ],
        "correctIndex": 1,
        "justification": "✓ `lg` = 992px. Order: sm=576, md=768, lg=992, xl=1200, xxl=1400. `xs` has no infix.\n\n✗ 768px — that's `md`.\n✗ 576px — that's `sm`.\n✗ 1200px — that's `xl`."
    },
    {
        "question": "How much margin does `.mt-3` produce in Bootstrap 5?",
        "options": [
            "3px",
            "1rem (16px by default)",
            "0.75rem (12px)",
            "3rem (48px)"
        ],
        "correctIndex": 1,
        "justification": "✓ `.mt-3` = `margin-top: 1rem`. Bootstrap spacing scale: 0=0, 1=0.25rem, 2=0.5rem, 3=1rem, 4=1.5rem, 5=3rem. `.mt-3` specifically = 1rem.\n\n✗ '3px' — literal reading of '3' is a common misunderstanding.\n✗ '0.75rem' — not in the scale.\n✗ '3rem' — that's `.mt-5`."
    },
    {
        "question": "What is the fastest way to horizontally center a block-level element that has a defined width?",
        "options": [
            "`.mx-auto` on the element",
            "`.center-block` on the element",
            "`.text-center` on its parent",
            "`.d-flex` on the parent only"
        ],
        "correctIndex": 0,
        "justification": "✓ `.mx-auto` sets `margin-left: auto; margin-right: auto` — the canonical way to center a fixed-width block.\n\n✗ `.text-center` — centers inline content, not the block itself.\n✗ `.center-block` — that was Bootstrap 3; removed in 4+.\n✗ `.d-flex` alone — makes the parent flex, but doesn't center the child without `justify-content-center`."
    },
    {
        "question": "Which is TRUE about `.text-truncate`?",
        "options": [
            "It truncates text across multiple lines",
            "It only works on inline elements",
            "It works on any element regardless of its display value",
            "It requires the element to have a defined width (or `display: block/inline-block`) for ellipsis to appear"
        ],
        "correctIndex": 3,
        "justification": "✓ `.text-truncate` uses `overflow: hidden; text-overflow: ellipsis; white-space: nowrap`. The ellipsis only appears if the text actually overflows a constrained width.\n\n✗ 'Works on any element' — inline elements need `display: block` or `inline-block` and a width.\n✗ 'Only inline' — actually, inline elements typically do NOT work without display override.\n✗ 'Across multiple lines' — that requires `-webkit-line-clamp`, not `.text-truncate`."
    },
    {
        "question": "What does `.d-none .d-md-block` achieve that `.d-none .d-md-inline` would not?",
        "options": [
            "They are identical",
            "`.d-md-block` makes the element a flex container at md+",
            "`.d-md-inline` is not a valid Bootstrap class",
            "`.d-md-block` uses block display at md+; `.d-md-inline` uses inline — different layout behaviour and margin/padding handling"
        ],
        "correctIndex": 3,
        "justification": "✓ Both hide below md. Above md, one becomes `display: block` (full-width, respects width/height), the other `display: inline` (shrinks to content, ignores width/height).\n\n✗ 'flex container' — that's `.d-md-flex`.\n✗ 'Identical' — layout differs significantly.\n✗ 'Not valid' — `.d-md-inline` is valid Bootstrap 5."
    },
    {
        "question": "You want text to scale fluidly between 1rem and 1.5rem based on viewport. Which utility (Bootstrap 5.3+) does this natively?",
        "options": [
            "`.text-fluid`",
            "`.text-responsive`",
            "Bootstrap has no built-in class for this — use `clamp()` in custom CSS",
            "`.fs-4` with a media query"
        ],
        "correctIndex": 2,
        "justification": "✓ Bootstrap 5.3 does NOT include a fluid typography utility — you must write `font-size: clamp(1rem, 2vw + 0.5rem, 1.5rem)` yourself or extend via SASS.\n\n✗ `.text-fluid` — not a real class.\n✗ `.fs-4` — a fixed font size, not fluid.\n✗ `.text-responsive` — not a real class."
    },
    {
        "question": "What does `.ratio-16x9` require on its parent to work correctly?",
        "options": [
            "The parent must have an explicit height in px",
            "The child must be an `<iframe>` specifically",
            "The parent must be `.ratio` for the aspect-ratio CSS variable to be applied",
            "The parent must be `.position-relative`"
        ],
        "correctIndex": 2,
        "justification": "✓ You need `.ratio.ratio-16x9` on the SAME element (both classes together) — `.ratio` provides the base rule, `.ratio-16x9` sets `--bs-aspect-ratio`.\n\n✗ 'position-relative parent' — unrelated.\n✗ 'Explicit height' — `.ratio` computes height from width using aspect-ratio.\n✗ 'Must be iframe' — works with any child (video, iframe, div)."
    },
    {
        "question": "`.text-body-secondary` vs `.text-muted` — what's the actual relationship in Bootstrap 5.3+?",
        "options": [
            "`.text-body-secondary` is the Bootstrap 5.3+ primary class; `.text-muted` still exists as a compatibility alias pointing to similar styling",
            "`.text-muted` is deprecated and no longer defined",
            "`.text-muted` is Bootstrap 4; `.text-body-secondary` is Bootstrap 5 only — they cannot both exist in the same project",
            "They produce different colors — `.text-muted` is always gray, `.text-body-secondary` adapts to dark mode"
        ],
        "correctIndex": 0,
        "justification": "✓ Bootstrap 5.3 uses `.text-body-secondary` as the semantic name; `.text-muted` remains as a lightweight alias for backward compatibility. Both are valid.\n\n✗ 'Deprecated' — still works.\n✗ 'Different colors' — both resolve to the same CSS variable family.\n✗ 'Cannot coexist' — they do; `.text-muted` simply aliases."
    },
    {
        "question": "How would you apply 50% opacity to a `bg-primary` element in Bootstrap 5.1+ without a custom class?",
        "options": [
            "`style=\"opacity: 0.5\"` — the only way",
            "`.opacity-50` — only affects the whole element, not just background",
            "`.bg-primary-50`",
            "`.bg-opacity-50` — applies opacity to the background color only"
        ],
        "correctIndex": 3,
        "justification": "✓ `.bg-opacity-50` sets `--bs-bg-opacity: 0.5`, applied to the background color only (using rgba). Introduced in Bootstrap 5.\n\n✗ `.opacity-50` — fades the entire element including text.\n✗ `.bg-primary-50` — not a real class.\n✗ 'Only inline style' — `.bg-opacity-*` exists in 5.x."
    },
    {
        "question": "You want `.btn-outline-primary` to have a solid background on hover. What's the DEFAULT behaviour in Bootstrap 5?",
        "options": [
            "It fills with `.btn-primary` styling on hover automatically — that IS the default behaviour",
            "It stays transparent — never fills",
            "It requires a custom CSS override to fill on hover",
            "It fills on click only, not hover"
        ],
        "correctIndex": 0,
        "justification": "✓ `.btn-outline-*` fills with the base color on `:hover` and `:active` by default — the whole point of the outline style.\n\n✗ 'Never fills' — that's Bootstrap 4 behaviour in some overrides; BS5 fills.\n✗ 'Fills on click only' — fills on hover AND active.\n✗ 'Requires custom CSS' — no, it's built-in."
    },
    {
        "question": "How do you create a small button that also spans the full width of its parent?",
        "options": [
            "`class=\"btn btn-primary btn-sm w-100\"`",
            "`class=\"btn btn-primary btn-sm btn-full\"`",
            "`class=\"btn btn-sm primary-block\"`",
            "`class=\"btn btn-primary small full-width\"`"
        ],
        "correctIndex": 0,
        "justification": "✓ `.btn-sm` sets the size, `.w-100` makes it full-width — utilities compose cleanly.\n\n✗ `.btn-full` — not a Bootstrap class.\n✗ `.small .full-width` — neither exists; `.small` is an HTML tag, `.full-width` is custom.\n✗ `.primary-block` — not a real class."
    },
    {
        "question": "What does `<input type=\"checkbox\" class=\"btn-check\" id=\"a\"><label class=\"btn btn-outline-primary\" for=\"a\">A</label>` produce?",
        "options": [
            "A styled checkbox that looks like a button but behaves normally",
            "An error because checkboxes cannot have `class=\"btn-check\"`",
            "An `<input>` that is displayed inline with a `<label>` — no functional interaction",
            "A hidden checkbox that acts as a toggle button — checked state styles the label"
        ],
        "correctIndex": 3,
        "justification": "✓ `.btn-check` hides the checkbox visually and turns the label into a toggle button (`:checked + .btn` styles apply). Standard Bootstrap 5 toggle pattern.\n\n✗ 'Error' — valid and documented.\n✗ 'Styled but normal checkbox' — the checkbox itself is visually hidden.\n✗ 'No interaction' — the label's `for` binds to the input, so clicking toggles it."
    },
    {
        "question": "`.form-control` vs `.form-select` — which is TRUE?",
        "options": [
            "`.form-control` works on `<select>` but loses dropdown arrow",
            "They are aliases — either works on any input",
            "`.form-select` only works inside `.input-group`",
            "`.form-select` is for `<select>` (adds native dropdown styling); `.form-control` is for text-like inputs. Using the wrong one produces incorrect styling (not an error)"
        ],
        "correctIndex": 3,
        "justification": "✓ They're not interchangeable. `.form-select` adds a custom caret icon and correct sizing for `<select>`; `.form-control` on a `<select>` loses the caret styling.\n\n✗ 'Aliases' — different intended elements.\n✗ '`.form-control` loses arrow' — true, but this doesn't describe the difference correctly (it's the wrong class entirely).\n✗ 'Only in input-group' — `.form-select` works standalone."
    },
    {
        "question": "You add `.needs-validation` to a form and call `form.checkValidity()`. What triggers the invalid styling?",
        "options": [
            "You must manually add `.is-invalid` to each failing field",
            "Bootstrap's JS library must intercept submission",
            "The form is automatically styled invalid on page load",
            "The `:invalid` pseudo-class fires once `.was-validated` is added OR `was-validated` class is present after user submission"
        ],
        "correctIndex": 3,
        "justification": "✓ `.needs-validation` hides invalid styling until `.was-validated` is added (typically on submit). Then `:invalid`/`:valid` styling applies to all fields.\n\n✗ 'Auto-styled on load' — that's the un-desired `:invalid` firing on load, which `.needs-validation` prevents.\n✗ 'JS intercept' — no JS needed; pure CSS.\n✗ 'Manual .is-invalid' — that's the manual mode; `.was-validated` is the automatic one."
    },
    {
        "question": "What is `.form-floating` used for?",
        "options": [
            "Displaying form errors in a floating tooltip",
            "Floating a form to the right side of the page",
            "Creating a label that moves up into the input on focus — Material-style floating label pattern",
            "Making form inputs float above other content with `z-index`"
        ],
        "correctIndex": 2,
        "justification": "✓ `.form-floating` wraps an input and label; the label animates from inside the input up to the top border on focus or when the field has value.\n\n✗ 'Float to right side' — that's `.float-end`.\n✗ 'z-index floating' — unrelated.\n✗ 'Floating tooltip' — different component (Tooltip)."
    },
    {
        "question": "Which is TRUE about `.input-group` and `.input-group-text`?",
        "options": [
            "`.input-group-text` is for `<textarea>` only",
            "`.input-group` attaches inputs, buttons, and text add-ons visually into a single bar — `.input-group-text` adds non-interactive label text",
            "`.input-group` requires JavaScript to initialize",
            "`.input-group-text` must be the first child; otherwise it wraps incorrectly"
        ],
        "correctIndex": 1,
        "justification": "✓ `.input-group` joins elements visually; `.input-group-text` is the non-clickable label piece (like '@' or 'https://').\n\n✗ 'Must be first' — can be first, middle, or last.\n✗ 'Textarea only' — works with any element.\n✗ 'Requires JS' — pure CSS."
    },
    {
        "question": "A modal has `data-bs-toggle=\"modal\"` on a trigger. What happens if you omit `data-bs-target`?",
        "options": [
            "The browser shows an error in the console",
            "The first `.modal` on the page opens by default",
            "The modal opens automatically because it's the only one on the page",
            "Nothing happens — `data-bs-toggle` without a target cannot identify which modal to open"
        ],
        "correctIndex": 3,
        "justification": "✓ `data-bs-target` (or `href`) identifies the modal — without it, Bootstrap has no element to show. Silent no-op.\n\n✗ 'Opens automatically' — no such fallback.\n✗ 'First modal' — no default selection.\n✗ 'Console error' — silently ignored."
    },
    {
        "question": "Why must you initialize tooltips with `new bootstrap.Tooltip(el)` before they work?",
        "options": [
            "Performance — auto-initializing every tooltip on load would be too expensive for pages with many; Bootstrap requires explicit opt-in",
            "Tooltips were deprecated in Bootstrap 5 — you must use Popover",
            "The bundle scans DOM on load automatically for all `data-bs-toggle=\"tooltip\"`",
            "Tooltips are CSS-only and work without init — the JS is optional"
        ],
        "correctIndex": 0,
        "justification": "✓ Bootstrap deliberately requires manual tooltip/popover init for perf — many apps have hundreds of potential tooltips. Auto-init would slow load.\n\n✗ 'CSS-only' — tooltips need Popper.js for positioning.\n✗ 'Bundle scans automatically' — no; that was Bootstrap 4.x for some components but not tooltips even then.\n✗ 'Deprecated' — very much alive."
    },
    {
        "question": "What is the difference between `hidden.bs.modal` and `hide.bs.modal`?",
        "options": [
            "`hide.bs.modal` fires AFTER the modal is hidden; `hidden.bs.modal` fires BEFORE",
            "`hidden.bs.modal` only fires if the user clicks the backdrop",
            "They are identical — Bootstrap fires both at the same time",
            "`hidden.bs.modal` fires AFTER the modal's CSS transition completes (fully hidden); `hide.bs.modal` fires BEFORE the transition starts"
        ],
        "correctIndex": 3,
        "justification": "✓ `hide.bs.modal` fires when the hide process starts; `hidden.bs.modal` fires when the transition completes and the modal is fully gone. `show`/`shown` follow the same pattern.\n\n✗ 'Reversed' — the correct order is hide-then-hidden.\n✗ 'Identical' — different timing.\n✗ 'Only on backdrop' — event fires regardless of hide trigger."
    },
    {
        "question": "You want the modal vertically centered in the viewport. Which is correct?",
        "options": [
            "`.modal.mx-auto`",
            "`.modal.flex-center`",
            "`.modal-center` on the `.modal` element",
            "`.modal-dialog-centered` on the `.modal-dialog` element"
        ],
        "correctIndex": 3,
        "justification": "✓ `.modal-dialog-centered` on the `.modal-dialog` centers the dialog vertically in the viewport.\n\n✗ `.modal-center` — not a real class.\n✗ `.mx-auto` — only horizontal centering, and it goes on the dialog, not the modal.\n✗ `.flex-center` — not a Bootstrap class."
    },
    {
        "question": "`.modal-dialog-scrollable` vs default `.modal` — which is TRUE about long content?",
        "options": [
            "`.modal-dialog-scrollable` scrolls the whole page behind the modal",
            "`.modal-dialog-scrollable` limits the modal to viewport height and scrolls only the `.modal-body` — header/footer stay fixed",
            "They behave identically — the class is cosmetic",
            "`.modal-dialog-scrollable` requires a set height on `.modal-content` to work"
        ],
        "correctIndex": 1,
        "justification": "✓ `.modal-dialog-scrollable` keeps header and footer pinned while `.modal-body` scrolls — cleaner UX for long forms.\n\n✗ 'Scrolls page behind' — that's the default page-lock behaviour (`body.modal-open`), not this class.\n✗ 'Identical' — very different scroll behaviour.\n✗ 'Requires set height' — Bootstrap handles height via `max-height: calc(100vh - ...)` automatically."
    },
    {
        "question": "What does `.accordion-button.collapsed` do differently from `.accordion-button` alone?",
        "options": [
            "It prevents clicking",
            "It changes the panel's animation to slide instead of fade",
            "It applies the CLOSED state — arrow rotated to indicate collapsed panel; without it, the button shows as open",
            "It makes the button smaller"
        ],
        "correctIndex": 2,
        "justification": "✓ `.collapsed` on the button matches the collapsed state of its panel. Bootstrap toggles this class automatically on click, but you must set it initially for panels that start closed.\n\n✗ 'Smaller' — unrelated to size.\n✗ 'Prevents clicking' — no.\n✗ 'Changes animation' — animation is on the collapse, not the button class."
    },
    {
        "question": "Which is TRUE about `.offcanvas` default positioning in Bootstrap 5?",
        "options": [
            "Starts from the top — the classic drawer pattern",
            "Starts from the left — `.offcanvas-end` for right, `.offcanvas-top`/`.offcanvas-bottom` for other edges",
            "Starts from the right — use `.offcanvas-start` for left",
            "Requires `.offcanvas-left` or `.offcanvas-right` — no default exists"
        ],
        "correctIndex": 1,
        "justification": "✓ `.offcanvas` alone slides from the LEFT. `.offcanvas-start` is the explicit name for left; `.offcanvas-end` for right.\n\n✗ 'Starts from right' — that's `.offcanvas-end`.\n✗ 'Requires direction class' — default is left.\n✗ 'From top' — that's `.offcanvas-top`."
    },
    {
        "question": "Toasts are NOT visible by default. How do you display one programmatically?",
        "options": [
            "Toasts appear automatically when inserted into the DOM",
            "Set `display: block` via CSS",
            "Call `new bootstrap.Toast(el).show()` — Bootstrap manages the show/hide animation and auto-hide behaviour",
            "Add `.show` class via JS — no Bootstrap JS needed"
        ],
        "correctIndex": 2,
        "justification": "✓ `bootstrap.Toast` constructor manages the show animation, auto-hide timer, and dismissal. Just adding `.show` skips the timer logic.\n\n✗ 'Add .show class' — shows instantly without animation or auto-hide.\n✗ 'display: block' — same problem.\n✗ 'Automatic on DOM insert' — no; needs explicit init."
    },
    {
        "question": "What is the semantic difference between a Toast and an Alert in Bootstrap 5?",
        "options": [
            "Alert is a static inline message; Toast is a transient floating notification with optional auto-hide and positioning container",
            "They are identical in appearance and behaviour",
            "Toast is deprecated; Alert replaced it in 5.3",
            "Alert requires JavaScript; Toast is CSS-only"
        ],
        "correctIndex": 0,
        "justification": "✓ Alert = inline contextual message in page flow. Toast = floating notification with position-fixed container, auto-hide, and dismissal — designed for ephemeral feedback.\n\n✗ 'Identical' — different UX patterns.\n✗ 'Toast deprecated' — very much current.\n✗ 'Alert requires JS' — alerts are also CSS with optional JS dismiss."
    },
    {
        "question": "`.navbar-expand-md` sets what behaviour?",
        "options": [
            "The navbar expands to fill the width of the viewport",
            "The navbar is always expanded below md; collapses at md and above",
            "The navbar is always collapsed below md; expanded and horizontal at md and above",
            "The navbar becomes fixed at md"
        ],
        "correctIndex": 2,
        "justification": "✓ `.navbar-expand-{bp}` shows the full horizontal nav at bp+ and the hamburger-collapsed version below. Standard responsive navbar.\n\n✗ 'Expanded below' — backward; collapsed below the breakpoint.\n✗ 'Fills viewport width' — unrelated.\n✗ 'Fixed at md' — fixed positioning is a separate utility (`.fixed-top`)."
    },
    {
        "question": "Which is the correct pairing for scrollable navigation inside a nav?",
        "options": [
            "`.overflow-auto` on the `.nav` plus a fixed height — combine utilities with custom height",
            "`.nav.nav-scrollable`",
            "`.nav-scroll` on the `.nav` element",
            "`.nav.flex-nowrap.overflow-auto` — keep items in one row and allow horizontal scroll"
        ],
        "correctIndex": 3,
        "justification": "✓ `.flex-nowrap` prevents wrapping, `.overflow-auto` adds scroll. Combined, they make a horizontally scrollable nav — Bootstrap 5 pattern for tabs/pills that overflow.\n\n✗ `.nav-scroll` — not a real class.\n✗ '`.overflow-auto` + fixed height' — works but adds unnecessary vertical scroll.\n✗ `.nav-scrollable` — not a class."
    },
    {
        "question": "`.navbar-brand` vs `.navbar-text` — what's the practical difference?",
        "options": [
            "They are aliases for the same styling",
            "`.navbar-brand` requires an `<img>` inside it",
            "`.navbar-text` is deprecated",
            "`.navbar-brand` is styled for logos/site names (larger, `white-space: nowrap`); `.navbar-text` is vertical-centered inline text for taglines/status"
        ],
        "correctIndex": 3,
        "justification": "✓ `.navbar-brand` is for the site name/logo — bigger font, nowrap. `.navbar-text` is plain centered text — for taglines, user email, etc.\n\n✗ 'Aliases' — different defaults.\n✗ 'navbar-text deprecated' — current.\n✗ 'Requires img' — works with text, images, or both."
    },
    {
        "question": "How do you open a modal programmatically from JavaScript (Bootstrap 5)?",
        "options": [
            "`bootstrap.modal.open('#myModal')`",
            "`document.getElementById('myModal').show()` — the DOM method exists",
            "`$('#myModal').modal('show')` — the jQuery API",
            "`new bootstrap.Modal(document.getElementById('myModal')).show()` — the constructor API"
        ],
        "correctIndex": 3,
        "justification": "✓ Bootstrap 5 removed jQuery; use `new bootstrap.Modal(el).show()` (or `.toggle()`, `.hide()`).\n\n✗ `el.show()` — DOM elements don't have a show method.\n✗ `bootstrap.modal.open(...)` — not a real API.\n✗ jQuery `.modal('show')` — Bootstrap 5 dropped jQuery support."
    },
    {
        "question": "Which event lets you react AFTER a modal is fully hidden (transition complete)?",
        "options": [
            "`hidden.bs.modal`",
            "`modal.hidden`",
            "`hide.bs.modal`",
            "`closed.bs.modal`"
        ],
        "correctIndex": 0,
        "justification": "✓ `hidden.bs.modal` fires after the CSS transition finishes. `hide.bs.modal` fires before. `shown.bs.modal` is the equivalent for opening.\n\n✗ `hide.bs.modal` — fires before the animation.\n✗ `closed.bs.modal` — not a Bootstrap event.\n✗ `modal.hidden` — not a Bootstrap event name."
    },
    {
        "question": "You replaced a Bootstrap tooltip's `data-bs-title` via JavaScript. Why does the tooltip still show the old text?",
        "options": [
            "Browsers cache tooltip content permanently",
            "You must call `tooltip.setContent(...)` or dispose and re-init — the tooltip caches content at init time",
            "You must reload the page",
            "Tooltips read `title` only — the data attribute is decorative"
        ],
        "correctIndex": 1,
        "justification": "✓ Tooltip reads the attribute at init. Changing the DOM attribute after init doesn't update the visible tooltip. Call `.setContent({'.tooltip-inner': 'New'})` or dispose + re-init.\n\n✗ 'Reads title only' — both `title` and `data-bs-title` are read at init.\n✗ 'Browser caching' — no.\n✗ 'Reload page' — overkill; use `.setContent()`."
    },
    {
        "question": "What's the purpose of the `dispose` method on a Bootstrap component?",
        "options": [
            "It hides the component",
            "It logs the component's internal state to the console",
            "It disables the component's animation",
            "It destroys the component instance, removes event listeners, and cleans up Popper.js state — useful before removing the element from the DOM"
        ],
        "correctIndex": 3,
        "justification": "✓ `.dispose()` releases resources — critical in SPAs where components mount/unmount. Without dispose, listeners and Popper instances leak.\n\n✗ 'Hides' — that's `.hide()`.\n✗ 'Disables animation' — no such method.\n✗ 'Logs state' — no such behaviour."
    },
    {
        "question": "You have a tooltip on a button, then remove the button from the DOM. What must you do?",
        "options": [
            "Call `tooltip.dispose()` before removing the element — otherwise Popper.js and event listeners leak memory",
            "Call `document.body.reload()`",
            "Re-initialize all tooltips on the page",
            "Nothing — Bootstrap cleans up automatically"
        ],
        "correctIndex": 0,
        "justification": "✓ Always `.dispose()` before removing a component's element. Leaking Popper instances is a real production issue in dynamic apps.\n\n✗ 'Cleans up automatically' — Bootstrap cannot detect external DOM removal.\n✗ 'document.body.reload' — no such method.\n✗ 'Re-initialize all' — doesn't fix the leak."
    },
    {
        "question": "Why is overriding `--bs-primary` in `:root` NOT enough to fully theme all Bootstrap components?",
        "options": [
            "Only `.btn-primary` reads `--bs-primary`",
            "`--bs-primary` is not a real CSS variable",
            "It works perfectly — every component reads `--bs-primary`",
            "Many components use component-scoped variables (e.g., `--bs-btn-bg`) that are computed at build time from the SASS `$primary`, not from `--bs-primary` — you must override those too or recompile SASS"
        ],
        "correctIndex": 3,
        "justification": "✓ Bootstrap 5.x uses `--bs-primary` in some places, but buttons/forms use `--bs-btn-bg` etc. that are set from SASS at compile time. Runtime theming needs both `--bs-primary` overrides AND component-scoped `--bs-btn-*` overrides.\n\n✗ 'Works perfectly' — the most common theming mistake.\n✗ 'Not a real variable' — it exists.\n✗ 'Only btn-primary' — several places read it, but not everything."
    },
    {
        "question": "In SASS, why must you override `$primary` BEFORE `@import \"bootstrap\"`?",
        "options": [
            "The compiler throws an error otherwise",
            "SASS variables are immutable after assignment",
            "Alphabetical ordering is required",
            "Bootstrap's SASS uses `!default` — your value only takes effect if Bootstrap hasn't already assigned the variable, so overrides must come first"
        ],
        "correctIndex": 3,
        "justification": "✓ `!default` means 'set only if undefined'. If you import Bootstrap first, `$primary` is already set. Your override is ignored. Override-then-import is the required order.\n\n✗ 'Immutable' — SASS variables are mutable.\n✗ 'Alphabetical' — no.\n✗ 'Compiler error' — silent ignore, not error."
    },
    {
        "question": "What does the Bootstrap Utility API let you customize?",
        "options": [
            "Only spacing values",
            "Which utility classes are generated, their property mappings, values, responsive variants, and whether they are `!important` — via `$utilities` map in SASS",
            "JavaScript behaviours of components",
            "Only colors"
        ],
        "correctIndex": 1,
        "justification": "✓ `$utilities` controls which utility classes exist. You can add `.opacity-15`, remove unused utilities (smaller CSS), add responsive variants — all without hand-writing CSS.\n\n✗ 'Only colors' — broader.\n✗ 'Only spacing' — broader.\n✗ 'JS behaviours' — CSS-only feature."
    },
    {
        "question": "What does `$enable-shadows: true` in Bootstrap SASS do?",
        "options": [
            "Adds `box-shadow` to inputs, buttons, cards, and other components by default — makes the design more 'depthful' but increases CSS size slightly",
            "Disables all shadows globally",
            "Enables text shadows only",
            "Enables shadow utilities like `.shadow-sm`"
        ],
        "correctIndex": 0,
        "justification": "✓ `$enable-shadows: true` bakes shadows into component defaults (buttons on hover, inputs on focus, etc.). Shadow UTILITIES work regardless — this flag is about component-level defaults.\n\n✗ 'Enables shadow utilities' — utilities exist regardless.\n✗ 'Disables shadows' — that's `false` (default).\n✗ 'Text shadows' — no; that's separate."
    },
    {
        "question": "How does Bootstrap 5.3's `data-bs-theme=\"dark\"` propagate to components?",
        "options": [
            "It requires JavaScript to flip each component individually",
            "It adds a `.dark` class to every component",
            "It sets CSS variables on the matching element and its descendants — components that read those variables render with dark values automatically",
            "It swaps to a separate compiled dark CSS file"
        ],
        "correctIndex": 2,
        "justification": "✓ `data-bs-theme=\"dark\"` redefines CSS variables at that scope. Every component that uses those variables adapts automatically — no JS, no separate file.\n\n✗ 'Adds .dark class' — no such automatic class.\n✗ 'Separate CSS file' — same file, different variable values.\n✗ 'Requires JS per component' — pure CSS scoping."
    },
    {
        "question": "What does `.visually-hidden-focusable` do, and why is it typically used with skip links?",
        "options": [
            "Hides the element visually but reveals it on focus — so keyboard users can Tab to 'Skip to content' while mouse users never see it",
            "Hides the element from screen readers only",
            "Adds a focus ring to any element",
            "Removes the element from both visual rendering and the accessibility tree"
        ],
        "correctIndex": 0,
        "justification": "✓ `.visually-hidden-focusable` = `visually-hidden` until `:focus` (or `:focus-within`) — the classic skip-link pattern for keyboard accessibility.\n\n✗ 'Removes from both' — that's `.visually-hidden` (no focus reveal).\n✗ 'Adds focus ring' — no; that's `.focus-ring` or `:focus` styling.\n✗ 'Hides from screen readers' — opposite; it's meant to be announced when focused."
    },
    {
        "question": "Bootstrap 5.3 added `.focus-ring` utility. What does it do?",
        "options": [
            "Removes all focus rings globally",
            "Adds a keyboard-focus ring to any element (`box-shadow` based, respects dark mode)",
            "Requires JavaScript to enable",
            "Adds focus styling to `<input>` only"
        ],
        "correctIndex": 1,
        "justification": "✓ `.focus-ring` provides a `:focus-visible`-style ring for elements that aren't natively focusable-styled (custom buttons, divs with `tabindex`). Respects dark mode via CSS vars.\n\n✗ 'Input only' — any element.\n✗ 'Removes rings' — it ADDS rings.\n✗ 'Requires JS' — pure CSS."
    },
    {
        "question": "Which is TRUE about Bootstrap 5's `.sticky-top` utility?",
        "options": [
            "It only works on navbars",
            "It uses `position: fixed` — element stays at top regardless of scroll",
            "It uses `position: sticky` with `top: 0` — element sticks while its PARENT is in view, then scrolls away",
            "It requires JavaScript to activate"
        ],
        "correctIndex": 2,
        "justification": "✓ `.sticky-top` = `position: sticky; top: 0`. Sticky is bounded by the parent container — it stops sticking when the parent's bottom crosses the top.\n\n✗ 'position: fixed' — that's `.fixed-top`.\n✗ 'Requires JS' — pure CSS.\n✗ 'Only navbars' — works on any element in a scrolling parent."
    },
    {
        "question": "You have a badge positioned with `.position-absolute.top-0.start-100.translate-middle` inside a `.position-relative` button. What's the purpose of `.translate-middle`?",
        "options": [
            "It rotates the badge 45 degrees",
            "It applies `transform: translate(-50%, -50%)` — shifts the badge up-left by half its own size so its CENTER aligns with the anchor point",
            "It centers the badge horizontally within the button",
            "It scales the badge down by 50%"
        ],
        "correctIndex": 1,
        "justification": "✓ `.translate-middle` = `translate(-50%, -50%)`. Without it, the badge's top-left corner sits at the target coordinate; with it, the badge's center does — the standard badge-on-corner trick.\n\n✗ 'Rotates' — no rotation.\n✗ 'Scales down' — no; that's `.scale-*`.\n✗ 'Centers within button' — only if the target coordinate is the button center."
    },
    {
        "question": "Bootstrap 4 required jQuery for its JS components. What replaced it in Bootstrap 5?",
        "options": [
            "Vue.js — for reactive components",
            "React",
            "Alpine.js",
            "Vanilla JavaScript — Bootstrap's own lightweight JS with no dependencies (Popper.js is bundled for positioning)"
        ],
        "correctIndex": 3,
        "justification": "✓ Bootstrap 5 is written in vanilla JS. Only Popper.js is a dependency (bundled in `bootstrap.bundle.min.js`). No jQuery, no framework.\n\n✗ Vue.js — not used.\n✗ Alpine.js — independent project, not used by Bootstrap.\n✗ React — Bootstrap doesn't depend on React (React-Bootstrap is a separate project)."
    },
    {
        "question": "You're using Bootstrap 5 with a form in ASP.NET Core Razor. What's the most reliable way to add server-side validation styling to inputs?",
        "options": [
            "Use `data-bs-toggle=\"validate\"` — Bootstrap's built-in server validation hook",
            "Add `[Required]` attribute and let Bootstrap read server state via `data-*` attributes",
            "Write custom JavaScript to fetch validation state via AJAX after submit",
            "Use `.is-invalid` — Razor's `ValidationMessageFor` adds it automatically on model errors"
        ],
        "correctIndex": 3,
        "justification": "✓ ASP.NET Core tag helpers and `asp-validation-for` output automatically add `.is-invalid` on inputs when ModelState has errors — matches Bootstrap's validation styling.\n\n✗ '`[Required]` triggers Bootstrap' — data annotations are server-side; they don't reach the browser without tag helpers.\n✗ 'AJAX after submit' — unnecessary; server-rendered errors already present in HTML.\n✗ '`data-bs-toggle=\"validate\"`' — not a real attribute."
    },
    {
        "question": "You dynamically insert a `.alert-dismissible` via AJAX. What must you do differently compared to server-rendered alerts?",
        "options": [
            "You must manually attach a click handler to the close button",
            "Nothing — Bootstrap detects new elements and wires them automatically",
            "Alerts use `data-bs-dismiss` attributes read by delegated event listeners — they work automatically after insertion, unlike tooltips which need explicit init",
            "You must call `bootstrap.Alert.init()` on the new element"
        ],
        "correctIndex": 2,
        "justification": "✓ Bootstrap's ALERT dismissal uses a delegated listener on `document` — new alerts work immediately. Tooltips/popovers are the exception, requiring explicit `.init()` after insertion.\n\n✗ 'Detects new elements' — tooltips don't; alerts do because of delegation.\n✗ 'Manual click handler' — unnecessary.\n✗ '`bootstrap.Alert.init()`' — no such method (there's a constructor, but not `init`)."
    },
    {
        "question": "You want to open a Bootstrap modal from jQuery code after an AJAX call succeeds. Which is the correct pattern in Bootstrap 5?",
        "options": [
            "`$('#myModal').modal('show')` — jQuery method still works",
            "`data-bs-show=\"true\"` on the modal before the AJAX call",
            "`$('#myModal').trigger('show')`",
            "`new bootstrap.Modal(document.getElementById('myModal')).show()` — use the vanilla JS API inside the jQuery success callback"
        ],
        "correctIndex": 3,
        "justification": "✓ Bootstrap 5 dropped the jQuery plugin API. Use `bootstrap.Modal` inside your jQuery `.done()` callback. Mixing jQuery for AJAX with Bootstrap's vanilla JS API is the standard pattern.\n\n✗ jQuery `.modal('show')` — no longer bundled.\n✗ `.trigger('show')` — not a Bootstrap event.\n✗ `data-bs-show` — not a real attribute."
    },
    {
        "question": "What does `.bg-body` vs `.bg-white` do differently in Bootstrap 5.3+?",
        "options": [
            "`.bg-white` respects dark mode; `.bg-body` doesn't",
            "They are aliases",
            "`.bg-body` uses the current theme's background color (adapts to dark mode); `.bg-white` is always white regardless of theme",
            "`.bg-body` requires JavaScript"
        ],
        "correctIndex": 2,
        "justification": "✓ `.bg-body` reads `--bs-body-bg` (theme-aware). `.bg-white` is a fixed color — will look wrong in dark mode.\n\n✗ 'Aliases' — very different in dark mode.\n✗ 'Reversed' — `.bg-body` is the theme-aware one.\n✗ 'Requires JS' — pure CSS."
    },
    {
        "question": "`.opacity-25` vs `.bg-opacity-25` — what's the practical difference?",
        "options": [
            "`.opacity-25` doesn't exist in Bootstrap 5",
            "They are identical",
            "`.bg-opacity-25` fades the entire element; `.opacity-25` fades background only",
            "`.opacity-25` fades the ENTIRE element including text; `.bg-opacity-25` fades only the background color (via rgba)"
        ],
        "correctIndex": 3,
        "justification": "✓ `.opacity-*` sets `opacity` (whole element). `.bg-opacity-*` sets `--bs-bg-opacity` (background color only, via `rgba()`). Different effects entirely.\n\n✗ 'Identical' — different CSS properties.\n✗ 'Reversed' — `.opacity-*` is the whole element.\n✗ 'Doesn't exist' — `.opacity-25` is valid in 5.x."
    },
    {
        "question": "Which is TRUE about Bootstrap's `.vr` (vertical rule) utility?",
        "options": [
            "It only works inside `.vr-group`",
            "It replaces `<hr>` for all cases",
            "It renders a 1px vertical line, height-matched to its flex parent — useful in navbars and inline dividers",
            "It requires a specific `data-vr` attribute"
        ],
        "correctIndex": 2,
        "justification": "✓ `.vr` (Bootstrap 5) = a vertical `<hr>`. Height fills its parent, especially in `.hstack` or flex containers. Standard for navbars.\n\n✗ '.vr-group' — no such class.\n✗ 'data-vr' — no attribute needed.\n✗ 'Replaces <hr> for all cases' — only for vertical; `<hr>` remains for horizontal."
    },
    {
        "question": "`.vstack` vs `d-flex flex-column gap-2` — what's the difference?",
        "options": [
            "`.vstack` also centers items",
            "`.vstack` is deprecated",
            "They are identical in effect",
            "`.vstack` is a shorthand that sets flex column + `gap: 0.5rem` — you can override the gap with `.gap-3` etc., but the base gap is built-in"
        ],
        "correctIndex": 3,
        "justification": "✓ `.vstack` = `display: flex; flex-direction: column; align-self: stretch;` plus a default gap. Override with `.gap-*` — the utility is designed for quick vertical stacks.\n\n✗ 'Identical' — `.vstack` bakes in a default gap.\n✗ 'Centers items' — no auto-centering.\n✗ 'Deprecated' — current."
    },
    {
        "question": "You set `.pe-none` on an `<a>` element. What is the actual effect?",
        "options": [
            "The link becomes non-interactive — `pointer-events: none` blocks clicks, hover, and touch events",
            "The link is visually disabled with reduced opacity",
            "The link is hidden with `display: none`",
            "The link's `href` is removed"
        ],
        "correctIndex": 0,
        "justification": "✓ `.pe-none` = `pointer-events: none` — the element is still visible but no longer receives mouse/touch events. Useful for overlapping decorative elements.\n\n✗ 'Reduced opacity' — that's `.opacity-*` or `.disabled`.\n✗ 'href removed' — attribute untouched.\n✗ 'display: none' — that's `.d-none`."
    },
    {
        "question": "Which is TRUE about `.sticky-top` vs `.fixed-top`?",
        "options": [
            "`.sticky-top` uses `position: sticky` (bounded by parent); `.fixed-top` uses `position: fixed` (escapes to viewport top, removed from flow)",
            "`.fixed-top` respects the parent's boundaries; `.sticky-top` doesn't",
            "They are identical — both keep the element at the top of the viewport",
            "`.fixed-top` requires JS to activate"
        ],
        "correctIndex": 0,
        "justification": "✓ `.sticky-top` sticks within its parent until the parent scrolls past. `.fixed-top` always pins to the viewport top — no parent boundary, no flow space.\n\n✗ 'Identical' — fundamentally different positioning.\n✗ 'Reversed' — `.sticky-top` respects parent; `.fixed-top` doesn't.\n✗ 'Requires JS' — CSS only."
    },
    {
        "question": "Why is `.visually-hidden` different from `.d-none` for accessibility?",
        "options": [
            "`.d-none` uses `display: none` (removed from AT tree); `.visually-hidden` uses clip/position tricks to keep it announced by screen readers while hiding it visually",
            "`.d-none` only hides on desktop",
            "They are identical",
            "`.visually-hidden` also hides from screen readers"
        ],
        "correctIndex": 0,
        "justification": "✓ `.d-none` removes the element from the accessibility tree — screen readers skip it. `.visually-hidden` keeps it announced. Critical distinction for labels and skip links.\n\n✗ 'Identical' — opposite accessibility behaviour.\n✗ 'Hides from screen readers' — opposite; that's the point.\n✗ 'Only desktop' — `.d-none` works on all viewports."
    },
    {
        "question": "Which class pair correctly creates a vertical divider between two sections that fills the container height?",
        "options": [
            "`<div class=\"d-flex align-items-stretch\"><div>left</div><div class=\"vr\"></div><div>right</div></div>`",
            "`<hr class=\"vertical\">`",
            "`<div class=\"separator vertical\"></div>`",
            "`<div class=\"divider-v\"></div>`"
        ],
        "correctIndex": 0,
        "justification": "✓ `.d-flex.align-items-stretch` makes children fill the height; `.vr` inside becomes a vertical rule matching that height.\n\n✗ `<hr class=\"vertical\">` — not a Bootstrap class.\n✗ `.divider-v` — not a class.\n✗ `.separator` — not a class."
    },
    {
        "question": "Bootstrap 5's `.visually-hidden` uses a clip/position trick rather than `display: none`. Why?",
        "options": [
            "Because clip is required by CSS Grid",
            "Because `display: none` is deprecated by W3C",
            "Because `display: none` is slow",
            "Because `display: none` removes the element from the accessibility tree — screen readers can't announce it. The clip trick hides visually while keeping the element in the AT tree"
        ],
        "correctIndex": 3,
        "justification": "✓ Accessibility is the whole reason `.visually-hidden` exists — the element MUST remain in the accessibility tree to be announced. `display: none` (used by `.d-none`) removes it.\n\n✗ 'Deprecated by W3C' — `display: none` is fine where you actually want to hide.\n✗ 'Slow' — no performance concern.\n✗ 'Required by Grid' — unrelated."
    },
    {
        "question": "`.text-bg-primary` — what does this combined utility do?",
        "options": [
            "Only works on `.badge` elements",
            "Sets text color and adds primary-coloured borders",
            "Sets text color to primary blue with no background",
            "Sets both background to primary AND text to a contrast-appropriate color (usually white) — one-class solution for colored badges/alerts"
        ],
        "correctIndex": 3,
        "justification": "✓ `.text-bg-*` combines background color and matching foreground — ensures contrast for badges, alerts, etc. Added in Bootstrap 5.2.\n\n✗ 'Text only' — background is included.\n✗ 'Adds borders' — no borders.\n✗ 'Only badge' — works on any element."
    },
    {
        "question": "You want a `.card` with a coloured, dashed border. Which is the correct approach?",
        "options": [
            "`.card.border-dashed-primary`",
            "`.card.border.border-primary` + custom CSS `border-style: dashed` — Bootstrap 5 does NOT include a `.border-dashed` utility",
            "`.card.dashed`",
            "`.card.border.border-primary` — Bootstrap's `.border` utility supports dashed via `.border-dashed`"
        ],
        "correctIndex": 1,
        "justification": "✓ Bootstrap 5 has border color (`.border-primary`), width (`.border-2`), but NO style utility for dashed/dotted. You add `border-style: dashed` yourself.\n\n✗ '`.border-dashed` exists' — it doesn't in Bootstrap 5.3.\n✗ `.border-dashed-primary` — not a real class.\n✗ `.dashed` — not a class."
    },
    {
        "question": "Which statement about Bootstrap's `.btn` default padding is correct?",
        "options": [
            "`.btn` sets only the color",
            "`.btn` sets padding, font-size, border-radius, and cursor — the color variants (`.btn-primary`, etc.) only change colors",
            "`.btn` requires `.btn-block` for full-width buttons",
            "`.btn` alone has no padding — the padding comes from `.btn-primary` etc."
        ],
        "correctIndex": 1,
        "justification": "✓ `.btn` is the base layer — padding, border-radius, typography, transitions. Color variants layer on top. That's why `.btn` alone renders a functional button.\n\n✗ 'No padding' — it does have padding.\n✗ 'Only color' — `.btn` is not a color class.\n✗ `.btn-block` — that was BS4; use `.w-100` in BS5."
    }
];
