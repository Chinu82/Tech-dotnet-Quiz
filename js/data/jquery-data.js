var quizData = [
    {
        "question": "What does the $ symbol represent in jQuery?",
        "options": [
            "A React utility.",
            "An alias for jQuery (the global function).",
            "A reserved word.",
            "A CSS variable."
        ],
        "correctIndex": 1,
        "justification": "$ is simply a shorter alias for the global jQuery function. jQuery('.btn') and $('.btn') are identical. You can even revert it with jQuery.noConflict() if another library also uses $.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"o\">Loading jQuery...</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#o\").text(\"$ === jQuery ? \" + ($ === jQuery) + \" | jQuery version: \" + $.fn.jquery);\n</script></body>"
    },
    {
        "question": "Why use $(document).ready() in jQuery?",
        "options": [
            "To load the jQuery library.",
            "To prevent page reloads.",
            "To run code after the DOM is fully parsed, before images and other assets finish loading.",
            "To wait for AJAX."
        ],
        "correctIndex": 2,
        "justification": "ready() fires once the DOM hierarchy is constructed — much earlier than window.onload (which waits for all images/scripts). It also allows multiple handlers (unlike window.onload which overwrites).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"o\">DOM loading...</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(document).ready(function(){\n  $(\"#o\").text(\"DOM is ready! Used $(document).ready().\");\n});\n</script></body>"
    },
    {
        "question": "What is the shorthand for $(document).ready() in jQuery?",
        "options": [
            "jQuery.ready()",
            "ready()",
            "window.ready()",
            "$(function(){})"
        ],
        "correctIndex": 3,
        "justification": "Passing a function directly to $ (or jQuery) is shorthand for $(document).ready(). Both run when the DOM is ready. Modern code often uses the shorthand: $(() => { ... }).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"o\">Loading...</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(function(){\n  $(\"#o\").text(\"Shorthand $(fn) works — DOM is ready.\");\n});\n</script></body>"
    },
    {
        "question": "What does a jQuery object like $('#btn') return?",
        "options": [
            "A jQuery collection (array-like wrapper with .click, .html, .hide, etc.).",
            "A native DOM element.",
            "A string.",
            "An XMLHttpRequest."
        ],
        "correctIndex": 0,
        "justification": "jQuery returns a jQuery object — an array-like wrapper around matched DOM nodes. To get the raw element: $('#btn')[0] or $('#btn').get(0). Methods like .addClass() operate on all matched nodes.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><p class=\"i\">A</p><p class=\"i\">B</p><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst $els = $(\".i\");\n$(\"#o\").html(\"jQuery collection length: \" + $els.length + \"<br>First element (raw DOM): \" + $els[0].tagName + \"<br>Type: \" + typeof $els + \" | is jQuery: \" + ($els instanceof jQuery));\n</script></body>"
    },
    {
        "question": "Which selector matches every even-indexed paragraph in jQuery?",
        "options": [
            "p:nth-child(even)",
            "p:nth-of-type(even)",
            "p:even-item",
            "p:even"
        ],
        "correctIndex": 3,
        "justification": "jQuery's :even pseudo-selector matches elements at index 0, 2, 4, ... (zero-based, so visually 1st, 3rd, 5th). :nth-child(even) is the CSS-native version matching the 2nd, 4th, etc. Also available: :odd.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#list li:even\").css(\"background\", \"coral\").css(\"color\", \"white\");\n$(\"#list li:odd\").css(\"background\", \"#eee\");\n</script></body>"
    },
    {
        "question": "What does the :first jQuery selector return?",
        "options": [
            "A type of loop.",
            "The first child of the DOM.",
            "The first matched element in the jQuery collection.",
            "An animation."
        ],
        "correctIndex": 2,
        "justification": "$('.box:first') returns only the first .box in the document. Alternative: $('.box').first(). Both operate on matched set. :first is shorthand for :eq(0).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div class=\"box\">One</div><div class=\"box\">Two</div><div class=\"box\">Three</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\".box:first\").css({\"background\":\"teal\",\"color\":\"white\",\"padding\":\"10px\",\"margin\":\"4px\"});\n</script></body>"
    },
    {
        "question": "How do you select an element by attribute value in jQuery?",
        "options": [
            "$('[input.email]')",
            "$('input[name=\"email\"]')",
            "$('input@email')",
            "$('input->name=email')"
        ],
        "correctIndex": 1,
        "justification": "Attribute selectors work like CSS: [name=\"email\"], [data-id], [href^=\"https\"] (starts with), [href$=\".pdf\"] (ends with), [class*=\"btn\"] (contains).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input name=\"email\" placeholder=\"email\"><input name=\"phone\" placeholder=\"phone\"><input name=\"email\" placeholder=\"email2\"><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"input[name='email']\").css({\"border\":\"2px solid teal\",\"padding\":\"4px\"});\n</script></body>"
    },
    {
        "question": "What does :visible select?",
        "options": [
            "Elements in the viewport.",
            "Elements that occupy space in the layout (display not none, visibility not hidden, no zero dimensions).",
            "Only <body>.",
            "Elements with color."
        ],
        "correctIndex": 1,
        "justification": ":visible matches elements that are rendered (have layout). It's the inverse of :hidden. Useful for showing/hiding toggles, wizard steps, accordion panels.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"t\">Toggle</button><p id=\"a\">Visible paragraph</p><p id=\"b\" style=\"display:none;\">Hidden paragraph</p><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nfunction report(){ $(\"#o\").text(\":visible count = \" + $(\"p:visible\").length + \" | #a is visible: \" + $(\"#a\").is(\":visible\") + \" | #b is visible: \" + $(\"#b\").is(\":visible\")); }\nreport();\n$(\"#t\").click(() => { $(\"#b\").toggle(); report(); });\n</script></body>"
    },
    {
        "question": "What does .find() do compared to .children()?",
        "options": [
            ".children() searches all levels.",
            ".find() searches all descendants; .children() only returns direct children.",
            ".find() is deprecated.",
            "They are identical."
        ],
        "correctIndex": 1,
        "justification": ".find('p') searches any depth of descendants. .children('p') returns only immediate children. Use .find() for deep querying, .children() for one level.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"root\"><p>Direct child</p><section><p>Nested p</p><div><p>Deeply nested p</p></div></section></div><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#o\").html(\"children('p') = \" + $(\"#root\").children(\"p\").length + \"<br>find('p') = \" + $(\"#root\").find(\"p\").length);\n</script></body>"
    },
    {
        "question": "Which selector matches inputs that are currently :checked?",
        "options": [
            "input:selected",
            "input:on",
            "input:active",
            "input:checked"
        ],
        "correctIndex": 3,
        "justification": ":checked matches checked checkboxes and radios (and <option> elements that are selected, in jQuery). Great for reading user selections — $('input[name=\"plan\"]:checked').val().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><label><input type=\"checkbox\" value=\"A\" checked> A</label><label><input type=\"checkbox\" value=\"B\"> B</label><label><input type=\"checkbox\" value=\"C\" checked> C</label><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nfunction report(){ const vals = $(\"input:checked\").map(function(){ return this.value; }).get(); $(\"#o\").text(\"Checked: \" + vals.join(\", \")); }\n$(\"input\").change(report); report();\n</script></body>"
    },
    {
        "question": "What does .html() do?",
        "options": [
            "Gets or sets the inner HTML of an element — like .innerHTML but cross-browser.",
            "Triggers an animation.",
            "Same as .text().",
            "Reads the HTML version of the document."
        ],
        "correctIndex": 0,
        "justification": ".html() without args gets innerHTML. With an argument, it sets (and parses HTML). For plain text use .text() — safer and faster. Never pass untrusted input to .html() (XSS risk).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\">Original <b>bold</b> text</div><button id=\"get\">Get</button><button id=\"set\">Set</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#get\").click(() => { $(\"#o\").text(\"Current html: \" + $(\"#box\").html()); });\n$(\"#set\").click(() => { $(\"#box\").html(\"<i>New HTML</i> with <span style='color:teal;'>span</span>\"); });\n</script></body>"
    },
    {
        "question": "What is the difference between .append() and .prepend()?",
        "options": [
            "They are the same.",
            ".prepend() removes content.",
            ".append() inserts at the end of the parent; .prepend() inserts at the beginning.",
            ".append() replaces content."
        ],
        "correctIndex": 2,
        "justification": "Both insert content into the parent. .append() puts the new node after existing children; .prepend() puts it before. Complements .after() and .before() (which insert as siblings).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"border:1px solid #888;padding:10px;\">Existing</div><button id=\"a\">append</button><button id=\"p\">prepend</button><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nlet n = 0;\n$(\"#a\").click(() => { $(\"#box\").append(\"<p>Appended \" + (++n) + \"</p>\"); });\n$(\"#p\").click(() => { $(\"#box\").prepend(\"<p style='color:teal;'>Prepended \" + (++n) + \"</p>\"); });\n</script></body>"
    },
    {
        "question": "What does .text() do with no arguments?",
        "options": [
            "Clears the element.",
            "Returns the combined text content of all matched elements (no HTML).",
            "Returns HTML.",
            "Triggers an event."
        ],
        "correctIndex": 1,
        "justification": ".text() gets or sets plain text — no HTML parsing, so it is safer than .html(). .text() on multiple elements concatenates their text. Setting strips tags (as innerText does).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div class=\"t\"><b>Hello</b></div><div class=\"t\"><i>World</i></div><button id=\"b\">Read .text()</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").click(() => { $(\"#o\").text(\".text() returns: '\" + $(\".t\").text() + \"'\"); });\n</script></body>"
    },
    {
        "question": "What does .attr() do?",
        "options": [
            "Same as .prop().",
            "Gets or sets HTML attributes (id, href, src, data-*).",
            "Removes an element.",
            "Animates an element."
        ],
        "correctIndex": 1,
        "justification": ".attr('href') gets, .attr('href','new') sets. Use .prop() for boolean properties like checked, disabled, selected (jQuery 1.6+). Use .data() for data-* attributes.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><a id=\"link\" href=\"https://example.com\" data-role=\"external\">Link</a><button id=\"g\">Get href</button><button id=\"s\">Set href</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#g\").click(() => { $(\"#o\").text(\"href = \" + $(\"#link\").attr(\"href\") + \" | data-role = \" + $(\"#link\").data(\"role\")); });\n$(\"#s\").click(() => { $(\"#link\").attr(\"href\", \"https://example.org\"); $(\"#o\").text(\"href updated\"); });\n</script></body>"
    },
    {
        "question": "What is the difference between .attr('checked') and .prop('checked')?",
        "options": [
            ".prop only works on inputs.",
            "They are identical.",
            ".attr is deprecated.",
            ".attr returns the initial/default state; .prop returns the live state (what the user checked)."
        ],
        "correctIndex": 3,
        "justification": "For boolean attributes, .prop() is the right choice. .attr('checked') reflects the HTML attribute (initial state). .prop('checked') reflects the live DOM property (current state). Always use .prop for checked/disabled/selected.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"cb\" type=\"checkbox\"> Click to toggle<br><br><button id=\"g\">Read</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#g\").click(() => { $(\"#o\").html(\"attr('checked') = \" + $(\"#cb\").attr(\"checked\") + \"<br>prop('checked') = \" + $(\"#cb\").prop(\"checked\")); });\n</script></body>"
    },
    {
        "question": "How do you add a CSS class to an element in jQuery?",
        "options": [
            ".css('active')",
            ".setClass('active')",
            ".class('active')",
            ".addClass('active')"
        ],
        "correctIndex": 3,
        "justification": ".addClass('active') appends a class. Siblings: .removeClass(), .toggleClass(), .hasClass(). All accept space-separated multiple classes or a function for dynamic values.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"padding:20px;background:#eee;transition:all 0.3s;\">Click buttons</div><br><button id=\"add\">addClass</button><button id=\"rem\">removeClass</button><button id=\"tog\">toggleClass</button><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst style = document.createElement(\"style\"); style.textContent = \".active{background:teal !important;color:white;transform:scale(1.1);}\"; document.head.appendChild(style);\n$(\"#add\").click(() => $(\"#box\").addClass(\"active\"));\n$(\"#rem\").click(() => $(\"#box\").removeClass(\"active\"));\n$(\"#tog\").click(() => $(\"#box\").toggleClass(\"active\"));\n</script></body>"
    },
    {
        "question": "What does .css({color: 'red', fontSize: '20px'}) do?",
        "options": [
            "Applies inline styles to all matched elements.",
            "Reads CSS from a file.",
            "Adds a class.",
            "Loads a stylesheet."
        ],
        "correctIndex": 0,
        "justification": ".css() sets inline styles (like element.style). Accepts a property/value pair or an object of many. For reusable styling prefer .addClass with a defined stylesheet.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div class=\"box\">Box 1</div><div class=\"box\">Box 2</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\".box\").css({\"background\":\"teal\",\"color\":\"white\",\"padding\":\"15px\",\"margin\":\"5px\",\"border-radius\":\"6px\",\"font-weight\":\"bold\"});\n</script></body>"
    },
    {
        "question": "What does .remove() do to an element?",
        "options": [
            "Disables it.",
            "Hides it.",
            "Empties its inner content.",
            "Removes it from the DOM and cleans up jQuery data/events."
        ],
        "correctIndex": 3,
        "justification": ".remove() takes the element out of the document AND cleans up jQuery event handlers and data. Use .detach() to preserve data/events (useful for reattaching later). .empty() removes children but keeps the element.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>One</li><li id=\"target\">Two</li><li>Three</li></ul><button id=\"rem\">Remove #target</button><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#rem\").click(() => { $(\"#target\").remove(); });\n</script></body>"
    },
    {
        "question": "What does .val() do?",
        "options": [
            "Gets or sets the value of form fields (input, select, textarea).",
            "Same as .text().",
            "Validates input.",
            "Adds a tooltip."
        ],
        "correctIndex": 0,
        "justification": ".val() reads/sets form values. .val() gets the current value. .val('new') sets it. For checkbox/radio groups, use .val() on the :checked one or a $().map() over the collection.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"i\" value=\"initial\"><button id=\"g\">Get</button><button id=\"s\">Set</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#g\").click(() => { $(\"#o\").text(\"value = \" + $(\"#i\").val()); });\n$(\"#s\").click(() => { $(\"#i\").val(\"Updated by jQuery\"); });\n</script></body>"
    },
    {
        "question": "Which jQuery method binds a click handler?",
        "options": [
            ".onClick()",
            ".whenClick()",
            ".bindClick()",
            ".click() or .on('click', fn)"
        ],
        "correctIndex": 3,
        "justification": ".click(fn) is shorthand for .on('click', fn). Modern code prefers .on() because it supports delegation and multiple events. Both work — .on() is more flexible.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Click me</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").on(\"click\", () => { $(\"#o\").append(\"Clicked! \"); });\n</script></body>"
    },
    {
        "question": "How do you attach both mouseenter and mouseleave with one call?",
        "options": [
            ".hover(fnIn, fnOut)",
            ".on('mouse', fn)",
            ".mouse(fn1, fn2)",
            ".on('hover', fn)"
        ],
        "correctIndex": 0,
        "justification": ".hover(enterFn, leaveFn) is shorthand for .mouseenter(enterFn).mouseleave(leaveFn). It uses mouseenter/mouseleave (not mouseover/mouseout), so it doesn't fire repeatedly on child elements — perfect for hover effects.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"width:200px;height:100px;background:teal;color:white;display:flex;align-items:center;justify-content:center;transition:all 0.3s;\">Hover me</div><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#box\").hover(\n  function(){ $(this).css({\"background\":\"coral\",\"transform\":\"scale(1.1)\"}); $(\"#o\").text(\"mouseenter\"); },\n  function(){ $(this).css({\"background\":\"teal\",\"transform\":\"scale(1)\"}); $(\"#o\").text(\"mouseleave\"); }\n);\n</script></body>"
    },
    {
        "question": "Which jQuery event listens for touch taps on mobile?",
        "options": [
            "gesture",
            "click only",
            "swipe",
            "touchstart / touchend / touchmove / tap"
        ],
        "correctIndex": 3,
        "justification": "jQuery exposes native touch events: .on('touchstart'), .on('touchend'), .on('touchmove'), .on('touchcancel'). 'tap' is jQuery Mobile only. For simple taps, 'click' works on mobile with a ~300ms delay (avoidable with touch-action CSS or pointer events).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"width:200px;height:100px;background:teal;color:white;display:flex;align-items:center;justify-content:center;user-select:none;\">Touch me</div><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#box\").on(\"touchstart\", (e) => { e.preventDefault(); $(\"#box\").css(\"background\",\"coral\"); $(\"#o\").text(\"touchstart fired\"); });\n$(\"#box\").on(\"touchend\", () => { $(\"#box\").css(\"background\",\"teal\"); $(\"#o\").text(\"touchend fired\"); });\n$(\"#box\").on(\"click\", () => { $(\"#o\").text(\"click also works on touch devices\"); });\n</script></body>"
    },
    {
        "question": "How do you attach multiple events to the same handler in jQuery?",
        "options": [
            ".on('click change', fn)",
            ".on(['click','change'], fn)",
            ".multi('click change', fn)",
            ".bind('click', 'change', fn)"
        ],
        "correctIndex": 0,
        "justification": ".on('click change keyup', fn) binds one handler to multiple events. Check e.type inside the handler if you need to differentiate. This is more efficient than multiple .on() calls.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><input id=\"i\" placeholder=\"Type or click\"><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#i\").on(\"click change keyup focus\", function(e){ $(\"#o\").text(\"Event fired: \" + e.type); });\n</script></body>"
    },
    {
        "question": "What is event delegation with .on() in jQuery?",
        "options": [
            "Removing all events.",
            "Using setTimeout.",
            "Binding events to parent elements so they work for current AND future children (via selector argument).",
            "Binding to window."
        ],
        "correctIndex": 2,
        "justification": "$(parent).on('click', '.child', fn) binds one listener on the parent that fires when the event bubbles from any matching .child — including children added later. Essential for dynamic lists. Replaces deprecated .live() and .delegate().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul id=\"list\"><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul><button id=\"add\">Add item</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#list\").on(\"click\", \"li\", function(){ $(\"#o\").text(\"Clicked: \" + $(this).text()); });\n$(\"#add\").click(() => { $(\"#list\").append(\"<li>Item \" + ($(\"#list li\").length + 1) + \"</li>\"); });\n</script></body>"
    },
    {
        "question": "How do you stop the default action of an event in jQuery?",
        "options": [
            "event.stop()",
            "event.block()",
            "event.stopDefault()",
            "event.preventDefault() or return false from handler"
        ],
        "correctIndex": 3,
        "justification": "event.preventDefault() stops the default (form submit, link nav). Returning false from a jQuery handler does BOTH preventDefault AND stopPropagation. For just stopping bubbling, use event.stopPropagation().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><a id=\"link\" href=\"https://example.com\">This link will NOT navigate</a><br><br><form id=\"f\"><input placeholder=\"Type\"><button>Submit (prevented)</button></form><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#link\").click((e) => { e.preventDefault(); $(\"#o\").text(\"Link click prevented.\"); });\n$(\"#f\").submit((e) => { e.preventDefault(); $(\"#o\").text(\"Form submit prevented.\"); });\n</script></body>"
    },
    {
        "question": "How do you remove a specific event handler in jQuery?",
        "options": [
            ".off('click', fn) or .off('click.ns')",
            ".unbind()",
            ".detach()",
            ".remove()"
        ],
        "correctIndex": 0,
        "justification": ".off() removes handlers bound with .on(). To remove a specific handler pass the same function reference. Use namespaces: .on('click.myapp', fn) then .off('click.myapp') removes all myapp click handlers — great for cleanup.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Click me</button><button id=\"off\">Remove handler</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nfunction handler(){ $(\"#o\").append(\"Clicked! \"); }\n$(\"#b\").on(\"click\", handler);\n$(\"#off\").click(() => { $(\"#b\").off(\"click\", handler); $(\"#o\").append(\"<br>Handler removed.\"); });\n</script></body>"
    },
    {
        "question": "How do you trigger a click event programmatically?",
        "options": [
            ".call('click')",
            ".trigger('click')",
            ".invoke('click')",
            ".fire('click')"
        ],
        "correctIndex": 1,
        "justification": ".trigger('click') fires the event AND any default action (like following a link). .triggerHandler('click') only calls handlers (no default behavior). Native el.click() also works.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Auto-clicked</button><button id=\"t\">Trigger it</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").on(\"click\", () => { $(\"#o\").append(\"Handler fired. \"); });\n$(\"#t\").click(() => { $(\"#b\").trigger(\"click\"); });\n</script></body>"
    },
    {
        "question": "What is the advantage of namespaced events in jQuery?",
        "options": [
            "Events become global.",
            "Easily remove/trigger only related handlers (e.g., .off('click.myPlugin')) without touching other handlers on the same element.",
            "Faster execution.",
            "Replaces .on()."
        ],
        "correctIndex": 1,
        "justification": "Use a name after a dot: .on('click.myapp', fn). Then .off('click.myapp') removes only your handlers — even if other plugins also listen to click on the element. Perfect for widget/plugin cleanup.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Click</button><button id=\"clear\">Clear myApp handlers</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").on(\"click.other\", () => { $(\"#o\").append(\"[other] \"); });\n$(\"#b\").on(\"click.myapp\", () => { $(\"#o\").append(\"[myapp] \"); });\n$(\"#clear\").click(() => { $(\"#b\").off(\"click.myapp\"); $(\"#o\").append(\"— myapp handlers removed. \"); });\n</script></body>"
    },
    {
        "question": "How does one() differ from on() in jQuery?",
        "options": [
            "one() binds to one element only.",
            "one() is deprecated.",
            "one() runs once then auto-removes itself.",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": ".one('click', fn) binds a handler that fires ONCE then is removed automatically. Ideal for 'read more' buttons, welcome-modal dismissals, or any action that should only happen once.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Fires once</button><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").one(\"click\", () => { $(\"#o\").append(\"Fired (handler auto-removed). \"); });\n</script></body>"
    },
    {
        "question": "What is the difference between .hide() and .css('display', 'none')?",
        "options": [
            ".hide() is deprecated.",
            "They are identical.",
            ".hide() remembers the previous display value (e.g., inline, flex) and restores it on .show().",
            ".hide() is slower."
        ],
        "correctIndex": 2,
        "justification": ".hide() stores the original display value so .show() can restore it. Directly setting display:none loses information (e.g., a 'flex' container would revert to 'block'). For static hiding, CSS is fine; for toggling, use .hide()/.show()/.toggle().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"display:flex;gap:10px;background:#eee;padding:10px;\"><span>A</span><span>B</span></div><button id=\"h\">hide</button><button id=\"s\">show</button><button id=\"t\">toggle</button><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#h\").click(() => $(\"#box\").hide());\n$(\"#s\").click(() => $(\"#box\").show());\n$(\"#t\").click(() => $(\"#box\").toggle());\n</script></body>"
    },
    {
        "question": "What does .fadeIn(400) do?",
        "options": [
            "Fades out.",
            "Shows the element with an opacity transition over 400ms.",
            "Loads an image.",
            "Sets opacity: 0.4."
        ],
        "correctIndex": 1,
        "justification": ".fadeIn(ms) shows the element by animating opacity from 0 to 1 over the duration. Siblings: .fadeOut(), .fadeToggle(), .fadeTo(ms, 0.5). All accept a callback fired when complete.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"width:200px;height:100px;background:teal;display:none;\"></div><br><button id=\"in\">fadeIn</button><button id=\"out\">fadeOut</button><button id=\"tog\">fadeToggle</button><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#in\").click(() => $(\"#box\").fadeIn(500));\n$(\"#out\").click(() => $(\"#box\").fadeOut(500));\n$(\"#tog\").click(() => $(\"#box\").fadeToggle(500));\n</script></body>"
    },
    {
        "question": "What does .slideUp() do?",
        "options": [
            "Moves the element up visually.",
            "Slides the browser window.",
            "Scrolls the page.",
            "Animates the element's height to 0 (collapsing it), then hides it."
        ],
        "correctIndex": 3,
        "justification": ".slideUp() animates height (and padding/margin) to 0, collapsing the element like an accordion. .slideDown() reverses. .slideToggle() alternates — the classic accordion pattern.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Toggle panel</button><div id=\"panel\" style=\"background:#eee;padding:20px;border:1px solid #888;\">This panel slides up and down.</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").click(() => $(\"#panel\").slideToggle(400));\n</script></body>"
    },
    {
        "question": "How do you chain an animation callback in jQuery?",
        "options": [
            "Callbacks are not supported.",
            ".animate(props).callback(fn)",
            ".animate(props).then(fn)",
            ".animate(props, fn)"
        ],
        "correctIndex": 3,
        "justification": "The last argument to any animation is a callback run when it finishes: $('x').fadeOut(400, function(){ /* done */ }). Alternatively use .promise().done(fn) to wait for a queue of animations.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Animate</button><div id=\"box\" style=\"width:100px;height:100px;background:teal;\"></div><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").click(() => {\n  $(\"#box\").animate({width:\"200px\",height:\"200px\",opacity:0.5}, 800, function(){ $(\"#o\").text(\"Animation complete!\"); });\n});\n</script></body>"
    },
    {
        "question": "How do you stop all running animations on an element?",
        "options": [
            ".end()",
            ".cancel()",
            ".stop()",
            ".halt()"
        ],
        "correctIndex": 2,
        "justification": ".stop() halts the current animation on the queue. .stop(true) clears the whole queue. .stop(true, true) jumps to the end of the current animation. .finish() jumps to the end of ALL queued animations. Critical for smooth rapid-click interactions.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"b\">Animate</button><button id=\"s\">Stop</button><div id=\"box\" style=\"width:100px;height:100px;background:teal;\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").click(() => { $(\"#box\").animate({left:\"300px\"}, 2000); });\n$(\"#s\").click(() => { $(\"#box\").stop(); });\n</script></body>"
    },
    {
        "question": "What does chaining mean in jQuery?",
        "options": [
            "Using jQuery.each.",
            "Using semicolons.",
            "Calling methods one after another on the same jQuery object, since most methods return the object.",
            "Calling .done() on AJAX."
        ],
        "correctIndex": 2,
        "justification": "Because most jQuery methods return `this`, you can chain: $('#x').addClass('a').css('color','red').fadeIn(). This is a core jQuery pattern — concise and readable. Use .end() to go back one step in the chain.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"box\" style=\"display:none;\">Styled via chaining</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#box\").addClass(\"active\").css({\"background\":\"teal\",\"color\":\"white\",\"padding\":\"20px\"}).fadeIn(500);\n</script></body>"
    },
    {
        "question": "What does .each() do?",
        "options": [
            "Runs async.",
            "Loops over each element in the jQuery collection, calling a callback with index and element.",
            "Loads JSON.",
            "Loops over numbers."
        ],
        "correctIndex": 1,
        "justification": "$('li').each(function(i, el){ ... }) iterates with `this` bound to the raw element and (i, el) as arguments. Return false to break early. For arrays/objects, use $.each(arr, fn).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul><li>A</li><li>B</li><li>C</li></ul><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nlet out = [];\n$(\"li\").each(function(i, el){ out.push(i + \": \" + $(el).text()); $(el).css(\"color\", i % 2 ? \"teal\" : \"coral\"); });\n$(\"#o\").html(out.join(\"<br>\"));\n</script></body>"
    },
    {
        "question": "What does .closest() do?",
        "options": [
            "Finds the first child.",
            "Finds the nearest sibling.",
            "Finds the nearest ancestor (including itself) that matches the selector.",
            "Removes the element."
        ],
        "correctIndex": 2,
        "justification": ".closest('.card') walks UP the DOM from the current element until it finds a matching ancestor. Perfect for delegation: when a button inside a card is clicked, use $(this).closest('.card') to find the containing card.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div class=\"card\" data-id=\"42\" style=\"border:1px solid #888;padding:10px;margin:8px;\"><button class=\"btn\">Delete</button> Card 42</div><div class=\"card\" data-id=\"43\" style=\"border:1px solid #888;padding:10px;margin:8px;\"><button class=\"btn\">Delete</button> Card 43</div><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\".btn\").click(function(){ const id = $(this).closest(\".card\").data(\"id\"); $(\"#o\").text(\"Clicked card id: \" + id); });\n</script></body>"
    },
    {
        "question": "What does .filter() do versus .find()?",
        "options": [
            ".filter() searches up.",
            ".find() narrows the collection.",
            ".filter() narrows the current collection; .find() searches descendants of each element.",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": "$('li').filter('.active') reduces the matched set to those with .active. $('ul').find('li') searches inside each ul for descendants. Complement .not(), .has(), and .is().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul><li class=\"active\">Active</li><li>Inactive</li><li class=\"active\">Active 2</li></ul><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst active = $(\"li\").filter(\".active\");\n$(\"#o\").text(\"filter('.active') matched \" + active.length + \" items.\");\nactive.css({\"font-weight\":\"bold\",\"color\":\"teal\"});\n</script></body>"
    },
    {
        "question": "Which jQuery method is the simplest way to GET JSON?",
        "options": [
            "$.getJSON(url, cb)",
            "$.json(url)",
            "$.fetch(url)",
            "$.ajaxJSON()"
        ],
        "correctIndex": 0,
        "justification": "$.getJSON(url, data, success) fetches JSON in one call and auto-parses it. Native equivalent: fetch(url).then(r => r.json()).then(success). jQuery wraps XMLHttpRequest; fetch is the modern standard.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">Loading...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.getJSON(\"https://jsonplaceholder.typicode.com/posts/1\", function(data){ $(\"#o\").text(\"$.getJSON success:\\nTitle: \" + data.title); });\n</script></body>"
    },
    {
        "question": "Which jQuery method is the standard for AJAX POST?",
        "options": [
            "$.upload(url)",
            "$.push(url)",
            "$.post(url, data, cb)",
            "$.send(url)"
        ],
        "correctIndex": 2,
        "justification": "$.post(url, data, success, dataType) sends a form-encoded POST by default. For JSON, either pass an object (jQuery form-encodes) or set contentType: 'application/json' with JSON.stringify via $.ajax.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">POSTing...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.post(\"https://jsonplaceholder.typicode.com/posts\", {title:\"hi\", body:\"jQuery post\", userId:1}, function(data){ $(\"#o\").text(\"$.post success:\\n\" + JSON.stringify(data, null, 2)); }, \"json\");\n</script></body>"
    },
    {
        "question": "What is the full form of jQuery AJAX?",
        "options": [
            "$.request(url)",
            "$.xhr(url)",
            "$.ajax({url, method, data, success, error})",
            "$.fetchJSON(url)"
        ],
        "correctIndex": 2,
        "justification": "$.ajax is the all-in-one: pass url, method, data, contentType, dataType, success, error, complete — and more. $.get/$.post/$.getJSON are shortcuts for $.ajax. All return a jqXHR object (Promise-like).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">Loading...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.ajax({\n  url: \"https://jsonplaceholder.typicode.com/posts/1\",\n  method: \"GET\",\n  dataType: \"json\",\n  success: function(data){ $(\"#o\").text(\"$.ajax success:\\nTitle: \" + data.title); },\n  error: function(xhr, status, err){ $(\"#o\").text(\"Error: \" + status + \" — \" + err); }\n});\n</script></body>"
    },
    {
        "question": "What does the .done() callback on a jQuery AJAX call receive?",
        "options": [
            "The jqXHR object.",
            "The URL.",
            "undefined.",
            "The parsed response data (for $.ajax with dataType: 'json')."
        ],
        "correctIndex": 3,
        "justification": "The .done(fn) callback receives parsed data, textStatus, and jqXHR. .fail(fn) receives jqXHR, textStatus, errorThrown. .always(fn) always fires (equivalent to .finally()). Same pattern as native Promise .then/.catch/.finally.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">Loading...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.getJSON(\"https://jsonplaceholder.typicode.com/posts/1\")\n  .done(function(data){ $(\"#o\").text(\".done: title = \" + data.title); })\n  .fail(function(xhr){ $(\"#o\").text(\".fail: status \" + xhr.status); })\n  .always(function(){ $(\"#o\").append(\"\\n.always: finished (success or fail)\"); });\n</script></body>"
    },
    {
        "question": "How do you set a custom request header in $.ajax?",
        "options": [
            "header: 'X-Token: abc'",
            "xhrHeader: 'abc'",
            "custom: {token: 'abc'}",
            "headers: {'X-Token': 'abc'}"
        ],
        "correctIndex": 3,
        "justification": "Pass headers: { 'X-Token': 'abc', 'Accept': 'application/json' } in the $.ajax options. This maps exactly to fetch(url, {headers: {...}}).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">Sending...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.ajax({\n  url: \"https://jsonplaceholder.typicode.com/posts/1\",\n  headers: {\"X-Custom-Header\": \"deepseek\"},\n  dataType: \"json\"\n}).done(function(data){ $(\"#o\").text(\"Custom header sent. Title: \" + data.title); });\n</script></body>"
    },
    {
        "question": "How do you POST JSON via jQuery $.ajax?",
        "options": [
            "json: obj",
            "data: obj",
            "data: {json: obj}",
            "data: JSON.stringify(obj), contentType: 'application/json'"
        ],
        "correctIndex": 3,
        "justification": "By default jQuery form-encodes objects (application/x-www-form-urlencoded). For JSON, stringify manually AND set contentType. Fetch equivalent: fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(obj)}).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">POSTing JSON...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.ajax({\n  url: \"https://jsonplaceholder.typicode.com/posts\",\n  method: \"POST\",\n  contentType: \"application/json\",\n  data: JSON.stringify({title: \"hi\", body: \"jQuery JSON\", userId: 1}),\n  dataType: \"json\"\n}).done(function(data){ $(\"#o\").text(\"Success:\\n\" + JSON.stringify(data, null, 2)); });\n</script></body>"
    },
    {
        "question": "Which jQuery AJAX method loads HTML into an element in one line?",
        "options": [
            "$('#x').fetch(url)",
            "$.loadHTML(url)",
            "$('#x').load(url)",
            "$.ajax.load(url)"
        ],
        "correctIndex": 2,
        "justification": "$(selector).load(url) fetches HTML and injects it into the matched element. Bonus: $(selector).load('url #id') loads only that specific ID from the response. Native equivalent requires fetch + .then(res => res.text()) + el.innerHTML = ...",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div id=\"o\" style=\"border:1px solid #888;padding:10px;min-height:40px;\">Click to load</div><button id=\"b\">Load HTML</button><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#b\").click(() => {\n  $(\"#o\").load(\"https://jsonplaceholder.typicode.com/posts/1 .title, https://jsonplaceholder.typicode.com/posts/1\", function(res, status){ if (status === \"error\") $(\"#o\").html(\"<i>Load failed — try the fetch version instead.</i>\"); });\n  setTimeout(() => { if (!$(\"#o\").text().trim()) $(\"#o\").html(\"<i>Tip: .load() needs same-origin. Cross-origin APIs use JSON instead.</i>\"); }, 1000);\n});\n</script></body>"
    },
    {
        "question": "What is the fetch() equivalent of $.ajax({method:'DELETE', url})?",
        "options": [
            "fetch(url).delete()",
            "fetch.delete(url)",
            "fetch(url, {method: 'DELETE'})",
            "$.delete(url)"
        ],
        "correctIndex": 2,
        "justification": "All HTTP methods use the same fetch signature — just set method: 'DELETE'. jQuery: $.ajax({url, method:'DELETE'}). Both are equivalent; jQuery wraps XHR; fetch is native.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">Deleting...</pre><script>\nfetch(\"https://jsonplaceholder.typicode.com/posts/1\", {method: \"DELETE\"}).then(r => { document.getElementById(\"o\").textContent = \"fetch DELETE status: \" + r.status; });\n</script></body>"
    },
    {
        "question": "What is a jqXHR object?",
        "options": [
            "A JSON parser.",
            "A DOM element.",
            "A custom XMLHttpRequest wrapper returned by $.ajax, with Promise-like methods (.done, .fail, .always, .then).",
            "A CSS animation."
        ],
        "correctIndex": 2,
        "justification": "jqXHR wraps XMLHttpRequest and adds Promise methods. You can chain .done(fn).fail(fn).always(fn). It also exposes .abort(), .status, .statusText, .responseText. Modern code often uses the native fetch Promise instead.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\">Loading...</pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst jq = $.getJSON(\"https://jsonplaceholder.typicode.com/posts/1\");\njq.done(d => $(\"#o\").text(\"jqXHR .done: title=\" + d.title));\nconsole.log(\"Type:\", jq.constructor.name);\n</script></body>"
    },
    {
        "question": "How do you abort a jQuery AJAX request?",
        "options": [
            "$.cancel()",
            "Not possible.",
            ".abort() on the jqXHR object",
            ".stop()"
        ],
        "correctIndex": 2,
        "justification": "Save the jqXHR: const req = $.ajax(...); req.abort(). The fail callback fires with textStatus 'abort'. Fetch equivalent: AbortController + controller.abort().",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"s\">Start</button><button id=\"a\">Abort</button><pre id=\"o\"></pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nlet req;\n$(\"#s\").click(() => {\n  $(\"#o\").text(\"Loading...\");\n  req = $.getJSON(\"https://jsonplaceholder.typicode.com/posts\").fail(function(xhr, status){ if (status === \"abort\") $(\"#o\").text(\"Aborted by user.\"); });\n});\n$(\"#a\").click(() => { if (req) req.abort(); });\n</script></body>"
    },
    {
        "question": "What does $.extend() do?",
        "options": [
            "Animates elements.",
            "Extends the page.",
            "Loads a plugin.",
            "Shallow merges objects into the first one; $.extend(true, {}, a, b) does a deep merge."
        ],
        "correctIndex": 3,
        "justification": "$.extend({}, a, b) copies a and b's properties into a new {}. Pass true as the first arg for a deep merge. Used internally by many plugins and by jQuery itself for defaults + options merging.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst defaults = {color:\"teal\", size:10, nested:{a:1}};\nconst user = {size:20, nested:{b:2}};\nconst merged = $.extend(true, {}, defaults, user);\n$(\"#o\").text(\"Merged:\\n\" + JSON.stringify(merged, null, 2));\n</script></body>"
    },
    {
        "question": "What does $.each() do?",
        "options": [
            "Loads JSON.",
            "Loops over DOM only.",
            "Loops over arrays or objects, calling a callback (index/key, value).",
            "Same as .each() but for primitives."
        ],
        "correctIndex": 2,
        "justification": "$.each(collection, fn) is the utility version of .each(). Works on plain arrays, objects, and array-likes. Return false to break early. Complement $.map() returns a new array.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nlet out = [];\n$.each({a:1, b:2, c:3}, (k, v) => out.push(k + \"=\" + v));\n$.each([10,20,30], (i, v) => out.push(\"[\" + i + \"]=\" + v));\n$(\"#o\").text(out.join(\"\\n\"));\n</script></body>"
    },
    {
        "question": "What does $.trim() do?",
        "options": [
            "Removes duplicates.",
            "Removes HTML tags.",
            "Deletes the string.",
            "Trims whitespace from both ends of a string."
        ],
        "correctIndex": 3,
        "justification": "$.trim(str) removes leading/trailing whitespace. Now deprecated in favor of native String.prototype.trim(). Both work identically.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst s = \"   hello world   \";\n$(\"#o\").text(\"Original: [\" + s + \"]\\n$.trim: [\" + $.trim(s) + \"]\\nNative .trim: [\" + s.trim() + \"]\");\n</script></body>"
    },
    {
        "question": "What does $.map() do?",
        "options": [
            "Same as .map() on DOM.",
            "Loads images.",
            "Maps keyboard keys.",
            "Returns a NEW array after applying a callback to each element; null/undefined are removed."
        ],
        "correctIndex": 3,
        "justification": "$.map(array, fn) works on any array-like and returns a flattened new array. Returning null/undefined is dropped (useful for filtering). DOM version: $(sel).map(fn).get() returns an array.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst out = $.map([1,2,3,4], x => x % 2 === 0 ? x * 10 : null);\n$(\"#o\").text(\"$.map([1,2,3,4], x => even ? x*10 : null) = \" + JSON.stringify(out));\n</script></body>"
    },
    {
        "question": "Is jQuery still needed in modern web development?",
        "options": [
            "Only for older browsers.",
            "jQuery is deprecated.",
            "It depends — vanilla DOM APIs have caught up, but jQuery is still fine for legacy projects and provides convenient shorthands.",
            "No, always use vanilla JS."
        ],
        "correctIndex": 2,
        "justification": "Modern browsers support querySelectorAll, classList, fetch, Promise, and CSS transitions — so many jQuery roles are replaced. But jQuery remains convenient, safe in legacy code, and still used in many CMSs and older stacks. Never rewrite working code just for fashion.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script>\nconst examples = [\n  \"$('#id')                    → document.getElementById('id')\",\n  \"$('.box')                    → document.querySelectorAll('.box')\",\n  \"$(el).addClass('a')          → el.classList.add('a')\",\n  \"$(el).text('hi')             → el.textContent = 'hi'\",\n  \"$(el).on('click', fn)        → el.addEventListener('click', fn)\",\n  \"$.getJSON(url, cb)           → fetch(url).then(r=>r.json()).then(cb)\"\n];\ndocument.getElementById(\"o\").textContent = \"jQuery → Native:\\n\\n\" + examples.join(\"\\n\");\n</script></body>"
    },
    {
        "question": "How does a jQuery plugin typically get registered?",
        "options": [
            "By editing $.fn (the jQuery prototype): $.fn.myPlugin = function(options){ ... }",
            "By using Object.assign.",
            "Via webpack only.",
            "Plugins cannot be created."
        ],
        "correctIndex": 0,
        "justification": "Assign a function to $.fn.myPlugin. Because every jQuery object inherits from $.fn, $('#x').myPlugin() works. Return this for chaining. Merge options with $.extend({}, defaults, options) inside the plugin.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><div class=\"hi\" style=\"padding:10px;background:#eee;margin:5px;\">Hello</div><div class=\"hi\" style=\"padding:10px;background:#eee;margin:5px;\">World</div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$.fn.shout = function(color){\n  return this.each(function(){ $(this).css({\"color\":color,\"font-weight\":\"bold\",\"text-transform\":\"uppercase\"}); });\n};\n$(\".hi\").shout(\"teal\");\n</script></body>"
    },
    {
        "question": "Why should you avoid using jQuery to manipulate huge lists of elements one-by-one?",
        "options": [
            "Because it is banned.",
            "It is not allowed on mobile.",
            "jQuery cannot manipulate lists.",
            "Because DOM operations are expensive — batch inserts into a DocumentFragment and append once."
        ],
        "correctIndex": 3,
        "justification": "Every append triggers layout/paint. Building markup as a string or with a DocumentFragment, then appending once, is much faster. jQuery's .append with a large string still parses once — much better than 1000 individual .append calls.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><button id=\"slow\">Slow (1000 appends)</button><button id=\"fast\">Fast (1 append)</button><ul id=\"list\"></ul><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\n$(\"#slow\").click(() => {\n  $(\"#list\").empty();\n  const t = performance.now();\n  for (let i=0;i<1000;i++) $(\"#list\").append(\"<li>Item \" + i + \"</li>\");\n  $(\"#o\").text(\"Slow: \" + Math.round(performance.now()-t) + \"ms\");\n});\n$(\"#fast\").click(() => {\n  $(\"#list\").empty();\n  const t = performance.now();\n  let html = \"\";\n  for (let i=0;i<1000;i++) html += \"<li>Item \" + i + \"</li>\";\n  $(\"#list\").append(html);\n  $(\"#o\").text(\"Fast: \" + Math.round(performance.now()-t) + \"ms\");\n});\n</script></body>"
    },
    {
        "question": "Which is true about jQuery and modern Promise/AJAX?",
        "options": [
            "jQuery AJAX is synchronous only.",
            "jQuery has no Promises.",
            "jQuery AJAX returns a jqXHR (Promise-like) with .then/.done/.fail — but does not follow native Promises exactly (e.g., .catch()).",
            "jQuery uses fetch internally."
        ],
        "correctIndex": 2,
        "justification": "jqXHR is thenable and mostly Promise-compatible but has quirks. For new code, prefer native fetch or axios. jQuery's AJAX still powers millions of legacy apps and works fine — but if you need standard Promise interop, wrap with Promise.resolve($.ajax(...)).",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><pre id=\"o\"></pre><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst nativePromise = Promise.resolve($.getJSON(\"https://jsonplaceholder.typicode.com/posts/1\"));\nnativePromise.then(d => { $(\"#o\").text(\"Wrapped in native Promise — title: \" + d.title); });\n</script></body>"
    },
    {
        "question": "How do you iterate over a jQuery selection using native .forEach?",
        "options": [
            "jQuery objects have .forEach().",
            "Not possible.",
            "Convert to array: $els.toArray().forEach(...) or Array.from($els).forEach(...).",
            "Use .each only."
        ],
        "correctIndex": 2,
        "justification": "jQuery objects are array-like, not real arrays. Convert with .toArray(), .get(), or Array.from() / [...] spread. Then standard Array methods work.",
        "demoCode": "<body style=\"font-family:sans-serif;padding:20px;\"><ul><li>A</li><li>B</li><li>C</li></ul><div id=\"o\"></div><script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script><script>\nconst out = [];\nArray.from($(\"li\")).forEach((el, i) => { out.push(i + \":\" + el.textContent); });\n$(\"#o\").text(out.join(\" | \"));\n</script></body>"
    }
];
