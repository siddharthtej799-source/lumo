// Lumi, the Lipiko² pet: says hello in every language, reacts to the page, answers simple questions.
// shortcut: answers are written here by keyword, no AI behind it yet; later Lumi becomes the AI assistant (Lipiko³).
(function () {
  var SVG = '<svg viewBox="0 0 100 110" aria-hidden="true"><defs>' +
    '<radialGradient id="lumiG" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#f6f1ff"/><stop offset=".45" stop-color="#c3aeff"/><stop offset="1" stop-color="#8f73f0"/></radialGradient>' +
    '<radialGradient id="lumiB" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#ffc53a"/></radialGradient></defs>' +
    '<ellipse class="lumi-shadow" cx="50" cy="104" rx="26" ry="4" fill="#000"/>' +
    '<g class="lumi-body">' +
    '<path d="M50 22 C50 14 54 10 58 8" stroke="#8f73f0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle class="lumi-bulb" cx="59" cy="7" r="6" fill="url(#lumiB)"/>' +
    '<ellipse cx="13" cy="68" rx="6" ry="9" fill="#a68bf6" transform="rotate(20 13 68)"/>' +
    '<ellipse class="lumi-arm-r" cx="87" cy="68" rx="6" ry="9" fill="#a68bf6" transform="rotate(-20 87 68)"/>' +
    '<ellipse cx="38" cy="98" rx="9" ry="4.5" fill="#8f73f0"/><ellipse cx="62" cy="98" rx="9" ry="4.5" fill="#8f73f0"/>' +
    '<path d="M50 20 C78 20 90 42 90 64 C90 88 72 99 50 99 C28 99 10 88 10 64 C10 42 22 20 50 20Z" fill="url(#lumiG)"/>' +
    '<ellipse cx="36" cy="36" rx="12" ry="6" fill="#fff" opacity=".35" transform="rotate(-25 36 36)"/>' +
    '<g class="lumi-eye"><ellipse cx="37" cy="58" rx="9" ry="10.5" fill="#fff"/><ellipse cx="63" cy="58" rx="9" ry="10.5" fill="#fff"/>' +
    '<g class="lumi-pupils"><circle cx="37" cy="59" r="5.8" fill="#1b1530"/><circle cx="63" cy="59" r="5.8" fill="#1b1530"/>' +
    '<circle cx="39" cy="56.5" r="2" fill="#fff"/><circle cx="65" cy="56.5" r="2" fill="#fff"/></g></g>' +
    '<ellipse cx="26" cy="73" rx="6" ry="3.5" fill="#ff8fd0" opacity=".6"/><ellipse cx="74" cy="73" rx="6" ry="3.5" fill="#ff8fd0" opacity=".6"/>' +
    '<path d="M44 73 Q50 79 56 73" stroke="#1b1530" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '</g></svg>';

  var MAIL = '<a href="mailto:lumo2.support@gmail.com">lumo2.support@gmail.com</a>';
  function prices() {
    var launch = document.getElementById("launch"), on = launch && !launch.hidden, p = document.querySelectorAll(".price[data-full]");
    if (p.length < 2) return "See <a href=\"#pricing\">Pricing</a>.";
    var left = (document.getElementById("leftText") || {}).textContent || "";
    return on ? "Launch offer for the first 100 buyers (" + left + "):\n• Captions ₹" + p[0].dataset.launch + " (later ₹" + p[0].dataset.full +
      ")\n• Pro ₹" + p[1].dataset.launch + " (later ₹" + p[1].dataset.full + ")\nOne-time, no monthly fees. <a href=\"#pricing\">See plans</a>"
      : "• Captions ₹" + p[0].dataset.full + "\n• Pro ₹" + p[1].dataset.full + "\nOne-time, no monthly fees. <a href=\"#pricing\">See plans</a>";
  }
  // [keywords, answer]: the first topic with a matching keyword answers
  var TOPICS = [
    [["hello", "hi", "hey", "namaste", "namaskaram", "vanakkam", "నమస్", "नमस्", "வணக்க"], "Hello! నమస్తే · नमस्ते · வணக்கம்\nAsk me anything about Lipiko²."],
    [["who are you", "your name", "lumi", "who r u", "evaru", "nuvvu"], "I'm Lumi, the Lipiko² assistant. Today I answer questions here. One day I'll live inside the Lipiko² panel and help you edit too."],
    [["price", "cost", "rate", "₹", "rs", "rupee", "entha", "enta", "dhara", "kitna", "kitne", "evvalavu", "buy", "pay", "offer"], prices],
    [["mac", "macbook", "apple", "ios"], "Not yet, sorry. Lipiko² works on Windows 10 and 11 only for now. Please don't buy it for a Mac."],
    [["trial", "free", "try", "demo"], "Every feature is free for 7 days, no payment needed. Download it from <a href=\"#how\">Get started</a>, then open Premiere Pro › Window › Extensions › Lipiko²."],
    [["language", "telugu", "hindi", "tamil", "kannada", "malayalam", "marathi", "bengali", "english", "bhasha", "bhasa"],
      "Captions in Telugu, Hindi, Tamil and English, plus Kannada, Malayalam, Marathi and Bengali.\nShow them in English letters, your language's own letters, or Mixed. Pro adds English translation."],
    [["translat"], "Pro translates your speech into English captions, offline, by meaning (not word by word). English only, or both lines together."],
    [["install", "size", "gb", "space", "download", "setup", "require", "ram", "gpu", "graphic", "windows", "premiere"],
      "Windows 10/11 and Premiere Pro 2022 or newer, 8 GB RAM.\nOne-time install of about 4 GB (10–30 min). An NVIDIA card makes it faster but is optional. <a href=\"#how\">Get started</a>"],
    [["offline", "internet", "online", "privacy", "private", "upload", "cloud"], "After the first install Lipiko² works fully offline. Your videos never leave your PC."],
    [["limit", "minutes", "length", "long video", "hours"], "No limits: no monthly hours, no video length cap. It runs on your own PC."],
    [["key", "licen", "activat", "code"], "Right after payment your key is shown on screen and emailed to you. Paste it in the panel (badge at the top right). It works offline."],
    [["discount", "coupon", "promo", "tag &"], "Tag & Save: post a video made with Lipiko² using #MadeWithLipiko2 and send us the link. You get ₹100 off Captions or ₹200 off Pro. <a href=\"#tag\">How it works</a>"],
    [["upgrade", "captions to pro", "difference"], "Yes! Start with Captions and upgrade to Pro later by paying the difference. No reinstall."],
    [["refund", "money back", "return"], "If it doesn't work on a supported PC and we can't fix it within 7 days of purchase, you get a full refund. <a href=\"refund.html\">Refund policy</a>"],
    [["sfx", "sound", "effect", "canvas", "reframe", "title", "mogrt", "library", "trim", "zoom", "feature", "what can"],
      "Pro has Fit to canvas, Smart SFX (auto sound effects), a library for your MOGRTs and sounds, titles, zoom & whip, Auto Trim and one-click Premiere effects. <a href=\"#features\">All features</a>"],
    [["what is", "lipiko", "lumo", "about", "plugin", "panel", "extension"],
      "Lipiko² is a panel for Adobe Premiere Pro: word-by-word animated captions in Indian languages and English, plus editing helpers. Runs on your own PC, no monthly fees. <a href=\"#features\">See features</a>"],
    [["contact", "support", "help", "email", "mail", "problem", "error", "not working", "whatsapp"], "Write to " + MAIL + ". A real person replies within 24 hours on working days. Add the panel's \"Copy debug info\" text if something isn't working."],
    [["thank", "thanks", "super", "nice", "cool", "awesome", "bagundi"], "Thank you! Happy editing."]
  ];
  var QUIPS = {
    hello: ["You said hi to a pet. You're officially my favourite visitor.", "Hi! I'd shake hands, but… tiny arms."],
    "who are you": ["Yes, I'm cute. No, I don't do weddings.", "Hobbies: walking left, walking right, judging fonts."],
    price: ["One biryani party vs captions forever. Choose wisely.", "No monthly fees. Your wallet just sighed in relief.", "Pay once, cry never."],
    mac: ["Mac people, I see you. One day. Maybe. Pinky promise.", "Windows only. Even I live on Windows."],
    trial: ["7 days free. No card. No tricks. Only captions.", "Try it. If you don't like it, I'll pretend I'm not hurt."],
    language: ["I speak more languages than your relatives at a wedding.", "Basically a walking dictionary. A small, purple one."],
    translat: ["Fewer funny Google-Translate moments. You're welcome.", "Your mom's jokes, now in English. Mostly."],
    install: ["10–30 minutes. Perfect time for chai.", "4 GB, one time. Like a big lunch, then a long nap."],
    offline: ["Your videos stay home. Like me on weekends.", "Works without internet. Even in a lift."],
    limit: ["Make a 3-hour podcast. I dare you.", "I don't get tired. You might."],
    key: ["Paste the key, done. Easier than finding your charger."],
    upgrade: ["Start small, go Pro later. Character development."],
    discount: ["Free promotion for us, a discount for you. Everybody wins. Mostly you."],
    refund: ["But you won't need it. Trust me, I'm a pet."],
    sfx: ["Smart SFX adds the whoosh, so you don't have to say 'whoosh' out loud.", "Fit to canvas: chopping heads off in 9:16 is a crime."],
    "what is": ["Think of it as an assistant who never asks for a raise.", "You talk, I type. Fair deal."],
    contact: ["Real humans reply. I just walk around and look cute."],
    thank: ["Stop, I'm blushing. Oh wait, my cheeks are always pink."],
    none: ["That one's above my pay grade. I'm paid in pixels.", "Even my antenna has no signal for that one."]
  };
  var FOLLOWUPS = ["Anything else? I'm not going anywhere. I literally live here.", "Next question? I'm on a roll.",
    "More questions? My tiny brain is ready.", "Ask me another one. I love attention."];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  var CHIPS = [["What is Lipiko²?", "what is lipiko"], ["Price", "price"], ["Free trial", "trial"], ["Languages", "language"], ["Mac?", "mac"], ["Get a discount", "discount"], ["Play a sound", "play a sound"], ["Contact", "contact"]];

  function topic(q) {   // the first topic with a matching keyword, or -1
    q = " " + q.toLowerCase() + " ";
    for (var i = 0; i < TOPICS.length; i++) {
      for (var j = 0; j < TOPICS[i][0].length; j++) {
        var k = TOPICS[i][0][j];
        // short Latin keywords must be whole words ("hi" not inside "this")
        var hit = k.length <= 3 && /^[a-z]+$/.test(k) ? new RegExp("[^a-z]" + k + "[^a-z]").test(q) : q.indexOf(k) >= 0;
        if (hit) return i;
      }
    }
    return -1;
  }
  function answer(q) {
    var i = topic(q);
    if (i < 0) return "I don't have an answer for that yet. Write to " + MAIL + " and a human will reply within a day.";
    return typeof TOPICS[i][1] === "function" ? TOPICS[i][1]() : TOPICS[i][1];
  }
  function quip(q) { var i = topic(q); return pick(QUIPS[i < 0 ? "none" : TOPICS[i][0][0]] || FOLLOWUPS); }

  var root = document.createElement("div");
  root.id = "lumi";
  root.innerHTML = '<div class="lumi-chat" role="dialog" aria-label="Chat with Lumi" hidden>' +
    '<div class="lc-head"><span class="lc-dot"></span><b>Lumi</b><small>Lipiko² assistant</small><button class="lc-x" type="button" aria-label="Close chat">×</button></div>' +
    '<div class="lc-log" aria-live="polite"></div><div class="lc-chips"></div>' +
    '<form class="lc-form"><input type="text" maxlength="200" placeholder="Ask me anything…" aria-label="Your question"><button type="submit">Send</button></form></div>' +
    '<div class="lumi-walker"><div class="lumi-bubble" hidden></div>' +
    '<button class="lumi-pet" type="button" aria-label="Chat with Lumi, the Lipiko² helper">' + SVG + '</button></div>';
  document.body.appendChild(root);

  var pet = root.querySelector(".lumi-pet"), bubble = root.querySelector(".lumi-bubble"), chat = root.querySelector(".lumi-chat"),
    log = root.querySelector(".lc-log"), chips = root.querySelector(".lc-chips"), form = root.querySelector(".lc-form"),
    input = form.querySelector("input"), pupils = root.querySelector(".lumi-pupils"), walker = root.querySelector(".lumi-walker"),
    bubbleTimer, asking = false;

  function anim(cls) { root.classList.remove(cls); void root.offsetWidth; root.classList.add(cls); setTimeout(function () { root.classList.remove(cls); }, 1600); }
  function say(text, ms, opts) {   // a speech bubble while the chat is closed; opts: answer buttons [label, key]
    if (!chat.hidden || (asking && !bubble.hidden)) return false;
    bubble.textContent = text; bubble.hidden = false; asking = !!opts; anim("wave"); place();
    if (opts) {
      var row = document.createElement("div"); row.className = "lb-opts";
      opts.forEach(function (o) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o[0];
        b.onclick = function (e) { e.stopPropagation(); reply(o[0], REPLIES[o[1]]); };
        row.appendChild(b);
      });
      bubble.appendChild(row);
    }
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(function () { bubble.hidden = true; asking = false; }, ms || 5000);
    return true;
  }
  function reply(label, html) {   // the visitor tapped an answer in the bubble: carry on in the chat
    asked++; open(); add(label, "me");
    var t = add("•••", "bot typing");
    setTimeout(function () { t.remove(); add(html, "bot"); anim("hop");
      setTimeout(function () { add(pick(FOLLOWUPS), "bot fun"); }, 700); }, 600);
  }
  function add(html, who) {
    var m = document.createElement("div");
    m.className = "lc-msg " + who;
    if (who === "me") m.textContent = html; else m.innerHTML = html;   // visitor text is never parsed as HTML
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  // Lumi's actions: things it does on the page for the visitor, tried before the plain answers
  var tagStep = null, tagLink = "";   // Tag & Save: waiting for the "link", then the "email"
  var TAGMSG = {   // the checker's answers (worker/tag-save.js)
    sent: "Done! Your video checks out. Your code is in your inbox (peek in spam too): ₹100 off Captions or ₹200 off Pro.",
    pending: "Got it! Instagram makes me wait for a human, so the team checks it within a day and emails your code.",
    "not-public": "Your video isn't public yet. Make it public and send me the link again!",
    "no-tag": "I can't find #MadeWithLipiko2 in the title or description. Add it and send me the link again!",
    "not-found": "I couldn't find that video. Is the link right?",
    "already-has-code": "This email already has a code. One per person… nice try though.",
    "link-used": "Someone already used this video. Sneaky!",
    "bad-link": "That link doesn't look right. Paste the full Instagram or YouTube link.",
    "bad-email": "That email looks off. Try again?",
    "too-many": "Whoa, too many tries today. Come back tomorrow!",
    "try-later": "My antenna lost signal. Try again in a bit, or write to lumo2.support@gmail.com."
  };
  function has(q, words) { return words.some(function (w) { return q.indexOf(w) >= 0; }); }
  function go(sel) { var el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }
  function startLink() {
    tagStep = "link"; go("#tag");
    return "Yay, a creator! Paste the link to your Instagram or YouTube video here.";
  }
  var CANCEL = /^(no|cancel|stop|later|not now)\b/i, BYE = "No problem. Come back when it's posted, I'll be here. Obviously.";
  function takeLink(raw) {   // raw keeps its capitals: Instagram links are case-sensitive
    if (CANCEL.test(raw)) { tagStep = null; return BYE; }
    var m = raw.match(/https?:\/\/(www\.|m\.)?(instagram\.com|youtube\.com|youtu\.be)\/[^\s]+/i);
    if (!m) return "Hmm, that doesn't look like an Instagram or YouTube link. Paste the full link (starting with https://), or say \"cancel\".";
    if (!(window.LINKS && LINKS.checker)) {   // no checker online yet: the visitor emails the link
      tagStep = null;
      location.href = "mailto:lumo2.support@gmail.com?subject=" + encodeURIComponent("Tag & Save: my video") +
        "&body=" + encodeURIComponent("Hi Lumi! Here is my video with #MadeWithLipiko2:\n" + m[0] + "\n\nMy name: ");
      return "Got it! Your email app is opening with the link filled in: just press Send. The team checks it and emails your code within a day.";
    }
    tagLink = m[0]; tagStep = "email";
    return "Ooh, a video! What's your email? I'll send your code there.";
  }
  function takeEmail(raw) {
    if (CANCEL.test(raw)) { tagStep = null; return BYE; }
    var email = raw.trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return TAGMSG["bad-email"] + " Or say \"cancel\".";
    tagStep = null;
    fetch(LINKS.checker.replace(/\/$/, "") + "/tag", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ link: tagLink, email: email }) })
      .then(function (r) { return r.json(); }).catch(function () { return { status: "try-later" }; })
      .then(function (r) { add(TAGMSG[r.status] || TAGMSG["try-later"], "bot"); anim("hop"); });
    return "Checking your video… one second, my antenna is warming up.";
  }
  function act(q) {   // returns Lumi's reply when it did something, else null
    var raw = q.trim();
    q = q.toLowerCase();
    if (tagStep === "link") return takeLink(raw);
    if (tagStep === "email") return takeEmail(raw);
    var asking = /^(how|what|where|why|when|is|are|does|do)\b/.test(q);   // a question about buying is not an order to buy
    if (has(q, ["send my link", "send link", "submit", "i posted", "my reel", "my video"])) return startLink();
    if (has(q, ["discount", "coupon", "promo", "tag & save", "tag and save", "madewithlipiko"])) {
      go("#tag");
      return "Tag & Save! Post a video made with Lipiko² using #MadeWithLipiko2, send me the link, and get ₹100 off Captions or ₹200 off Pro. " +
        "I scrolled you to the details. Posted one already? Say \"send my link\".";
    }
    if (!asking && has(q, ["buy", "purchase", "order", "konali", "konta", "kharid"])) {
      var which = has(q, ["caption"]) ? "captions" : "pro", b = document.querySelector('[data-buy="' + which + '"]');
      if (b) setTimeout(function () { b.click(); }, 400);
      var name = "Lipiko² " + (which === "pro" ? "Pro" : "Captions");
      return (window.LINKS && LINKS[which] ? "Opening " + name + " for you." : name + ": buying opens very soon, start your free trial meanwhile.") +
        " Good choice. I'm not biased. Okay, a little.";
    }
    if (!asking && has(q, ["download", "start trial", "start my trial", "install it"])) {
      var d = document.querySelector("[data-download]");
      if (d) setTimeout(function () { d.click(); }, 400);
      return window.LINKS && LINKS.download ? "Your download is starting. See you in Premiere!"
        : "Your email app opens with a trial request: press Send and we'll reply with the download.";
    }
    if (has(q, ["play", "whoosh", "boom", "hear a sound", "sound effect"])) {
      var all = document.querySelectorAll("[data-sfx]"), s = all[Math.floor(Math.random() * all.length)];
      if (!s) return null;
      go(".sounds"); setTimeout(function () { s.click(); }, 500);
      return "Volume up! Playing \"" + s.childNodes[1].textContent.trim() + "\". 58 sounds like this come with Lipiko².";
    }
    var PLACES = [["pric", "#pricing", "pricing"], ["plan", "#pricing", "the plans"], ["feature", "#features", "the features"],
      ["faq", "#faq", "the FAQ"], ["how it works", "#flow", "how it works"], ["sound", ".sounds", "the sounds"], ["start", "#how", "getting started"]];
    if (has(q, ["show", "take me", "go to", "scroll", "where is", "open"])) {
      for (var i = 0; i < PLACES.length; i++) if (q.indexOf(PLACES[i][0]) >= 0) { go(PLACES[i][1]); return "Here you go: " + PLACES[i][2] + ". Walking is my cardio."; }
    }
    return null;
  }
  window.Lumi = { submitVideo: function () { open(); add(startLink(), "bot"); anim("hop"); } };

  function ask(q, label) {
    add(label || q, "me");
    var t = add("•••", "bot typing");
    clearTimeout(ask.joke);   // a new question cancels the last answer's joke
    setTimeout(function () { t.remove(); var did = act(q); if (did) { add(did, "bot"); anim("hop"); return; }
      add(answer(q), "bot"); anim("hop");
      ask.joke = setTimeout(function () { add(quip(q), "bot fun"); }, 900); }, 550);
  }
  function open() {
    bubble.hidden = true; asking = false; walkTo(0); chat.hidden = false; anim("hop");
    if (!log.childElementCount) add("Hello! నమస్తే · नमस्ते · வணக்கம்\nI'm Lumi, the Lipiko² assistant. Ask a question or pick one below.", "bot");
    input.focus();
  }
  function close() { chat.hidden = true; pet.focus(); }

  CHIPS.forEach(function (c) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = c[0];
    b.onclick = function () { ask(c[1], c[0]); };
    chips.appendChild(b);
  });
  pet.onclick = function () { chat.hidden ? open() : close(); };
  bubble.onclick = open;
  root.querySelector(".lc-x").onclick = close;
  form.onsubmit = function (e) { e.preventDefault(); var q = input.value.trim(); if (q) { ask(q); input.value = ""; } };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !chat.hidden) close(); });

  // eyes follow the mouse
  document.addEventListener("mousemove", function (e) {
    var r = pet.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .55),
      d = Math.max(1, Math.hypot(dx, dy)), s = Math.min(3, d / 60);
    pupils.style.transform = "translate(" + (dx / d * s).toFixed(2) + "px," + (dy / d * s).toFixed(2) + "px)";
  });

  // one hello, then a short note when the visitor reaches pricing or the FAQ
  setTimeout(function () { say("Hi, I'm Lumi. I live on this page rent-free. Ask me anything!"); }, 4000);
  var said = {};
  var NOTES = {
    pricing: function () { var p = document.querySelector(".price[data-launch]"), l = document.getElementById("launch");
      return "₹" + (l && !l.hidden ? p.dataset.launch : p.dataset.full) + " once. That's less than one biryani party. Think about it."; },
    faq: "Reading the whole FAQ? Just ask me, I'm faster."
  };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting && !said[en.target.id]) { said[en.target.id] = 1; var n = NOTES[en.target.id]; say(typeof n === "function" ? n() : n, 6000); } });
    }, { threshold: .35 });
    Object.keys(NOTES).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  // Lumi wanders along the bottom of the screen now and then, and comes home to the corner for the chat
  var x = 0, hover = false, walkEnd, SPEED = 90,   // px per second
    still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function place() { root.classList.toggle("bubble-right", walker.getBoundingClientRect().left < 260); }
  function walkTo(nx) {
    var d = Math.abs(nx - x);
    if (d < 20) return;
    root.classList.toggle("to-left", nx < x); root.classList.add("walking");
    walker.style.transition = "transform " + (d / SPEED).toFixed(2) + "s linear";
    walker.style.transform = "translateX(" + nx + "px)"; x = nx;
    clearTimeout(walkEnd);
    walkEnd = setTimeout(function () { root.classList.remove("walking"); place(); }, d / SPEED * 1000);
  }
  function wander() {
    if (!still && chat.hidden && bubble.hidden && !hover) {
      var far = Math.max(0, Math.min(innerWidth - 140, 900));   // never past the left edge
      walkTo(Math.random() < .3 ? 0 : -Math.round(Math.random() * far));
    }
    setTimeout(wander, 6000 + Math.random() * 7000);
  }
  pet.addEventListener("mouseenter", function () { hover = true; });
  pet.addEventListener("mouseleave", function () { hover = false; });
  setTimeout(wander, 9000);

  // little questions for visitors, one at a time; an answer opens the chat
  var QUESTIONS = [
    ["Be honest. How long do captions take you?", [["Hours", "hours"], ["Minutes", "minutes"], ["I skip them", "skip"]]],
    ["Which language do you edit in?", [["తెలుగు", "te"], ["हिन्दी", "hi"], ["தமிழ்", "ta"], ["English", "en"], ["Other", "other"]]],
    ["Reels or long videos?", [["Reels", "reels"], ["Long videos", "long"], ["Both", "both"]]],
    ["Do you trust auto-captions?", [["Yes", "trust"], ["Never", "notrust"]]]
  ];
  var TRY = ' <a href="#how">Try it free for 7 days</a>';
  var REPLIES = {
    hours: "Hours?! Your chai went cold three times. Let me do it in a minute, you just check the words." + TRY,
    minutes: "Minutes? Show-off. Fine, let's make it seconds. Fix a word once and I remember it forever.",
    skip: "Skipping captions? Bold. Most people scroll with the sound off… they're judging you silently." + TRY,
    te: "Super! Manam friends ayipoyaam. Captions nenu raasthaa, nuvvu chai thaagu. Telugu letters, English letters or Mixed." + TRY,
    hi: "Bahut badhiya! Captions main likhunga, aap chai piyo. Hindi letters, English letters or Mixed." + TRY,
    ta: "Semma! Captions naan paathukkaren, neenga coffee kudinga. Tamil letters, English letters or Mixed." + TRY,
    en: "English? Easy mode. I also do Telugu, Hindi and Tamil, and Pro translates them into English. Just saying.",
    other: "Kannada, Malayalam, Marathi, Bengali… I speak them all. Show-off, I know." + TRY,
    reels: "Reels! 30 seconds of video, 3 hours of editing. Classic. Fit to canvas turns 16:9 into 9:16 in one click.",
    long: "Long videos? Respect. No length limits here, I don't get tired. Unlike you.",
    both: "Both?! Do you even sleep? No length limits, and Fit to canvas makes reels from your long videos.",
    trust: "Brave. When I get a word wrong, fix it once and I never make that mistake again. Promise.",
    notrust: "Smart. That's why you check the words first and fix any one once. I learn, unlike some apps."
  };
  var asked = 0, qi = 0;
  function nextQuestion() {
    if (qi >= QUESTIONS.length || asked >= 2) return;     // two answers are enough: no more questions
    if (chat.hidden && say(QUESTIONS[qi][0], 14000, QUESTIONS[qi][1])) qi++;
    setTimeout(nextQuestion, 40000);
  }
  setTimeout(nextQuestion, 15000);

  // cheeky one-time reactions: each line is said at most once per visit
  var once = {};
  function tease(key, text) { if (!once[key] && say(text, 4500)) once[key] = 1; }
  var pokes = [];
  pet.addEventListener("click", function () {   // poked many times in a row
    var t = Date.now(); pokes = pokes.filter(function (p) { return t - p < 3000; }); pokes.push(t);
    if (pokes.length >= 4) { close(); setTimeout(function () { tease("poke", "Ouch! I'm a pet, not a button."); }, 50); }
  });
  pet.addEventListener("mouseenter", function () { if (chat.hidden) tease("tickle", "Hehe, that tickles."); });
  var idle;
  function awake() { clearTimeout(idle); idle = setTimeout(function () { tease("idle", "Hello? Did you fall asleep? Your timeline is waiting."); }, 30000); }
  ["mousemove", "scroll", "keydown", "touchstart"].forEach(function (e) { addEventListener(e, awake, { passive: true }); });
  awake();
  var away = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) away = Date.now();
    else if (away && Date.now() - away > 5000) setTimeout(function () { tease("away", "You left me for Instagram, didn't you?"); }, 600);
  });
  var lastY = scrollY, lastT = Date.now();
  addEventListener("scroll", function () {
    var t = Date.now(), v = Math.abs(scrollY - lastY) / Math.max(1, t - lastT) * 1000;
    lastY = scrollY; lastT = t;
    if (v > 6000) tease("fast", "Whoa, slow down! My legs are tiny.");
  }, { passive: true });
  var mac = document.querySelectorAll("details.faq")[1];
  if (mac) mac.addEventListener("toggle", function () { if (mac.open) tease("mac", "Mac? I only live on Windows for now. Sorry, fancy laptop people."); });

  window.LumiAnswer = answer;   // for the self-check below and the future assistant
  // self-check: every quick question has a real answer
  CHIPS.forEach(function (c) { console.assert(answer(c[1]).indexOf("don't have an answer") < 0, "Lumi has no answer for " + c[0]); });
  TOPICS.forEach(function (t) { console.assert(QUIPS[t[0][0]], "Lumi has no joke for " + t[0][0]); });
  QUESTIONS.forEach(function (q) { q[1].forEach(function (o) { console.assert(REPLIES[o[1]], "Lumi has no reply for " + o[0]); }); });
})();
