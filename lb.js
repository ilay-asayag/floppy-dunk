// Game Studio Hub leaderboard link. A game reports the end of a run with a "studio-score" window event
// ({ game, score }); this shows a small "Post to leaderboard" button that opens the hub, which saves the score
// under the player's name. Include with: <script src="../lb.js" data-game="sky-dunes"></script>
(function () {
  var HUB = "https://claude.ai/artifact/GmNWp2tFnx1vXH1kw65rDA";
  var me = document.currentScript, GAME = me && me.dataset.game;
  function sig(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }
  var bar = null;
  function hide() { if (bar) { bar.remove(); bar = null; } }
  window.addEventListener("studio-score", function (e) {
    if (window.parent !== window) return; // inside the hub: the hub saves it itself
    var d = e.detail || {}, g = GAME || d.game, score = Math.max(0, Math.floor(+d.score || 0));
    if (!g) return;
    var t = Date.now().toString(36);
    var link = HUB + "#post-" + g + "-" + score + "-" + t + "-" + sig(g + "|" + score + "|" + t + "|studio-hub-1");
    hide();
    bar = document.createElement("div");
    bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;" +
      "display:flex;align-items:center;gap:10px;padding:8px 8px 8px 16px;border-radius:999px;background:rgba(20,18,22,.92);color:#fff;" +
      "font:600 15px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);white-space:nowrap";
    var txt = document.createElement("span");
    txt.textContent = "Score " + score.toLocaleString();
    var a = document.createElement("a");
    a.href = link; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Post to leaderboard";
    a.style.cssText = "background:#e5372a;color:#fff;text-decoration:none;padding:10px 14px;border-radius:999px";
    a.addEventListener("click", function () { setTimeout(hide, 300); });
    var x = document.createElement("button");
    x.type = "button"; x.setAttribute("aria-label", "Close"); x.textContent = "×";
    x.style.cssText = "background:none;border:0;color:#fff;font-size:22px;line-height:1;padding:6px 8px;cursor:pointer";
    x.onclick = hide;
    bar.appendChild(txt); bar.appendChild(a); bar.appendChild(x);
    document.body.appendChild(bar);
  });
})();
