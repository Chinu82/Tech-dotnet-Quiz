var quizData = [

    /* ============ SELECTORS ============ */
    {
        question: "What does the universal selector * target?",
        options: ["Only the body element.", "Every element in the document.", "Only elements with the class 'star'.", "Only direct children of body."],
        correctIndex: 1,
        justification: "The universal selector * matches every element. * { margin: 0 } is a common reset, though it can hurt performance on huge pages and removes useful default margins.",
        demoCode: `<style>\n* { outline: 1px dashed red; }\n</style>\n<div>Div</div>\n<p>Paragraph</p>\n<span>Span</span>`
    },
    {
        question: "Which selector targets <p> elements that are direct children of a <div>?",
        options: ["div p", "div > p", "div + p", "div ~ p"],
        correctIndex: 1,
        justification: "The child combinator > matches only direct children. The descendant combinator (space) 'div p' matches any <p> nested at any depth inside a div.",
        demoCode: `<style>\ndiv > p { color: red; }\n</style>\n<div>\n  <p>Direct child (red)</p>\n  <section><p>Nested deeper (not red)</p></section>\n</div>`
    },
    {
        question: "Which selector targets an element that immediately follows another?",
        options: ["+", "~", ">", "|"],
        correctIndex: 0,
        justification: "The adjacent sibling combinator + matches the element immediately after the first. The general sibling ~ matches any following sibling, not just the immediate one.",
        demoCode: `<style>\nh1 + p { color: green; font-weight: bold; }\n</style>\n<h1>Title</h1>\n<p>Right after heading (green)</p>\n<p>Not the immediate sibling</p>`
    },
    {
        question: "Which selector matches an <a> element whose href starts with 'https'?",
        options: ["a[href=https]", "a[href^=\"https\"]", "a[href$=\"https\"]", "a[href*=\"https\"]"],
        correctIndex: 1,
        justification: "^= means 'starts with'. $= means 'ends with'. *= means 'contains'. So a[href^=\"https\"] matches secure links.",
        demoCode: `<style>\na[href^="https"]::after { content: " (secure)"; color: green; }\n</style>\n<a href="https://example.com">Example</a><br>\n<a href="http://insecure.com">Insecure</a>`
    },
    {
        question: "What is the specificity of the selector #header .nav a:hover?",
        options: ["0,1,1,1", "0,1,2,1", "0,2,1,1", "0,1,2,2"],
        correctIndex: 1,
        justification: "Specificity is (inline, IDs, classes/pseudo-classes/attributes, elements). #header = 1 ID, .nav + :hover = 2 classes/pseudo, a = 1 element. Result: 0,1,2,1.",
        demoCode: `<style>\n#header .nav a:hover { color: red; }\n</style>\n<div id="header"><nav class="nav"><a href="#">Hover me</a></nav></div>`
    },

    /* ============ SPECIFICITY ============ */
    {
        question: "Which comes first in specificity from highest to lowest?",
        options: ["Element, class, ID, inline", "Inline, ID, class, element", "Class, inline, ID, element", "ID, inline, element, class"],
        correctIndex: 1,
        justification: "Order is: inline styles > ID selectors > class/attribute/pseudo-class > element/pseudo-element. !important overrides all (except another !important).",
        demoCode: `<style>\np { color: gray; }\n.text { color: blue; }\n#unique { color: purple; }\n</style>\n<p id="unique" class="text" style="color:red;">I am red (inline wins).</p>`
    },
    {
        question: "What does !important do to a declaration?",
        options: ["Makes the property animate.", "Forces the declaration to win over normal declarations regardless of specificity.", "Adds validation.", "Has no effect."],
        correctIndex: 1,
        justification: "!important makes a declaration override normal declarations. It breaks the natural cascade and should be used sparingly — usually only for utility classes or third-party overrides.",
        demoCode: `<style>\n#unique { color: blue; }\n.override { color: red !important; }\n</style>\n<p id="unique" class="override">I am red because of !important.</p>`
    },
    {
        question: "What is the specificity of the :where() pseudo-class?",
        options: ["Same as :is()", "It always has zero specificity.", "Same as the highest selector inside.", "Invalid in CSS."],
        correctIndex: 1,
        justification: ":where() always has zero specificity, regardless of its arguments. This makes it ideal for resets and default styles that are easy to override.",
        demoCode: `<style>\n:where(a) { color: red; }\na { color: blue; }\n</style>\n<a href="#">Blue wins because :where has zero specificity.</a>`
    },

    /* ============ BOX MODEL ============ */
    {
        question: "In the CSS box model, which property creates space *inside* an element's border?",
        options: ["margin", "border", "padding", "outline"],
        correctIndex: 2,
        justification: "Padding is the space between the content and the border. Margin is the space outside the border. Border and outline are lines drawn around the element.",
        demoCode: `<style>\n.box { width: 200px; padding: 20px; border: 5px solid blue; background: lightyellow; }\n</style>\n<div class="box">Content with padding.</div>`
    },
    {
        question: "What does box-sizing: border-box do?",
        options: ["Adds a border to the element.", "Includes padding and border inside the element's declared width and height.", "Excludes padding from the layout.", "Makes the box square."],
        correctIndex: 1,
        justification: "With border-box, width: 200px means the total rendered width is 200px — padding and border are included. Most CSS resets set *, *::before, *::after { box-sizing: border-box; }.",
        demoCode: `<style>\n.box { width: 200px; padding: 20px; border: 10px solid black; box-sizing: border-box; background: lightblue; }\n</style>\n<div class="box">Total width = 200px</div>`
    },
    {
        question: "What is margin collapsing?",
        options: ["Margins shrinking when the browser runs out of space.", "The vertical margins of adjacent block elements collapsing into the larger of the two.", "Margins disappearing on hover.", "Margins being reduced by padding."],
        correctIndex: 1,
        justification: "Adjacent vertical margins of block-level elements collapse into the largest single margin. Padding or borders prevent collapse. Flex/Grid containers do not collapse margins.",
        demoCode: `<style>\n.a { margin-bottom: 30px; background: lightblue; }\n.b { margin-top: 20px; background: lightcoral; }\n</style>\n<div class="a">Margin-bottom: 30px</div>\n<div class="b">Margin-top: 20px — collapsed to 30px gap, not 50.</div>`
    },
    {
        question: "Which property prevents margin collapse between a parent and its first child?",
        options: ["overflow: visible", "Adding padding or border to the parent.", "box-sizing: content-box", "display: inline"],
        correctIndex: 1,
        justification: "Adding padding or a border to the parent, or using display: flow-root, or overflow: hidden/auto, creates a new block formatting context and prevents the parent and first-child margins from collapsing.",
        demoCode: `<style>\n.parent { background: #eee; padding: 1px; }\n.child { margin-top: 40px; background: coral; }\n</style>\n<div class="parent"><div class="child">40px space inside parent</div></div>`
    },

    /* ============ UNITS ============ */
    {
        question: "What is the difference between em and rem?",
        options: ["They are identical.", "em is relative to the parent's font-size; rem is relative to the root (html) font-size.", "em is absolute; rem is relative.", "em works only for margins."],
        correctIndex: 1,
        justification: "em scales with the current element's parent font size (compounding if nested). rem is always relative to the root font-size — predictable and great for consistent spacing.",
        demoCode: `<style>\nhtml { font-size: 16px; }\n.parent { font-size: 20px; }\n.em { font-size: 2em; }\n.rem { font-size: 2rem; }\n</style>\n<div class="parent">\n  <div class="em">2em = 40px</div>\n  <div class="rem">2rem = 32px</div>\n</div>`
    },
    {
        question: "What does 1vh represent?",
        options: ["1 pixel.", "1% of the parent's height.", "1% of the viewport's height.", "1 vertical pixel."],
        correctIndex: 2,
        justification: "1vh = 1% of the viewport's height. 1vw = 1% of the viewport's width. vmin/vmax are relative to the smaller/larger of the two.",
        demoCode: `<style>\n.box { height: 50vh; background: teal; color: white; }\n</style>\n<div class="box">50vh — half the viewport height</div>`
    },
    {
        question: "In which context does the percentage unit % resolve?",
        options: ["Always to the root font-size.", "Relative to the parent element's corresponding property.", "Relative to the viewport.", "Relative to the current font-size."],
        correctIndex: 1,
        justification: "Percentages are relative to the parent's corresponding property — width % to parent width, height % to parent height (if defined), font-size % to parent font size.",
        demoCode: `<style>\n.parent { width: 400px; background: #eee; }\n.child { width: 50%; background: coral; }\n</style>\n<div class="parent"><div class="child">50% of 400px = 200px</div></div>`
    },
    {
        question: "What unit should you use for fluid typography that scales between two sizes?",
        options: ["px", "pt", "clamp() with vw and rem", "cm"],
        correctIndex: 2,
        justification: "clamp(min, preferred, max) lets text scale fluidly with the viewport while respecting a minimum and maximum — a modern responsive-typography pattern.",
        demoCode: `<style>\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); }\n</style>\n<h1>Resize the window — this text scales smoothly.</h1>`
    },

    /* ============ COLORS ============ */
    {
        question: "Which color format allows an alpha (transparency) channel?",
        options: ["#ffffff", "rgb(255, 255, 255)", "rgba(255, 255, 255, 0.5)", "white"],
        correctIndex: 2,
        justification: "rgba() and hsla() accept an alpha channel (0 = transparent, 1 = opaque). Modern syntax also allows #ffffff80 (hex with alpha) and rgb(255 255 255 / 50%).",
        demoCode: `<style>\n.box { background: rgba(0, 0, 255, 0.4); padding: 20px; color: black; }\n</style>\n<div class="box">50% transparent blue background</div>`
    },
    {
        question: "What is the difference between opacity: 0.5 and background: rgba(0,0,0,0.5)?",
        options: ["They are identical.", "opacity makes the element and all children semi-transparent; rgba only affects that background color.", "opacity affects only the border.", "rgba only works with black."],
        correctIndex: 1,
        justification: "opacity applies to the entire element including its children and text. rgba on a background only makes the background semi-transparent — content stays fully opaque.",
        demoCode: `<style>\n.a { opacity: 0.5; background: blue; color: white; padding: 10px; }\n.b { background: rgba(0,0,255,0.5); color: white; padding: 10px; }\n</style>\n<div class="a">Opacity: text also faded</div>\n<div class="b">rgba: text stays clear</div>`
    },
    {
        question: "What does the currentColor keyword refer to?",
        options: ["The browser's default color.", "The element's computed value of the color property.", "The nearest ancestor's background color.", "A random color."],
        correctIndex: 1,
        justification: "currentColor resolves to the element's computed color. It is useful for making borders, backgrounds, or SVG fills match the text color automatically.",
        demoCode: `<style>\n.icon { color: red; border: 3px solid currentColor; padding: 10px; }\n</style>\n<div class="icon">Border matches text color.</div>`
    },

    /* ============ TYPOGRAPHY ============ */
    {
        question: "Why list multiple fonts in font-family?",
        options: ["To apply them all simultaneously.", "As a fallback chain — the browser uses the first available font.", "To make text bolder.", "Only the first is used."],
        correctIndex: 1,
        justification: "The browser tries each font in order, using the first one installed/supported. End with a generic family like sans-serif or serif so there is always a sensible default.",
        demoCode: `<style>\nbody { font-family: 'Helvetica Neue', Arial, sans-serif; }\n</style>\n<p>Text uses the first font available on this system.</p>`
    },
    {
        question: "What does line-height control?",
        options: ["The height of each character.", "The distance between lines of text (leading).", "The font size.", "The width of the line."],
        correctIndex: 1,
        justification: "line-height sets the vertical space each line box occupies — typically a unitless number like 1.5 (1.5x the font-size) for readable body text.",
        demoCode: `<style>\np { font-size: 16px; line-height: 1.5; }\n.tight { line-height: 1; }\n</style>\n<p>Normal line height (1.5) with several lines of text so you can see the spacing clearly.</p>\n<p class="tight">Tight line height (1).</p>`
    },
    {
        question: "What does text-transform: uppercase do?",
        options: ["It stores text in uppercase in the DOM.", "It visually converts text to uppercase without changing the underlying content.", "It makes text bold.", "It forces screen readers to shout."],
        correctIndex: 1,
        justification: "text-transform is a visual transformation; the underlying text remains unchanged. This is preferred over storing uppercase characters for design reasons.",
        demoCode: `<style>\n.label { text-transform: uppercase; letter-spacing: 1px; font-weight: bold; }\n</style>\n<p class="label">Styled via css</p>`
    },
    {
        question: "What does the font shorthand font: italic bold 16px/1.5 Arial do?",
        options: ["Only sets the font family.", "Sets font-style, font-weight, font-size, line-height, and font-family together.", "Sets only size and family.", "Is invalid."],
        correctIndex: 1,
        justification: "The font shorthand packs style, weight, size/line-height, and family. Minimum required: size and family. This example sets italic, bold, 16px size, 1.5 line-height, Arial family.",
        demoCode: `<style>\np { font: italic bold 16px/1.5 Arial, sans-serif; }\n</style>\n<p>This paragraph uses the font shorthand.</p>`
    },

    /* ============ DISPLAY ============ */
    {
        question: "What is the difference between display: none and visibility: hidden?",
        options: ["They are the same.", "display:none removes the element from layout entirely; visibility:hidden keeps its space but hides it visually.", "visibility:hidden removes it from layout.", "display:none only works on divs."],
        correctIndex: 1,
        justification: "display: none removes the element from the layout flow (no space taken). visibility: hidden keeps the space reserved but makes the element invisible. Both hide from screen readers.",
        demoCode: `<style>\n.a { display: none; }\n.b { visibility: hidden; }\ndiv { background: #ddd; padding: 10px; margin: 5px; }\n</style>\n<div class="a">display:none — no space</div>\n<div class="b">visibility:hidden — space kept</div>\n<div>Visible</div>`
    },
    {
        question: "What does display: inline-block do differently from display: inline?",
        options: ["They are identical.", "inline-block accepts width, height, and vertical margins/padding like a block, but flows inline like text.", "inline-block forces a line break.", "inline-block is deprecated."],
        correctIndex: 1,
        justification: "Inline elements ignore width/height. inline-block allows sizing and vertical spacing while remaining side-by-side with other inline content — great for buttons and badge chips.",
        demoCode: `<style>\n.chip { display: inline-block; padding: 6px 12px; background: teal; color: white; margin: 4px; border-radius: 4px; }\n</style>\n<span class="chip">Chip 1</span>\n<span class="chip">Chip 2</span>\n<span class="chip">Chip 3</span>`
    },
    {
        question: "Which display value creates a new block formatting context and prevents margin collapse?",
        options: ["display: block", "display: flow-root", "display: flex", "display: inline"],
        correctIndex: 1,
        justification: "display: flow-root creates a new block formatting context — a modern, side-effect-free way to prevent margin collapse or contain floats. Flex and Grid also prevent margin collapse but change layout mode.",
        demoCode: `<style>\n.wrap { display: flow-root; background: #eee; }\n.child { margin: 20px; background: coral; }\n</style>\n<div class="wrap"><div class="child">Margins contained inside.</div></div>`
    },

    /* ============ POSITIONING ============ */
    {
        question: "What is the difference between position: absolute and position: fixed?",
        options: ["They are identical.", "absolute is positioned relative to the nearest positioned ancestor; fixed is positioned relative to the viewport.", "fixed is relative to the parent.", "absolute only works with top:0."],
        correctIndex: 1,
        justification: "absolute positions relative to the nearest ancestor with position other than static. fixed always positions relative to the viewport — it does not scroll with the page.",
        demoCode: `<style>\n.rel { position: relative; height: 200px; background: #eee; }\n.abs { position: absolute; top: 10px; right: 10px; background: teal; color: white; padding: 8px; }\n</style>\n<div class="rel">\n  <div class="abs">Absolute (top right)</div>\n</div>`
    },
    {
        question: "What does position: relative do on its own?",
        options: ["Nothing.", "It establishes a positioning context for absolutely positioned descendants and can be nudged with top/left/etc.", "It makes the element stick.", "It changes z-index."],
        correctIndex: 1,
        justification: "Without offsets, a relatively positioned element looks like static. But it creates a containing block for absolute children — the classic parent-child positioning pattern.",
        demoCode: `<style>\n.parent { position: relative; height: 150px; background: #ddd; }\n.child { position: absolute; bottom: 0; right: 0; background: teal; color: white; padding: 8px; }\n</style>\n<div class="parent"><div class="child">Bottom right</div></div>`
    },
    {
        question: "What does position: sticky do?",
        options: ["Fixes the element to the top of the page.", "Behaves like relative until the scroll crosses a threshold, then behaves like fixed within its container.", "Hides the element.", "Makes the element follow the mouse."],
        correctIndex: 1,
        justification: "sticky elements scroll normally until they reach a threshold (top: 0 etc.), then stick within their parent's box. Great for table headers and section navigation.",
        demoCode: `<style>\n.sticky { position: sticky; top: 0; background: teal; color: white; padding: 10px; }\n.content { height: 800px; background: #f4f4f4; }\n</style>\n<div class="sticky">Scroll — I stick to the top!</div>\n<div class="content">Tall content</div>`
    },
    {
        question: "What determines the stacking order of positioned elements?",
        options: ["Their order in the DOM only.", "The z-index property, within the same stacking context.", "The margin property.", "Their size."],
        correctIndex: 1,
        justification: "z-index orders positioned elements (position other than static, or flex/grid children). Higher z-index paints on top — but only within the same stacking context, which is influenced by opacity, transform, and more.",
        demoCode: `<style>\n.box { position: absolute; width: 100px; height: 100px; }\n.a { background: red; top: 20px; left: 20px; z-index: 2; }\n.b { background: blue; top: 50px; left: 50px; z-index: 1; }\n</style>\n<div class="box a"></div>\n<div class="box b"></div>`
    },
    {
        question: "Which property offsets a relatively positioned element to the right?",
        options: ["right: 10px", "left: 10px", "margin-right: 10px", "padding-right: 10px"],
        correctIndex: 1,
        justification: "For position: relative, left: 10px pushes the element 10px to the right. right: 10px would push it left. margin adds external space; padding adds internal space.",
        demoCode: `<style>\n.r { position: relative; left: 20px; background: coral; padding: 8px; }\n</style>\n<div class="r">Shifted 20px right.</div>`
    },

    /* ============ FLEXBOX ============ */
    {
        question: "Which CSS property creates a flexible one-dimensional layout?",
        options: ["display: block", "display: grid", "display: flex", "position: relative"],
        correctIndex: 2,
        justification: "Flexbox (display: flex) is designed for one-dimensional layout — distributing space and aligning items along a row or column.",
        demoCode: `<style>\n.flex-container { display: flex; justify-content: space-between; background: lightblue; }\n.flex-item { padding: 20px; background: coral; margin: 5px; }\n</style>\n<div class="flex-container">\n  <div class="flex-item">1</div>\n  <div class="flex-item">2</div>\n  <div class="flex-item">3</div>\n</div>`
    },
    {
        question: "What is the difference between justify-content and align-items in a flex row?",
        options: ["They are interchangeable.", "justify-content aligns along the main axis (horizontal in row); align-items along the cross axis (vertical).", "justify-content only works on columns.", "align-items only centers text."],
        correctIndex: 1,
        justification: "In a row flex container, justify-content controls horizontal distribution (start, end, center, space-between). align-items controls vertical alignment (stretch, center, flex-start).",
        demoCode: `<style>\n.f { display: flex; justify-content: center; align-items: center; height: 150px; background: #eee; }\n.box { background: teal; color: white; padding: 20px; }\n</style>\n<div class="f"><div class="box">Centered</div></div>`
    },
    {
        question: "What does flex: 1 do on a flex child?",
        options: ["Sets flex-grow: 1, flex-shrink: 1, flex-basis: 0%.", "Doubles its size.", "Sets width: 100%.", "Disables flex."],
        correctIndex: 0,
        justification: "flex: 1 is shorthand for flex-grow: 1; flex-shrink: 1; flex-basis: 0%. All flex items with flex: 1 share available space equally.",
        demoCode: `<style>\n.f { display: flex; gap: 10px; }\n.f > div { flex: 1; background: coral; padding: 20px; color: white; }\n</style>\n<div class="f">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>`
    },
    {
        question: "What does flex-wrap: wrap allow?",
        options: ["Flex items to rotate.", "Flex items to flow onto multiple lines when they don't fit.", "Text to wrap inside items.", "Nothing."],
        correctIndex: 1,
        justification: "By default flex items shrink to fit one line (nowrap). flex-wrap: wrap lets them wrap to the next line — essential for responsive tag lists and card rows.",
        demoCode: `<style>\n.f { display: flex; flex-wrap: wrap; gap: 10px; }\n.f > div { width: 100px; background: coral; padding: 20px; color: white; }\n</style>\n<div class="f">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>`
    },
    {
        question: "Which property aligns a single flex item along the cross axis?",
        options: ["align-items", "justify-content", "align-self", "place-items"],
        correctIndex: 2,
        justification: "align-self overrides align-items for one item. align-items applies to all children of the flex container.",
        demoCode: `<style>\n.f { display: flex; height: 150px; background: #eee; }\n.f > div { background: coral; padding: 15px; color: white; }\n.bottom { align-self: flex-end; }\n</style>\n<div class="f">\n  <div>Top</div>\n  <div class="bottom">Bottom</div>\n</div>`
    },
    {
        question: "What does flex-direction: column do?",
        options: ["Nothing.", "Stacks flex items vertically; the main axis becomes vertical.", "Makes items smaller.", "Sets text direction."],
        correctIndex: 1,
        justification: "flex-direction changes the main axis. column stacks items top-to-bottom; row (default) left-to-right. justify-content and align-items swap their visual axes accordingly.",
        demoCode: `<style>\n.f { display: flex; flex-direction: column; gap: 10px; }\n.f > div { background: teal; color: white; padding: 15px; }\n</style>\n<div class="f">\n  <div>1</div><div>2</div><div>3</div>\n</div>`
    },

    /* ============ GRID ============ */
    {
        question: "Which property defines the columns of a CSS grid?",
        options: ["grid-rows", "grid-template-columns", "grid-area", "grid-flow"],
        correctIndex: 1,
        justification: "grid-template-columns declares the column track sizes. repeat() and fr units make grids concise: grid-template-columns: repeat(3, 1fr).",
        demoCode: `<style>\n.g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.g > div { background: teal; color: white; padding: 20px; text-align: center; }\n</style>\n<div class="g">\n  <div>1</div><div>2</div><div>3</div>\n</div>`
    },
    {
        question: "What does the fr unit represent in CSS Grid?",
        options: ["Fixed ratio.", "A fraction of the remaining free space in the grid container.", "Font-relative unit.", "Frame reference."],
        correctIndex: 1,
        justification: "1fr means 'one fraction of the available space'. In repeat(3, 1fr), three equal columns share the free space. fr adapts to the container's size.",
        demoCode: `<style>\n.g { display: grid; grid-template-columns: 1fr 2fr; gap: 10px; background: #eee; padding: 10px; }\n.g > div { background: coral; padding: 20px; color: white; }\n</style>\n<div class="g">\n  <div>1fr</div><div>2fr — twice as wide</div>\n</div>`
    },
    {
        question: "What is the difference between auto-fit and auto-fill in grid-template-columns?",
        options: ["They are identical.", "auto-fit collapses empty tracks, letting items stretch; auto-fill keeps empty tracks, preserving gaps.", "auto-fill only works with images.", "auto-fit disables gap."],
        correctIndex: 1,
        justification: "repeat(auto-fill, minmax(200px, 1fr)) always reserves as many tracks as fit. auto-fit collapses unused ones, so items stretch to fill the row. auto-fit is common for responsive card grids.",
        demoCode: `<style>\n.g { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }\n.g > div { background: coral; padding: 20px; color: white; }\n</style>\n<div class="g">\n  <div>1</div><div>2</div><div>3</div>\n</div>`
    },
    {
        question: "How do you make a grid item span 2 columns?",
        options: ["grid-column: span 2;", "grid-width: 2;", "column-span: 2;", "grid-item: 2;"],
        correctIndex: 0,
        justification: "grid-column: span 2 makes an item occupy two column tracks. You can also use grid-column: 1 / 3 to span from column line 1 to 3.",
        demoCode: `<style>\n.g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.g > div { background: teal; color: white; padding: 20px; text-align: center; }\n.wide { grid-column: span 2; }\n</style>\n<div class="g">\n  <div class="wide">Wide (2 cols)</div>\n  <div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>`
    },
    {
        question: "What do named template areas enable?",
        options: ["Automatic color themes.", "A visual way to place items by name using grid-template-areas.", "Faster rendering.", "Row-only layouts."],
        correctIndex: 1,
        justification: "grid-template-areas lets you draw a grid with names, then place items via grid-area. It reads like ASCII art and is ideal for page layouts (header, sidebar, main, footer).",
        demoCode: `<style>\n.g { display: grid; grid-template-areas: 'header header' 'side main' 'footer footer'; grid-template-columns: 100px 1fr; gap: 10px; }\n.g > div { background: coral; padding: 15px; color: white; text-align: center; }\n.header { grid-area: header; }\n.side { grid-area: side; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }\n</style>\n<div class="g">\n  <div class="header">Header</div>\n  <div class="side">Side</div>\n  <div class="main">Main</div>\n  <div class="footer">Footer</div>\n</div>`
    },
    {
        question: "What is the gap property in Grid and Flexbox?",
        options: ["A deprecated spacing property.", "A shorthand for row-gap and column-gap that adds space between tracks/items.", "Another name for margin.", "Only for tables."],
        correctIndex: 1,
        justification: "gap: 10px (or row-gap/column-gap) adds spacing between grid tracks and flex items without margins. It is cleaner than relying on child margins, which often leak outside the container.",
        demoCode: `<style>\n.g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; background: #eee; padding: 20px; }\n.g > div { background: teal; color: white; padding: 20px; text-align: center; }\n</style>\n<div class="g">\n  <div>1</div><div>2</div><div>3</div>\n</div>`
    },

    /* ============ OVERFLOW ============ */
    {
        question: "What is the difference between overflow: auto and overflow: scroll?",
        options: ["They are identical.", "auto shows scrollbars only when needed; scroll always shows them.", "auto hides content.", "scroll is deprecated."],
        correctIndex: 1,
        justification: "overflow: auto adds scrollbars only when content overflows. overflow: scroll reserves scrollbar space always, which can look messy on some platforms.",
        demoCode: `<style>\n.a, .b { height: 80px; width: 250px; background: #eee; padding: 8px; margin-bottom: 10px; }\n.a { overflow: auto; }\n.b { overflow: scroll; }\n</style>\n<div class="a">overflow:auto — scrollbar only if needed. Long content long content long content long content long content.</div>\n<div class="b">overflow:scroll — always shows scrollbar. Long content long content long content long content.</div>`
    },
    {
        question: "What does overflow: hidden do?",
        options: ["Hides the element.", "Clips overflowing content so nothing spills outside the box.", "Adds a scrollbar.", "Is deprecated."],
        correctIndex: 1,
        justification: "overflow: hidden clips any child content that extends beyond the box. It is also a common trick for containing floats or creating a new block formatting context (though display: flow-root is now preferred).",
        demoCode: `<style>\n.box { overflow: hidden; height: 80px; width: 200px; background: #eee; padding: 8px; }\n</style>\n<div class="box">This content is long and gets clipped at the box boundary without any scrollbar. Additional text beyond the boundary is invisible.</div>`
    },

    /* ============ FLOAT ============ */
    {
        question: "What was the primary purpose of float in modern CSS history?",
        options: ["Creating animations.", "Wrapping text around images and building multi-column layouts before Flexbox/Grid.", "Setting font styles.", "Adding shadows."],
        correctIndex: 1,
        justification: "float was designed for text wrapping around images and was later abused for layouts. Modern layouts use Flexbox or Grid; use float for its original purpose only.",
        demoCode: `<style>\nimg { float: left; margin-right: 12px; border-radius: 6px; }\n</style>\n<img src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='80' height='80' fill='teal'/%3E%3C/svg%3E" alt="demo">\n<p>Text wraps around the floated element. This is what float is actually for: flowing inline content around a figure. Long enough text to demonstrate the wrap effect.</p>`
    },
    {
        question: "What does the clear property do?",
        options: ["Clears all styles.", "Prevents an element from being beside a floated sibling by moving it below.", "Removes text.", "Deletes margins."],
        correctIndex: 1,
        justification: "clear: left/right/both forces the element below any floated siblings. It is the traditional way to prevent float overlaps — mostly legacy, since Flexbox/Grid avoid the issue.",
        demoCode: `<style>\n.f { float: left; width: 100px; height: 60px; background: teal; color: white; padding: 8px; margin-right: 10px; }\n.clear { clear: both; background: #eee; padding: 8px; margin-top: 10px; }\n</style>\n<div class="f">Floated</div>\n<div class="clear">Below the float (cleared).</div>`
    },

    /* ============ TRANSITIONS & ANIMATIONS ============ */
    {
        question: "Which property animates changes between two states over a duration?",
        options: ["animation", "transition", "transform", "translate"],
        correctIndex: 1,
        justification: "transition smooths property changes on state changes (:hover, :focus, class toggles). animation, by contrast, runs keyframes without needing a state change.",
        demoCode: `<style>\n.btn { background: teal; color: white; padding: 10px 20px; border: none; border-radius: 4px; transition: background 0.3s ease; cursor: pointer; }\n.btn:hover { background: coral; }\n</style>\n<button class="btn">Hover me</button>`
    },
    {
        question: "What does @keyframes define?",
        options: ["Font faces.", "The named animation states (0%, 50%, 100%, etc.) used by the animation property.", "Grid areas.", "Media queries."],
        correctIndex: 1,
        justification: "@keyframes defines a named animation with stops. The animation property applies it to an element with duration, timing, and iteration count.",
        demoCode: `<style>\n@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }\n.box { width: 60px; height: 60px; background: teal; border-radius: 8px; animation: pulse 1s ease-in-out infinite; }\n</style>\n<div class="box"></div>`
    },
    {
        question: "What is the difference between animation and transition?",
        options: ["They are identical.", "transition animates on state change; animation runs keyframes automatically, with more control (iterations, direction, play state).", "animation is deprecated.", "transition needs @keyframes."],
        correctIndex: 1,
        justification: "Transitions require a state change (like :hover) and animate between two states. Animations use @keyframes and can run forever, alternate directions, and start without a trigger.",
        demoCode: `<style>\n@keyframes slide { from { transform: translateX(0); } to { transform: translateX(200px); } }\n.box { width: 60px; height: 60px; background: teal; animation: slide 2s ease-in-out infinite alternate; }\n</style>\n<div class="box"></div>`
    },
    {
        question: "Which transition-timing-function makes an animation start fast and end slow?",
        options: ["linear", "ease-in", "ease-out", "step-end"],
        correctIndex: 2,
        justification: "ease-out decelerates toward the end — 'fast start, slow finish'. ease-in does the opposite. linear is constant. cubic-bezier() offers full control.",
        demoCode: `<style>\n.box { width: 80px; height: 80px; background: teal; transition: transform 1s ease-out; cursor: pointer; }\n.box:hover { transform: translateX(200px); }\n</style>\n<div class="box"></div>`
    },

    /* ============ TRANSFORMS ============ */
    {
        question: "What is the difference between transform: translate() and animating top/left?",
        options: ["They are identical.", "translate() is GPU-accelerated and does not trigger layout — much smoother than top/left.", "top/left is faster.", "translate is deprecated."],
        correctIndex: 1,
        justification: "transform uses the compositor and does not cause layout recalculation, making it smoother. Animating top/left forces layout on every frame, which can jank on complex pages.",
        demoCode: `<style>\n.box { width: 80px; height: 80px; background: teal; transition: transform 0.4s ease; }\n.box:hover { transform: translateX(150px); }\n</style>\n<div class="box"></div>`
    },
    {
        question: "What does transform-origin control?",
        options: ["The element's border.", "The point around which transforms (rotate, scale) are performed.", "The stacking order.", "The element's position in the DOM."],
        correctIndex: 1,
        justification: "transform-origin sets the anchor for rotation and scaling. Default is center. transform-origin: top left is used for accordion/panel animations or 'door opening' effects.",
        demoCode: `<style>\n.box { width: 100px; height: 100px; background: teal; color: white; display: flex; align-items: center; justify-content: center; transform: rotate(45deg); transform-origin: top left; margin: 40px; }\n</style>\n<div class="box">Rotated</div>`
    },
    {
        question: "Which transform function enlarges an element without affecting siblings' layout?",
        options: ["width", "scale", "margin", "padding"],
        correctIndex: 1,
        justification: "transform: scale(1.5) visually enlarges the element without changing its layout box, so siblings do not shift. width/padding would reflow the page.",
        demoCode: `<style>\n.box { width: 80px; height: 80px; background: teal; transition: transform 0.3s ease; display: inline-block; }\n.box:hover { transform: scale(1.4); }\n</style>\n<span class="box"></span><span class="box"></span>`
    },

    /* ============ PSEUDO-CLASSES & PSEUDO-ELEMENTS ============ */
    {
        question: "What does ::before create?",
        options: ["The first child in the DOM.", "A pseudo-element rendered as the first child of the element, styled via content.", "A copy of the element.", "An animation."],
        correctIndex: 1,
        justification: "::before inserts a pseudo-element before the element's content. It requires the content property (even content: '') to render. Often used for icons, decorative lines, or clearing floats.",
        demoCode: `<style>\n.quote::before { content: '"'; font-size: 2em; color: teal; margin-right: 4px; }\n</style>\n<p class="quote">Every front-end developer should master the box model.</p>`
    },
    {
        question: "What is the difference between :nth-child and :nth-of-type?",
        options: ["They are identical.", ":nth-child counts among all siblings; :nth-of-type counts only among siblings of the same element type.", ":nth-of-type only works with links.", ":nth-child is deprecated."],
        correctIndex: 1,
        justification: ":nth-child(n) matches the nth child regardless of element type. :nth-of-type(n) matches the nth of that tag. E.g., p:nth-of-type(2) is the second <p>, not the second child overall.",
        demoCode: `<style>\nli:nth-child(2) { color: red; }\n</style>\n<ul>\n  <li>One</li>\n  <li>Two (red — 2nd child)</li>\n  <li>Three</li>\n</ul>`
    },
    {
        question: "What does :not() do?",
        options: ["Removes the element.", "Matches elements that do NOT match the selector inside.", "Negates the color.", "Is deprecated."],
        correctIndex: 1,
        justification: ":not(selector) matches elements that fail the inner selector. e.g. a:not([href]) targets links without href. Multiple selectors are allowed in modern browsers: :not(.a, .b).",
        demoCode: `<style>\na:not([href]) { color: gray; pointer-events: none; text-decoration: none; }\n</style>\n<a href="#">Real link</a><br>\n<a>Placeholder (no href)</a>`
    },
    {
        question: "What is the correct syntax for :focus-visible?",
        options: ["Only on inputs.", "A pseudo-class that matches elements focused via keyboard but not by mouse click.", "The same as :focus.", "Is not real."],
        correctIndex: 1,
        justification: ":focus-visible matches focus caused by keyboard navigation, leaving mouse clicks without a ring. It improves accessibility without the click-ring annoyance.",
        demoCode: `<style>\nbutton:focus-visible { outline: 3px solid coral; outline-offset: 2px; }\n</style>\n<button>Focus me with Tab</button>`
    },

    /* ============ MEDIA QUERIES & RESPONSIVE ============ */
    {
        question: "What is mobile-first CSS?",
        options: ["Only target mobile browsers.", "Write base styles for small screens, then use min-width media queries to enhance for larger screens.", "Write desktop styles first, then override.", "Disable zoom on mobile."],
        correctIndex: 1,
        justification: "Mobile-first uses min-width media queries so styles layer upward. This reduces overrides and produces a smaller base CSS. Desktop-first uses max-width queries and often fights cascades.",
        demoCode: `<style>\n.box { background: coral; color: white; padding: 20px; }\n@media (min-width: 600px) { .box { background: teal; } }\n</style>\n<div class="box">Resize the window</div>`
    },
    {
        question: "Which media feature matches the user's OS color preference?",
        options: ["@media (color-scheme: dark)", "@media (prefers-color-scheme: dark)", "@media (dark-mode: on)", "@media (theme: dark)"],
        correctIndex: 1,
        justification: "prefers-color-scheme: dark matches when the user has enabled dark mode. Pair it with CSS custom properties for easy theming.",
        demoCode: `<style>\n:root { --bg: white; --fg: black; }\n@media (prefers-color-scheme: dark) { :root { --bg: #111; --fg: white; } }\nbody { background: var(--bg); color: var(--fg); padding: 20px; }\n</style>\n<p>This page adapts to your OS theme.</p>`
    },
    {
        question: "What is the purpose of viewport units in responsive design?",
        options: ["Fixed pixel sizes.", "Sizes relative to the viewport, useful for full-height sections and fluid typography.", "Only for print.", "They disable media queries."],
        correctIndex: 1,
        justification: "vh/vw (and their small/large variants svh, lvh, dvh) are relative to the viewport. Combined with min-height: 100vh, they create full-height hero sections.",
        demoCode: `<style>\n.hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: teal; color: white; font-size: 2em; }\n</style>\n<div class="hero">100vh hero</div>`
    },

    /* ============ CSS CUSTOM PROPERTIES ============ */
    {
        question: "How do you define and use a CSS custom property?",
        options: ["--color: red; then var(--color).", "custom(color, red); then use(color).", "$color = red; then $color.", "@define color red."],
        correctIndex: 0,
        justification: "Custom properties start with --. Define on :root or an element. Use var(--name) wherever a value is valid. They inherit and participate in the cascade.",
        demoCode: `<style>\n:root { --brand: teal; --gap: 12px; }\nbody { padding: var(--gap); }\n.btn { background: var(--brand); color: white; padding: var(--gap); border: none; border-radius: 4px; }\n</style>\n<button class="btn">Themed button</button>`
    },
    {
        question: "How do you provide a fallback value for var()?",
        options: ["var(--color || red)", "var(--color, red)", "var(--color fallback red)", "var(--color -> red)"],
        correctIndex: 1,
        justification: "var(--name, fallback) uses the fallback if the custom property is undefined. The fallback can itself contain commas or another var().",
        demoCode: `<style>\n.box { background: var(--color, steelblue); color: white; padding: 20px; }\n</style>\n<div class="box">Fallback is steelblue because --color is not set.</div>`
    },
    {
        question: "How does inheritance work with CSS custom properties?",
        options: ["They never inherit.", "They inherit by default like normal CSS properties, so descendants can override them.", "They always inherit from :root only.", "They are global and cannot be overridden."],
        correctIndex: 1,
        justification: "Custom properties cascade and inherit. Overriding them on a subtree lets you theme components locally. This scoped inheritance is the superpower that makes CSS variables more than constants.",
        demoCode: `<style>\n:root { --brand: teal; }\n.card { --brand: coral; background: var(--brand); color: white; padding: 20px; }\n</style>\n<div class="card">Card overrides --brand locally.</div>`
    },

    /* ============ MODERN FEATURES ============ */
    {
        question: "What does the :has() pseudo-class enable?",
        options: ["Nothing new.", "Styling a parent element based on its descendants — 'parent selectors'.", "Negative selectors.", "Styling a pseudo-element."],
        correctIndex: 1,
        justification: ":has() matches an element if it contains a child matching the argument. E.g., form:has(input:invalid) styles the form when a child input is invalid. Long requested, now widely supported.",
        demoCode: `<style>\nlabel:has(input:checked) { background: coral; color: white; padding: 4px; }\n</style>\n<label><input type="checkbox"> Check me to highlight label</label>`
    },
    {
        question: "What is the difference between :is() and :where()?",
        options: ["They are identical.", ":is() takes the specificity of the highest inner selector; :where() has zero specificity.", ":where() is deprecated.", ":is() only takes one argument."],
        correctIndex: 1,
        justification: ":is() forwards the specificity of its most specific argument. :where() always has zero specificity. Use :where() for resets that are easy to override, and :is() for shorthand selectors.",
        demoCode: `<style>\n:where(h1, h2, h3) { margin: 0; }\nh1 { margin: 20px 0; }\n</style>\n<h1>Easy to override</h1>\n<h2>Inherited reset</h2>`
    },
    {
        question: "What are CSS container queries?",
        options: ["Queries about the browser tab count.", "Media queries that respond to the size of a parent container instead of the viewport.", "Queries for HTTP headers.", "A deprecated syntax."],
        correctIndex: 1,
        justification: "Container queries style children based on the size of a parent container (marked with container-type), not the viewport. They enable truly reusable responsive components.",
        demoCode: `<style>\n.wrap { container-type: inline-size; background: #eee; padding: 10px; }\n.card { background: teal; color: white; padding: 10px; }\n@container (min-width: 300px) { .card { background: coral; } }\n</style>\n<div class="wrap"><div class="card">Resize the parent wrapper</div></div>`
    },
    {
        question: "What does the clamp() function do?",
        options: ["Clips text.", "Returns a value constrained between a minimum and maximum, with a preferred middle value.", "Rotates text.", "Removes overflow."],
        correctIndex: 1,
        justification: "clamp(min, preferred, max) returns min if preferred is smaller, max if larger, otherwise preferred. Perfect for fluid typography and spacing that adapt without media queries.",
        demoCode: `<style>\np { font-size: clamp(1rem, 4vw, 2rem); padding: clamp(10px, 3vw, 40px); background: #eee; }\n</style>\n<p>Resize the window. Text and padding fluidly scale between limits.</p>`
    },

    /* ============ BORDERS & SHADOWS ============ */
    {
        question: "What is the difference between border and outline?",
        options: ["They are identical.", "border is part of the box model and affects layout; outline is drawn outside the box and does not affect layout.", "outline affects layout.", "border is only for tables."],
        correctIndex: 1,
        justification: "border is inside the box model and affects sizing. outline is drawn outside the element, does not affect layout, and can be non-rectangular — that's why :focus styles commonly use outline.",
        demoCode: `<style>\n.a { border: 4px solid teal; padding: 10px; margin: 20px; }\n.b { outline: 4px solid coral; padding: 10px; margin: 20px; }\n</style>\n<div class="a">border (affects layout)</div>\n<div class="b">outline (drawn outside)</div>`
    },
    {
        question: "Which syntax produces a soft shadow below a card?",
        options: ["box-shadow: 0 0 0 black;", "box-shadow: 0 4px 12px rgba(0,0,0,0.15);", "text-shadow: 0 4px 12px black;", "drop-shadow: 0 4px 12px black;"],
        correctIndex: 1,
        justification: "box-shadow: offset-x offset-y blur spread color. 0 4px 12px rgba(0,0,0,0.15) gives a subtle downward shadow. text-shadow only applies to text.",
        demoCode: `<style>\n.card { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); max-width: 300px; }\nbody { background: #f4f4f4; padding: 20px; }\n</style>\n<div class="card">Subtle card shadow</div>`
    },
    {
        question: "What does border-radius: 50% do on a square element?",
        options: ["Makes it transparent.", "Turns the square into a circle.", "Adds a border.", "Does nothing."],
        correctIndex: 1,
        justification: "border-radius: 50% on a square (equal width and height) creates a perfect circle. On non-square rectangles it produces an ellipse.",
        demoCode: `<style>\n.circle { width: 100px; height: 100px; background: teal; border-radius: 50%; }\n</style>\n<div class="circle"></div>`
    },

    /* ============ OBJECT-FIT & ASPECT-RATIO ============ */
    {
        question: "What does object-fit: cover do to an image?",
        options: ["Crops it.", "Scales the image to fill the box while preserving aspect ratio, cropping any excess.", "Stretches the image.", "Adds a border."],
        correctIndex: 1,
        justification: "object-fit: cover scales and crops the image to fill the container while preserving aspect ratio. contain fits the whole image with empty space; fill (default) stretches.",
        demoCode: `<style>\nimg { width: 200px; height: 120px; object-fit: cover; border-radius: 8px; }\n</style>\n<img src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='teal'/%3E%3Ccircle cx='200' cy='100' r='60' fill='coral'/%3E%3C/svg%3E" alt="cover">`
    },
    {
        question: "What does aspect-ratio: 16 / 9 do?",
        options: ["Sets the element's width.", "Maintains a width-to-height ratio, so one dimension can be auto.", "Rotates the element.", "Adds a border."],
        correctIndex: 1,
        justification: "aspect-ratio locks the element's proportion. Setting width: 100% and aspect-ratio: 16 / 9 gives a fluid widescreen box — great for video embeds and image placeholders.",
        demoCode: `<style>\n.video { aspect-ratio: 16 / 9; background: teal; color: white; display: flex; align-items: center; justify-content: center; border-radius: 8px; }\n</style>\n<div class="video">16:9 box</div>`
    },

    /* ============ FILTERS & MISC ============ */
    {
        question: "What does filter: blur(4px) do?",
        options: ["Removes the element.", "Applies a Gaussian blur to the element's rendering.", "Adds a border radius.", "Sets the background color."],
        correctIndex: 1,
        justification: "filter applies visual effects: blur, brightness, contrast, grayscale, sepia, drop-shadow, and more. Multiple filters can be chained.",
        demoCode: `<style>\nimg { filter: grayscale(100%) blur(1px); border-radius: 8px; transition: filter 0.3s; }\nimg:hover { filter: none; }\n</style>\n<img src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='120'%3E%3Crect width='200' height='120' fill='teal'/%3E%3Ccircle cx='100' cy='60' r='40' fill='coral'/%3E%3C/svg%3E" alt="filter demo">`
    },
    {
        question: "What does will-change: transform tell the browser?",
        options: ["The element will be removed.", "That the element will animate transform, letting the browser optimize for it ahead of time.", "To disable animations.", "It is a CSS comment."],
        correctIndex: 1,
        justification: "will-change hints that a property will change soon, letting the browser pre-promote layers. Use it sparingly — too much can hurt memory. Never leave it applied permanently on many elements.",
        demoCode: `<style>\n.box { width: 80px; height: 80px; background: teal; transition: transform 0.4s; will-change: transform; }\n.box:hover { transform: scale(1.3) rotate(15deg); }\n</style>\n<div class="box"></div>`
    },
    {
        question: "What is the difference between :hover and :focus?",
        options: ["They are identical.", ":hover matches while the cursor is over the element; :focus matches while the element has keyboard/input focus.", ":focus only works on links.", ":hover works on mobile only."],
        correctIndex: 1,
        justification: ":hover is pointer-based; :focus is input-based (keyboard Tab, click on form fields). Always include :focus styles for accessibility — never remove focus outlines without a visible replacement.",
        demoCode: `<style>\nbutton:hover { background: coral; color: white; }\nbutton:focus { outline: 3px solid teal; outline-offset: 2px; }\n</style>\n<button>Hover or Tab to me</button>`
    },
    {
        question: "Which property changes the mouse cursor appearance?",
        options: ["mouse", "pointer", "cursor", "icon"],
        correctIndex: 2,
        justification: "cursor: pointer; shows a hand (good for buttons and clickable cards). Other values: default, text, move, not-allowed, grab, crosshair.",
        demoCode: `<style>\n.btn { padding: 10px 20px; background: teal; color: white; border: none; border-radius: 4px; cursor: pointer; }\n.disabled { background: gray; cursor: not-allowed; margin-left: 10px; }\n</style>\n<button class="btn">Click me</button>\n<button class="btn disabled">Disabled</button>`
    },
    {
        question: "What is the purpose of the :root pseudo-class?",
        options: ["Styles the body.", "Matches the document root element (html). Often used to declare global CSS custom properties.", "Resets everything.", "Matches only <head>."],
        correctIndex: 1,
        justification: ":root matches the html element with higher specificity than an element selector. It is the standard place to define CSS variables that cascade globally.",
        demoCode: `<style>\n:root { --primary: teal; --radius: 8px; }\n.btn { background: var(--primary); border-radius: var(--radius); color: white; padding: 10px 20px; border: none; }\n</style>\n<button class="btn">Themed via :root</button>`
    },
    {
        question: "Which property controls the stacking order of overlapping positioned elements?",
        options: ["stack", "order", "z-index", "layer"],
        correctIndex: 2,
        justification: "z-index orders positioned elements along the z-axis. Higher values paint on top — but only within the same stacking context. transform, opacity < 1, and filter create new contexts.",
        demoCode: `<style>\n.a, .b { position: absolute; width: 100px; height: 100px; }\n.a { background: teal; top: 20px; left: 20px; z-index: 2; }\n.b { background: coral; top: 50px; left: 50px; z-index: 1; }\n</style>\n<div class="a"></div>\n<div class="b"></div>`
    },
    {
        question: "What does the cursor property value 'not-allowed' do?",
        options: ["Hides the cursor.", "Shows the 'blocked' icon, indicating an action is not permitted.", "Makes the cursor invisible.", "Shows a wait spinner."],
        correctIndex: 1,
        justification: "cursor: not-allowed is the standard 'disabled' affordance. Pair it with reduced opacity and pointer-events: none to fully disable interaction.",
        demoCode: `<style>\n.disabled { background: #ccc; color: #666; padding: 10px; border: none; cursor: not-allowed; pointer-events: none; opacity: 0.7; }\n</style>\n<button class="disabled">Disabled button</button>`
    },
    {
        question: "What is the difference between visibility: collapse and display: none for table rows?",
        options: ["They are identical.", "visibility: collapse hides the row but collapses its space; display: none removes it. Support varies by browser.", "collapse adds an animation.", "display: none is deprecated."],
        correctIndex: 1,
        justification: "For table rows, visibility: collapse is supposed to remove the row while preserving column width. Browser support has historically been inconsistent; display: none is safer for row hiding.",
        demoCode: `<style>\ntable { border-collapse: collapse; }\ntd, th { border: 1px solid #333; padding: 6px 12px; }\n.hide { display: none; }\n</style>\n<table>\n  <tr><th>A</th><th>B</th></tr>\n  <tr class="hide"><td>Hidden</td><td>Row</td></tr>\n  <tr><td>1</td><td>2</td></tr>\n</table>`
    },
    {
        question: "Which property adds a smooth transition to a property change?",
        options: ["animation", "transition", "smooth", "ease"],
        correctIndex: 1,
        justification: "transition: property duration timing-function delay. Multiple properties can be comma-separated. Not all properties are animatable (e.g., display), but opacity, transform, and color are.",
        demoCode: `<style>\n.card { background: #eee; padding: 20px; transition: background 0.3s, transform 0.3s; cursor: pointer; }\n.card:hover { background: teal; color: white; transform: translateY(-4px); }\n</style>\n<div class="card">Hover me</div>`
    },
    {
        question: "What does scroll-behavior: smooth do?",
        options: ["Smooths the font.", "Enables smooth scrolling animation for internal anchor links and programmatic scrolls.", "Removes scrollbars.", "Sets scroll speed."],
        correctIndex: 1,
        justification: "scroll-behavior: smooth animates same-page anchor navigation and programmatic window.scrollTo(). It honors prefers-reduced-motion for accessibility when paired with a media query.",
        demoCode: `<style>\nhtml { scroll-behavior: smooth; }\nbody { height: 1500px; }\n.top { position: fixed; top: 10px; right: 10px; background: teal; color: white; padding: 8px 12px; text-decoration: none; border-radius: 4px; }\n</style>\n<a href="#bottom" class="top">Smooth scroll ↓</a>\n<div id="bottom" style="margin-top: 1400px;">Bottom reached.</div>`
    }

];