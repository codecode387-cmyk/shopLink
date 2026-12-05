/* ShopLink NG support chat for the vendor dashboard. SLSupport.init({ client: supabaseClient }) */
(function () {
  var sb, chat = null, msgs = [], timer, openNow = false, waiting = false, el = {}, err = "";
  var G = "#1b7a4b";
  var CSS = '.slc,.slc *{box-sizing:border-box}.slc{font-family:"DM Sans",system-ui,sans-serif}' +
    '.slc-fab{position:fixed;right:1.1rem;bottom:calc(5.6rem + env(safe-area-inset-bottom,0px));z-index:60;display:inline-flex;align-items:center;gap:.5rem;height:52px;padding:0 1.1rem 0 .9rem;border:0;border-radius:999px;background:#14231b;color:#fff;font:700 .95rem "DM Sans",sans-serif;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.25);touch-action:manipulation}' +
    '.slc-fab svg{width:22px;height:22px}.slc-dot{position:absolute;top:-2px;right:-2px;width:14px;height:14px;border-radius:50%;background:#e5484d;border:2px solid #fff}' +
    '.slc-panel{position:fixed;z-index:90;inset:0;display:flex;flex-direction:column;background:#fff}' +
    '@media(min-width:640px){.slc-panel{inset:auto 1rem 1rem auto;width:380px;height:min(580px,calc(100vh - 2rem));border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.28);overflow:hidden}}' +
    '.slc-head{display:flex;align-items:center;justify-content:space-between;gap:.6rem;padding:.8rem .9rem;padding-top:calc(.8rem + env(safe-area-inset-top,0px));background:' + G + ';color:#fff}' +
    '.slc-head b{display:block;font-size:1rem}.slc-head small{opacity:.85;font-size:.78rem}.slc-x{width:40px;height:40px;border:0;border-radius:10px;background:rgba(255,255,255,.16);color:#fff;font-size:1.4rem;cursor:pointer}' +
    '.slc-human{margin:.6rem .8rem 0;padding:.55rem;border:1.5px solid ' + G + ';border-radius:10px;background:#fff;color:' + G + ';font:700 .85rem "DM Sans",sans-serif;cursor:pointer}.slc-human[hidden]{display:none}' +
    '.slc-list{flex:1;overflow-y:auto;padding:.8rem;display:flex;flex-direction:column;gap:.55rem;background:#f4f6f5;-webkit-overflow-scrolling:touch}' +
    '.slc-b{max-width:85%;padding:.55rem .75rem;border-radius:14px;font-size:.92rem;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}.slc-b small{display:block;margin-bottom:2px;font-size:.7rem;font-weight:700;opacity:.65}' +
    '.slc-u{align-self:flex-end;background:' + G + ';color:#fff;border-bottom-right-radius:4px}.slc-a{align-self:flex-start;background:#fff;border:1px solid #e3e9e5;border-bottom-left-radius:4px}.slc-s{align-self:flex-start;background:#fff7e0;border:1px solid #f1dc9a}' +
    '.slc-note{align-self:center;font-size:.78rem;color:#5b6b78;text-align:center;padding:.2rem .5rem}' +
    '.slc-typing{align-self:flex-start;display:flex;gap:4px;padding:.7rem .8rem;background:#fff;border:1px solid #e3e9e5;border-radius:14px}.slc-typing i{width:7px;height:7px;border-radius:50%;background:#9aa8a0;animation:slcb 1s infinite}.slc-typing i:nth-child(2){animation-delay:.15s}.slc-typing i:nth-child(3){animation-delay:.3s}' +
    '@keyframes slcb{0%,60%,100%{transform:none}30%{transform:translateY(-5px)}}' +
    '.slc-form{display:flex;gap:.5rem;padding:.6rem;padding-bottom:calc(.6rem + env(safe-area-inset-bottom,0px));border-top:1px solid #e3e9e5;background:#fff}' +
    '.slc-form textarea{flex:1;min-height:44px;max-height:110px;padding:.65rem .8rem;border:1.5px solid #e3e9e5;border-radius:12px;font:16px "DM Sans",sans-serif;resize:none;outline:0}.slc-form textarea:focus{border-color:' + G + '}' +
    '.slc-form button{width:48px;border:0;border-radius:12px;background:' + G + ';color:#fff;font-size:1.2rem;cursor:pointer}.slc-form button:disabled{opacity:.5}' +
    '@media(prefers-reduced-motion:reduce){.slc-typing i{animation:none}}';
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }

  function build() {
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement("div"); root.className = "slc";
    root.innerHTML = '<button class="slc-fab" id="slcFab" type="button" aria-label="Open support chat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>Help<i class="slc-dot" id="slcDot" hidden></i></button>' +
      '<div class="slc-panel" id="slcPanel" role="dialog" aria-label="Support chat" hidden><div class="slc-head"><div><b>ShopLink Support</b><small id="slcSub">AI assistant. Our team can join.</small></div><button class="slc-x" id="slcX" type="button" aria-label="Close">×</button></div>' +
      '<button class="slc-human" id="slcHuman" type="button">Talk to a real person</button><div class="slc-list" id="slcList" aria-live="polite"></div>' +
      '<div class="slc-form"><textarea id="slcIn" rows="1" maxlength="1000" placeholder="Type your question"></textarea><button id="slcSend" type="button" aria-label="Send">➤</button></div></div>';
    document.body.appendChild(root);
    ["slcFab", "slcDot", "slcPanel", "slcX", "slcHuman", "slcList", "slcIn", "slcSend", "slcSub"].forEach(function (id) { el[id] = document.getElementById(id); });
    el.slcFab.onclick = openPanel; el.slcX.onclick = closePanel;
    el.slcSend.onclick = send;
    el.slcIn.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
    el.slcHuman.onclick = function () {
      el.slcHuman.disabled = true;
      sb.rpc("support_request_human").then(function () { return refresh(); }).then(function () { el.slcHuman.disabled = false; });
    };
  }

  function draw() {
    var h = "";
    if (!msgs.length) h += '<div class="slc-b slc-a"><small>Assistant</small>Hi! I can help you set up your store, add products, share your link, pay, or fix a problem. What do you need?</div>';
    msgs.forEach(function (m) {
      if (m.sender === "user") h += '<div class="slc-b slc-u">' + esc(m.body) + "</div>";
      else if (m.sender === "admin") h += '<div class="slc-b slc-s"><small>ShopLink team</small>' + esc(m.body) + "</div>";
      else h += '<div class="slc-b slc-a"><small>Assistant</small>' + esc(m.body) + "</div>";
    });
    if (waiting) h += '<div class="slc-typing"><i></i><i></i><i></i></div>';
    if (err) h += '<div class="slc-b slc-s"><small>Chat problem</small>' + esc(err) + '</div>';
    if (chat && chat.status === "needs_human") h += '<div class="slc-note">Waiting for our team. They will reply here.</div>';
    el.slcList.innerHTML = h; el.slcList.scrollTop = el.slcList.scrollHeight;
    var st = chat ? chat.status : "ai";
    el.slcSub.textContent = st === "human" ? "You are talking to the support team" : st === "needs_human" ? "Team alerted. Waiting for a reply" : "AI assistant. Our team can join.";
    el.slcHuman.hidden = st === "human" || st === "needs_human";
  }
  function refresh() {
    return Promise.all([sb.from("support_chats").select("*").maybeSingle(), sb.from("support_messages").select("*").order("id", { ascending: true }).limit(200)]).then(function (r) {
      var bad = r[0].error || r[1].error;
      err = bad ? "Could not load the chat (" + (bad.message || bad.code || "unknown") + "). Please tell ShopLink NG support on WhatsApp." : "";
      if (bad && window.console) console.error("support chat:", bad);
      chat = r[0].data || chat; msgs = r[1].data || msgs;
      if (openNow) { draw(); if (chat && chat.unread_user) sb.rpc("support_mark_read").then(function () {}); }
      else el.slcDot.hidden = !(chat && chat.unread_user);
    }, function () {});
  }
  function openPanel() {
    openNow = true; el.slcPanel.hidden = false; el.slcFab.hidden = true; el.slcDot.hidden = true;
    sb.rpc("support_open").then(function (o) { if (o.error) { err = "Chat could not start (" + (o.error.message || "unknown") + "). Please tell ShopLink NG support on WhatsApp."; if (window.console) console.error("support_open:", o.error); draw(); return; } return refresh(); }).then(function () { draw(); el.slcIn.focus(); });
    clearInterval(timer); timer = setInterval(refresh, 5000);
  }
  function closePanel() { openNow = false; el.slcPanel.hidden = true; el.slcFab.hidden = false; clearInterval(timer); timer = setInterval(refresh, 30000); }
  function send() {
    var t = el.slcIn.value.trim(); if (!t || waiting) return;
    el.slcIn.value = ""; el.slcSend.disabled = true;
    msgs.push({ sender: "user", body: t }); waiting = !chat || chat.status === "ai"; draw();
    sb.rpc("support_send", { p_body: t }).then(function (r) {
      if (r.error) { waiting = false; el.slcSend.disabled = false; msgs.pop(); err = "Your message was not sent (" + (r.error.message || "unknown") + ")."; draw(); return; }
      var ai = (!chat || chat.status === "ai") ? sb.functions.invoke("support-ai") : Promise.resolve({});
      return ai.then(function (res) {
        if (res && res.error) return sb.rpc("support_request_human");   /* AI unavailable: hand to the team */
      });
    }).then(function () { return refresh(); }).then(function () { waiting = false; el.slcSend.disabled = false; draw(); });
  }
  window.SLSupport = { init: function (o) { if (el.slcFab) return; sb = o.client; build(); refresh(); timer = setInterval(refresh, 30000); } };
})();
