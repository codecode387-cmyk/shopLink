/* ShopLink NG – animated step-by-step guide.
   Dashboard: SLGuide.auto(user) pops up for new members (first 3 days only). SLGuide.open(user) opens it on demand.
   Public pages: put <div id="sl-howto"></div> anywhere and load this file – it draws the "How to use ShopLink NG" section. */
(function () {
  var DAYS = 3, G = "#1b7a4b";
  var STEPS = [
    { s: 1, t: "Create your free account", d: "Tap Sign up, enter your email and a password. It takes less than a minute and you land on your dashboard." },
    { s: 2, t: "Set up your store", d: "Open Store settings. Upload your logo, write what you sell, add your city and the WhatsApp number where orders should arrive. Your store goes live when the four setup steps are done." },
    { s: 3, t: "Add your products", d: "Go to Products. Add the name, price and a clear photo, then choose a category and subcategory so shoppers can find it. Add as many products as you can." },
    { s: 4, t: "Copy your store link", d: "On Overview you will see your store link, like shoplinkng.shop/yourstore. Tap Copy link. This one link is your online shop." },
    { s: 5, t: "Put your link where customers are", d: "Paste it in your WhatsApp Status and WhatsApp business profile, your Instagram bio, Facebook page, TikTok and X bio. Print it on flyers, business cards and packaging, and send it to customers and groups." },
    { s: 6, t: "Get orders on WhatsApp", d: "Shoppers pick products and send their order straight to your WhatsApp. Reply, agree delivery and get paid. Keep your store open by paying ₦1,000 for 30 days in Billing." }
  ];
  var SC = {
    1: '<div class="a1"><span class="r"><i></i></span><span class="r"><i></i></span><span class="r"><i></i></span><b>Create account</b><em>✓</em></div>',
    2: '<div class="a1"><div class="lg">🛍</div><span class="r"><i></i></span><span class="r"><i></i></span><strong class="live">● Store live</strong></div>',
    3: '<div class="a3"><span class="chip">Category: Fashion ▾</span><div class="row"><div class="pc"><u></u><i></i><b>₦5,000</b></div><div class="pc"><u></u><i></i><b>₦8,500</b></div><div class="pc"><u></u><i></i><b>₦3,200</b></div></div><span class="add">+ Add product</span></div>',
    4: '<div class="a4"><div class="bar">shoplinkng.shop/<b>yourstore</b></div><div class="cp"><span class="c1">Copy link</span><span class="c2">Copied ✓</span><i class="tap"></i></div></div>',
    5: '<div class="a5"><span class="t"><em>💬</em>WhatsApp</span><span class="t"><em>📷</em>Instagram</span><span class="t"><em>📘</em>Facebook</span><span class="t"><em>🎵</em>TikTok</span><span class="t"><em>🪪</em>Business card</span><span class="t"><em>📄</em>Flyers</span></div>',
    6: '<div class="a6"><p class="m1">Hello, I want the red bag, ₦5,000</p><p class="m2">Sure! Delivery details coming ✓✓</p><p class="m3">🔔 New order on WhatsApp</p></div>'
  };
  var CSS = '.slg,.slg *{box-sizing:border-box}.slg{font-family:"DM Sans",system-ui,sans-serif;color:#14231b}' +
    '.slg-sc{position:relative;height:170px;border-radius:14px;background:#eaf6ef;overflow:hidden;display:grid;place-items:center}' +
    '.slg-sc .a1{width:190px;padding:14px;background:#fff;border-radius:14px;box-shadow:0 4px 14px rgba(20,35,27,.12);position:relative;text-align:center}' +
    '.slg-sc .r{display:block;height:14px;margin-bottom:9px;border-radius:7px;background:#e3e9e5;overflow:hidden}' +
    '.slg-sc .r i{display:block;height:100%;width:0;background:' + G + ';animation:slgfill 6s infinite}' +
    '.slg-sc .r:nth-child(2) i{animation-delay:.6s}.slg-sc .r:nth-child(3) i{animation-delay:1.2s}' +
    '.slg-sc .a1>b{display:block;padding:9px;border-radius:9px;background:' + G + ';color:#fff;font-size:.85rem;animation:slgbtn 6s infinite}' +
    '.slg-sc .a1>em{position:absolute;right:-8px;top:-8px;width:32px;height:32px;border-radius:50%;background:#25d366;color:#fff;font-style:normal;font-weight:800;display:grid;place-items:center;animation:slgpop 6s infinite}' +
    '.slg-sc .lg{width:46px;height:46px;margin:0 auto 10px;border-radius:50%;background:#e8f6ee;display:grid;place-items:center;font-size:1.4rem;animation:slgpop2 6s infinite}' +
    '.slg-sc .live{display:inline-block;margin-top:2px;padding:5px 11px;border-radius:99px;background:#e8f6ee;color:#0f5a32;font-size:.78rem;animation:slgslide 6s infinite}' +
    '.slg-sc .a3{text-align:center}.slg-sc .chip{display:inline-block;margin-bottom:10px;padding:5px 11px;border-radius:99px;background:#fff;border:1.5px solid ' + G + ';font-size:.75rem;font-weight:700;color:#0f5a32;animation:slgslide 7s infinite}' +
    '.slg-sc .row{display:flex;gap:8px;justify-content:center}.slg-sc .pc{width:76px;padding:6px;background:#fff;border-radius:10px;box-shadow:0 3px 10px rgba(20,35,27,.12);animation:slgcard 7s infinite}' +
    '.slg-sc .pc:nth-child(2){animation-delay:.5s}.slg-sc .pc:nth-child(3){animation-delay:1s}' +
    '.slg-sc .pc u{display:block;height:46px;border-radius:7px;background:linear-gradient(135deg,#bfe6cf,#8fcfae)}.slg-sc .pc i{display:block;height:6px;width:70%;margin:6px 0 4px;border-radius:3px;background:#e3e9e5}.slg-sc .pc b{font-size:.72rem;color:' + G + '}' +
    '.slg-sc .add{display:inline-block;margin-top:10px;padding:6px 13px;border-radius:9px;background:' + G + ';color:#fff;font-size:.78rem;font-weight:700;animation:slgbtn 7s infinite}' +
    '.slg-sc .a4{width:250px;text-align:center}.slg-sc .bar{padding:11px 10px;border-radius:10px;background:#fff;box-shadow:0 3px 10px rgba(20,35,27,.12);font-size:.82rem;color:#5b6b78;white-space:nowrap}.slg-sc .bar b{color:' + G + '}' +
    '.slg-sc .cp{position:relative;display:inline-block;margin-top:14px;min-width:120px;height:38px}.slg-sc .cp span{position:absolute;inset:0;display:grid;place-items:center;border-radius:9px;font-size:.85rem;font-weight:700}' +
    '.slg-sc .c1{background:' + G + ';color:#fff;animation:slgc1 5s infinite}.slg-sc .c2{background:#25d366;color:#fff;opacity:0;animation:slgc2 5s infinite}' +
    '.slg-sc .tap{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;border:3px solid #14231b;opacity:0;animation:slgtap 5s infinite}' +
    '.slg-sc .a5{display:grid;grid-template-columns:repeat(3,86px);gap:8px}.slg-sc .t{display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 2px;border-radius:10px;background:#fff;font-size:.68rem;font-weight:700;animation:slghl 9s infinite}' +
    '.slg-sc .t em{font-style:normal;font-size:1.3rem}.slg-sc .t:nth-child(2){animation-delay:1.5s}.slg-sc .t:nth-child(3){animation-delay:3s}.slg-sc .t:nth-child(4){animation-delay:4.5s}.slg-sc .t:nth-child(5){animation-delay:6s}.slg-sc .t:nth-child(6){animation-delay:7.5s}' +
    '.slg-sc .a6{width:240px;display:grid;gap:8px}.slg-sc .a6 p{margin:0;padding:8px 11px;border-radius:12px;font-size:.78rem;opacity:0;animation:slgin 8s infinite}' +
    '.slg-sc .m1{background:#fff;justify-self:start}.slg-sc .m2{background:#d9fdd3;justify-self:end;animation-delay:1.6s!important}.slg-sc .m3{background:#14231b;color:#fff;justify-self:center;font-weight:700;animation-delay:3.2s!important}' +
    '@keyframes slgfill{0%{width:0}15%,85%{width:80%}95%,100%{width:0}}' +
    '@keyframes slgbtn{0%,50%{transform:none}58%{transform:scale(1.06)}66%,100%{transform:none}}' +
    '@keyframes slgpop{0%,60%{transform:scale(0);opacity:0}70%,90%{transform:scale(1);opacity:1}100%{opacity:0}}' +
    '@keyframes slgpop2{0%{transform:scale(0)}12%,90%{transform:scale(1)}100%{transform:scale(0)}}' +
    '@keyframes slgslide{0%,30%{opacity:0;transform:translateY(8px)}42%,88%{opacity:1;transform:none}100%{opacity:0}}' +
    '@keyframes slgcard{0%,10%{opacity:0;transform:translateY(14px) scale(.9)}22%,88%{opacity:1;transform:none}100%{opacity:0}}' +
    '@keyframes slgc1{0%,45%{opacity:1}50%,90%{opacity:0}100%{opacity:1}}@keyframes slgc2{0%,45%{opacity:0}50%,90%{opacity:1}100%{opacity:0}}' +
    '@keyframes slgtap{0%,35%{opacity:0;transform:scale(.4)}45%{opacity:1;transform:scale(1)}58%{opacity:0;transform:scale(2.4)}100%{opacity:0}}' +
    '@keyframes slghl{0%,14%{background:' + G + ';color:#fff;transform:scale(1.07)}18%,100%{background:#fff;color:#14231b;transform:none}}' +
    '@keyframes slgin{0%{opacity:0;transform:translateY(10px)}8%,88%{opacity:1;transform:none}100%{opacity:0}}' +
    /* modal */
    '.slg-mask{position:fixed;inset:0;z-index:200;background:rgba(10,25,17,.55);display:flex;align-items:center;justify-content:center;padding:1rem}' +
    '.slg-box{width:min(460px,100%);max-height:94vh;overflow:auto;background:#fff;border-radius:18px;padding:1.1rem 1.1rem 1rem}' +
    '.slg-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:.7rem}.slg-top b{font:800 1.05rem "Bricolage Grotesque",sans-serif}' +
    '.slg-x{width:40px;height:40px;border:0;border-radius:10px;background:#f1f4f2;font-size:1.3rem;cursor:pointer}' +
    '.slg-n{margin:.9rem 0 .2rem;font-size:.8rem;font-weight:700;color:' + G + '}.slg-h{margin:0 0 .35rem;font:800 1.25rem/1.2 "Bricolage Grotesque",sans-serif}.slg-p{margin:0;color:#3d4d45;line-height:1.55;font-size:.95rem}' +
    '.slg-dots{display:flex;gap:6px;justify-content:center;margin:1rem 0 .8rem}.slg-dots i{width:8px;height:8px;border-radius:50%;background:#d5ddd8}.slg-dots i.on{background:' + G + ';width:22px;border-radius:99px}' +
    '.slg-nav{display:flex;gap:.6rem}.slg-nav button{flex:1;min-height:48px;border-radius:12px;border:1.5px solid ' + G + ';background:#fff;color:' + G + ';font:700 1rem "DM Sans",system-ui,sans-serif;cursor:pointer}.slg-nav .go{background:' + G + ';color:#fff}.slg-nav button:disabled{opacity:.4}' +
    '.slg-off{display:block;margin:.8rem auto 0;border:0;background:none;color:#5b6b78;font:inherit;font-size:.85rem;text-decoration:underline;cursor:pointer;padding:.4rem}' +
    /* public section */
    '.slg-sec{padding:3rem 0}.slg-sec .w{width:min(1100px,calc(100% - 2rem));margin-inline:auto}.slg-sec h2{font:800 clamp(1.5rem,5vw,2.3rem)/1.15 "Bricolage Grotesque",sans-serif;margin:0 0 .4rem}.slg-sec .lead{margin:0 0 1.6rem;color:#3d4d45;max-width:40rem}' +
    '.slg-grid{display:grid;gap:1rem;grid-template-columns:1fr}@media(min-width:760px){.slg-grid{grid-template-columns:1fr 1fr}}@media(min-width:1040px){.slg-grid{grid-template-columns:repeat(3,1fr)}}' +
    '.slg-card{border:1px solid #dfe6e1;border-radius:16px;padding:.9rem;background:#fff}.slg-card .slg-h{font-size:1.1rem}.slg-cta{display:inline-block;margin-top:1.6rem;padding:.9rem 1.6rem;border-radius:12px;background:' + G + ';color:#fff;font-weight:700;text-decoration:none}' +
    '@media(prefers-reduced-motion:reduce){.slg-sc *{animation:none!important;opacity:1!important}}';
  function style() { if (document.getElementById("slg-css")) return; var s = document.createElement("style"); s.id = "slg-css"; s.textContent = CSS; document.head.appendChild(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function key(u, k) { return "slg_" + k + "_" + u.id; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* a member is "new" for the first 3 days after registering (uses the account creation date) */
  function info(user) { var age = Date.now() - new Date(user.created_at).getTime(); return { active: age >= 0 && age < DAYS * 864e5, off: get(key(user, "off")) === "1" }; }

  function open(user) {
    style();
    var i = 0, mask = document.createElement("div"); mask.className = "slg slg-mask";
    mask.innerHTML = '<div class="slg-box" role="dialog" aria-modal="true" aria-label="How to start selling"><div class="slg-top"><b>How to start selling</b><button class="slg-x" type="button" aria-label="Close">×</button></div><div class="slg-sc" id="slgSc"></div><p class="slg-n" id="slgN"></p><h3 class="slg-h" id="slgH"></h3><p class="slg-p" id="slgP"></p><div class="slg-dots" id="slgD"></div><div class="slg-nav"><button type="button" id="slgB">Back</button><button type="button" class="go" id="slgF">Next</button></div>' + (user ? '<button class="slg-off" type="button" id="slgOff">Got it, do not show this again</button>' : "") + "</div>";
    document.body.appendChild(mask);
    function q(id) { return mask.querySelector("#" + id); }
    function draw() {
      var st = STEPS[i];
      q("slgSc").innerHTML = SC[st.s]; q("slgN").textContent = "Step " + (i + 1) + " of " + STEPS.length;
      q("slgH").textContent = st.t; q("slgP").textContent = st.d;
      q("slgD").innerHTML = STEPS.map(function (_, k) { return '<i class="' + (k === i ? "on" : "") + '"></i>'; }).join("");
      q("slgB").disabled = i === 0; q("slgF").textContent = i === STEPS.length - 1 ? "Start selling" : "Next";
    }
    function close() { mask.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    mask.addEventListener("click", function (e) { if (e.target === mask) close(); });
    mask.querySelector(".slg-x").onclick = close;
    q("slgB").onclick = function () { if (i > 0) { i--; draw(); } };
    q("slgF").onclick = function () { if (i < STEPS.length - 1) { i++; draw(); } else close(); };
    if (user) q("slgOff").onclick = function () { set(key(user, "off"), "1"); close(); };
    draw();
  }

  /* pops up on the first dashboard visit of each of the first 3 days, unless they chose "do not show again" */
  function auto(user) {
    var inf = info(user); if (!inf.active || inf.off) return;
    var today = new Date().toDateString();
    if (get(key(user, "seen")) === today) return;
    set(key(user, "seen"), today);
    setTimeout(function () { open(user); }, 900);
  }

  function section(el) {
    style();
    el.className = (el.className ? el.className + " " : "") + "slg slg-sec";
    el.innerHTML = '<div class="w"><h2>How to use ShopLink NG for your business</h2><p class="lead">Open your online shop in minutes. Add your products, share one link and receive orders on WhatsApp. No app and no website skills needed.</p><div class="slg-grid">' +
      STEPS.map(function (st, k) { return '<div class="slg-card"><div class="slg-sc">' + SC[st.s] + '</div><p class="slg-n">Step ' + (k + 1) + '</p><h3 class="slg-h">' + esc(st.t) + '</h3><p class="slg-p">' + esc(st.d) + "</p></div>"; }).join("") +
      '</div><a class="slg-cta" href="signup.html">Create your store</a></div>';
  }
  window.SLGuide = { open: open, auto: auto, info: info, section: section };
  function mount() { var el = document.getElementById("sl-howto"); if (el) section(el); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
