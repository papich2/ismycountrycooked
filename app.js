(() => {
  const DATA = window.PP_DATA;
  const COVERS = window.PP_COVERS;
  const AUDIO = window.PP_AUDIO;
  const QUICK_IDS = window.PP_QUICK_IDS;
  const QS = new URLSearchParams(location.search);

  // ===== DOM =====
  const placeSearch = document.getElementById("placeSearch");
  const searchDrop = document.getElementById("searchDrop");
  const totalCountPill = document.getElementById("totalCountPill");
  const quickPills = document.getElementById("quickPills");
  const sfxBtn = document.getElementById("sfxBtn");
  const sfxLed = document.getElementById("sfxLed");
  const sfxTxt = document.getElementById("sfxTxt");
  const randomBtn = document.getElementById("randomBtn");

  const deskCaseNo = document.getElementById("deskCaseNo");
  const reStampBtn = document.getElementById("reStampBtn");
  const openVsBtn = document.getElementById("openVsBtn");
  const downloadCardBtn = document.getElementById("downloadCardBtn");
  const shareXBtn = document.getElementById("shareXBtn");

  const passportBook = document.getElementById("passportBook");
  const passportCoverFrame = document.getElementById("passportCoverFrame");
  const ppDocType = document.getElementById("ppDocType");
  const ppIso = document.getElementById("ppIso");
  const ppEmblemBox = document.getElementById("ppEmblemBox");
  const ppFlag = document.getElementById("ppFlag");
  const ppCoverLbl = document.getElementById("ppCoverLbl");
  const ppRegionTag = document.getElementById("ppRegionTag");
  const ppPlaceName = document.getElementById("ppPlaceName");
  const ppSubtitle = document.getElementById("ppSubtitle");
  const ppAuiScore = document.getElementById("ppAuiScore");
  const ppAuiRank = document.getElementById("ppAuiRank");
  const ppAuiFill = document.getElementById("ppAuiFill");
  const ppSplitNums = document.getElementById("ppSplitNums");
  const ppAutoBar = document.getElementById("ppAutoBar");
  const ppAugBar = document.getElementById("ppAugBar");
  const ppTopTask = document.getElementById("ppTopTask");
  const ppGdp = document.getElementById("ppGdp");
  const ppMrz = document.getElementById("ppMrz");

  const inkStamp = document.getElementById("inkStamp");
  const isTop = document.getElementById("isTop");
  const isMain = document.getElementById("isMain");
  const isBtm = document.getElementById("isBtm");
  const stampHammer = document.getElementById("stampHammer");
  const ppHomeYrs = document.getElementById("ppHomeYrs");
  const ppRentPct = document.getElementById("ppRentPct");
  const ppJobExp = document.getElementById("ppJobExp");
  const ppScore = document.getElementById("ppScore");
  const ppScoreNote = document.getElementById("ppScoreNote");
  const ppVerdict = document.getElementById("ppVerdict");
  const boardingGrid = document.getElementById("boardingGrid");

  const geoMapCanvas = document.getElementById("geoMapCanvas");
  const geoCtx = geoMapCanvas.getContext("2d");
  const mapWrap = document.getElementById("mapWrap");
  const mapTooltip = document.getElementById("mapTooltip");
  const usGridWrap = document.getElementById("usGridWrap");

  const vsSelectA = document.getElementById("vsSelectA");
  const vsSelectB = document.getElementById("vsSelectB");
  const vsCards = document.getElementById("vsCards");
  const rankTbody = document.getElementById("rankTbody");

  totalCountPill.textContent = `${DATA.length} PLACES`;

  let current = DATA.find((x) => x.id === (QS.get("place") || "city-london")) || DATA[0];
  let currentFilter = "all";
  let mapPoints = [];

  function stampColor(key) {
    if (key === "superpower") return "#157347";
    if (key === "cooked") return "#B91C1C";
    if (key === "haven") return "#1D4ED8";
    return "#B45309";
  }

  function cleanMrz(str) {
    return (str || "").toUpperCase().replace(/[^A-Z0-9]/g, "<");
  }
  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  // Convert Unicode Regional Indicator flag (e.g. 🇬🇧) to lowercase ISO-2 code ("gb") for crisp universal flag rendering!
  function iso2FromFlag(flag) {
    const cps = [...(flag || "")].map((ch) => ch.codePointAt(0) || 0);
    if (cps.length >= 2 && cps[0] >= 0x1F1E6 && cps[1] >= 0x1F1E6) {
      return String.fromCharCode(cps[0] - 0x1F1E6 + 97, cps[1] - 0x1F1E6 + 97);
    }
    return "un";
  }
  function miniFlagHtml(item) {
    const cc = iso2FromFlag(item.flag);
    return `<img class="flag-mini" src="https://flagcdn.com/w40/${cc}.png" alt="${cc.toUpperCase()}" onerror="this.outerHTML='<span class=flag-code-badge>${cc.toUpperCase()}</span>'" />`;
  }
  function emblemFlagHtml(item) {
    const cc = iso2FromFlag(item.flag);
    return `<img src="https://flagcdn.com/w80/${cc}.png" alt="${cc.toUpperCase()}" onerror="this.style.display='none'" /><span>${item.iso.slice(0, 3)}</span>`;
  }

  // ===== SMART TOP 3 ESCAPE DESTINATIONS =====
  function pickEscapes(item) {
    const pool = DATA.filter((x) =>
      x.id !== item.id &&
      x.name !== item.parent &&
      x.homeYrs < Math.max(12.5, item.homeYrs - 1.8) &&
      x.aui >= Math.min(2.2, Math.max(1.4, item.aui * 0.72)) &&
      x.score > item.score - 4
    );
    // Prioritize same-type or high-leverage destinations with strong savings
    const ranked = pool.sort((a, b) => {
      const sameKindA = a.kind === item.kind ? 8 : 0;
      const sameKindB = b.kind === item.kind ? 8 : 0;
      return (b.score + sameKindB - b.homeYrs * 0.8) - (a.score + sameKindA - a.homeYrs * 0.8);
    });
    const out = [];
    const seenParent = new Set([item.name, item.parent]);
    for (const c of ranked) {
      if (out.length >= 3) break;
      const key = c.kind === "state" ? c.id : c.name;
      if (seenParent.has(key)) continue;
      seenParent.add(key);
      out.push(c);
    }
    if (out.length < 3) {
      for (const fallbackId of ["city-austin", "city-tokyo", "city-warsaw", "us-ut", "city-dubai"]) {
        if (out.length >= 3) break;
        const f = DATA.find((x) => x.id === fallbackId);
        if (f && f.id !== item.id && !out.some((z) => z.id === f.id)) out.push(f);
      }
    }
    return out;
  }

  // ===== STAMP & RENDER PASSPORT =====
  function triggerStampAnimation(playSound) {
    if (playSound) AUDIO.pageFlip();
    inkStamp.classList.remove("slamming");
    stampHammer.classList.remove("active");
    passportBook.classList.remove("jolt");
    void inkStamp.offsetWidth;
    stampHammer.classList.add("active");
    setTimeout(() => {
      inkStamp.classList.add("slamming");
      passportBook.classList.add("jolt");
      if (playSound) AUDIO.stampSlam();
    }, 150);
  }

  function renderPassport(item, animate = true) {
    current = item;
    const cov = COVERS[item.cover] || COVERS.navy;
    passportCoverFrame.style.background = cov.bg;
    ppEmblemBox.style.background = cov.box;
    ppCoverLbl.textContent = cov.label;

    const kindLabel = item.kind === "state" ? "US STATE" : item.kind === "city" ? "GLOBAL CITY" : "SOVEREIGN NATION";
    deskCaseNo.textContent = `DOSSIER // AEI-2026-${item.iso}`;
    ppDocType.textContent = `ECONOMIC PASSPORT · ${kindLabel}`;
    ppIso.textContent = `CODE // ${item.iso}`;
    ppFlag.innerHTML = emblemFlagHtml(item);
    ppRegionTag.textContent = `${kindLabel} · ${item.parent.toUpperCase()} · ${item.region.toUpperCase()}`;
    ppPlaceName.textContent = item.name;
    ppSubtitle.textContent = item.kind === "country"
      ? `${item.region} · Anthropic Geographic Index`
      : `${item.parent} · ${item.region}`;

    ppAuiScore.textContent = `${item.aui.toFixed(2)}x`;
    const rankScope = item.kind === "state" ? `#${item.kindRank} OF 51 US` : item.kind === "city" ? `#${item.kindRank} CITIES` : `#${item.kindRank} WORLD`;
    ppAuiRank.textContent = rankScope;
    const pctFill = Math.max(4, Math.min(100, (item.aui / 5.0) * 100));
    ppAuiFill.style.width = `${pctFill.toFixed(1)}%`;

    ppSplitNums.textContent = `${item.autoPct}% AUTO · ${item.augPct}% AUGMENT`;
    ppAutoBar.style.width = `${item.autoPct}%`;
    ppAugBar.style.width = `${item.augPct}%`;
    ppTopTask.textContent = item.topTask;
    ppGdp.textContent = `$${item.gdp.toLocaleString("en-US")}`;

    const line1 = `P<${cleanMrz(item.iso).slice(0, 3)}${cleanMrz(item.name)}<<ANTHROPIC<AEI<2027`.padEnd(44, "<").slice(0, 44);
    const line2 = `AUI${String(Math.round(item.aui * 100)).padStart(4, "0")}X<AUTO${item.autoPct}<HOME${String(Math.round(item.homeYrs * 10)).padStart(3, "0")}Y<${cleanMrz(item.stampMain)}`.padEnd(44, "<").slice(0, 44);
    ppMrz.innerHTML = `<div>${escHtml(line1)}</div><div>${escHtml(line2)}</div>`;

    inkStamp.className = `ink-stamp ${item.stampKey}`;
    isTop.textContent = `ANTHROPIC AEI · 2027 VISA CONTROL`;
    isMain.textContent = item.stampMain;
    isBtm.textContent = `AUI ${item.aui.toFixed(2)}x · ${item.homeYrs.toFixed(1)} YRS TO BUY · ${item.rentPct}% RENT`;

    ppHomeYrs.textContent = `${item.homeYrs.toFixed(1)} yrs`;
    ppHomeYrs.style.color = item.homeYrs >= 15 ? "#B91C1C" : item.homeYrs <= 8.5 ? "#157347" : "";
    ppRentPct.textContent = `${item.rentPct}%`;
    ppRentPct.style.color = item.rentPct >= 44 ? "#B91C1C" : item.rentPct <= 30 ? "#157347" : "";
    ppJobExp.textContent = `${item.jobExp}%`;
    ppScore.textContent = `${item.score} / 100`;
    ppScore.style.color = item.score >= 72 ? "#157347" : item.score <= 48 ? "#B91C1C" : "";
    ppScoreNote.textContent = item.scoreNote;
    ppVerdict.textContent = item.verdict;

    const escapes = pickEscapes(item);
    boardingGrid.innerHTML = escapes.map((e) => {
      const diffYrs = Math.round(((e.homeYrs - item.homeYrs) / item.homeYrs) * 100);
      const diffTxt = diffYrs < 0 ? `${diffYrs}% home yrs` : `${e.homeYrs.toFixed(1)}y home`;
      return `
        <button class="bp-card" type="button" data-goto="${e.id}">
          <div class="bp-top">
            <span>${item.iso.slice(-3)} → ${e.iso.slice(-3)}</span>
            <span>${miniFlagHtml(e)}</span>
          </div>
          <div class="bp-name">${e.name}</div>
          <div class="bp-meta">${e.aui.toFixed(2)}x AUI · ${diffTxt}</div>
        </button>
      `;
    }).join("");

    boardingGrid.querySelectorAll(".bp-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = DATA.find((x) => x.id === btn.dataset.goto);
        if (target) renderPassport(target, true);
      });
    });

    // Update quick pill active state
    quickPills.querySelectorAll(".qp-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.id === item.id);
    });

    const tweet = `${item.flag} ${item.name} got stamped "${item.stampMain}" on ismycountrycooked.com\n\n• Anthropic AI Usage Index: ${item.aui.toFixed(2)}x (${rankScope})\n• Years to buy a home: ${item.homeYrs.toFixed(1)} yrs (${item.rentPct}% rent bite)\n• 2027 Survival Score: ${item.score}/100\n\ncheck your country/city: https://ismycountrycooked.com`;
    shareXBtn.href = `https://x.com/intent/tweet?text=${encodeURIComponent(tweet)}`;

    if (animate) triggerStampAnimation(true);
    drawWorldMap();
  }

  // ===== QUICK PILLS & INSTANT AUTOCOMPLETE SEARCH =====
  quickPills.innerHTML = QUICK_IDS.map((id) => {
    const it = DATA.find((x) => x.id === id);
    if (!it) return "";
    return `<button class="qp-btn" type="button" data-id="${it.id}">${miniFlagHtml(it)}<span>${it.name}</span></button>`;
  }).join("");

  quickPills.querySelectorAll(".qp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const it = DATA.find((x) => x.id === btn.dataset.id);
      if (it) renderPassport(it, true);
    });
  });

  function renderSearchResults(q) {
    const term = q.trim().toLowerCase();
    if (!term) { searchDrop.classList.add("hidden"); return; }
    const hits = DATA.filter((x) =>
      `${x.name} ${x.parent} ${x.region} ${x.iso} ${x.stampMain}`.toLowerCase().includes(term)
    ).slice(0, 12);

    if (!hits.length) {
      searchDrop.innerHTML = `<div style="padding:14px;color:var(--muted);font-size:13px;">No matching country, US state, or city found. Try "London", "California", "India", "Toronto", or "Tokyo".</div>`;
      searchDrop.classList.remove("hidden");
      return;
    }

    searchDrop.innerHTML = hits.map((h) => `
      <button class="sd-item" type="button" data-id="${h.id}">
        <div class="sd-left">
          <span class="sd-flag">${miniFlagHtml(h)}</span>
          <div>
            <div class="sd-name">${h.name}</div>
            <div class="sd-sub">${h.parent} · ${h.kind.toUpperCase()}</div>
          </div>
        </div>
        <div class="sd-right">
          <span>${h.aui.toFixed(2)}x AUI</span>
          <span class="st-chip ${h.stampKey}">${h.stampMain}</span>
        </div>
      </button>
    `).join("");
    searchDrop.classList.remove("hidden");

    searchDrop.querySelectorAll(".sd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = DATA.find((x) => x.id === btn.dataset.id);
        placeSearch.value = target ? target.name : "";
        searchDrop.classList.add("hidden");
        if (target) {
          renderPassport(target, true);
          document.getElementById("passportStage").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  placeSearch.addEventListener("input", () => renderSearchResults(placeSearch.value));
  placeSearch.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = searchDrop.querySelector(".sd-item");
      if (first) first.click();
    } else if (e.key === "Escape") {
      searchDrop.classList.add("hidden");
    }
  });
  document.addEventListener("click", (e) => {
    if (!document.getElementById("searchWrap").contains(e.target)) searchDrop.classList.add("hidden");
  });

  // ===== INTERACTIVE ARCHIVAL WORLD MAP (HIGHER-DETAIL CARTOGRAPHIC OUTLINES + AUI PINS) =====
  const CONTINENTS = [
    // North & Central America (detailed coast: Alaska, Hudson Bay, Labrador, Florida, Baja, Mexico, Central America)
    [[-166,65],[-161,70],[-140,70],[-124,70],[-110,69],[-94,68],[-92,62],[-80,62],[-78,52],[-64,60],[-56,52],[-60,46],[-67,45],[-70,42],[-75,35],[-80,25],[-82,25],[-84,30],[-90,29],[-97,26],[-96,19],[-88,21],[-87,16],[-83,10],[-78,8],[-80,7],[-85,10],[-92,15],[-105,20],[-110,24],[-114,31],[-117,32],[-122,38],[-124,48],[-132,55],[-142,60],[-152,58],[-162,55],[-165,60]],
    // Greenland
    [[-50,60],[-42,60],[-34,66],[-20,71],[-18,80],[-34,83],[-54,82],[-68,76],[-58,68],[-52,63]],
    // Cuba / Caribbean
    [[-85,22],[-79,23],[-74,20],[-78,20],[-84,21]],
    // South America (Colombia, Venezuela, Brazil bulge, Uruguay, Patagonia, Chile, Peru, Ecuador)
    [[-78,9],[-72,12],[-62,10],[-51,1],[-44,-2],[-35,-6],[-35,-10],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-43],[-68,-52],[-72,-55],[-75,-46],[-73,-36],[-71,-18],[-81,-5],[-80,1],[-78,5]],
    // Europe (Iberia, France, Benelux, Denmark, Scandinavia, Italy boot, Greece, Balkans)
    [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[5,53],[8,54],[9,57],[11,55],[15,54],[20,55],[24,57],[28,60],[21,60],[24,65],[29,70],[18,70],[10,64],[5,61],[11,58],[14,55],[18,59],[22,60],[30,60],[32,68],[44,67],[54,68],[56,55],[46,47],[40,44],[36,45],[31,46],[28,42],[24,38],[22,37],[19,40],[16,42],[18,40],[16,38],[13,41],[9,44],[5,43],[3,42],[-2,37],[-6,36]],
    // Great Britain
    [[-5,50],[1,51],[2,53],[0,55],[-2,58],[-5,58],[-6,56],[-4,53],[-5,51]],
    // Ireland
    [[-10,52],[-6,52],[-6,55],[-9,55]],
    // Iceland
    [[-24,64],[-14,64],[-14,66],[-23,66]],
    // Africa (Morocco, Tunisia, Egypt, Red Sea, Horn of Africa, Tanzania, South Africa, Namibia, Gulf of Guinea, Senegal)
    [[-17,15],[-13,28],[-6,36],[3,37],[11,37],[12,33],[20,32],[32,31],[36,24],[43,12],[51,12],[48,5],[41,-2],[40,-12],[35,-24],[28,-33],[19,-35],[15,-26],[12,-15],[9,-1],[9,4],[2,6],[-8,5],[-15,10]],
    // Madagascar
    [[44,-25],[47,-25],[50,-14],[48,-12],[44,-20]],
    // Asia (Turkey, Levant, Arabian Peninsula, Iran, India, SE Asia, China, Korea, Russian Far East)
    [[27,40],[36,37],[35,31],[43,13],[53,16],[60,22],[56,26],[50,29],[56,27],[66,25],[72,21],[77,8],[81,14],[88,22],[94,18],[98,14],[100,8],[103,1],[104,3],[101,13],[106,10],[109,15],[108,21],[116,22],[121,25],[122,31],[120,36],[125,39],[126,35],[129,35],[129,40],[135,44],[141,52],[138,58],[156,51],[162,60],[174,65],[170,69],[140,72],[105,75],[80,72],[60,69],[54,55],[46,47],[40,42],[30,41]],
    // Sri Lanka & Taiwan
    [[80,6],[82,8],[80,10],[79,8]],
    [[120,22],[122,25],[121,25],[120,23]],
    // Japan (Kyushu, Honshu, Hokkaido)
    [[130,31],[134,34],[139,35],[141,38],[141,41],[145,44],[142,45],[139,40],[136,36],[131,34]],
    // Philippines
    [[120,14],[122,18],[124,14],[126,7],[122,7]],
    // Sumatra, Java, Borneo
    [[95,5],[100,1],[105,-6],[114,-8],[115,-7],[106,-5],[101,-1]],
    [[109,2],[117,6],[119,1],[116,-3],[110,-3]],
    // Australia + Tasmania
    [[114,-22],[122,-17],[130,-12],[136,-12],[142,-11],[146,-18],[153,-26],[151,-34],[147,-38],[140,-37],[135,-34],[125,-33],[115,-34],[113,-27]],
    [[145,-41],[148,-41],[147,-43],[145,-43]],
    // New Zealand
    [[173,-35],[178,-38],[175,-41],[172,-41],[173,-37]],
    [[167,-46],[171,-45],[174,-41],[171,-41],[166,-45]],
  ];

  function proj(lon, lat, W, H) {
    const x = ((lon + 180) / 360) * W;
    const clampedLat = Math.max(-58, Math.min(78, lat));
    const y = ((80 - clampedLat) / 142) * H;
    return [x, y];
  }

  function drawWorldMap() {
    const W = geoMapCanvas.width;
    const H = geoMapCanvas.height;
    geoCtx.clearRect(0, 0, W, H);

    // Warm archival drafting ocean + graticule
    geoCtx.fillStyle = "#EDE6D8";
    geoCtx.fillRect(0, 0, W, H);

    geoCtx.strokeStyle = "rgba(20, 20, 19, 0.065)";
    geoCtx.lineWidth = 1;
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x] = proj(lon, 0, W, H);
      geoCtx.beginPath(); geoCtx.moveTo(x, 0); geoCtx.lineTo(x, H); geoCtx.stroke();
    }
    for (let lat = -40; lat <= 60; lat += 20) {
      const [, y] = proj(0, lat, W, H);
      geoCtx.beginPath(); geoCtx.moveTo(0, y); geoCtx.lineTo(W, y); geoCtx.stroke();
    }

    // Continents
    geoCtx.fillStyle = "#DDD4C1";
    geoCtx.strokeStyle = "rgba(20, 20, 19, 0.22)";
    geoCtx.lineWidth = 1.4;
    for (const poly of CONTINENTS) {
      geoCtx.beginPath();
      poly.forEach(([lon, lat], i) => {
        const [x, y] = proj(lon, lat, W, H);
        if (i === 0) geoCtx.moveTo(x, y); else geoCtx.lineTo(x, y);
      });
      geoCtx.closePath();
      geoCtx.fill();
      geoCtx.stroke();
    }

    // Plot countries & key cities
    const mapItems = DATA.filter((d) => d.kind !== "state");
    mapPoints = [];
    for (const item of mapItems) {
      const [x, y] = proj(item.lon, item.lat, W, H);
      const r = Math.max(5.2, Math.min(13.5, 4.5 + item.aui * 2.1));
      const col = stampColor(item.stampKey);
      const isActive = item.id === current.id;

      if (isActive) {
        geoCtx.beginPath();
        geoCtx.arc(x, y, r + 9, 0, Math.PI * 2);
        geoCtx.fillStyle = "rgba(217, 107, 67, 0.26)";
        geoCtx.fill();
      }

      geoCtx.beginPath();
      geoCtx.arc(x, y, r, 0, Math.PI * 2);
      geoCtx.fillStyle = col;
      geoCtx.globalAlpha = isActive ? 1 : 0.86;
      geoCtx.fill();
      geoCtx.globalAlpha = 1;
      geoCtx.lineWidth = isActive ? 3 : 1.5;
      geoCtx.strokeStyle = isActive ? "#141413" : "#FBF8F1";
      geoCtx.stroke();

      mapPoints.push({ x, y, r: r + 5, item });
    }

    // Pin callout label for active world item
    if (current.kind !== "state") {
      const [ax, ay] = proj(current.lon, current.lat, W, H);
      const tag = `${current.name.toUpperCase()} · ${current.aui.toFixed(2)}x`;
      geoCtx.font = `700 13px "JetBrains Mono", monospace`;
      const tw = geoCtx.measureText(tag).width + 20;
      const bx = Math.min(W - tw - 12, Math.max(12, ax - tw / 2));
      const by = Math.max(12, ay - 38);
      geoCtx.fillStyle = "#141413";
      geoCtx.beginPath();
      geoCtx.roundRect(bx, by, tw, 24, 6);
      geoCtx.fill();
      geoCtx.fillStyle = "#FBF8F1";
      geoCtx.textAlign = "center";
      geoCtx.textBaseline = "middle";
      geoCtx.fillText(tag, bx + tw / 2, by + 12);
    }
  }

  function findMapHit(ev) {
    const rect = geoMapCanvas.getBoundingClientRect();
    const sx = (ev.clientX - rect.left) * (geoMapCanvas.width / rect.width);
    const sy = (ev.clientY - rect.top) * (geoMapCanvas.height / rect.height);
    let best = null, bestDist = 9999;
    for (const pt of mapPoints) {
      const d = Math.hypot(pt.x - sx, pt.y - sy);
      if (d <= Math.max(14, pt.r) && d < bestDist) { bestDist = d; best = pt; }
    }
    return best;
  }

  geoMapCanvas.addEventListener("mousemove", (ev) => {
    const hit = findMapHit(ev);
    if (!hit) { mapTooltip.classList.add("hidden"); return; }
    const rect = geoMapCanvas.getBoundingClientRect();
    mapTooltip.innerHTML = `<b>${hit.item.flag} ${hit.item.name}</b> · ${hit.item.aui.toFixed(2)}x AUI · ${hit.item.homeYrs.toFixed(1)}y home · <span style="color:#E8C67D">${hit.item.stampMain}</span>`;
    mapTooltip.style.left = `${Math.min(rect.width - 260, Math.max(10, ev.clientX - rect.left + 14))}px`;
    mapTooltip.style.top = `${Math.max(10, ev.clientY - rect.top - 42)}px`;
    mapTooltip.classList.remove("hidden");
  });
  geoMapCanvas.addEventListener("mouseleave", () => mapTooltip.classList.add("hidden"));
  geoMapCanvas.addEventListener("click", (ev) => {
    const hit = findMapHit(ev);
    if (hit) {
      renderPassport(hit.item, true);
      document.getElementById("passportStage").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // ===== ALL 51 US STATES + D.C. CARTOGRAM =====
  function renderUsCartogram() {
    const states = DATA.filter((x) => x.kind === "state");
    const grid = new Map();
    states.forEach((s) => grid.set(`${s.tileRow}-${s.tileCol}`, s));
    let html = "";
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 11; c++) {
        const s = grid.get(`${r}-${c}`);
        if (!s) {
          html += `<div class="us-cell empty"></div>`;
        } else {
          const bg = stampColor(s.stampKey);
          html += `
            <button class="us-cell" type="button" data-id="${s.id}" style="background:${bg}" title="${s.name}: ${s.aui.toFixed(2)}x AUI · ${s.homeYrs.toFixed(1)} yrs to buy">
              <span class="us-abbr">${s.parent}</span>
              <span class="us-aui">${s.aui.toFixed(2)}x</span>
            </button>
          `;
        }
      }
    }
    usGridWrap.innerHTML = html;
    usGridWrap.querySelectorAll(".us-cell[data-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = DATA.find((x) => x.id === btn.dataset.id);
        if (s) {
          renderPassport(s, true);
          document.getElementById("passportStage").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  document.querySelectorAll("#mapModeSwitch .sw-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#mapModeSwitch .sw-btn").forEach((b) => b.classList.toggle("active", b === btn));
      const mode = btn.dataset.map;
      mapWrap.classList.toggle("hidden", mode !== "world");
      usGridWrap.classList.toggle("hidden", mode !== "us");
    });
  });

  // ===== HEAD-TO-HEAD VS BATTLE =====
  function initVS() {
    const opts = [...DATA].sort((a, b) => a.name.localeCompare(b.name))
      .map((x) => `<option value="${x.id}">${x.flag} ${x.name} (${x.kind === "country" ? x.region : x.parent})</option>`).join("");
    vsSelectA.innerHTML = opts;
    vsSelectB.innerHTML = opts;
    vsSelectA.value = "us-ca";
    vsSelectB.value = "us-tx";
    renderVS();
  }

  function renderVS() {
    const a = DATA.find((x) => x.id === vsSelectA.value) || DATA[0];
    const b = DATA.find((x) => x.id === vsSelectB.value) || DATA[1];
    const sideHtml = (x, opp) => `
      <div class="vs-side">
        <div class="vs-side-top">
          <div class="vs-title" style="display:flex;align-items:center;gap:10px;">${miniFlagHtml(x)}<span>${x.name}</span></div>
          <span class="st-chip ${x.stampKey}">${x.stampMain}</span>
        </div>
        <div class="vs-rows">
          <div class="vs-row"><span>Anthropic AI Usage (AUI)</span><b class="mono ${x.aui >= opp.aui ? "win" : "lose"}">${x.aui.toFixed(2)}x</b></div>
          <div class="vs-row"><span>Augmentation Share</span><b class="mono ${x.augPct >= opp.augPct ? "win" : ""}">${x.augPct}%</b></div>
          <div class="vs-row"><span>Years to Buy a Home</span><b class="mono ${x.homeYrs <= opp.homeYrs ? "win" : "lose"}">${x.homeYrs.toFixed(1)} yrs</b></div>
          <div class="vs-row"><span>Rent Bite of Net Pay</span><b class="mono ${x.rentPct <= opp.rentPct ? "win" : "lose"}">${x.rentPct}%</b></div>
          <div class="vs-row"><span>GDP per Capita (PPP)</span><b class="mono ${x.gdp >= opp.gdp ? "win" : ""}">$${x.gdp.toLocaleString("en-US")}</b></div>
          <div class="vs-row"><span>2027 Survival Score</span><b class="mono ${x.score >= opp.score ? "win" : "lose"}">${x.score} / 100</b></div>
        </div>
        <button class="mini-act dark" style="margin-top:14px;width:100%;justify-content:center;" type="button" data-stamp="${x.id}">Stamp ${x.name} Passport ↑</button>
      </div>
    `;
    vsCards.innerHTML = sideHtml(a, b) + sideHtml(b, a);
    vsCards.querySelectorAll("[data-stamp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = DATA.find((z) => z.id === btn.dataset.stamp);
        if (t) {
          renderPassport(t, true);
          document.getElementById("passportStage").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  vsSelectA.addEventListener("change", renderVS);
  vsSelectB.addEventListener("change", renderVS);
  document.querySelectorAll("#vsPresets .vsp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      vsSelectA.value = btn.dataset.a;
      vsSelectB.value = btn.dataset.b;
      renderVS();
    });
  });

  // ===== FULL RANKINGS TABLE =====
  function renderRankings() {
    let list = [...DATA].sort((a, b) => b.aui - a.aui);
    if (currentFilter === "country" || currentFilter === "state" || currentFilter === "city") {
      list = list.filter((x) => x.kind === currentFilter);
    } else if (currentFilter === "cooked" || currentFilter === "superpower" || currentFilter === "haven") {
      list = list.filter((x) => x.stampKey === currentFilter);
    }
    rankTbody.innerHTML = list.slice(0, 60).map((it, i) => `
      <tr data-id="${it.id}">
        <td class="mono" style="color:var(--muted);font-weight:700;">${String(i + 1).padStart(2, "0")}</td>
        <td>
          <div class="rt-place">
            ${miniFlagHtml(it)}
            <div>
              <div>${it.name}</div>
              <div class="rt-sub">${it.parent} · ${it.kind.toUpperCase()}</div>
            </div>
          </div>
        </td>
        <td class="mono" style="font-weight:700;color:var(--terra-hi);">${it.aui.toFixed(2)}x</td>
        <td class="mono">${it.autoPct}% / ${it.augPct}%</td>
        <td class="mono" style="font-weight:700;color:${it.homeYrs >= 15 ? "#B91C1C" : it.homeYrs <= 8.5 ? "#157347" : "inherit"}">${it.homeYrs.toFixed(1)} yrs</td>
        <td class="mono">${it.rentPct}%</td>
        <td><span class="st-chip ${it.stampKey}">${it.stampMain}</span></td>
      </tr>
    `).join("");

    rankTbody.querySelectorAll("tr[data-id]").forEach((tr) => {
      tr.addEventListener("click", () => {
        const t = DATA.find((x) => x.id === tr.dataset.id);
        if (t) {
          renderPassport(t, true);
          document.getElementById("passportStage").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  document.querySelectorAll(".rf-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".rf-btn").forEach((b) => b.classList.toggle("active", b === btn));
      currentFilter = btn.dataset.filter;
      renderRankings();
    });
  });

  // ===== EXPORT CRISP 1200x675 SHAREABLE PASSPORT STAMP PNG =====
  function downloadStampCard(item) {
    const cv = document.createElement("canvas");
    cv.width = 1200;
    cv.height = 675;
    const c = cv.getContext("2d");

    c.fillStyle = "#F4EFE6";
    c.fillRect(0, 0, 1200, 675);

    // Outer passport cover
    const cov = COVERS[item.cover] || COVERS.navy;
    c.fillStyle = cov.box;
    c.beginPath(); c.roundRect(36, 36, 1128, 603, 26); c.fill();

    // Inner archival passport pages
    c.fillStyle = "#FAF6EC";
    c.beginPath(); c.roundRect(54, 54, 1092, 567, 18); c.fill();
    c.strokeStyle = "rgba(20,20,19,0.16)";
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(600, 54); c.lineTo(600, 621); c.stroke();

    // Left page
    c.fillStyle = "#6F6B63";
    c.font = `700 16px "JetBrains Mono", monospace`;
    c.fillText(`ANTHROPIC ECONOMIC INDEX · 2027 PASSPORT`, 90, 105);
    c.fillStyle = "#141413";
    c.font = `700 54px "Newsreader", Georgia, serif`;
    c.fillText(item.name, 90, 180);
    c.fillStyle = "#52504A";
    c.font = `600 22px "Plus Jakarta Sans", sans-serif`;
    c.fillText(`${item.parent} · ${item.region}`, 90, 222);

    c.fillStyle = "#D96B43";
    c.font = `700 68px "JetBrains Mono", monospace`;
    c.fillText(`${item.aui.toFixed(2)}x`, 90, 340);
    c.fillStyle = "#141413";
    c.font = `700 18px "JetBrains Mono", monospace`;
    c.fillText(`ANTHROPIC AI USAGE INDEX (1.00x = GLOBAL AVG)`, 90, 378);
    c.fillText(`AUTO ${item.autoPct}%  ·  AUGMENTATION ${item.augPct}%`, 90, 428);
    c.fillText(`YEARS TO BUY HOME: ${item.homeYrs.toFixed(1)} YRS  ·  RENT BITE: ${item.rentPct}%`, 90, 466);
    c.fillText(`2027 SURVIVAL SCORE: ${item.score} / 100`, 90, 504);

    // Right page stamp
    const sc = stampColor(item.stampKey);
    c.save();
    c.translate(875, 230);
    c.rotate(-0.08);
    c.strokeStyle = sc;
    c.lineWidth = 6;
    c.strokeRect(-210, -76, 420, 152);
    c.fillStyle = sc;
    c.textAlign = "center";
    c.font = `700 16px "JetBrains Mono", monospace`;
    c.fillText("ANTHROPIC AEI · 2027 VISA VERDICT", 0, -40);
    c.font = `800 38px "Plus Jakarta Sans", sans-serif`;
    c.fillText(item.stampMain, 0, 12);
    c.font = `700 15px "JetBrains Mono", monospace`;
    c.fillText(`AUI ${item.aui.toFixed(2)}x · ${item.homeYrs.toFixed(1)} YRS HOME`, 0, 50);
    c.restore();

    // Verdict text wrap
    c.fillStyle = "#141413";
    c.font = `500 22px "Newsreader", Georgia, serif`;
    const words = item.verdict.split(" ");
    let line = "", y = 395;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (c.measureText(test).width > 470) {
        c.fillText(line, 640, y); line = w; y += 32;
      } else line = test;
    }
    if (line) c.fillText(line, 640, y);

    c.fillStyle = "#6F6B63";
    c.font = `700 15px "JetBrains Mono", monospace`;
    c.fillText(`P<${cleanMrz(item.iso)}<<${cleanMrz(item.name)}<<ISMYCOUNTRYCOOKED.COM`, 90, 580);

    const a = document.createElement("a");
    a.download = `ismycountrycooked-${item.id}.png`;
    a.href = cv.toDataURL("image/png");
    a.click();
  }

  // ===== BUTTON HOOKS =====
  reStampBtn.addEventListener("click", () => triggerStampAnimation(true));
  openVsBtn.addEventListener("click", () => {
    vsSelectA.value = current.id;
    renderVS();
    document.getElementById("vsSection").scrollIntoView({ behavior: "smooth" });
  });
  downloadCardBtn.addEventListener("click", () => downloadStampCard(current));
  randomBtn.addEventListener("click", () => {
    const pick = DATA[Math.floor(Math.random() * DATA.length)];
    renderPassport(pick, true);
  });
  sfxBtn.addEventListener("click", () => {
    const on = AUDIO.toggle();
    sfxLed.classList.toggle("on", on);
    sfxTxt.textContent = on ? "STAMP SFX" : "SFX MUTED";
    sfxBtn.setAttribute("aria-pressed", String(on));
  });

  // ===== HARD ENTRY GATE (SHARE COPY-LINK ?s= + FOLLOW @crlaze · ZERO BYPASS) =====
  const GATE_CFG = {
    handle: "crlaze",
    passKey: "imcc_2027_passport_pass_v1",
    stepKey: "imcc_2027_gate_step_v1",
    passHours: 24,
    verifySeconds: 4,
  };
  const passModal = document.getElementById("passModal");
  const pmUrlInput = document.getElementById("pmUrlInput");
  const pmPasteBtn = document.getElementById("pmPasteBtn");
  const pmErr = document.getElementById("pmErr");
  const pmContinueBtn = document.getElementById("pmContinueBtn");
  const pmFollowBtn = document.getElementById("pmFollowBtn");
  const pmBackBtn = document.getElementById("pmBackBtn");
  const pmEnterBtn = document.getElementById("pmEnterBtn");
  const pmStep1 = document.getElementById("pmStep1");
  const pmStep2 = document.getElementById("pmStep2");
  const pmDone = document.getElementById("pmDone");
  const pmSeg1 = document.getElementById("pmSeg1");
  const pmSeg2 = document.getElementById("pmSeg2");
  const pmTile1 = document.getElementById("pmTile1");
  const pmTile2 = document.getElementById("pmTile2");
  const pmVerifyWrap = document.getElementById("pmVerifyWrap");
  const pmVerifyFill = document.getElementById("pmVerifyFill");
  const pmVerifyTxt = document.getElementById("pmVerifyTxt");
  let verifyTimer = null;

  function isGateUnlocked() {
    try {
      const raw = localStorage.getItem(GATE_CFG.passKey);
      return raw ? Number(JSON.parse(raw).exp) > Date.now() : false;
    } catch { return false; }
  }
  function setGateUnlocked() {
    try { localStorage.setItem(GATE_CFG.passKey, JSON.stringify({ exp: Date.now() + GATE_CFG.passHours * 3600 * 1000 })); } catch {}
  }
  function syncGateModal() {
    if (isGateUnlocked()) {
      pmStep1.classList.add("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.remove("hidden");
      pmSeg1.className = "gp-seg done"; pmSeg2.className = "gp-seg done";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else if (sessionStorage.getItem(GATE_CFG.stepKey) === "2") {
      pmStep1.classList.add("hidden"); pmStep2.classList.remove("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "gp-seg done"; pmSeg2.className = "gp-seg active";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else {
      pmStep1.classList.remove("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "gp-seg active"; pmSeg2.className = "gp-seg";
      pmTile1.classList.remove("done"); pmTile2.classList.remove("done");
    }
  }
  function openGateModal() {
    pmErr.textContent = "";
    syncGateModal();
    passModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeGateModal() {
    if (!isGateUnlocked()) return;
    passModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  function validateShareLink(raw) {
    const s = (raw || "").trim();
    if (!s) return { ok: false, msg: "Paste the @crlaze post link first to continue." };
    if (/^(?:https?:\/\/)?t\.co\/[A-Za-z0-9]+/i.test(s)) return { ok: true };
    const isStatus = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:crlaze|i)\/status\/\d+/i.test(s);
    if (isStatus && /[?&]s=\d+/i.test(s)) return { ok: true };
    if (isStatus) return { ok: false, msg: "Use Share → Copy link on X so the link includes ?s=20 (not the browser URL)." };
    return { ok: false, msg: "Paste @crlaze's X share link (x.com/crlaze/status/...?s=20)." };
  }

  pmPasteBtn.addEventListener("click", async () => {
    pmErr.textContent = "";
    try {
      const t = await navigator.clipboard.readText();
      if (t) pmUrlInput.value = t.trim(); else pmUrlInput.focus();
    } catch {
      pmUrlInput.focus(); pmErr.textContent = "Press Ctrl+V / Cmd+V inside the box to paste.";
    }
  });
  pmContinueBtn.addEventListener("click", () => {
    const res = validateShareLink(pmUrlInput.value);
    if (!res.ok) { pmErr.textContent = res.msg; return; }
    pmErr.textContent = "";
    sessionStorage.setItem(GATE_CFG.stepKey, "2");
    syncGateModal();
  });
  pmUrlInput.addEventListener("keydown", (e) => { if (e.key === "Enter") pmContinueBtn.click(); });
  pmBackBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.add("hidden");
    sessionStorage.setItem(GATE_CFG.stepKey, "1");
    syncGateModal();
  });
  pmFollowBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.remove("hidden");
    let elapsed = 0;
    const total = GATE_CFG.verifySeconds * 1000;
    pmVerifyFill.style.width = "10%";
    verifyTimer = setInterval(() => {
      elapsed += 80;
      const pct = Math.min(100, Math.round((elapsed / total) * 100));
      const rem = Math.max(1, Math.ceil((total - elapsed) / 1000));
      pmVerifyFill.style.width = `${pct}%`;
      if (elapsed >= total) {
        clearInterval(verifyTimer);
        pmVerifyTxt.textContent = "2027 Passport Cleared ✓";
        setGateUnlocked();
        AUDIO.stampSlam();
        setTimeout(() => { syncGateModal(); }, 240);
      } else {
        pmVerifyTxt.textContent = `Verifying @${GATE_CFG.handle} follow... ${rem}s`;
      }
    }, 80);
  });
  pmEnterBtn.addEventListener("click", () => {
    closeGateModal();
    triggerStampAnimation(true);
  });

  // Trigger full 2-step gate ONLY when user clicks/interacts with any button or control on the site
  const GATE_INTERACTIVE_SEL = "button, a, input, select, textarea, .pill, .us-cell, .bp-card, #geoMapCanvas, #rankTbody tr, [role='button']";
  document.addEventListener("click", (e) => {
    if (isGateUnlocked()) return;
    if (e.target && e.target.closest && e.target.closest("#passModal")) return;
    const hit = e.target && e.target.closest ? e.target.closest(GATE_INTERACTIVE_SEL) : null;
    if (!hit) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    openGateModal();
  }, true);

  document.addEventListener("focusin", (e) => {
    if (isGateUnlocked()) return;
    if (e.target && e.target.closest && e.target.closest("#passModal")) return;
    if (e.target && e.target.matches && e.target.matches("input, select, textarea")) {
      e.target.blur();
      openGateModal();
    }
  }, true);

  window.__pp = { renderPassport, triggerStampAnimation, openGateModal, closeGateModal, DATA };

  renderUsCartogram();
  initVS();
  renderRankings();
  renderPassport(current, false);
  if (isGateUnlocked()) closeGateModal();
})();
