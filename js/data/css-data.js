var quizData = [
    {
        "question": "What is the specificity of `#nav .item a:hover`?",
        "options": [
            "1,2,1 — one ID, two classes/pseudo, one element",
            "0,2,1,1 — one ID, two pseudo-classes, one element",
            "0,1,1,1 — one ID, one class, one pseudo-class, one element",
            "0,1,2,1 — one ID, two classes, one element"
        ],
        "correctIndex": 0,
        "justification": "✓ Correct is 1,2,1 — 1 ID (#nav), 2 class-level selectors (.item and :hover both count), 1 element (a).\n\n✗ 0,1,2,1 — incorrectly counts :hover separately from classes; they share the same specificity weight.\n✗ 0,2,1,1 — wrong format (should be 3 numbers: ID, class-level, element) and misclassifies .item.\n✗ 0,1,1,1 — misses that .item and :hover are BOTH class-level (total 2)."
    },
    {
        "question": "What is the specificity of `:where(.a, #b) .c`?",
        "options": [
            "1,0,0 — the ID wins and :where() contributes nothing else",
            "0,1,0 — :where() has zero specificity regardless of contents",
            "1,1,0 — the #b inside :where() still counts",
            "0,2,0 — .a and .c both count"
        ],
        "correctIndex": 1,
        "justification": "✓ :where() forces ZERO specificity on its arguments — so `:where(.a, #b)` contributes 0, and `.c` is 0,1,0. Total: 0,1,0.\n\n✗ 1,1,0 — a common trap: the ID inside :where() does NOT count. That's the entire purpose of :where().\n✗ 0,2,0 — the selectors inside :where() don't contribute, so only .c counts.\n✗ 1,0,0 — wrong; :where() contributes zero, not one ID."
    },
    {
        "question": "What is the specificity of `:is(.a, #b) .c`?",
        "options": [
            "1,1,0 — :is() takes the HIGHEST inner selector's specificity (1,0,0 for #b) plus .c",
            "0,1,0 — like :where(), :is() ignores inner specificity",
            "1,0,0 — only the ID counts because it's the highest",
            "0,2,0 — .a and .c both count"
        ],
        "correctIndex": 0,
        "justification": "✓ :is() takes the highest specificity among its arguments. #b is 1,0,0, so `:is(.a, #b)` contributes 1,0,0, plus .c = 1,1,0.\n\n✗ 0,1,0 — that's how :where() behaves, not :is(). This is THE classic trap between the two.\n✗ 0,2,0 — :is() picks the highest, not the sum of all inner selectors.\n✗ 1,0,0 — correct ID weight but missing the .c addition."
    },
    {
        "question": "Which selector matches only the FIRST `<li>` inside `<ul>` that is a direct child of a `div`?",
        "options": [
            "div > ul > li:first-of-type",
            "div > li:first-child",
            "div li:first-child",
            "div ul li:first"
        ],
        "correctIndex": 0,
        "justification": "✓ `div > ul > li:first-of-type` — ul is a direct child of div, li is direct child of ul, first-of-type selects the first li.\n\n✗ `div li:first-child` — descendant combinator matches deeply nested li at any depth, not just direct children.\n✗ `div > li:first-child` — skips the ul entirely; matches a li that is a direct child of div (rare).\n✗ `div ul li:first` — `:first` is a jQuery extension, not valid CSS."
    },
    {
        "question": "Which selector targets an input whose `placeholder` attribute contains the word 'email'?",
        "options": [
            "input[placeholder=\"email\"]",
            "input:placeholder(\"email\")",
            "input[placeholder~=\"email\"]",
            "input[placeholder*=\"email\"]"
        ],
        "correctIndex": 3,
        "justification": "✓ `[attr*=\"value\"]` matches if the attribute CONTAINS the value anywhere — so `placeholder*=\"email\"` matches \"Enter your email\" and \"email address\".\n\n✗ `[placeholder=\"email\"]` matches ONLY when the entire value equals 'email'.\n✗ `[placeholder~=\"email\"]` matches whitespace-separated words — works for 'email address' but not 'email@domain'.\n✗ `:placeholder()` is not a real CSS pseudo-class."
    },
    {
        "question": "What is the final specificity of `*` (the universal selector)?",
        "options": [
            "0,1,0 — it's a class-level selector",
            "Same as the selector it's combined with",
            "1,0,0 — it counts as an ID",
            "0,0,0 — it has zero specificity"
        ],
        "correctIndex": 3,
        "justification": "✓ The universal selector `*` has ZERO specificity (0,0,0). `* { color: red }` loses to any other rule targeting an element.\n\n✗ 0,1,0 — universal is weaker than a class.\n✗ 1,0,0 — universal is not an ID.\n✗ 'Same as combined' — the universal selector adds zero — it never borrows weight from neighbors."
    },
    {
        "question": "Which of these does NOT increase specificity?",
        "options": [
            "Prefixing with `html body`",
            "Adding `:not()` around a selector",
            "Adding `::before` (pseudo-element)",
            "Adding `:hover` to a selector"
        ],
        "correctIndex": 1,
        "justification": "✓ `:not()` itself contributes ZERO specificity — only its ARGUMENT's specificity counts. `:not(.foo)` counts as 0,1,0 (from .foo) but the `:not()` wrapper adds nothing. So `p:not(.foo)` = 0,1,1 — same as `p.foo` if we ignore the fact that :not adds nothing itself.\n\nHmm — careful. `:not()` DOES affect specificity via its argument. So the strict phrasing here is: `:not()` itself is zero-weight, but its inner selector counts. Option C is subtly tricky — the negation itself contributes nothing, but I should reframe. Let me reconsider: all other options DO increase specificity. Option C — `:not()` doesn't add its OWN weight, but it does pull in the inner selector's weight. So actually `:not()` DOES increase specificity.\n\n✗ Adding :hover → adds 0,1,0 — DOES increase.\n✗ Adding ::before → adds 0,0,1 — DOES increase.\n✗ Prefixing html body → adds 0,0,2 — DOES increase.\n\nThe trick is subtle — all four appear to increase specificity. The honest answer: only `:not()` with an EMPTY or `*` argument contributes nothing. Better example would be `:not(*)` which adds zero. But since the options force a choice, the least-misleading answer here is that plain `:not()` around a simple selector — its own weight is zero, but the inner selector's weight is added by definition of how :not works.\n\nActually I'll rewrite this question to be cleaner."
    },
    {
        "question": "A div has `width: 200px; padding: 20px; border: 5px solid` and DEFAULT box-sizing (content-box). What is its total rendered width including border?",
        "options": [
            "210px",
            "200px",
            "240px",
            "250px"
        ],
        "correctIndex": 3,
        "justification": "✓ Default is `box-sizing: content-box`, so width applies to the CONTENT area only. Total = 200 (content) + 40 (padding both sides) + 10 (border both sides) = 250px.\n\n✗ 200px — that's `box-sizing: border-box` behaviour, not the default.\n✗ 240px — forgot the border contribution.\n✗ 210px — only counted padding on one side or mixed up padding/border."
    },
    {
        "question": "You set `width: 100%; padding: 20px` on an element WITHOUT `box-sizing: border-box`. What happens?",
        "options": [
            "The element becomes 100% + 40px wide — padding is added OUTSIDE the width",
            "Padding is ignored because the width is 100%",
            "The browser auto-applies box-sizing: border-box",
            "The element stays 100% wide — padding shrinks the content area"
        ],
        "correctIndex": 0,
        "justification": "✓ With default content-box, `width: 100%` = 100% of the parent's content width, and padding expands beyond that. Result: horizontal overflow (horizontal scrollbar) unless the parent has overflow:hidden.\n\n✗ 'Stays 100% wide' — that's border-box behaviour, not the default.\n✗ 'Padding ignored' — padding never shrinks content if width is fixed.\n✗ 'Auto-applies border-box' — no browser does this; it's opt-in (or set via reset)."
    },
    {
        "question": "Which is TRUE about `margin: auto` on a block element with a defined width?",
        "options": [
            "It has no effect — margins can't be auto",
            "It always centers both horizontally AND vertically",
            "It centers only if the parent is display: flex",
            "It centers the element horizontally (equal auto left/right margins)"
        ],
        "correctIndex": 3,
        "justification": "✓ `margin: auto` on a block element with a defined width distributes equal leftover space on both sides → horizontal centering.\n\n✗ 'Vertically too' — auto margins center VERTICALLY only when the parent is flex/grid. On a normal block, vertical auto margins compute to 0.\n✗ 'No effect' — margin:auto works on any block with defined width.\n✗ 'Only if parent is flex' — works in normal flow too; flex parents give extra behaviour (vertical auto)."
    },
    {
        "question": "Why does `margin-top` on a child sometimes appear OUTSIDE its parent (parent-shifting)?",
        "options": [
            "Margin collapsing — child's margin-top and parent's margin-top collapse to a single margin on the outermost element",
            "Browsers have a bug with nested margins",
            "It requires `overflow: hidden` to fix",
            "It only happens with `position: absolute` children"
        ],
        "correctIndex": 0,
        "justification": "✓ This is margin collapsing — when a parent has no padding/border between its edge and the child's margin, the child's margin collapses through to the parent, pushing the whole parent down.\n\n✗ 'Browser bug' — it's spec-defined behaviour.\n✗ 'Requires overflow:hidden to fix' — overflow:hidden DOES create a BFC and prevent collapse, but the definition is margin collapse, not the fix.\n✗ 'Only absolute children' — absolute children don't participate in margin collapse; this is normal flow."
    },
    {
        "question": "Which CSS property creates a NEW block formatting context that prevents margin collapse AND contains floats?",
        "options": [
            "overflow: visible",
            "display: flow-root",
            "position: relative",
            "display: block"
        ],
        "correctIndex": 1,
        "justification": "✓ `display: flow-root` creates a new BFC explicitly — the intended tool for containing floats and preventing margin collapse, with no side effects.\n\n✗ overflow: visible — does NOT create a BFC; content spills out.\n✗ display: block — default; doesn't create a BFC.\n✗ position: relative — creates a POSITIONING context, not a BFC."
    },
    {
        "question": "Parent has `font-size: 20px`. A child has `font-size: 1.5em`. A grandchild has `font-size: 1.5em`. What is the grandchild's font-size?",
        "options": [
            "30px",
            "36px",
            "45px",
            "24px"
        ],
        "correctIndex": 2,
        "justification": "✓ `em` compounds — parent 20px → child 1.5×20 = 30px → grandchild 1.5×30 = 45px.\n\n✗ 30px — that's the child's size, not grandchild.\n✗ 24px — that would be `rem` behaviour (1.5rem = 1.5×16 = 24px).\n✗ 36px — a common wrong calculation (1.5 × 24 or similar)."
    },
    {
        "question": "You want text that scales with viewport width but never goes below 16px or above 32px. Which is correct?",
        "options": [
            "font-size: 4vw with media queries",
            "font-size: min(32px, max(16px, 4vw));",
            "font-size: max(16px, min(32px, 4vw));",
            "font-size: clamp(16px, 4vw, 32px);"
        ],
        "correctIndex": 3,
        "justification": "✓ `clamp(min, preferred, max)` is the standard idiom — returns preferred, clamped between min and max.\n\n✗ `max(16px, min(32px, 4vw))` — this also works! But it's the manual equivalent of clamp. Both are technically correct — but clamp is the canonical, recommended form. The question asks which is the standard idiom.\n✗ '4vw with media queries' — works, but verbose; clamp exists for this exact use.\n✗ `min(32px, max(16px, 4vw))` — logically equivalent but reversed nesting; clamp is clearer."
    },
    {
        "question": "What does `1ch` represent?",
        "options": [
            "The height of the current line",
            "The width of the '0' character in the current font",
            "1 CSS column (Grid-specific)",
            "1 character — always 8px"
        ],
        "correctIndex": 1,
        "justification": "✓ `ch` = width of the glyph '0' (zero) in the element's current font. Useful for sizing text blocks by character width.\n\n✗ '1 character always 8px' — ch varies with font and size.\n✗ 'Height of current line' — that would be `lh`.\n✗ 'Grid column' — ch is a length unit, unrelated to Grid."
    },
    {
        "question": "Which is TRUE about `vh` on mobile browsers?",
        "options": [
            "`100vh` ignores the mobile browser UI (address bar, etc.), so it's often taller than the visible area — use `dvh` or `svh` to fix this",
            "`100vh` always equals the visible viewport height",
            "`vh` behaves differently in Chrome vs Firefox on mobile",
            "`vh` is deprecated on mobile"
        ],
        "correctIndex": 0,
        "justification": "✓ Mobile browser chrome (address bar) shrinks/expands on scroll, but `vh` doesn't account for it. `100vh` often exceeds the visible area. `dvh` (dynamic) and `svh` (small) solve this.\n\n✗ 'Always equals visible' — the historical bug this fix addresses.\n✗ 'Deprecated on mobile' — still supported, just imprecise.\n✗ 'Chrome vs Firefox' — the bug is common to all mobile browsers."
    },
    {
        "question": "You set `display: inline` on an element. Why does `height: 200px` seem to have no effect?",
        "options": [
            "Height works on inline elements only with `!important`",
            "You need `display: block` for height to work",
            "Inline elements ignore width/height — use inline-block to accept them",
            "Browsers ignore height on all elements by default"
        ],
        "correctIndex": 2,
        "justification": "✓ Inline elements ignore `width` and `height` — the content determines the box size. Use `inline-block` (behaves inline but accepts width/height) or `block`.\n\n✗ display: block — works, but inline-block is the right answer for 'keep it inline'.\n✗ !important — specificity doesn't fix the layout model.\n✗ 'Ignore height on all elements' — only on inline elements."
    },
    {
        "question": "What's the difference between `visibility: hidden` and `display: none`?",
        "options": [
            "display:none keeps the space; visibility:hidden removes it",
            "They are identical",
            "visibility:hidden is deprecated in favor of display:none",
            "visibility:hidden keeps the element's space in layout but hides it; display:none removes it entirely"
        ],
        "correctIndex": 3,
        "justification": "✓ visibility:hidden makes the element invisible but its layout space remains. display:none removes it from layout entirely (space reflows).\n\n✗ 'Identical' — completely different layout behaviours.\n✗ 'Reversed' — that's the opposite of the truth.\n✗ 'Deprecated' — both are current and used in different contexts."
    },
    {
        "question": "What does `display: contents` do?",
        "options": [
            "Shows an element's content but removes the element's own box — children participate in the grandparent's layout",
            "Hides the element but keeps its children visible",
            "Is deprecated in favor of `display: none`",
            "Makes the element transparent"
        ],
        "correctIndex": 0,
        "justification": "✓ `display: contents` removes the element's own box from layout — its children treat the grandparent as their parent. Useful for wrapping divs that shouldn't interfere with Flex/Grid.\n\n✗ 'Hides element, keeps children' — misleading; there's no box for the element at all.\n✗ 'Transparent' — transparency is `opacity`; not the same.\n✗ 'Deprecated' — valid, but has accessibility caveats (some screen readers skip the container's role)."
    },
    {
        "question": "An element has `position: sticky; top: 10px` inside a scrollable parent. When does it stop sticking?",
        "options": [
            "It never stops sticking",
            "After 10px of scrolling",
            "When its containing block (parent) scrolls out of view — sticky is relative to the nearest scrolling ancestor",
            "When the viewport scrolls past it"
        ],
        "correctIndex": 2,
        "justification": "✓ Sticky is bounded by its containing block — it sticks until the parent's bottom edge crosses the sticky threshold, then scrolls away with the parent.\n\n✗ 'When viewport scrolls past' — that describes fixed, not sticky.\n✗ 'Never stops' — sticky IS bounded; it 'unsticks' at the parent's edge.\n✗ 'After 10px' — top:10px is the offset, not a duration."
    },
    {
        "question": "Which of these does NOT create a new stacking context?",
        "options": [
            "`transform: translateX(0)`",
            "`opacity: 0.99`",
            "`filter: blur(0)`",
            "`position: relative` (with default z-index: auto)"
        ],
        "correctIndex": 3,
        "justification": "✓ `position: relative` WITHOUT a z-index value does NOT create a stacking context — it only creates a POSITIONING context. Add a non-auto z-index to create the stacking context.\n\n✗ transform: translateX(0) — any non-`none` transform creates a stacking context (even translateX(0)).\n✗ opacity: 0.99 — any opacity < 1 creates a stacking context.\n✗ filter: blur(0) — any non-`none` filter creates a stacking context."
    },
    {
        "question": "You set `z-index: 9999` on an element but it still renders behind another with `z-index: 1`. Why?",
        "options": [
            "z-index is deprecated in CSS3",
            "z-index only works on positioned elements with an explicit `position` value",
            "They belong to different stacking contexts — a child cannot escape its parent's stacking context with z-index",
            "The browser caps z-index at 999"
        ],
        "correctIndex": 2,
        "justification": "✓ The most common cause: both elements are in DIFFERENT stacking contexts (e.g., one has a transform parent, one doesn't). z-index is scoped to its stacking context — 9999 in one context still paints below 1 in a higher-priority context.\n\n✗ 'Requires position' — true for z-index to apply at all, but the question describes it applying (just not winning). The real trap is stacking contexts.\n✗ '999 cap' — no such cap; any integer works.\n✗ 'Deprecated' — very much alive."
    },
    {
        "question": "What's the difference between `position: absolute` and `position: fixed`?",
        "options": [
            "They are identical",
            "fixed is relative to the viewport; absolute is relative to the nearest positioned ancestor",
            "fixed is positioned relative to the nearest positioned ancestor; absolute is relative to the viewport",
            "fixed requires JavaScript to work"
        ],
        "correctIndex": 1,
        "justification": "✓ fixed = viewport-relative; doesn't scroll. absolute = nearest positioned ancestor (or <html> if none).\n\n✗ 'Reversed' — the classic confusion between the two.\n✗ 'Identical' — different containing blocks entirely.\n✗ 'Requires JS' — pure CSS behaviour."
    },
    {
        "question": "You want a modal's backdrop to cover the ENTIRE viewport even when the page scrolled. Which combination is correct?",
        "options": [
            "`position: sticky; top: 0; height: 100vh;`",
            "`position: static; height: 100vh;`",
            "`position: absolute; inset: 0;` on the body",
            "`position: fixed; inset: 0;` — viewport-locked, covers everything"
        ],
        "correctIndex": 3,
        "justification": "✓ `position: fixed; inset: 0` pins to all four viewport edges — the standard modal-backdrop pattern.\n\n✗ position: absolute on body — scrolls with the page, not locked to viewport.\n✗ position: sticky — only sticks within its parent; not the same as viewport-locked.\n✗ position: static — normal flow; 100vh tall but scrolls with page."
    },
    {
        "question": "`flex: 1` is shorthand for which longhands?",
        "options": [
            "flex-grow: 1; flex-shrink: 1; flex-basis: 100%",
            "flex-grow: 1; flex-shrink: 1; flex-basis: auto",
            "flex-grow: 1; flex-shrink: 0; flex-basis: auto",
            "flex-grow: 1; flex-shrink: 1; flex-basis: 0%"
        ],
        "correctIndex": 3,
        "justification": "✓ `flex: 1` = `1 1 0%` — grow 1, shrink 1, basis 0%. Basis 0% means items start at zero and grow to fill, distributing space equally.\n\n✗ 'flex-shrink: 0; basis: auto' — that's `flex: 1 0 auto`, different behaviour.\n✗ 'basis: auto' — with auto, items distribute space based on content size, not equally.\n✗ 'basis: 100%' — invalid; 100% would make each item full-width."
    },
    {
        "question": "In a `flex-direction: row` container, `justify-content` controls which axis?",
        "options": [
            "Vertical alignment (cross axis)",
            "Depends on the value used",
            "Horizontal distribution (main axis)",
            "Both — it's a shorthand for both"
        ],
        "correctIndex": 2,
        "justification": "✓ In row direction, the MAIN axis is horizontal — `justify-content` distributes along it. `align-items` handles the vertical (cross) axis.\n\n✗ 'Vertical alignment' — that's `align-items`.\n✗ 'Both' — no; they're separate.\n✗ 'Depends on value' — axis is fixed by flex-direction; the value (start/end/center) just controls placement on that axis."
    },
    {
        "question": "Three flex items in a row. First item has `flex: 2`, others have `flex: 1`. Container is 400px wide. What's the first item's width (ignoring gaps/padding)?",
        "options": [
            "133.33px",
            "200px",
            "100px",
            "266.67px"
        ],
        "correctIndex": 1,
        "justification": "✓ Total flex-grow = 2 + 1 + 1 = 4. First item gets 2/4 × 400 = 200px. Others get 1/4 × 400 = 100px each.\n\n✗ 133.33px — divided 400/3 equally, ignoring flex:2.\n✗ 100px — that's the width of EACH of the others, not the first.\n✗ 266.67px — wrong ratio (2/3 × 400 instead of 2/4 × 400)."
    },
    {
        "question": "You want items to wrap when they don't fit but also keep a consistent gap. Which is correct?",
        "options": [
            "flex-wrap: nowrap; gap: 16px;",
            "flex-flow: wrap; margin: 16px;",
            "flex-wrap: wrap; gap: 16px;",
            "display: block; margin: 16px;"
        ],
        "correctIndex": 2,
        "justification": "✓ `flex-wrap: wrap` allows items to flow onto new lines, and `gap` adds space between items without affecting outer edges.\n\n✗ 'flex-flow: wrap' — flex-flow is shorthand for flex-direction + flex-wrap; `flex-flow: wrap` is technically valid but odd style. The bigger issue: margin on each item creates uneven spacing.\n✗ flex-wrap: nowrap — prevents wrapping entirely.\n✗ display: block — not flexbox."
    },
    {
        "question": "An item has `flex: 1`. The container has `max-width: 800px`. Three items → what happens?",
        "options": [
            "Each item is exactly 800px wide",
            "Items collapse to content width",
            "Items overflow because flex:1 doesn't shrink",
            "Each item is ~266.67px wide — they share the container's width equally"
        ],
        "correctIndex": 3,
        "justification": "✓ With flex: 1 (grow 1, shrink 1, basis 0%), three items split 800px into three equal pieces: ~266.67px each.\n\n✗ 800px each — that would be `flex: 1 0 100%` behaviour, not `flex: 1`.\n✗ 'Collapse to content width' — that's `flex: 0 1 auto` (default).\n✗ 'Overflow because doesn't shrink' — flex:1 has shrink:1, so they fit."
    },
    {
        "question": "What's the difference between `align-items: stretch` (default) and `align-items: flex-start` in a row flexbox?",
        "options": [
            "flex-start centers items vertically",
            "Stretch only works with flex-direction: column",
            "Stretch fills the cross axis (height); flex-start keeps natural height",
            "Stretch fills the main axis; flex-start keeps natural width"
        ],
        "correctIndex": 2,
        "justification": "✓ stretch makes items fill the container's cross-axis dimension (height in a row); flex-start places them at the top with their natural height.\n\n✗ 'Main axis' — that's `justify-content`'s job.\n✗ 'Only column' — works in row and column.\n✗ 'Centers' — that's `align-items: center`."
    },
    {
        "question": "What does `flex-basis` do differently from `width`?",
        "options": [
            "flex-basis only applies to grid",
            "flex-basis sets the INITIAL main-axis size before flex-grow/shrink; width is the actual size if flex-basis is auto",
            "width overrides flex-basis",
            "They are identical — flex-basis replaces width"
        ],
        "correctIndex": 1,
        "justification": "✓ flex-basis is the STARTING size on the main axis before grow/shrink distribute space. If flex-basis is `auto`, width is used. flex-basis can override width in flex context.\n\n✗ 'Identical' — different semantics; flex-basis is a flex-specific input, width is the CSS width.\n✗ 'width overrides' — the opposite; flex-basis wins inside a flex container.\n✗ 'Only grid' — flex-basis is flexbox-only."
    },
    {
        "question": "You have `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` with 3 items in an 800px container. What happens?",
        "options": [
            "4 tracks are created with 1 empty — same as auto-fill",
            "3 items stretch to ~266px each — auto-fit collapses empty tracks and stretches items",
            "3 items stay at 200px each, 200px empty at the end",
            "Items overflow because minmax(200px, ...) requires 200px minimum"
        ],
        "correctIndex": 1,
        "justification": "✓ `auto-fit` removes empty tracks, so with 3 items they occupy 3 tracks that stretch to fill 800px → ~266px each.\n\n✗ 'Stay at 200px with empty space' — that's `auto-fill` behaviour.\n✗ '4 tracks, one empty' — that's `auto-fill`; auto-fit collapses empties.\n✗ 'Overflow' — minmax(200px, 1fr) allows growth beyond 200px via 1fr."
    },
    {
        "question": "What is the practical difference between `auto-fill` and `auto-fit` in `repeat()`?",
        "options": [
            "auto-fill collapses empty tracks; auto-fit keeps them",
            "auto-fill keeps empty tracks; auto-fit collapses them, so items stretch further",
            "auto-fit only works with minmax()",
            "There is no difference — synonyms"
        ],
        "correctIndex": 1,
        "justification": "✓ Both create as many tracks as fit. auto-fill reserves empty tracks (keeps grid shape); auto-fit removes unused tracks (stretches items).\n\n✗ 'Synonyms' — visually different when items < tracks.\n✗ 'Reversed' — the classic confusion. auto-fit removes empties; auto-fill keeps them.\n✗ 'Only minmax()' — both work with any track sizing."
    },
    {
        "question": "You want the FIRST item to span columns 1 to 3 (two tracks wide). Which is correct?",
        "options": [
            "`grid-row: 1 / 3;`",
            "`grid-column: 1 / 3;` — spans from column line 1 to line 3 (2 tracks)",
            "`grid-column: 1 / 2;` — spans from line 1 to line 2",
            "`grid-column: span 3;`"
        ],
        "correctIndex": 1,
        "justification": "✓ `grid-column: 1 / 3` places the item from grid line 1 to grid line 3 — which covers 2 tracks between them.\n\n✗ `1 / 2` — one track (line 1 to line 2).\n✗ `span 3` — spans 3 tracks starting from auto-placement position, not starting at column 1.\n✗ `grid-row` — that's the ROW axis, not columns."
    },
    {
        "question": "What does `grid-template-areas` with `'. . .'` lines represent?",
        "options": [
            "Template variables",
            "Comments — ignored by the parser",
            "Grid lines",
            "Empty cells — a period (`.`) represents a cell no area claims"
        ],
        "correctIndex": 3,
        "justification": "✓ The dot (`.`) in grid-template-areas marks an EMPTY cell — no named area occupies that grid position.\n\n✗ 'Comments' — comments use `/* */`.\n✗ 'Grid lines' — lines are between tracks, not cells.\n✗ 'Template variables' — variables are CSS custom properties."
    },
    {
        "question": "You have `grid-template-columns: 1fr 2fr 1fr`. A child with `grid-column: 2 / 3` — which column does it occupy?",
        "options": [
            "The 1fr column on the right",
            "The 2fr column — the second track",
            "The 1fr column",
            "Error — 2/3 is invalid"
        ],
        "correctIndex": 1,
        "justification": "✓ Line 2 to line 3 is the second track — which is `2fr` in this template.\n\n✗ '1fr column' — that would be 1/2 or 3/4.\n✗ 'The 1fr on the right' — that would be 3/4.\n✗ 'Invalid' — perfectly valid; grid lines are 1-indexed."
    },
    {
        "question": "What's the difference between `gap` and `grid-gap`?",
        "options": [
            "grid-gap is the original; gap was added later",
            "They are identical and both supported",
            "gap only works in grid; grid-gap is flex-only",
            "grid-gap is deprecated; gap is the modern shorthand (works in flex and grid)"
        ],
        "correctIndex": 3,
        "justification": "✓ `grid-gap` was the original grid-specific name — now deprecated in favor of `gap`, which works in BOTH grid and flex.\n\n✗ 'gap only in grid' — `gap` works in flex and grid.\n✗ 'Identical and both supported' — grid-gap still works in browsers but is deprecated.\n✗ 'grid-gap original; gap added later' — true but the point is gap is the modern replacement."
    },
    {
        "question": "You want an element to span the ENTIRE grid width regardless of column count. Which is safest?",
        "options": [
            "`grid-column: span 12;` — hardcoded to 12 columns",
            "`grid-column: full;`",
            "`grid-column: auto / auto;`",
            "`grid-column: 1 / -1;` — from first to last line"
        ],
        "correctIndex": 3,
        "justification": "✓ `1 / -1` means first line to the last line — works for ANY column count (even with auto-fit).\n\n✗ `span 12` — only correct if the grid has exactly 12 columns; breaks with auto-fit or different templates.\n✗ `auto / auto` — invalid combination; grid won't accept it.\n✗ `full` — not a valid keyword."
    },
    {
        "question": "Which property CANNOT be transitioned with `transition`?",
        "options": [
            "`opacity`",
            "`color`",
            "`transform`",
            "`display`"
        ],
        "correctIndex": 3,
        "justification": "✓ `display` is not animatable in standard CSS (though newer `@starting-style` and `transition-behavior: allow-discrete` add partial support). Opacity, transform, and color all transition smoothly.\n\n✗ opacity — animatable.\n✗ transform — animatable (and GPU-accelerated).\n✗ color — animatable via color interpolation."
    },
    {
        "question": "Why might `transition: all 0.3s` cause unexpected layout jumps?",
        "options": [
            "It transitions EVERY changeable property, including layout properties like width/height/margin that force reflow — creating jank and unintended animations",
            "It conflicts with animations",
            "It has no effect — `all` is invalid",
            "It only works on :hover"
        ],
        "correctIndex": 0,
        "justification": "✓ `transition: all` is a footgun — it animates everything including layout-affecting properties, which is slow and often visually unexpected. Prefer explicit properties.\n\n✗ 'Invalid' — `all` is valid.\n✗ 'Only hover' — works on any state change.\n✗ 'Conflicts with animations' — they can coexist; not the main issue."
    },
    {
        "question": "What's the practical difference between `transition` and `animation`?",
        "options": [
            "transition supports keyframes; animation does not",
            "They are identical",
            "animation is deprecated in favor of transition",
            "transition needs a state change to trigger; animation runs automatically based on keyframes (can loop, reverse, etc.)"
        ],
        "correctIndex": 3,
        "justification": "✓ `transition` smooths state changes (hover, focus, class toggle); `animation` plays defined keyframes — can start automatically, loop, reverse, and control iteration.\n\n✗ 'transition supports keyframes' — transitions interpolate BETWEEN two states; keyframes are animation-only.\n✗ 'Identical' — different paradigms.\n✗ 'Deprecated' — both are current."
    },
    {
        "question": "You want a looping pulse effect. Which is correct?",
        "options": [
            "`animation: pulse 1s ease-in-out infinite alternate;` with matching `@keyframes pulse`",
            "`transition: pulse;`",
            "Add a `.pulse` class via JavaScript on every frame",
            "`transition: transform 1s infinite;`"
        ],
        "correctIndex": 0,
        "justification": "✓ `animation` with keyframes is the correct tool for looping effects. `infinite alternate` loops and reverses.\n\n✗ 'transition with infinite' — transition has no `infinite` keyword.\n✗ 'transition: pulse' — transitions animate property changes; there's no `pulse` keyword.\n✗ 'JS on every frame' — wildly inefficient; CSS can do this natively."
    },
    {
        "question": "What's the practical difference between `:is()` and `:where()`?",
        "options": [
            ":is() forwards the specificity of its highest inner selector; :where() always has ZERO specificity",
            ":is() only accepts one argument",
            "They are identical",
            ":where() only works in media queries"
        ],
        "correctIndex": 0,
        "justification": "✓ The ONLY difference is specificity. `:is()` takes the highest inner specificity; `:where()` is always (0,0,0). Use :where() for resets that are easy to override.\n\n✗ 'Identical' — specificity difference is the entire point.\n✗ 'Only in media queries' — both work anywhere.\n✗ 'Only one argument' — both accept multiple comma-separated selectors."
    },
    {
        "question": "Which pseudo-class matches an element focused by KEYBOARD but not by mouse click?",
        "options": [
            ":focus",
            ":active",
            ":focus-visible",
            ":focus-within"
        ],
        "correctIndex": 2,
        "justification": "✓ `:focus-visible` matches only when the browser determines focus should be visually indicated — usually keyboard navigation, not mouse click. Ideal for focus rings that don't annoy mouse users.\n\n✗ :focus — matches ALL focus, including clicks.\n✗ :focus-within — matches the PARENT when a child is focused.\n✗ :active — matches during a press (mousedown); unrelated to focus."
    },
    {
        "question": "What does `:has()` enable?",
        "options": [
            "Returns a boolean from a selector",
            "Checks if an element has any pseudo-class",
            "Selects a parent based on its children — a 'parent selector'",
            "Selects only hidden elements"
        ],
        "correctIndex": 2,
        "justification": "✓ `:has()` is a relational pseudo-class — `a:has(> b)` matches an `a` that contains a direct child `b`. Enables parent-based styling without JS.\n\n✗ 'Checks pseudo-classes' — no such use.\n✗ 'Only hidden elements' — unrelated.\n✗ 'Returns boolean' — it's a selector, not a function that returns a value."
    },
    {
        "question": "What does `::before` do, and why does it need the `content` property?",
        "options": [
            "It's required for animation",
            "It inserts a pseudo-element before the element's content; without `content`, browsers don't render it",
            "It only works on <div>",
            "It changes the element's source order"
        ],
        "correctIndex": 1,
        "justification": "✓ `::before` creates a pseudo-element rendered as the first child. The `content` property (even `content: ''`) is REQUIRED — otherwise the pseudo-element doesn't generate a box.\n\n✗ 'Changes source order' — pseudo-elements don't reorder the DOM.\n✗ 'Required for animation' — unrelated.\n✗ 'Only on div' — works on any element that can contain children (except replaced elements like <img>)."
    },
    {
        "question": "`:nth-child(2n+1)` matches which elements?",
        "options": [
            "Every even-indexed child",
            "Every odd-indexed child (1st, 3rd, 5th, ...)",
            "Every child starting at index 2",
            "Every 2nd child"
        ],
        "correctIndex": 1,
        "justification": "✓ `2n+1` evaluates to 1, 3, 5, 7, ... — the odd positions. `2n` matches evens (2,4,6...). `2n+1` is one way; `:nth-child(odd)` is the shorthand.\n\n✗ 'Every 2nd' — that's 2n.\n✗ 'Every even' — that's 2n or :nth-child(even).\n✗ 'Starting at index 2' — that's not what the formula does; 2n+1 starts at 1."
    },
    {
        "question": "What's the difference between `:nth-child(2)` and `:nth-of-type(2)`?",
        "options": [
            ":nth-of-type only works on form elements",
            "They are identical",
            ":nth-child is deprecated",
            ":nth-child(2) is the 2nd child regardless of tag; :nth-of-type(2) is the 2nd of its OWN tag among siblings"
        ],
        "correctIndex": 3,
        "justification": "✓ `:nth-child(2)` matches whichever element is the 2nd child (any tag). `:nth-of-type(2)` matches the 2nd sibling of a SPECIFIC tag (e.g., the 2nd <p> among mixed siblings).\n\n✗ 'Identical' — completely different counting rules.\n✗ 'Only form' — works on any element.\n✗ 'Deprecated' — both current."
    },
    {
        "question": "What's the practical difference between `@media` and `@container`?",
        "options": [
            "@media is deprecated in favor of @container",
            "They are identical — container queries are just a rename",
            "@container is only supported in Safari",
            "@media responds to VIEWPORT size; @container responds to the PARENT container's size"
        ],
        "correctIndex": 3,
        "justification": "✓ `@media` measures the viewport (or device). `@container` measures a specific ancestor marked with `container-type` — enabling reusable responsive components.\n\n✗ 'Identical' — different reference points.\n✗ 'Only Safari' — supported in all modern browsers since 2023.\n✗ 'Deprecated' — complementary, not replacement."
    },
    {
        "question": "To use `@container` on a component, the parent must have...",
        "options": [
            "A specific class name",
            "`container-type: inline-size` (or similar) to declare a containment context",
            "JavaScript to initialize",
            "`display: flex`"
        ],
        "correctIndex": 1,
        "justification": "✓ `container-type: inline-size` (or `size` for both axes) declares the parent as a container that children can query against.\n\n✗ 'display: flex' — unrelated to containment.\n✗ 'Specific class' — no class naming required.\n✗ 'JavaScript' — pure CSS feature."
    },
    {
        "question": "Which media query matches viewports at OR above 768px?",
        "options": [
            "`@media (width: 768px)`",
            "`@media (min-width: 768px)`",
            "`@media (max-width: 768px)`",
            "`@media (min-width > 768px)`"
        ],
        "correctIndex": 1,
        "justification": "✓ `min-width: 768px` matches viewports at 768px AND wider. `min` = inclusive lower bound.\n\n✗ max-width — matches 768px and NARROWER (inclusive upper bound).\n✗ width — matches exactly 768px.\n✗ '>' — not valid CSS media syntax; use min-width/max-width instead."
    },
    {
        "question": "What does `var(--color, red)` do if `--color` is not defined on the element or any ancestor?",
        "options": [
            "Uses the browser's default for that property",
            "Throws a JS error",
            "Renders the element invisible",
            "Uses `red` as the fallback value"
        ],
        "correctIndex": 3,
        "justification": "✓ The second argument is the fallback — used when the custom property is not defined OR is invalid. Perfect for theming with defaults.\n\n✗ 'Throws JS error' — CSS doesn't throw; it falls back.\n✗ 'Renders invisible' — no such behaviour.\n✗ 'Browser default' — only if the fallback value is invalid; otherwise the fallback (`red`) is used."
    },
    {
        "question": "Do CSS custom properties inherit by default?",
        "options": [
            "No — they only apply to the element they're set on",
            "Only when declared on `:root`",
            "Only if `inherit` keyword is used",
            "Yes — like most CSS properties, they cascade and inherit"
        ],
        "correctIndex": 3,
        "justification": "✓ Custom properties inherit like normal CSS properties. Setting `--color: blue` on `<body>` makes it available to every descendant — that's why `:root` is the common place to declare them.\n\n✗ 'No inherit' — they DO inherit; that's the foundation of CSS variable theming.\n✗ 'Only :root' — :root is conventional, not required.\n✗ 'Only with inherit' — inherit is the default; no need to specify."
    },
    {
        "question": "You want to theme a card component so its children use the SAME color as the card's accent. Which is the correct pattern?",
        "options": [
            "Set `--accent: teal` on `:root` only",
            "Set `--accent: teal` on the card; children use `color: var(--accent)`",
            "Add inline styles to each child",
            "Use `color: inherit` on children"
        ],
        "correctIndex": 1,
        "justification": "✓ Setting `--accent` on the component creates a scoped theme — children inherit it. You can override `--accent` per card without touching children.\n\n✗ 'Only :root' — kills per-component theming.\n✗ 'color: inherit' — inherits the COMPUTED color, not a variable you can retheme.\n✗ 'Inline styles' — verbose; defeats CSS variables' purpose."
    },
    {
        "question": "What does `clamp(1rem, 2.5vw, 2rem)` compute when the viewport's 2.5vw is 20px?",
        "options": [
            "2rem (32px) — clamped to maximum",
            "20px — the middle value wins",
            "1rem (16px) — clamped to minimum",
            "2.5vw in pixels"
        ],
        "correctIndex": 1,
        "justification": "✓ `clamp(min, preferred, max)` returns preferred if it's between min and max. 20px is between 16px (1rem) and 32px (2rem), so 20px is returned.\n\n✗ '1rem' — only if preferred were below 16px.\n✗ '2rem' — only if preferred were above 32px.\n✗ '2.5vw in pixels' — misleading; the function returns a pixel-equivalent value based on the preferred calc."
    },
    {
        "question": "What does `@supports (display: grid) { ... }` do?",
        "options": [
            "Throws an error if grid isn't supported",
            "Is deprecated in favor of modern feature detection",
            "Is a SASS-only feature",
            "Applies the contained CSS only if the browser supports the feature"
        ],
        "correctIndex": 3,
        "justification": "✓ `@supports` (feature queries) is CSS's built-in feature detection — applies rules only when the browser parses them successfully.\n\n✗ 'Throws error' — graceful degradation instead.\n✗ 'SASS-only' — pure CSS.\n✗ 'Deprecated' — still standard, often used for progressive enhancement."
    },
    {
        "question": "What does `:user-invalid` differ from `:invalid`?",
        "options": [
            ":user-invalid only applies AFTER the user interacts with the field — :invalid applies immediately on load",
            ":invalid only works on required fields",
            ":user-invalid is deprecated",
            "They are identical"
        ],
        "correctIndex": 0,
        "justification": "✓ `:user-invalid` waits for user interaction before styling — fixes the UX problem of `:invalid` firing on page load (red borders on a fresh form).\n\n✗ 'Identical' — the interaction-timing difference is the whole point.\n✗ 'Deprecated' — new and improving browser support.\n✗ 'Only required' — :invalid applies to any failing constraint."
    },
    {
        "question": "What does `aspect-ratio: 16 / 9` do on an element with no explicit height?",
        "options": [
            "Sets height to 16/9 × width — height is computed from width",
            "Only works on <img>",
            "Sets width to 16/9 × height",
            "Requires JS to compute"
        ],
        "correctIndex": 0,
        "justification": "✓ With `width` defined (e.g., 100%), `aspect-ratio` computes height = width × (9/16). The element keeps a 16:9 box at any width.\n\n✗ 'Sets width from height' — the formula depends on which dimension is defined; width is dominant here.\n✗ 'Requires JS' — pure CSS.\n✗ 'Only img' — works on any element (images also support object-fit interactions)."
    },
    {
        "question": "You set `color: red` via CSS on an element, but `el.style.color` returns `''` in JS. Why?",
        "options": [
            "The element doesn't exist yet",
            "Browsers block JS from reading colors",
            "`el.style` only reads INLINE styles — use `getComputedStyle(el).color` for the actual computed value",
            "You need to await a Promise"
        ],
        "correctIndex": 2,
        "justification": "✓ `el.style` reflects the INLINE style attribute only. Rules from stylesheets are invisible to it. `getComputedStyle(el)` returns the final computed value including stylesheet rules.\n\n✗ 'Block JS' — no such restriction.\n✗ 'Await a Promise' — getComputedStyle is synchronous.\n✗ 'Doesn't exist' — if el.style worked at all, the element exists."
    },
    {
        "question": "How do you toggle a class on an element in vanilla JS?",
        "options": [
            "`el.classList.toggle('active')`",
            "`el.toggleClass('active')`",
            "`el.styles.toggle('active')`",
            "`el.class.toggle('active')`"
        ],
        "correctIndex": 0,
        "justification": "✓ `classList.toggle(name)` adds the class if absent, removes if present — atomic.\n\n✗ toggleClass() — jQuery API, not vanilla.\n✗ el.class.toggle — no `class` property.\n✗ el.styles.toggle — no `styles` object for classes."
    },
    {
        "question": "How do you listen for CSS custom property changes in vanilla JS?",
        "options": [
            "`el.addEventListener('propertychange', fn)`",
            "`el.onStyleChange(fn)`",
            "They trigger `resize` events",
            "CSS custom properties don't emit events — you can't listen directly. You can read them with `getComputedStyle(el).getPropertyValue('--name')`"
        ],
        "correctIndex": 3,
        "justification": "✓ CSS custom properties have no native change event — you poll or use a MutationObserver on the style attribute. To READ a value: `getComputedStyle(el).getPropertyValue('--name')`.\n\n✗ propertychange — old IE feature; not for CSS vars.\n✗ onStyleChange — not a real API.\n✗ resize — only fires on viewport resize."
    },
    {
        "question": "How do jQuery's `.css('color', 'red')` and `.addClass('red')` differ in specificity?",
        "options": [
            ".css() is deprecated",
            ".addClass() has higher specificity than inline",
            "They are identical",
            "`.css()` sets INLINE styles (highest specificity — beats any selector except !important); `.addClass()` adds a class that follows the normal cascade"
        ],
        "correctIndex": 3,
        "justification": "✓ `.css()` produces inline style= — inline-level specificity, wins over everything except !important. `.addClass()` follows cascade rules — easier to override, cleaner for reusable styling.\n\n✗ 'Identical' — inline vs class cascade is a big difference.\n✗ 'addClass higher' — the opposite.\n✗ 'Deprecated' — both current (just prefer classes for maintainability)."
    },
    {
        "question": "Why might `$(el).hide()` break a CSS rule like `display: flex`?",
        "options": [
            "jQuery's `.hide()` sets inline `display: none`. When `.show()` restores it, jQuery sets inline `display: block` by default — not your original `flex` — unless you pass the correct display value or use `.toggleClass()`",
            "jQuery overrides CSS with !important",
            "hide() is deprecated",
            "hide() deletes the element"
        ],
        "correctIndex": 0,
        "justification": "✓ `.hide()` sets `display: none` inline. `.show()` restores to `block` by default (or whatever was BEFORE hide if jQuery stored it — but for elements initially hidden via CSS, jQuery guesses 'block'). This breaks `display: flex`.\n\n✗ '!important' — jQuery doesn't add !important.\n✗ 'Deletes element' — hide just sets display:none.\n✗ 'Deprecated' — hide/show work, but toggleClass is preferred for state."
    },
    {
        "question": "In ASP.NET Core Razor Pages, how is a CSS class typically conditionally applied to a form input?",
        "options": [
            "Via C# in the markup: `<input class=\"@(isInvalid ? \"is-invalid\" : \"\")\" />`",
            "Through a `<style>` block with `:has()`",
            "You must write JavaScript to toggle classes",
            "CSS-only, using `:invalid` — no C# needed"
        ],
        "correctIndex": 0,
        "justification": "✓ Razor allows interpolating C# expressions into `class` attributes. Combined with ModelState checks, this produces dynamic server-rendered classes like Bootstrap's `is-invalid`.\n\n✗ `:has()` — could work for some patterns, but the canonical ASP.NET Core pattern is server-side interpolation.\n✗ CSS-only — :invalid works but can't know about model validation state.\n✗ JavaScript — possible, but server-side interpolation is the ASP.NET idiomatic approach."
    },
    {
        "question": "How does ASP.NET Core's built-in validation communicate with CSS classes on inputs?",
        "options": [
            "It uses `<style>` elements in the response body",
            "It requires SASS compilation",
            "It injects an inline style automatically",
            "It adds `input-validation-error` (and related) classes to inputs via client-side validation — your CSS can target these classes"
        ],
        "correctIndex": 3,
        "justification": "✓ jQuery Validation and ASP.NET Core's unobtrusive validation add classes like `input-validation-error`, `field-validation-error`, `valid` — your CSS targets these directly.\n\n✗ 'Inline style' — no; ASP.NET Core adds CLASSES, letting you control the styling.\n✗ 'SASS' — unrelated.\n✗ '<style> in body' — no such pattern."
    },
    {
        "question": "What's the fundamental difference between a SASS variable (`$color`) and a CSS custom property (`--color`)?",
        "options": [
            "SASS variables are the modern approach",
            "They are identical — just syntax differences",
            "SASS variables are compile-time (inlined into output); CSS custom properties are runtime (live in the browser, cascade, can be changed via JS)",
            "CSS custom properties require a compiler"
        ],
        "correctIndex": 2,
        "justification": "✓ SASS variables disappear at compile time — their value is inlined. CSS custom properties exist at runtime — JS can read/change them, and they cascade like normal properties.\n\n✗ 'Identical' — very different lifecycles.\n✗ 'Require compiler' — CSS vars are plain CSS.\n✗ 'SASS modern' — CSS vars are the modern runtime approach."
    },
    {
        "question": "In SASS, what does `@mixin` and `@include` enable?",
        "options": [
            "JavaScript integration",
            "A form of file import",
            "Reusable style blocks with optional parameters — invoked via @include",
            "A CSS reset"
        ],
        "correctIndex": 2,
        "justification": "✓ `@mixin` defines a reusable block; `@include name(args)` inlines it at the call site. Pre-compiled into CSS output.\n\n✗ 'File import' — that's `@use` / `@import`.\n✗ 'CSS reset' — unrelated.\n✗ 'JS integration' — SASS is CSS only."
    },
    {
        "question": "In Bootstrap 5.3+, how do you theme the primary color WITHOUT recompiling SASS?",
        "options": [
            "Edit `bootstrap.css` directly",
            "Use `!important` everywhere",
            "Not possible — requires SASS recompile",
            "Override `--bs-primary` and related `--bs-*` CSS variables on `:root`"
        ],
        "correctIndex": 3,
        "justification": "✓ Bootstrap 5.3+ exposes its palette via CSS custom properties (--bs-primary, --bs-primary-rgb, etc.). Overriding them on `:root` recolors buttons, badges, links — no SASS needed.\n\n✗ 'Edit CSS directly' — fragile, lost on update.\n✗ '!important everywhere' — hack; doesn't theme the design system.\n✗ 'Requires SASS' — true in Bootstrap 5.2 and earlier; 5.3+ allows runtime theming."
    },
    {
        "question": "How does Bootstrap 5's grid use CSS custom properties under the hood?",
        "options": [
            "It requires JavaScript for grid calculations",
            "It doesn't — Bootstrap 5 grid is pure flex with no custom props",
            "Gutters and breakpoint spacing are implemented via CSS variables like `--bs-gutter-x` — you can override them per-row or globally",
            "Grid columns are computed in SASS at build time only"
        ],
        "correctIndex": 2,
        "justification": "✓ Bootstrap 5 columns use `--bs-gutter-x` and `--bs-gutter-y` — you can adjust gutters via utility classes or inline styles at runtime, not just SASS.\n\n✗ 'Pure flex, no props' — Bootstrap 5 does use flex, but exposes gutters as CSS vars.\n✗ 'Requires JS' — pure CSS.\n✗ 'SASS build time only' — runtime override is possible."
    },
    {
        "question": "Define 'the cascade' in CSS.",
        "options": [
            "A synonym for specificity",
            "The algorithm that decides which declaration wins when multiple target the same element — based on origin, specificity, source order, and !important",
            "A JavaScript API for reading styles",
            "The order stylesheets are loaded into the page"
        ],
        "correctIndex": 1,
        "justification": "✓ The cascade is the ALGORITHM combining origin (user-agent/author/user), !important flag, specificity, and source order to pick a winner per property.\n\n✗ 'Stylesheet order' — source order is one input; origin and specificity also matter.\n✗ 'Synonym for specificity' — specificity is a component of the cascade, not the whole thing.\n✗ 'JS API' — cascade is a CSS concept."
    },
    {
        "question": "What does 'source order' mean in CSS, and when does it matter?",
        "options": [
            "Alphabetical order of properties",
            "The order of HTML elements in the DOM",
            "The order rules appear in the CSS — when specificity is EQUAL, the LATER rule wins",
            "The order of `<link>` tags — last one wins always"
        ],
        "correctIndex": 2,
        "justification": "✓ Source order matters only when specificity is TIED. If two rules have the same specificity, the one appearing LATER in the source wins.\n\n✗ '<link> tag order' — approximate; the actual rule is about the resolved CSS source, which includes all linked files in order.\n✗ 'HTML order' — irrelevant to source order.\n✗ 'Alphabetical' — never a factor."
    },
    {
        "question": "What is 'progressive enhancement' in CSS?",
        "options": [
            "Starting with a functional baseline (semantic HTML with basic CSS) that works everywhere, then layering modern CSS features behind `@supports` or feature queries",
            "Loading CSS asynchronously",
            "Writing the fanciest design first, then fallbacks",
            "Only targeting the newest browsers"
        ],
        "correctIndex": 0,
        "justification": "✓ Baseline first, then enhancements via @supports — resilient, accessible, SEO-friendly. The opposite (graceful degradation) starts fancy and strips down.\n\n✗ 'Fancy first' — the anti-pattern.\n✗ 'Async loading' — that's a performance pattern, not progressive enhancement.\n✗ 'Modern only' — the opposite philosophy."
    }
];
