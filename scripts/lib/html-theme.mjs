export const THEME_CSS = `
:root{
  --ink:#18181B; --ink2:#444; --ink3:#71717A; --line:#E5E7EB; --soft:#F7F7F8; --soft2:#FBFBFC;
  --coral:#E4657B; --peach:#EE8563;
  --sans:MiSans,"PingFang SC","PingFang HK","Microsoft Yahei",微软雅黑,Arial,sans-serif;
  --latin:Outfit,"Helvetica Neue",Helvetica,Arial,sans-serif;
  --display:"Playfair Display",Didot,"Bodoni 72",Georgia,"Times New Roman",serif;
  --cn:"Alimama FangYuanTi VF",MiSans,"PingFang SC","Microsoft Yahei",sans-serif;
  --mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:var(--sans);font-size:16px;line-height:24px;color:var(--ink);background:#fff;-webkit-font-smoothing:antialiased}
a{color:inherit}
.wrap{max-width:860px;margin:0 auto;padding:0 24px}

/* 顶部进度条 */
.progress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,var(--coral),var(--peach));z-index:60}

/* 导航 */
.nav{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;gap:28px;
  padding:16px 32px;color:rgba(255,255,255,.95);transition:background .15s,border-color .15s;border-bottom:1px solid transparent}
.nav.solid{background:rgba(255,255,255,.94);backdrop-filter:saturate(180%) blur(12px);color:var(--ink);border-color:var(--line)}
.logo{display:flex;align-items:center;gap:10px;font-family:var(--latin);font-weight:600;letter-spacing:.06em;font-size:15px}
.logo svg{display:block}
.nav .links{display:flex;gap:24px;font-family:var(--latin);font-size:14px;font-weight:450;margin-left:auto}
.nav .links a{text-decoration:none;opacity:.85}
.nav .links a:hover{opacity:1}
.nav .cta{font-family:var(--latin);font-size:14px;line-height:20px;padding:7px 16px;border-radius:100px;background:#fff;color:var(--ink);text-decoration:none;font-weight:500}
.nav.solid .cta{background:var(--coral);color:#fff}

/* 首屏 */
.hero{position:relative;overflow:hidden;color:rgba(255,255,255,.95);padding:150px 24px 110px;
  background:
    radial-gradient(46% 58% at 32% 46%, rgba(58,30,74,.62), transparent 62%),
    radial-gradient(38% 46% at 68% 58%, rgba(255,186,128,.55), transparent 60%),
    radial-gradient(30% 34% at 52% 30%, rgba(120,40,110,.38), transparent 60%),
    linear-gradient(118deg,#E4657B 0%,#E8726E 38%,#EE8563 74%,#F29B6B 100%)}
.hero::after{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 100%, rgba(255,255,255,.10), transparent 55%);pointer-events:none}
.hero .wrap{position:relative;z-index:2}
.eyebrow{font-family:var(--latin);font-size:14px;letter-spacing:.14em;text-transform:uppercase;opacity:.8}
.hero h1{font-family:var(--display);font-weight:500;font-size:clamp(44px,9vw,108px);line-height:1;letter-spacing:-.04em;margin:18px 0 0}
.hero .sub{font-size:22px;line-height:30.8px;font-weight:500;margin:26px 0 0;max-width:660px}
.pills{display:flex;flex-wrap:wrap;gap:12px;margin-top:40px}
.pill{display:inline-block;padding:14px 26px;border-radius:12px;background:rgba(255,255,255,.15);color:rgba(255,255,255,.95);
  font-size:16px;line-height:24px;text-decoration:none;border:0;cursor:pointer;font-family:var(--sans)}
.pill:hover{background:rgba(255,255,255,.24)}
.hero .meta{margin-top:44px;font-size:14px;opacity:.78;font-family:var(--latin)}

/* 正文 */
main{padding:72px 0 40px}
h2{font-family:var(--cn);font-size:28px;line-height:1.2;letter-spacing:-.4px;font-weight:600;margin:64px 0 18px}
h3{font-size:18px;line-height:1.4;font-weight:600;margin:28px 0 10px}
p{margin:14px 0}
.lead{font-size:18px;line-height:28px;color:var(--ink2)}
.card{background:var(--soft);border-radius:20px;padding:28px;margin:22px 0}
.card.white{background:#fff;border:1px solid var(--line)}
.grid{display:grid;gap:16px}
@media(min-width:720px){.grid.two{grid-template-columns:repeat(2,minmax(0,1fr))}.grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}}
.kicker{font-family:var(--latin);font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink3)}
.tag{display:inline-block;font-family:var(--latin);font-size:12px;padding:4px 10px;border-radius:100px;background:#fff;border:1px solid var(--line);color:var(--ink2)}
.tag.hot{background:var(--coral);border-color:var(--coral);color:#fff}
strong{font-weight:600}
.pull{font-family:var(--cn);font-size:22px;line-height:1.5;font-weight:600;margin:30px 0;padding-left:18px;border-left:3px solid var(--coral)}
.quote{background:var(--soft2);border-radius:20px;padding:24px 28px;margin:24px 0;color:var(--ink2)}
.quote b{color:var(--coral)}
.cite{font-family:var(--mono);font-size:12.5px;line-height:19px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:4px 8px;
  text-decoration:none;color:var(--ink2);display:inline-block;margin:2px 0;word-break:normal;overflow-wrap:break-word}
.cite:hover{border-color:var(--coral);color:var(--coral)}
.card .cite{display:block}
pre{background:#16161A;color:#EDEDEF;border-radius:16px;padding:20px 22px;overflow:auto;font-family:var(--mono);font-size:13.5px;line-height:22px;margin:18px 0}
code{font-family:var(--mono);font-size:.92em;background:var(--soft);border-radius:6px;padding:2px 6px}
pre code{background:none;padding:0}
figure{margin:26px 0}
figure svg{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:16px;background:#fff}
figcaption{margin-top:10px;font-size:14px;color:var(--ink3)}
table{width:100%;border-collapse:collapse;margin:20px 0;font-size:15px}
th,td{text-align:left;padding:14px 16px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-family:var(--latin);font-size:13px;color:var(--ink3);font-weight:500;letter-spacing:.04em}
.banner{background:#fff;border:1px solid var(--line);border-left:3px solid var(--coral);border-radius:12px;padding:16px 20px;margin:20px 0}
.banner .en{font-family:var(--latin);font-size:15px;color:var(--ink)}
.banner .zh{font-size:14px;color:var(--ink3);margin-top:6px}

/* 时间线 */
.timeline{display:grid;gap:12px;margin:26px 0}
.step{display:grid;grid-template-columns:92px 1fr;gap:16px;align-items:start;background:var(--soft);border-radius:16px;padding:18px 20px}
.step .n{font-family:var(--latin);font-size:13px;color:var(--ink3);padding-top:2px}
.step .pin{font-family:var(--latin);font-size:12px;color:var(--coral);margin-top:6px}

/* 抽卡演示 */
.deck{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:20px 0 12px}
@media(min-width:720px){.deck{grid-template-columns:repeat(3,minmax(0,1fr))}}
.card-slot{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 14px;text-align:center;font-size:14px;color:var(--ink2);transition:all .2s}
.card-slot.on{border-color:var(--coral);background:#FFF5F6;color:var(--coral);font-weight:600;transform:translateY(-2px)}
.deckbar{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.btn{font-family:var(--sans);font-size:15px;padding:10px 20px;border-radius:100px;border:1px solid var(--line);background:#fff;cursor:pointer;color:var(--ink)}
.btn:hover{border-color:var(--coral);color:var(--coral)}

/* 对话 */
.chat{display:grid;gap:10px;margin:22px 0}
.msg{max-width:78%;padding:14px 18px;border-radius:18px;font-size:15px;line-height:23px}
.msg.q{background:var(--soft);color:var(--ink);justify-self:start;border-bottom-left-radius:6px}
.msg.a{background:var(--coral);color:#fff;justify-self:end;border-bottom-right-radius:6px}
.msg .who{display:block;font-size:12px;opacity:.7;margin-bottom:4px;font-family:var(--latin)}

/* 测验 */
.quiz{display:grid;gap:10px;margin:20px 0}
.opt{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;text-align:left;width:100%;padding:16px 18px;border-radius:14px;border:1px solid var(--line);
  background:#fff;cursor:pointer;font-family:var(--sans);font-size:15px;line-height:22px;color:var(--ink)}
.opt:hover{border-color:var(--coral)}
.opt .k{font-family:var(--latin);color:var(--ink3);min-width:18px;flex:none}
.opt .t{flex:1 1 0;min-width:0}
.opt.right{border-color:#16A34A;background:#F0FDF4}
.opt.wrong{border-color:#DC2626;background:#FEF2F2}
.why{flex:0 0 100%;margin-left:30px;font-size:14px;line-height:21px;color:var(--ink2);display:none}
.why.show{display:block}

/* 自检清单 */
.check{display:grid;gap:8px;margin:20px 0}
.check label{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:14px;background:var(--soft);cursor:pointer;font-size:15px;line-height:22px}
.check input{margin-top:3px;accent-color:var(--coral);width:16px;height:16px;flex:none}
.check label.done{color:var(--ink3);text-decoration:line-through}

/* 思考题 */
.q-list{display:grid;gap:14px}
.q-item{background:var(--soft);border-radius:16px;padding:20px 22px}
.q-item .stars{font-family:var(--latin);color:var(--coral);font-size:14px;margin-right:8px}

/* 侧边目录 */
.toc{position:fixed;right:28px;top:120px;width:180px;font-size:13px;line-height:20px;color:var(--ink3);display:none}
@media(min-width:1320px){.toc{display:block}}
.toc a{display:block;text-decoration:none;padding:5px 0;color:var(--ink3)}
.toc a.on{color:var(--coral);font-weight:600}


/* 脚注：正文里只留上标，完整引证收在篇末 */
.fnref{font-size:.72em;line-height:0;vertical-align:super}
.fnref a{color:var(--coral);text-decoration:none;font-weight:600;padding:0 1px}
.fnref a:hover{text-decoration:underline}
.fn-list{margin-top:52px;padding-top:22px;border-top:1px solid var(--line);font-size:13px;line-height:20px;color:var(--ink3)}
.fn-list .fn-title{font-family:var(--cn);font-size:15px;font-weight:600;color:var(--ink2);margin-bottom:10px}
.fn-list ol{margin:0;padding-left:20px}
.fn-list li{margin:6px 0}
.fn-list li a{color:var(--ink2);text-decoration:none;border-bottom:1px solid var(--line);word-break:break-all}
.fn-list li a:hover{color:var(--coral);border-color:var(--coral)}
.fn-list .fnback{border:0;color:var(--coral)}


/* 步骤条 */
.steps{list-style:none;margin:22px 0;padding:0;display:grid;gap:10px;counter-reset:s}
.steps .step{display:grid;grid-template-columns:26px 1fr;gap:2px 14px;align-items:baseline;background:var(--soft);border-radius:16px;padding:16px 20px;counter-increment:s}
.steps .step::before{content:counter(s);grid-row:1/3;font-family:var(--latin);font-size:13px;color:#fff;background:var(--coral);width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center}
.steps .step-t{grid-column:2;font-weight:600}
.steps .step-d{grid-column:2;color:var(--ink2);font-size:15px}

/* 关键数字卡 */
.numbers{display:grid;gap:14px;margin:22px 0}
@media(min-width:720px){.numbers{grid-template-columns:repeat(3,minmax(0,1fr))}}
.number{background:var(--soft);border-radius:20px;padding:22px 24px}
.number-v{font-family:var(--latin);font-size:34px;font-weight:600;line-height:1.1;color:var(--ink)}
.number-l{font-size:14px;color:var(--ink2);margin-top:6px}
.number-d{font-size:13px;color:var(--ink3);margin-top:4px}

/* 折叠 */
.reveal{border:1px solid var(--line);border-radius:16px;padding:0 20px;margin:20px 0;background:#fff}
.reveal summary{cursor:pointer;padding:14px 0;font-weight:600;list-style:none}
.reveal summary::-webkit-details-marker{display:none}
.reveal summary::before{content:"＋";color:var(--coral);margin-right:10px;font-family:var(--latin)}
.reveal[open] summary::before{content:"－"}
.reveal summary:hover{color:var(--coral)}
.reveal-body{padding:0 0 16px 24px;color:var(--ink2)}

footer{border-top:1px solid var(--line);margin-top:80px;padding:36px 0 60px;color:var(--ink3);font-size:14px}
.foot-nav{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px}
`

export const THEME_JS = `
(function () {
  var B = window.__BOOK__ || {};
  var bar = document.getElementById('bar');
  var nav = document.getElementById('nav');

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (nav) { if (h.scrollTop > 40) nav.classList.add('solid'); else nav.classList.remove('solid'); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var slots = Array.prototype.slice.call(document.querySelectorAll('#deck .card-slot'));
  if (slots.length) {
    function pick() {
      slots.forEach(function (s) { s.classList.remove('on'); });
      slots[Math.floor(Math.random() * slots.length)].classList.add('on');
    }
    pick();
    var draw = document.getElementById('draw');
    if (draw) draw.addEventListener('click', pick);
  }

  Array.prototype.forEach.call(document.querySelectorAll('#quiz .opt'), function (btn) {
    btn.addEventListener('click', function () {
      var ok = btn.getAttribute('data-ok') === '1';
      btn.classList.remove('right', 'wrong');
      btn.classList.add(ok ? 'right' : 'wrong');
      var why = btn.querySelector('.why');
      if (why) why.classList.add('show');
    });
  });

  var KEY = 'harness-book-check:' + (B.id || 'unknown');
  var boxes = Array.prototype.slice.call(document.querySelectorAll('#check input'));
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { saved = []; }
  boxes.forEach(function (box, i) {
    box.checked = saved[i] === true;
    if (box.checked) box.parentNode.classList.add('done');
    box.addEventListener('change', function () {
      box.parentNode.classList.toggle('done', box.checked);
      var now = boxes.map(function (b) { return b.checked; });
      try { localStorage.setItem(KEY, JSON.stringify(now)); } catch (e) {}
    });
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('#toc a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + 140;
    var idx = 0;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === idx); });
  }
  window.addEventListener('scroll', spy, { passive: true });
  spy();
})();
`
