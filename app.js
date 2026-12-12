(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const yen = (v) => (v == null ? '<span class="unknown">未確認</span>' : v === 0 ? "無料" : v.toLocaleString("ja-JP") + "円");

  const REGIONS = ["北海道・東北", "関東・甲信越", "北陸・東海", "関西・中国・四国", "九州"];
  const KIDS = [
    ["kidsPark", "パーク"], ["daycare", "託児"], ["kidsSchool", "スクール"], ["escalator", "動く歩道"], ["nursing", "授乳室"]
  ];

  let origin = { ...ORIGINS.find((o) => o.name === "東京"), label: "東京" };
  const openIds = new Set();

  // ---- 距離と目安時間 ----
  function km(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function carMinutes(r) {
    if (origin.island && origin.island !== r.island) return null; // 海を渡るため車の目安は出さない
    return Math.round((km(origin, r) * 1.3) / 80 * 60); // 直線距離×1.3を道のりとし、時速80kmで計算
  }
  function fmtTime(min) {
    if (min == null) return '<span class="unknown">車の目安なし（海を渡るため）</span>';
    const t = Math.max(10, Math.round(min / 10) * 10); // 10分単位に丸めてから時間と分に分ける
    if (t < 60) return "約" + t + "分";
    const h = Math.floor(t / 60), m = t % 60;
    return "約" + h + "時間" + (m ? m + "分" : "");
  }

  // ---- 出発地 ----
  function initOrigin() {
    const sel = $("#sel-origin");
    sel.innerHTML = ORIGINS.map((o) => `<option value="${esc(o.name)}"${o.name === "東京" ? " selected" : ""}>${esc(o.name)}駅から</option>`).join("");
    sel.addEventListener("change", () => {
      const o = ORIGINS.find((x) => x.name === sel.value);
      origin = { ...o, label: o.name };
      $("#origin-status").textContent = "";
      render();
    });
    $("#btn-geo").addEventListener("click", () => {
      const st = $("#origin-status");
      if (!navigator.geolocation) { st.textContent = "このブラウザでは現在地を使えません。出発地を選んでください。"; return; }
      st.textContent = "現在地を取得しています…";
      navigator.geolocation.getCurrentPosition(
        (p) => {
          const lat = p.coords.latitude, lng = p.coords.longitude;
          // 北海道かどうかをおおまかに判定（津軽海峡より北）
          origin = { lat, lng, island: lat > 41.4 ? "hokkaido" : "honshu", label: "現在地" };
          st.textContent = "現在地から計算しています。";
          sel.selectedIndex = -1;
          render();
        },
        () => { st.textContent = "現在地を取得できませんでした。出発地を選んでください。"; },
        { timeout: 10000, maximumAge: 600000 }
      );
    });
  }

  // ---- 絞り込み ----
  function initFilters() {
    $("#f-region").insertAdjacentHTML("beforeend", REGIONS.map((r) => `<option>${esc(r)}</option>`).join(""));
    document.querySelectorAll(".filters select, .filters input, #sort").forEach((el) => el.addEventListener("change", render));
    $("#btn-reset").addEventListener("click", () => {
      document.querySelectorAll(".filters select").forEach((s) => (s.value = ""));
      document.querySelectorAll(".filters input[type=checkbox]").forEach((c) => (c.checked = false));
      render();
    });
    if (window.matchMedia("(max-width: 800px)").matches) $("#filter-box").open = false;
  }

  function matches(r, mins) {
    const region = $("#f-region").value;
    if (region && r.region !== region) return false;
    const t = $("#f-time").value;
    if (t && (mins == null || mins > Number(t))) return false;
    for (const cb of document.querySelectorAll(".filters input[data-f]:checked")) {
      const v = r[cb.dataset.f];
      if (!(v === true || v === "あり")) return false;
    }
    const p = $("#f-price").value;
    if (p && (r.priceAdult == null || r.priceAdult > Number(p))) return false;
    if ($("#f-beginner").checked && !(r.ratio && r.ratio[0] >= 30)) return false;
    return true;
  }

  function activeFilterCount() {
    let n = document.querySelectorAll(".filters input:checked").length;
    document.querySelectorAll(".filters select").forEach((s) => { if (s.value) n++; });
    return n;
  }

  // ---- 表示 ----
  function kidsTags(r) {
    return KIDS.map(([k, label]) => {
      const v = r[k];
      const cls = v === "あり" ? "" : v === "なし" ? " off" : " unk";
      const title = v === "あり" ? "あり" : v === "なし" ? "なし" : "未確認";
      return `<span class="tag${cls}" title="${label}: ${title}">${label}</span>`;
    }).join("");
  }

  function status(v, note) {
    const base = v === "未確認" || v == null ? '<span class="unknown">未確認</span>' : esc(v);
    return note ? `${base}（${esc(note)}）` : base;
  }

  function detailHtml(r) {
    const ratio = r.ratio ? `初級 ${r.ratio[0]}% / 中級 ${r.ratio[1]}% / 上級 ${r.ratio[2]}%` + (r.ratioNote ? `（${esc(r.ratioNote)}）` : "") : '<span class="unknown">未確認</span>';
    const maps = `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;
    return `
      <div class="detail-grid">
        <dl>
          <dt>営業期間</dt><dd>${status(r.season)}</dd>
          <dt>営業時間</dt><dd>${status(r.hours)}</dd>
          <dt>車</dt><dd>${status(r.car)}</dd>
          <dt>電車・バス</dt><dd>${status(r.train)}</dd>
          <dt>大人1日券</dt><dd>${yen(r.priceAdult)}${r.priceAdultNote ? "（" + esc(r.priceAdultNote) + "）" : ""}</dd>
          <dt>子ども1日券</dt><dd>${yen(r.priceChild)}${r.priceChildNote ? "（" + esc(r.priceChildNote) + "）" : ""}</dd>
          <dt>未就学児</dt><dd>${status(r.preschool)}</dd>
        </dl>
        <dl>
          <dt>キッズパーク</dt><dd>${status(r.kidsPark, r.kidsParkNote)}</dd>
          <dt>託児所</dt><dd>${status(r.daycare, r.daycareNote)}</dd>
          <dt>キッズスクール</dt><dd>${status(r.kidsSchool, r.kidsSchoolNote)}</dd>
          <dt>動く歩道</dt><dd>${status(r.escalator, r.escalatorNote)}</dd>
          <dt>授乳室</dt><dd>${status(r.nursing, r.nursingNote)}</dd>
          <dt>コース</dt><dd>${r.courses ? r.courses + "本" : '<span class="unknown">未確認</span>'}。${ratio}</dd>
          <dt>レンタル</dt><dd>${status(r.rental, r.rentalNote)}</dd>
          <dt>温泉</dt><dd>${status(r.onsen, r.onsenNote)}</dd>
        </dl>
      </div>
      <div class="detail-actions">
        <a href="s/${esc(r.id)}.html">このスキー場のページを見る</a>
        <a href="${esc(r.url)}" target="_blank" rel="noopener">公式サイトを開く</a>
        <a href="${maps}" target="_blank" rel="noopener">Google マップで経路を見る</a>
      </div>
      <p class="note" style="margin:10px 0 0">出典（${esc(r.checked || CHECKED)} 確認）</p>
      <ul class="sources">${r.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul>`;
  }

  function render() {
    const rows = RESORTS.map((r) => ({ r, mins: carMinutes(r), dist: km(origin, r) }))
      .filter((x) => matches(x.r, x.mins));

    const sort = $("#sort").value;
    rows.sort((a, b) => {
      if (sort === "price") return (a.r.priceAdult ?? 1e9) - (b.r.priceAdult ?? 1e9);
      if (sort === "beginner") return (b.r.ratio ? b.r.ratio[0] : -1) - (a.r.ratio ? a.r.ratio[0] : -1);
      return (a.mins ?? 1e9 + a.dist) - (b.mins ?? 1e9 + b.dist);
    });

    const n = activeFilterCount();
    $("#filter-count").textContent = n ? `（${n}件の条件）` : "";
    $("#result-count").innerHTML = `<span class="num-hl">${rows.length}</span> か所が見つかりました（${esc(origin.label)}から）`;

    const tb = $("#tbody");
    if (!rows.length) {
      tb.innerHTML = `<tr><td colspan="8" class="empty">条件に合うスキー場がありません。条件を減らしてください。</td></tr>`;
      return;
    }
    tb.innerHTML = rows.map(({ r, mins }) => {
      const open = openIds.has(r.id);
      return `
      <tr class="row">
        <td><a class="name" href="s/${esc(r.id)}.html">${esc(r.name)}</a><span class="pref">${esc(r.pref)}</span></td>
        <td>${fmtTime(mins)}</td>
        <td>${r.freeShuttle === true ? "駅から無料送迎あり" : r.freeShuttle === false ? "無料送迎なし" : '<span class="unknown">送迎は未確認</span>'}${r.nearShinkansen ? "<br>新幹線駅から近い" : ""}</td>
        <td class="num">${yen(r.priceAdult)}</td>
        <td class="num">${yen(r.priceChild)}</td>
        <td class="tags">${kidsTags(r)}</td>
        <td class="num">${r.ratio ? r.ratio[0] + "%" : '<span class="unknown">未確認</span>'}</td>
        <td><button type="button" class="btn-detail" data-id="${esc(r.id)}" aria-expanded="${open}">${open ? "閉じる" : "詳細"}</button></td>
      </tr>
      ${open ? `<tr class="detail"><td colspan="8">${detailHtml(r)}</td></tr>` : ""}`;
    }).join("");
  }

  $("#tbody").addEventListener("click", (e) => {
    const b = e.target.closest(".btn-detail");
    if (!b) return;
    const id = b.dataset.id;
    openIds.has(id) ? openIds.delete(id) : openIds.add(id);
    render();
  });

  const dates = RESORTS.map((r) => r.checked || CHECKED).sort();
  $("#checked").textContent = dates[0] === dates[dates.length - 1] ? dates[0] : dates[0] + "〜" + dates[dates.length - 1];
  $("#total").textContent = RESORTS.length;
  initOrigin();
  initFilters();
  render();
})();
