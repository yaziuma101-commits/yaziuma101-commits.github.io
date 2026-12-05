// LINE スタンプの欄：シートのスタンプを押すと「ためし押し帳」に押され、ヌスがスタンプで返事をする。
(function () {
  "use strict";
  // 番号（何個目-何番）: [絵の中の言葉（なければ様子）, ヌスが返事に使うスタンプ]
  const S = {
    "1-1": ["OK!", "2-6"],
    "1-2": ["（モヒカンで顔をかくす）", "1-3"],
    "1-3": ["（ちらっ）", "1-4"],
    "1-4": ["それはナイショです。", "1-7"],
    "1-5": ["どうも", "1-5"],
    "1-6": ["お休みなさい", "1-7"],
    "1-7": ["えっ！？", "2-3"],
    "1-8": ["すっごい走ってます！", "2-5"],
    "2-1": ["お花摘みに行ってきます", "1-1"],
    "2-2": ["お許しください", "2-4"],
    "2-3": ["大丈夫か！？", "2-7"],
    "2-4": ["愛おしい", "1-2"],
    "2-5": ["おやめなさい", "2-2"],
    "2-6": ["その作戦でいきやしょう。よし", "2-8"],
    "2-7": ["お鼻さん、これで頑張るんやでぇ。", "2-1"],
    "2-8": ["火をつけろ", "2-5"],
    "3-1": ["おいでやす", "1-5"],
    "3-2": ["横のつながり", "3-7"],
    "3-3": ["モヒカンは一つでたくさんです。", "2-5"],
    "3-4": ["モヒカンおとしましたよ", "3-5"],
    "3-5": ["命を隠しもっていました。", "1-7"],
    "3-6": ["おなすだぁ〜いすき", "2-4"],
    "3-7": ["いぇ〜あ！", "3-8"],
    "3-8": ["エイエイオー！", "2-6"],
  };
  const src = (k) => "images/line/nus" + k + ".png";
  const log = document.getElementById("oshi-log");
  if (!log) return;
  const empty = log.querySelector(".oshi-empty");
  let busy = false;

  function put(k, who) {
    if (empty) empty.hidden = true;
    const row = document.createElement("div");
    row.className = "oshi-row oshi-" + who;
    if (who === "nus") {
      const face = document.createElement("img");
      face.className = "px oshi-face";
      face.src = "images/retro/stamp-aoi.gif";
      face.width = 24; face.height = 30; face.alt = "ヌス";
      row.appendChild(face);
    }
    const im = document.createElement("img");
    im.className = "oshi-stamp";
    im.src = src(k);
    im.alt = S[k][0];
    im.width = 130; im.height = 112;
    row.appendChild(im);
    const t = document.createElement("span");
    t.className = "oshi-time";
    const d = new Date();
    t.textContent = (who === "me" ? "既読 " : "") + d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");
    row.appendChild(t);
    log.appendChild(row);
    while (log.querySelectorAll(".oshi-row").length > 8) log.querySelector(".oshi-row").remove();
    log.scrollTop = log.scrollHeight;
  }

  document.querySelectorAll(".stamp-sheet button[data-k]").forEach((b) => {
    b.addEventListener("click", () => {
      if (busy) return;
      const k = b.dataset.k;
      busy = true;
      put(k, "me");
      const dots = document.createElement("div");
      dots.className = "oshi-row oshi-nus oshi-typing";
      dots.textContent = "ヌスがスタンプを選んでいます…";
      log.appendChild(dots);
      log.scrollTop = log.scrollHeight;
      log.closest(".oshi")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      setTimeout(() => { dots.remove(); put(S[k][1], "nus"); busy = false; }, 900);
    });
  });

  document.getElementById("oshi-clear")?.addEventListener("click", () => {
    log.querySelectorAll(".oshi-row").forEach((r) => r.remove());
    if (empty) empty.hidden = false;
  });
})();
