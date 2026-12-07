var quizData = [
    {
        "question": "What does CSS stand for?",
        "options": [
            "Cascading Style Sheets",
            "Creative Style Syntax",
            "Computer Styled System",
            "Custom Style Sheet"
        ],
        "correctIndex": 0,
        "justification": "✓ Cascading Style Sheets — 'cascading' refers to how rules combine (later rules override earlier ones when specificity is equal).\n\n✗ 'Creative Style Syntax' — not a real term.\n✗ 'Computer Styled System' — invented.\n✗ 'Custom Style Sheet' — sounds close but the C is 'Cascading'."
    },
    {
        "question": "Where should the `<link>` tag for external CSS go?",
        "options": [
            "Inside `<head>` so styles apply before the page renders",
            "Inside `<title>` to keep everything together",
            "At the bottom of `<body>` so it loads last",
            "Right after `<!DOCTYPE html>`, before `<html>`"
        ],
        "correctIndex": 0,
        "justification": "✓ Inside `<head>` — CSS loads before the body renders, preventing a flash of unstyled content.\n\n✗ Bottom of `<body>` — causes visible flash of unstyled content while CSS downloads.\n✗ After doctype — nothing goes between doctype and `<html>`.\n✗ Inside `<title>` — title only holds text, not other tags."
    },
    {
        "question": "What is the correct syntax for a CSS rule?",
        "options": [
            "selector ( property = value )",
            "selector [ property: value ]",
            "selector { property: value; }",
            "selector: property { value }"
        ],
        "correctIndex": 2,
        "justification": "✓ `selector { property: value; }` — selector first, then braces, property colon value, semicolon at the end.\n\n✗ `selector: property { value }` — colon after selector is wrong.\n✗ Square brackets — those are for attribute selectors, not the rule body.\n✗ Parentheses with `=` — that's not CSS syntax (looks more like JS)."
    },
    {
        "question": "How do you write a CSS comment?",
        "options": [
            "/* this is a comment */",
            "# this is a comment",
            "// this is a comment",
            "<!-- this is a comment -->"
        ],
        "correctIndex": 0,
        "justification": "✓ `/* ... */` — the only valid CSS comment syntax.\n\n✗ `//` — that's JavaScript / PHP / C++; not CSS.\n✗ `#` — that starts an ID selector in CSS.\n✗ `<!-- -->` — that's HTML comment syntax."
    },
    {
        "question": "Which selector targets ALL `<p>` elements?",
        "options": [
            "p",
            ".p",
            "*p",
            "#p"
        ],
        "correctIndex": 0,
        "justification": "✓ `p` — an element selector. Targets every `<p>` on the page.\n\n✗ `.p` — targets elements with `class=\"p\"`, not all `<p>`.\n✗ `#p` — targets the element with `id=\"p\"`.\n✗ `*p` — invalid; the universal selector cannot be prefixed."
    },
    {
        "question": "Which selector targets elements with `class=\"btn\"`?",
        "options": [
            ".btn",
            "*btn",
            "#btn",
            "btn"
        ],
        "correctIndex": 0,
        "justification": "✓ `.btn` — the dot prefix is the class selector.\n\n✗ `#btn` — targets `id=\"btn\"`.\n✗ `btn` — targets `<btn>` elements (which don't exist in HTML).\n✗ `*btn` — invalid syntax."
    },
    {
        "question": "Which selector targets the element with `id=\"header\"`?",
        "options": [
            "*header",
            "#header",
            "header",
            ".header"
        ],
        "correctIndex": 1,
        "justification": "✓ `#header` — the hash prefix is the ID selector.\n\n✗ `.header` — targets `class=\"header\"`.\n✗ `header` — targets `<header>` elements (the semantic tag), not your `id`.\n✗ `*header` — invalid syntax."
    },
    {
        "question": "Between a class selector and an ID selector, which has HIGHER specificity?",
        "options": [
            "Class",
            "ID",
            "Depends on the element",
            "They are equal"
        ],
        "correctIndex": 1,
        "justification": "✓ ID — an ID rule (0,1,0,0) beats a class rule (0,0,1,0). One ID outweighs any number of classes.\n\n✗ Class — lower than ID.\n✗ 'Equal' — they are not; ID wins.\n✗ 'Depends on element' — specificity is a property of the SELECTOR, not the element."
    },
    {
        "question": "What does `* { margin: 0 }` do?",
        "options": [
            "Resets the margin of `<body>` only",
            "Resets the margin of headings only",
            "Resets the margin of ALL elements",
            "Does nothing — `*` is invalid"
        ],
        "correctIndex": 2,
        "justification": "✓ `*` is the universal selector — matches every element. `* { margin: 0 }` is a common CSS reset.\n\n✗ 'Body only' — that would be `body { margin: 0 }`.\n✗ 'Headings only' — that would be `h1, h2, h3, h4, h5, h6 { margin: 0 }`.\n✗ 'Invalid' — `*` is valid CSS."
    },
    {
        "question": "Which pseudo-class styles an element while the mouse is over it?",
        "options": [
            ":visited",
            ":hover",
            ":active",
            ":focus"
        ],
        "correctIndex": 1,
        "justification": "✓ `:hover` — matches while the pointer is on the element.\n\n✗ `:focus` — matches when the element has keyboard/input focus (like a clicked input).\n✗ `:active` — matches only during the click press.\n✗ `:visited` — matches links the user has already visited."
    },
    {
        "question": "Which selector targets `div` elements that are DIRECT children of `section`?",
        "options": [
            "`section div` — any descendant at any depth",
            "`section > div` — direct children only",
            "`section ~ div` — any following sibling",
            "`section + div` — next sibling"
        ],
        "correctIndex": 1,
        "justification": "✓ `>` is the child combinator — matches only immediate children.\n\n✗ `section div` (space) — descendant combinator; matches `div` at ANY depth.\n✗ `+` — adjacent sibling; matches a `div` right after a `section` (not inside it).\n✗ `~` — general sibling; matches any `div` sibling after `section`."
    },
    {
        "question": "Which is a valid HEX color?",
        "options": [
            "rgb-white",
            "#ffffff",
            "255255255",
            "color-white"
        ],
        "correctIndex": 1,
        "justification": "✓ `#ffffff` — hash + 6 hex digits (or 3 for shorthand `#fff`).\n\n✗ `color-white` — not valid; the keyword is just `white`.\n✗ `rgb-white` — not valid syntax.\n✗ `255255255` — hex colors need the `#` prefix and A-F are valid too."
    },
    {
        "question": "What does `rgba(0, 0, 0, 0.5)` produce?",
        "options": [
            "50% transparent black",
            "Solid white",
            "50% transparent white",
            "Solid black"
        ],
        "correctIndex": 0,
        "justification": "✓ `rgba(0, 0, 0, 0.5)` — RGB(0,0,0) is black, alpha 0.5 means 50% opaque → 50% transparent black.\n\n✗ 'Solid black' — that would be `rgb(0, 0, 0)` or `rgba(0, 0, 0, 1)`.\n✗ 'Solid white' — that would be `rgb(255, 255, 255)`.\n✗ 'Transparent white' — that would be `rgba(255, 255, 255, 0.5)`."
    },
    {
        "question": "Which property sets the TEXT color of an element?",
        "options": [
            "color",
            "font-color",
            "text-color",
            "bg-color"
        ],
        "correctIndex": 0,
        "justification": "✓ `color` — sets text color.\n\n✗ `bg-color` — not a real property (the correct one is `background-color`).\n✗ `font-color` — not real; `font-*` properties are for font styling.\n✗ `text-color` — not a real property; `text-*` properties are for alignment, decoration, etc."
    },
    {
        "question": "Which property sets the BACKGROUND color of an element?",
        "options": [
            "color",
            "fill",
            "bg",
            "background-color"
        ],
        "correctIndex": 3,
        "justification": "✓ `background-color` — sets the element's background.\n\n✗ `color` — sets TEXT color.\n✗ `bg` — not a CSS property (that's a shorthand in Tailwind/Bootstrap, not vanilla CSS).\n✗ `fill` — used for SVG shapes, not backgrounds."
    },
    {
        "question": "Which property changes the SIZE of text?",
        "options": [
            "size",
            "text-scale",
            "text-size",
            "font-size"
        ],
        "correctIndex": 3,
        "justification": "✓ `font-size` — the correct property.\n\n✗ `text-size` — not a real property.\n✗ `size` — not valid on regular elements (only works on `<input>` HTML attribute).\n✗ `text-scale` — not real."
    },
    {
        "question": "Which property makes text BOLD?",
        "options": [
            "font-weight",
            "text-weight",
            "font-style",
            "bold"
        ],
        "correctIndex": 0,
        "justification": "✓ `font-weight` — `bold` or `700` makes text bold.\n\n✗ `font-style` — controls italic (not bold).\n✗ `text-weight` — not a real property.\n✗ `bold` — that's a VALUE, not a property."
    },
    {
        "question": "Which property centers text HORIZONTALLY inside its container?",
        "options": [
            "justify: center",
            "text-align: center",
            "vertical-align: middle",
            "align: center"
        ],
        "correctIndex": 1,
        "justification": "✓ `text-align: center` — centers inline content (text, images) horizontally.\n\n✗ `align: center` — not a real property.\n✗ `vertical-align: middle` — aligns inline elements VERTICALLY.\n✗ `justify: center` — not real; `justify-content: center` is for FLEX/GRID containers."
    },
    {
        "question": "Which property changes the FONT FAMILY?",
        "options": [
            "font-name",
            "font-type",
            "family",
            "font-family"
        ],
        "correctIndex": 3,
        "justification": "✓ `font-family` — takes a list of fonts as a fallback chain.\n\n✗ `font-type` — not a real property.\n✗ `font-name` — not real.\n✗ `family` — not real."
    },
    {
        "question": "Which property creates space INSIDE the border of an element?",
        "options": [
            "margin",
            "padding",
            "border",
            "outline"
        ],
        "correctIndex": 1,
        "justification": "✓ `padding` — the inner space between content and border.\n\n✗ `margin` — OUTSIDE the border (pushes the element away from neighbours).\n✗ `border` — the line itself, not space.\n✗ `outline` — a line drawn OUTSIDE the border (doesn't affect layout)."
    },
    {
        "question": "Which property creates space OUTSIDE the border of an element?",
        "options": [
            "border",
            "offset",
            "margin",
            "padding"
        ],
        "correctIndex": 2,
        "justification": "✓ `margin` — external space pushing neighbours away.\n\n✗ `padding` — INSIDE the border.\n✗ `border` — a line, not space.\n✗ `offset` — used with positioning, not spacing."
    },
    {
        "question": "What is the DEFAULT value of `box-sizing`?",
        "options": [
            "content-box",
            "padding-box",
            "margin-box",
            "border-box"
        ],
        "correctIndex": 0,
        "justification": "✓ `content-box` — the default. Width/height apply to the CONTENT area only; padding and border expand the total size.\n\n✗ `border-box` — the more intuitive option, but not the default. Many resets set it globally.\n✗ `padding-box` — removed from the spec; browsers may ignore it.\n✗ `margin-box` — not a valid value."
    },
    {
        "question": "What does `border-radius: 8px` do?",
        "options": [
            "Rounds the corners with an 8px radius",
            "Adds 8px of margin",
            "Adds an 8px border",
            "Adds 8px of padding"
        ],
        "correctIndex": 0,
        "justification": "✓ `border-radius` — rounds corners. 50% on a square makes a circle.\n\n✗ 'Adds padding' — that's `padding`.\n✗ 'Adds a border' — that's `border`.\n✗ 'Adds margin' — that's `margin`."
    },
    {
        "question": "Why do developers commonly set `box-sizing: border-box`?",
        "options": [
            "To make borders visible by default",
            "So `width`/`height` INCLUDE padding and border",
            "To remove all padding",
            "To enable flexbox"
        ],
        "correctIndex": 1,
        "justification": "✓ With border-box, `width: 200px` means the TOTAL is 200px — padding and border are inside. Makes layouts predictable.\n\n✗ 'Make borders visible' — unrelated; borders are already visible if you set them.\n✗ 'Remove padding' — unrelated.\n✗ 'Enable flexbox' — that's `display: flex`."
    },
    {
        "question": "A div has `width: 200px; padding: 20px; border: 5px solid;` and default `box-sizing`. What's the rendered width?",
        "options": [
            "250px",
            "210px",
            "240px",
            "200px"
        ],
        "correctIndex": 0,
        "justification": "✓ Default is `content-box`, so total = width + 2×padding + 2×border = 200 + 40 + 10 = 250px.\n\n✗ 200px — only true with `border-box`.\n✗ 240px — forgot the border (padding alone is 40px).\n✗ 210px — forgot the padding entirely."
    },
    {
        "question": "Which `display` value makes an element IGNORE `width` and `height`?",
        "options": [
            "flex",
            "inline",
            "inline-block",
            "block"
        ],
        "correctIndex": 1,
        "justification": "✓ `inline` — inline elements ignore width/height; their size comes from content.\n\n✗ `block` — accepts width/height.\n✗ `inline-block` — inline behavior BUT accepts width/height.\n✗ `flex` — a block-level flex container, accepts width/height."
    },
    {
        "question": "What does `display: none` do?",
        "options": [
            "Hides the element but keeps its space",
            "Makes the element transparent",
            "Disables mouse events on the element",
            "Hides the element AND removes its space"
        ],
        "correctIndex": 3,
        "justification": "✓ `display: none` — removes the element from the layout tree entirely; the space collapses.\n\n✗ 'Transparent' — that's `opacity: 0` or `visibility: hidden`.\n✗ 'Keeps space' — that's `visibility: hidden`.\n✗ 'Disables mouse' — that's `pointer-events: none`."
    },
    {
        "question": "What's the difference between `display: none` and `visibility: hidden`?",
        "options": [
            "`visibility: hidden` only works on links",
            "They are identical",
            "`visibility: hidden` removes the space; `display: none` keeps it",
            "`display: none` removes the space; `visibility: hidden` keeps it"
        ],
        "correctIndex": 3,
        "justification": "✓ `display: none` collapses the space. `visibility: hidden` keeps the space but hides the element.\n\n✗ 'Identical' — very different layout effects.\n✗ 'Reversed' — the classic mix-up.\n✗ 'Only on links' — works on any element."
    },
    {
        "question": "Which `display` value lets an element accept `width` and `height` while staying on the same line as other elements?",
        "options": [
            "inline",
            "inline-block",
            "none",
            "block"
        ],
        "correctIndex": 1,
        "justification": "✓ `inline-block` — flows inline (side-by-side) but accepts width/height. Great for buttons and badge chips.\n\n✗ `block` — accepts width/height but forces a line break.\n✗ `inline` — flows inline but ignores width/height.\n✗ `none` — hides the element entirely."
    },
    {
        "question": "What does `display: block` do to an inline element like `<span>`?",
        "options": [
            "Makes it accept width but stay inline",
            "Makes it take the full width and start on a new line",
            "Disables it",
            "Hides it"
        ],
        "correctIndex": 1,
        "justification": "✓ `display: block` — the element takes the full width of its container and starts on a new line.\n\n✗ 'Hides it' — that's `display: none`.\n✗ 'Accept width but stay inline' — that's `inline-block`, not `block`.\n✗ 'Disables it' — unrelated."
    },
    {
        "question": "What is the DEFAULT `position` value?",
        "options": [
            "fixed",
            "relative",
            "static",
            "absolute"
        ],
        "correctIndex": 2,
        "justification": "✓ `static` — the default. Elements follow normal document flow.\n\n✗ `relative` — opt-in; can be nudged and creates a positioning context.\n✗ `absolute` — opt-in; positioned against the nearest positioned ancestor.\n✗ `fixed` — opt-in; positioned against the viewport."
    },
    {
        "question": "Which `position` value positions an element relative to the VIEWPORT and keeps it fixed while scrolling?",
        "options": [
            "absolute",
            "static",
            "relative",
            "fixed"
        ],
        "correctIndex": 3,
        "justification": "✓ `fixed` — stays pinned to the viewport, doesn't scroll. Classic for floating headers or chat buttons.\n\n✗ `relative` — relative to its own normal position (still scrolls with page).\n✗ `absolute` — relative to the nearest positioned ancestor (scrolls with that ancestor).\n✗ `static` — normal flow, no special positioning."
    },
    {
        "question": "Which `position` value positions an element relative to its nearest positioned ANCESTOR?",
        "options": [
            "fixed",
            "absolute",
            "static",
            "sticky"
        ],
        "correctIndex": 1,
        "justification": "✓ `absolute` — positions against the nearest ancestor with `position: relative/absolute/fixed/sticky`.\n\n✗ `fixed` — always against the viewport, ignoring ancestors.\n✗ `static` — normal flow, cannot use top/left offsets.\n✗ `sticky` — a hybrid of relative/static based on scroll position, not free offsetting."
    },
    {
        "question": "With no `top`/`left`/`right`/`bottom` offsets set, how does `position: relative` LOOK compared to `static`?",
        "options": [
            "It looks identical to `static`",
            "It makes the element fixed",
            "It removes the element from flow",
            "It centers the element"
        ],
        "correctIndex": 0,
        "justification": "✓ Visually identical — `relative` without offsets doesn't move the element. Its value is creating a positioning context for absolute children.\n\n✗ 'Centers' — no such effect.\n✗ 'Removes from flow' — that's `absolute`/`fixed`.\n✗ 'Makes fixed' — no."
    },
    {
        "question": "What does `z-index` control?",
        "options": [
            "The stacking order of positioned elements",
            "Depth of box-shadow",
            "Zoom level",
            "Rotation of the element"
        ],
        "correctIndex": 0,
        "justification": "✓ `z-index` orders overlapping positioned elements — higher values paint on top (within the same stacking context).\n\n✗ 'Rotation' — that's `transform: rotate()`.\n✗ 'Zoom' — that's `transform: scale()`.\n✗ 'Shadow depth' — that's `box-shadow` values."
    },
    {
        "question": "Which `display` value enables Flexbox layout?",
        "options": [
            "flex",
            "inline",
            "grid",
            "block"
        ],
        "correctIndex": 0,
        "justification": "✓ `display: flex` — turns the element into a flex container.\n\n✗ `block` — normal block layout, not flex.\n✗ `inline` — normal inline layout.\n✗ `grid` — a different layout system (2D, not 1D)."
    },
    {
        "question": "In a flex row, which property distributes items along the MAIN (horizontal) axis?",
        "options": [
            "flex-direction",
            "text-align",
            "align-items",
            "justify-content"
        ],
        "correctIndex": 3,
        "justification": "✓ `justify-content` — controls distribution along the main axis (row → horizontal).\n\n✗ `align-items` — aligns along the CROSS axis (row → vertical).\n✗ `flex-direction` — sets which axis IS the main axis (row vs column).\n✗ `text-align` — for inline text, not flex items."
    },
    {
        "question": "In a flex row, which property aligns items along the CROSS (vertical) axis?",
        "options": [
            "align-items",
            "justify-content",
            "vertical-align",
            "text-align"
        ],
        "correctIndex": 0,
        "justification": "✓ `align-items` — aligns items perpendicular to the main axis (row → vertical).\n\n✗ `justify-content` — main-axis distribution (horizontal in a row).\n✗ `text-align` — for inline content.\n✗ `vertical-align` — for inline elements, not flex items."
    },
    {
        "question": "What is the DEFAULT `flex-direction`?",
        "options": [
            "row-reverse",
            "column-reverse",
            "row",
            "column"
        ],
        "correctIndex": 2,
        "justification": "✓ `row` — items lay out horizontally left-to-right by default.\n\n✗ `column` — opt-in; items stack vertically.\n✗ `row-reverse` — opt-in; items lay out right-to-left.\n✗ `column-reverse` — opt-in; items stack bottom-to-top."
    },
    {
        "question": "What does `flex: 1` do on a flex child?",
        "options": [
            "Sets opacity to 1",
            "Sets width to 1px",
            "Lets the item grow and shrink to fill available space",
            "Makes the item 1% of the container"
        ],
        "correctIndex": 2,
        "justification": "✓ `flex: 1` = `flex-grow: 1; flex-shrink: 1; flex-basis: 0%` — items share available space equally.\n\n✗ 'Width 1px' — no; '1' is the grow factor, not pixels.\n✗ '1% of container' — no.\n✗ 'Opacity' — that's `opacity`."
    },
    {
        "question": "Which property makes flex items WRAP onto a new line when they don't fit?",
        "options": [
            "flex-direction: wrap",
            "flex-wrap: wrap",
            "align-content: wrap",
            "flex-shrink"
        ],
        "correctIndex": 1,
        "justification": "✓ `flex-wrap: wrap` — items wrap to a new line instead of shrinking or overflowing.\n\n✗ `flex-shrink` — allows items to SHRINK to fit (default behavior).\n✗ `flex-direction: wrap` — invalid value.\n✗ `align-content: wrap` — invalid value."
    },
    {
        "question": "Which `display` value enables CSS Grid layout?",
        "options": [
            "flex",
            "table",
            "grid",
            "block"
        ],
        "correctIndex": 2,
        "justification": "✓ `display: grid` — turns the element into a grid container.\n\n✗ `block` — normal block layout.\n✗ `flex` — flexbox (1D), not grid (2D).\n✗ `table` — table layout."
    },
    {
        "question": "Which property defines the COLUMNS of a CSS grid?",
        "options": [
            "grid-columns",
            "columns",
            "grid-rows",
            "grid-template-columns"
        ],
        "correctIndex": 3,
        "justification": "✓ `grid-template-columns` — the correct property (e.g., `repeat(3, 1fr)`).\n\n✗ `grid-rows` — not a real property; the correct one is `grid-template-rows`.\n✗ `grid-columns` — not a real property.\n✗ `columns` — a multi-column TEXT layout property, unrelated to grid."
    },
    {
        "question": "In CSS Grid, what does the `fr` unit mean?",
        "options": [
            "Font-relative",
            "Frame",
            "A fixed ratio",
            "A fraction of the available space"
        ],
        "correctIndex": 3,
        "justification": "✓ `fr` = fraction of remaining space. `1fr 1fr 1fr` = three equal columns.\n\n✗ 'Frame' — not what fr stands for.\n✗ 'Fixed ratio' — it's FLEXIBLE (fraction of available).\n✗ 'Font-relative' — that's `em`/`rem`."
    },
    {
        "question": "Which is the best summary of flexbox vs grid?",
        "options": [
            "Both are 2D",
            "They are identical",
            "Flexbox is 1D (row OR column); Grid is 2D (rows AND columns)",
            "Grid is 1D; flexbox is 2D"
        ],
        "correctIndex": 2,
        "justification": "✓ Flexbox = one dimension at a time (row or column). Grid = both dimensions simultaneously.\n\n✗ 'Identical' — different layout models.\n✗ 'Reversed' — flexbox is the 1D one.\n✗ 'Both 2D' — flexbox is 1D."
    },
    {
        "question": "Which property animates a change between two states (e.g., on hover)?",
        "options": [
            "animation",
            "transform",
            "keyframe",
            "transition"
        ],
        "correctIndex": 3,
        "justification": "✓ `transition` — smoothly interpolates properties when state changes (hover, focus, class toggle).\n\n✗ `transform` — moves/scales/rotates; doesn't animate by itself.\n✗ `animation` — runs keyframes on its own, no state trigger needed.\n✗ `keyframe` — part of `@keyframes`, not a property."
    },
    {
        "question": "What does `transition: background 0.3s ease;` do?",
        "options": [
            "Plays a 0.3s animation continuously",
            "Smoothly transitions background color over 0.3s when it changes",
            "Sets background to a color that changes every 0.3s",
            "Is invalid CSS"
        ],
        "correctIndex": 1,
        "justification": "✓ When `background` changes (e.g., on hover), interpolate over 0.3s with an ease curve.\n\n✗ 'Continuously' — `transition` is triggered by state changes, not auto-looping.\n✗ 'Every 0.3s' — no; `transition` waits for the property to change.\n✗ 'Invalid' — valid CSS."
    },
    {
        "question": "What is the difference between `transition` and `animation`?",
        "options": [
            "`animation` requires JavaScript",
            "`transition` can loop infinitely",
            "`transition` needs a state change (hover/focus); `animation` runs on its own with keyframes",
            "They are identical"
        ],
        "correctIndex": 2,
        "justification": "✓ `transition` reacts to state changes. `animation` plays `@keyframes` automatically — can loop, reverse, control iteration.\n\n✗ 'Identical' — different mechanisms.\n✗ 'animation requires JS' — pure CSS.\n✗ 'transition can loop' — no; loop is animation-only."
    },
    {
        "question": "What does `@media (max-width: 768px) { ... }` apply to?",
        "options": [
            "Viewports WIDER than 768px",
            "Viewports UP TO 768px wide (mobile-first style)",
            "Devices older than 768 days",
            "Only exactly 768px"
        ],
        "correctIndex": 1,
        "justification": "✓ `max-width: 768px` — matches viewports 768px OR narrower. Classic 'desktop-first' breakpoint.\n\n✗ 'Wider than 768px' — that's `min-width: 768px`.\n✗ 'Exactly 768px' — that's `width: 768px`.\n✗ 'Older than 768 days' — nonsense."
    },
    {
        "question": "What does `@media (min-width: 768px) { ... }` apply to?",
        "options": [
            "Exactly 768px",
            "Only mobile devices",
            "Viewports NARROWER than 768px",
            "Viewports at OR above 768px wide"
        ],
        "correctIndex": 3,
        "justification": "✓ `min-width: 768px` — matches 768px AND wider. Classic 'mobile-first' breakpoint.\n\n✗ 'Narrower' — that's `max-width`.\n✗ 'Exactly' — that's `width`.\n✗ 'Only mobile' — media queries respond to viewport width, not device type."
    },
    {
        "question": "Which approach is called 'mobile-first'?",
        "options": [
            "Using only `max-width` queries",
            "Writing desktop styles first, then overriding with `max-width`",
            "Writing mobile (base) styles first, then adding desktop overrides with `min-width`",
            "Using only `min-width` queries"
        ],
        "correctIndex": 2,
        "justification": "✓ Mobile-first = base CSS targets small screens; `min-width` media queries layer on desktop enhancements.\n\n✗ 'Desktop first with max-width' — the opposite (desktop-first).\n✗ 'Only max-width' — could be either approach.\n✗ 'Only min-width' — that's the mobile-first pattern, but doesn't define it fully."
    },
    {
        "question": "How do you DECLARE a CSS custom property (variable)?",
        "options": [
            "`--color: red;`",
            "`var-color: red;`",
            "`$color: red;`",
            "`@color: red;`"
        ],
        "correctIndex": 0,
        "justification": "✓ `--name: value;` — double-dash prefix (e.g., `--brand: #6366f1;`).\n\n✗ `$color` — SASS/LESS variable syntax, not native CSS.\n✗ `var-color` — not a valid prefix.\n✗ `@color` — `@` starts at-rules (media, keyframes), not variables."
    },
    {
        "question": "How do you USE a CSS custom property in a declaration?",
        "options": [
            "`$color`",
            "`--color()`",
            "`get(--color)`",
            "`var(--color)`"
        ],
        "correctIndex": 3,
        "justification": "✓ `var(--name)` — e.g., `color: var(--brand);`.\n\n✗ `$color` — SASS syntax.\n✗ `--color()` — not valid; `--` starts the DECLARATION, `var()` is for USE.\n✗ `get(--color)` — not a CSS function."
    },
    {
        "question": "What does `var(--primary, blue)` do when `--primary` is NOT defined?",
        "options": [
            "Throws an error",
            "Uses `blue` as the fallback value",
            "Uses the browser's default for that property",
            "Renders the element invisible"
        ],
        "correctIndex": 1,
        "justification": "✓ The second argument is the fallback — used when the variable is undefined or invalid.\n\n✗ 'Throws error' — CSS falls back gracefully.\n✗ 'Invisible' — no such behaviour.\n✗ 'Browser default' — only if the fallback (`blue`) is ALSO invalid."
    },
    {
        "question": "What does `em` measure relative to?",
        "options": [
            "The ROOT element's font size",
            "The PARENT element's font size",
            "The viewport width",
            "The viewport height"
        ],
        "correctIndex": 1,
        "justification": "✓ `em` — relative to the PARENT element's font size. Compounds when nested.\n\n✗ 'Root font size' — that's `rem`.\n✗ 'Viewport width' — that's `vw`.\n✗ 'Viewport height' — that's `vh`."
    },
    {
        "question": "What does `rem` measure relative to?",
        "options": [
            "The viewport width",
            "The parent element's font size",
            "The ROOT element's font size",
            "The viewport height"
        ],
        "correctIndex": 2,
        "justification": "✓ `rem` — relative to the ROOT (`<html>`) font size. Predictable and doesn't compound.\n\n✗ 'Parent font size' — that's `em`.\n✗ 'Viewport width' — that's `vw`.\n✗ 'Viewport height' — that's `vh`."
    },
    {
        "question": "What does `1vh` represent?",
        "options": [
            "1 pixel",
            "1% of the parent's height",
            "1 vertical pixel",
            "1% of the viewport height"
        ],
        "correctIndex": 3,
        "justification": "✓ `1vh` = 1% of the VIEWPORT height. `100vh` = full viewport height.\n\n✗ '1 pixel' — that's `1px`.\n✗ 'Parent's height' — that's `1%` (percentage).\n✗ 'Vertical pixel' — not a CSS concept."
    },
    {
        "question": "What does `width: 50%` mean on an element?",
        "options": [
            "50 pixels",
            "50 units of the current font size",
            "Half of the viewport width",
            "Half of the PARENT's width"
        ],
        "correctIndex": 3,
        "justification": "✓ `%` on width = percentage of the PARENT element's width.\n\n✗ '50 pixels' — that's `50px`.\n✗ 'Half of viewport' — that's `50vw`.\n✗ 'Font units' — that's `em`."
    }
];
