(() => {
  const PLAYERS = window.RMXI.players;
  const COACHES = window.RMXI.coaches;
  const byId = Object.fromEntries(PLAYERS.map((p) => [p.id, p]));
  const coachById = Object.fromEntries(COACHES.map((c) => [c.id, c]));

  const POS_AR = {
    GK: "حارس",
    RB: "ظهير أيمن",
    CB: "قلب دفاع",
    LB: "ظهير أيسر",
    CDM: "وسط دفاعي",
    CM: "وسط",
    CAM: "وسط هجومي",
    RM: "وسط أيمن",
    LM: "وسط أيسر",
    RW: "جناح أيمن",
    LW: "جناح أيسر",
    ST: "مهاجم",
  };

  const RELATED = {
    GK: [],
    RB: ["RM", "CB"],
    LB: ["LM", "CB"],
    CB: ["CDM", "RB", "LB"],
    CDM: ["CM", "CB"],
    CM: ["CDM", "CAM", "RM", "LM"],
    CAM: ["CM", "ST"],
    RM: ["RW", "CM", "RB"],
    LM: ["LW", "CM", "LB"],
    RW: ["RM", "ST", "LW"],
    LW: ["LM", "ST", "RW"],
    ST: ["CAM", "LW", "RW"],
  };

  function slot(id, label, pos, x, y, line) {
    return { id, label, pos, x, y, line };
  }

  const FORMATIONS = {
    "4-3-3": [
      slot("lw", "LW", ["LW", "LM"], 18, 17, "att"),
      slot("st", "ST", ["ST"], 50, 12, "att"),
      slot("rw", "RW", ["RW", "RM"], 82, 17, "att"),
      slot("cm1", "CM", ["CM", "CDM", "CAM"], 26, 42, "mid"),
      slot("cm2", "CM", ["CM", "CDM", "CAM"], 50, 46, "mid"),
      slot("cm3", "CM", ["CM", "CDM", "CAM"], 74, 42, "mid"),
      slot("lb", "LB", ["LB"], 15, 68, "def"),
      slot("cb1", "CB", ["CB"], 38, 73, "def"),
      slot("cb2", "CB", ["CB"], 62, 73, "def"),
      slot("rb", "RB", ["RB"], 85, 68, "def"),
      slot("gk", "GK", ["GK"], 50, 90, "gk"),
    ],
    "4-4-2": [
      slot("st1", "ST", ["ST"], 36, 14, "att"),
      slot("st2", "ST", ["ST"], 64, 14, "att"),
      slot("lm", "LM", ["LM", "LW", "CM"], 14, 40, "mid"),
      slot("cm1", "CM", ["CM", "CDM", "CAM"], 38, 44, "mid"),
      slot("cm2", "CM", ["CM", "CDM", "CAM"], 62, 44, "mid"),
      slot("rm", "RM", ["RM", "RW", "CM"], 86, 40, "mid"),
      slot("lb", "LB", ["LB"], 15, 68, "def"),
      slot("cb1", "CB", ["CB"], 38, 73, "def"),
      slot("cb2", "CB", ["CB"], 62, 73, "def"),
      slot("rb", "RB", ["RB"], 85, 68, "def"),
      slot("gk", "GK", ["GK"], 50, 90, "gk"),
    ],
    "4-2-3-1": [
      slot("st", "ST", ["ST"], 50, 12, "att"),
      slot("lw", "LW", ["LW", "LM"], 18, 28, "att"),
      slot("cam", "CAM", ["CAM", "CM"], 50, 30, "mid"),
      slot("rw", "RW", ["RW", "RM"], 82, 28, "att"),
      slot("cdm1", "CDM", ["CDM", "CM"], 36, 50, "mid"),
      slot("cdm2", "CDM", ["CDM", "CM"], 64, 50, "mid"),
      slot("lb", "LB", ["LB"], 15, 70, "def"),
      slot("cb1", "CB", ["CB"], 38, 74, "def"),
      slot("cb2", "CB", ["CB"], 62, 74, "def"),
      slot("rb", "RB", ["RB"], 85, 70, "def"),
      slot("gk", "GK", ["GK"], 50, 90, "gk"),
    ],
    "3-5-2": [
      slot("st1", "ST", ["ST"], 36, 14, "att"),
      slot("st2", "ST", ["ST"], 64, 14, "att"),
      slot("lm", "LM", ["LM", "LW", "LB"], 12, 40, "mid"),
      slot("cm1", "CM", ["CM", "CDM"], 32, 46, "mid"),
      slot("cam", "CAM", ["CAM", "CM"], 50, 36, "mid"),
      slot("cm2", "CM", ["CM", "CDM"], 68, 46, "mid"),
      slot("rm", "RM", ["RM", "RW", "RB"], 88, 40, "mid"),
      slot("cb1", "CB", ["CB"], 28, 70, "def"),
      slot("cb2", "CB", ["CB"], 50, 74, "def"),
      slot("cb3", "CB", ["CB"], 72, 70, "def"),
      slot("gk", "GK", ["GK"], 50, 90, "gk"),
    ],
    "4-1-2-1-2": [
      slot("st1", "ST", ["ST"], 36, 13, "att"),
      slot("st2", "ST", ["ST"], 64, 13, "att"),
      slot("cam", "CAM", ["CAM"], 50, 30, "mid"),
      slot("cm1", "CM", ["CM", "CAM"], 30, 44, "mid"),
      slot("cm2", "CM", ["CM", "CAM"], 70, 44, "mid"),
      slot("cdm", "CDM", ["CDM", "CM"], 50, 56, "mid"),
      slot("lb", "LB", ["LB"], 15, 70, "def"),
      slot("cb1", "CB", ["CB"], 38, 74, "def"),
      slot("cb2", "CB", ["CB"], 62, 74, "def"),
      slot("rb", "RB", ["RB"], 85, 70, "def"),
      slot("gk", "GK", ["GK"], 50, 90, "gk"),
    ],
  };

  const FORMATION_LABEL = {
    "4-3-3": "4-3-3",
    "4-4-2": "4-4-2",
    "4-2-3-1": "4-2-3-1",
    "3-5-2": "3-5-2",
    "4-1-2-1-2": "4-1-2-1-2 ماسة",
  };

  const COMBOS = [
    { ids: ["bale", "benzema", "cristiano"], bonus: 7, label: "ثلاثي BBC" },
    { ids: ["kroos", "casemiro", "modric"], bonus: 7, label: "ثلاثي KCM" },
    { ids: ["ramos", "pepe"], bonus: 4, label: "راموس وبيبي" },
    { ids: ["distefano", "puskas", "gento"], bonus: 7, label: "دي ستيفانو وبوشكاش وخينتو" },
    { ids: ["zidane", "figo", "r9"], bonus: 6, label: "زيدان وفيغو ورونالدو" },
    { ids: ["casillas", "ramos"], bonus: 3, label: "كاسياس وراموس" },
    { ids: ["marcelo", "cristiano"], bonus: 3, label: "مارسيلو وكريستيانو" },
    { ids: ["raul", "hierro"], bonus: 3, label: "راؤول وهييرو" },
    { ids: ["vini", "benzema"], bonus: 3, label: "فينيسيوس وبنزيما" },
    { ids: ["modric", "benzema"], bonus: 2, label: "مودريتش وبنزيما" },
    { ids: ["butra", "hugo"], bonus: 3, label: "بوتراغينيو وهوغو سانشيز" },
    { ids: ["roberto", "hierro"], bonus: 2, label: "روبرتو كارلوس وهييرو" },
    { ids: ["kroos", "modric"], bonus: 3, label: "كروس ومودريتش" },
    { ids: ["zidane", "raul"], bonus: 2, label: "زيدان وراؤول" },
    { ids: ["courtois", "ramos"], bonus: 2, label: "كورتوا وراموس" },
    { ids: ["mbappe", "vini"], bonus: 2, label: "مبابي وفينيسيوس" },
    { ids: ["puskas", "gento"], bonus: 2, label: "بوشكاش وخينتو" },
  ];

  const ERAS = [
    { id: "all", label: "الكل" },
    { id: "classic", label: "حتى 1979" },
    { id: "golden", label: "1980-1999" },
    { id: "galactic", label: "2000-2013" },
    { id: "modern", label: "2014 حتى اليوم" },
  ];

  const state = {
    formation: "4-3-3",
    picks: {},
    coach: null,
    modal: null,
    era: "all",
    posFilter: "all",
    showAll: false,
    query: "",
  };

  const $ = (id) => document.getElementById(id);

  function slots() { return FORMATIONS[state.formation]; }

  function yearsOf(p) {
    const m = String(p.years).match(/(\d{4})\s*-\s*(\d{4})?/);
    if (!m) return [1950, 2026];
    return [Number(m[1]), m[2] ? Number(m[2]) : 2026];
  }

  function eraOf(p) {
    const [a] = yearsOf(p);
    if (a < 1980) return "classic";
    if (a < 2000) return "golden";
    if (a < 2014) return "galactic";
    return "modern";
  }

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();
  }

  function fitLevel(player, sl) {
    if (player.pos.some((p) => sl.pos.includes(p))) return "exact";
    const related = new Set();
    sl.pos.forEach((sp) => (RELATED[sp] || []).forEach((r) => related.add(r)));
    if (player.pos.some((p) => related.has(p))) return "related";
    return "off";
  }

  function fitFactor(level) {
    if (level === "exact") return 1;
    if (level === "related") return 0.94;
    return 0.82;
  }

  function selectedIds() {
    return new Set(Object.values(state.picks).filter(Boolean));
  }

  function save() {
    try {
      localStorage.setItem("rmxi", JSON.stringify({
        formation: state.formation,
        picks: state.picks,
        coach: state.coach,
      }));
    } catch (_) {}
  }

  function load() {
    try {
      const raw = localStorage.getItem("rmxi");
      if (!raw) return;
      const data = JSON.parse(raw);
      if (FORMATIONS[data.formation]) state.formation = data.formation;
      if (data.picks && typeof data.picks === "object") state.picks = data.picks;
      if (data.coach && coachById[data.coach]) state.coach = data.coach;
    } catch (_) {}
  }

  function renderFormations() {
    const box = $("formations");
    box.innerHTML = "";
    Object.keys(FORMATIONS).forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (state.formation === f ? " active" : "");
      b.textContent = FORMATION_LABEL[f];
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", state.formation === f ? "true" : "false");
      b.addEventListener("click", () => changeFormation(f));
      box.appendChild(b);
    });
  }

  function pitchMarks() {
    return `
      <div class="midline"></div>
      <div class="circle"></div>
      <div class="box top"></div>
      <div class="box bottom"></div>
      <div class="box6 top"></div>
      <div class="box6 bottom"></div>
      <div class="spot top"></div>
      <div class="spot bottom"></div>
      <div class="spot mid"></div>
    `;
  }

  function renderPitch() {
    const pitch = $("pitch");
    pitch.innerHTML = pitchMarks();
    slots().forEach((sl) => {
      const pid = state.picks[sl.id];
      const p = pid ? byId[pid] : null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot" + (p ? " filled" : "");
      btn.style.left = sl.x + "%";
      btn.style.top = sl.y + "%";
      btn.dataset.slot = sl.id;
      const level = p ? fitLevel(p, sl) : "exact";
      btn.innerHTML = `
        <span class="disc">${p ? p.num : "+"}</span>
        ${p ? `<span class="rate">${p.rating}</span>` : ""}
        ${p && level !== "exact" ? '<span class="oop">خارج مركزه</span>' : ""}
        <span class="poslab">${sl.label}</span>
        <span class="pname">${p ? p.short : "اختر"}</span>
      `;
      btn.setAttribute("aria-label", p ? `${p.name} في مركز ${POS_AR[sl.label] || sl.label}` : `اختر لاعب مركز ${POS_AR[sl.label] || sl.label}`);
      btn.addEventListener("click", () => openModal({ type: "player", slotId: sl.id }));
      pitch.appendChild(btn);
    });
  }

  function renderCoach() {
    const c = state.coach ? coachById[state.coach] : null;
    $("coachName").textContent = c ? c.name : "اختر المدرب";
    $("coachMeta").textContent = c ? `${c.years} · ${c.tag} · تقييم ${c.rating}` : "اضغط للاختيار من مدربي ريال مدريد";
  }

  function filledCount() {
    return slots().filter((sl) => state.picks[sl.id] && byId[state.picks[sl.id]]).length;
  }

  function renderProgress() {
    const n = filledCount();
    const coach = state.coach ? "المدرب مختار" : "المدرب لم يُختر";
    $("progress").textContent = `اخترت ${n} من 11 لاعباً · ${coach}`;
  }

  function lineAvg(lineNames) {
    const vals = [];
    slots().forEach((sl) => {
      if (!lineNames.includes(sl.line)) return;
      const p = byId[state.picks[sl.id]];
      if (!p) return;
      vals.push(p.rating * fitFactor(fitLevel(p, sl)));
    });
    if (!vals.length) return 0;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function overlapBonus(ids) {
    let bonus = 0;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = yearsOf(byId[ids[i]]);
        const b = yearsOf(byId[ids[j]]);
        const start = Math.max(a[0], b[0]);
        const end = Math.min(a[1], b[1]);
        if (end - start >= 1) bonus += 0.28;
      }
    }
    return Math.min(10, bonus);
  }

  function computeRating() {
    const ids = slots().map((sl) => state.picks[sl.id]).filter((id) => byId[id]);
    if (ids.length < 11 || !state.coach) return null;
    const attack = lineAvg(["att"]);
    const midfield = lineAvg(["mid"]);
    const defense = lineAvg(["def", "gk"]);
    let chem = 70 + overlapBonus(ids);
    const notes = [];
    const set = new Set(ids);
    COMBOS.forEach((c) => {
      if (c.ids.every((id) => set.has(id))) {
        chem += c.bonus;
        notes.push(c.label);
      }
    });
    let off = 0;
    let related = 0;
    slots().forEach((sl) => {
      const p = byId[state.picks[sl.id]];
      const lv = fitLevel(p, sl);
      if (lv === "off") off++;
      else if (lv === "related") related++;
    });
    chem -= off * 5 + related * 2;
    chem = Math.max(40, Math.min(100, chem));
    const coach = coachById[state.coach].rating;
    let overall = 0.30 * attack + 0.24 * midfield + 0.26 * defense + 0.14 * chem + 0.06 * coach;
    overall = Math.round(Math.max(50, Math.min(100, overall)));
    return {
      overall,
      attack: Math.round(attack),
      midfield: Math.round(midfield),
      defense: Math.round(defense),
      chemistry: Math.round(chem),
      coach: Math.round(coach),
      notes,
      off,
      related,
    };
  }

  function tierOf(score) {
    if (score >= 96) return "تشكيلة أسطورية لا تُقهر 👑";
    if (score >= 92) return "ملوك أوروبا 🤍";
    if (score >= 88) return "فريق الأبطال 🏆";
    if (score >= 84) return "تشكيلة قوية ومقنعة";
    return "تشكيلة تحتاج لمسات أخيرة";
  }

  function renderRating() {
    const r = computeRating();
    const box = $("rating");
    if (!r) {
      box.classList.add("hidden");
      return null;
    }
    box.classList.remove("hidden");
    $("overallScore").textContent = String(r.overall);
    $("tierTitle").textContent = tierOf(r.overall);
    $("scoreRing").style.setProperty("--p", String(r.overall));
    const rows = [
      ["الهجوم", r.attack],
      ["الوسط", r.midfield],
      ["الدفاع", r.defense],
      ["الانسجام", r.chemistry],
      ["المدرب", r.coach],
    ];
    $("bars").innerHTML = rows.map(([label, val]) => `
      <div class="bar-row"><span>${label}</span><div class="track"><i style="width:${val}%"></i></div><b>${val}</b></div>
    `).join("");
    const bits = [];
    if (r.notes.length) bits.push("انسجام تاريخي: " + r.notes.join("، "));
    if (r.off) bits.push(`${r.off} لاعب خارج مركزه`);
    else if (r.related) bits.push(`${r.related} لاعب في مركز قريب`);
    else bits.push("كل اللاعبين في مراكزهم الطبيعية");
    $("chemNote").textContent = bits.join(" · ");
    return r;
  }

  function render() {
    renderFormations();
    renderPitch();
    renderCoach();
    renderProgress();
    renderRating();
    save();
  }

  function changeFormation(next) {
    if (next === state.formation) return;
    const currentPlayers = slots().map((sl) => state.picks[sl.id]).filter((id) => byId[id]);
    state.formation = next;
    const nextSlots = slots();
    const players = currentPlayers.map((id) => byId[id]);
    const n = nextSlots.length;
    const m = players.length;
    const costOf = (p, sl) => {
      const lv = fitLevel(p, sl);
      if (lv === "exact") return 0;
      if (lv === "related") return 1;
      return 6;
    };
    const size = 1 << n;
    const dp = new Array(size).fill(Infinity);
    const choice = new Array(size).fill(null);
    dp[0] = 0;
    const bitCount = (x) => {
      let c = 0;
      while (x) { c += x & 1; x >>= 1; }
      return c;
    };
    for (let mask = 0; mask < size; mask++) {
      const i = bitCount(mask);
      if (i >= m || dp[mask] === Infinity) continue;
      for (let s = 0; s < n; s++) {
        if (mask & (1 << s)) continue;
        const nxt = mask | (1 << s);
        const c = dp[mask] + costOf(players[i], nextSlots[s]);
        if (c < dp[nxt]) {
          dp[nxt] = c;
          choice[nxt] = { prev: mask, slot: s, player: i };
        }
      }
    }
    let bestMask = 0;
    let bestCost = Infinity;
    for (let mask = 0; mask < size; mask++) {
      if (bitCount(mask) !== m) continue;
      if (dp[mask] < bestCost) {
        bestCost = dp[mask];
        bestMask = mask;
      }
    }
    const assigned = {};
    let mask = bestMask;
    while (mask) {
      const ch = choice[mask];
      if (!ch) break;
      assigned[nextSlots[ch.slot].id] = players[ch.player].id;
      mask = ch.prev;
    }
    state.picks = assigned;
    render();
  }

  function openModal(modal) {
    state.modal = modal;
    state.era = "all";
    state.posFilter = "all";
    state.showAll = modal.type === "coach";
    state.query = "";
    $("search").value = "";
    $("showAll").checked = state.showAll;
    $("showAll").parentElement.style.display = modal.type === "coach" ? "none" : "flex";
    $("modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderModal();
    setTimeout(() => $("search").focus(), 30);
  }

  function closeModal() {
    $("modal").classList.add("hidden");
    document.body.style.overflow = "";
    state.modal = null;
  }

  function currentSlot() {
    if (!state.modal || state.modal.type !== "player") return null;
    return slots().find((s) => s.id === state.modal.slotId);
  }

  function renderModal() {
    const modal = state.modal;
    if (!modal) return;
    const eraBox = $("eraFilters");
    const posBox = $("posFilters");
    eraBox.innerHTML = "";
    posBox.innerHTML = "";

    if (modal.type === "coach") {
      $("modalKicker").textContent = "دكة المدرب";
      $("modalTitle").textContent = "اختر المدرب";
      $("search").placeholder = "ابحث عن مدرب...";
    } else {
      const sl = currentSlot();
      $("modalKicker").textContent = "اختيار لاعب";
      $("modalTitle").textContent = "مركز " + (POS_AR[sl.label] || sl.label);
      $("search").placeholder = "ابحث بالاسم... مثال: زيدان أو Modric";
      ERAS.forEach((e) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (state.era === e.id ? " active" : "");
        b.textContent = e.label;
        b.addEventListener("click", () => { state.era = e.id; renderModal(); });
        eraBox.appendChild(b);
      });
      const posOptions = ["all", ...new Set(PLAYERS.flatMap((p) => p.pos))];
      posOptions.forEach((pos) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (state.posFilter === pos ? " active" : "");
        b.textContent = pos === "all" ? "كل المراكز" : (POS_AR[pos] || pos);
        b.addEventListener("click", () => { state.posFilter = pos; renderModal(); });
        posBox.appendChild(b);
      });
    }

    const list = $("plist");
    list.innerHTML = "";
    const q = norm(state.query);
    const used = selectedIds();

    if (modal.type === "coach") {
      const coaches = COACHES.filter((c) => !q || norm(c.name + " " + c.en + " " + c.short).includes(q))
        .sort((a, b) => b.rating - a.rating);
      if (!coaches.length) list.innerHTML = '<p class="empty">لا يوجد مدرب مطابق</p>';
      coaches.forEach((c) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pcard";
        b.innerHTML = `<span class="num">DT</span><span><strong>${c.name}</strong><small>${c.years} · ${c.tag}</small></span><span class="rt">${c.rating}</span>`;
        b.addEventListener("click", () => {
          state.coach = c.id;
          closeModal();
          render();
        });
        list.appendChild(b);
      });
      return;
    }

    const sl = currentSlot();
    let players = PLAYERS.filter((p) => {
      if (q && !norm(p.name + " " + p.en + " " + p.short).includes(q)) return false;
      if (state.era !== "all" && eraOf(p) !== state.era) return false;
      if (state.posFilter !== "all" && !p.pos.includes(state.posFilter)) return false;
      if (!state.showAll && state.posFilter === "all") {
        const lv = fitLevel(p, sl);
        if (lv === "off") return false;
      }
      return true;
    });
    players.sort((a, b) => {
      const fa = fitLevel(a, sl) === "exact" ? 0 : fitLevel(a, sl) === "related" ? 1 : 2;
      const fb = fitLevel(b, sl) === "exact" ? 0 : fitLevel(b, sl) === "related" ? 1 : 2;
      if (fa !== fb) return fa - fb;
      return b.rating - a.rating;
    });
    if (!players.length) list.innerHTML = '<p class="empty">لا يوجد لاعب مطابق. جرّب إظهار كل اللاعبين.</p>';
    players.forEach((p) => {
      const taken = used.has(p.id) && state.picks[sl.id] !== p.id;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pcard";
      b.disabled = taken;
      const posLabel = p.pos.map((x) => POS_AR[x] || x).join(" · ");
      b.innerHTML = `<span class="num">${p.num}</span><span><strong>${p.name}</strong><small>${p.years} · ${posLabel} · ${p.tag}${taken ? " · في التشكيلة" : ""}</small></span><span class="rt">${p.rating}</span>`;
      b.addEventListener("click", () => {
        state.picks[sl.id] = p.id;
        closeModal();
        render();
      });
      list.appendChild(b);
    });
  }

  function randomXI() {
    const used = new Set();
    const picks = {};
    slots().forEach((sl) => {
      let pool = PLAYERS.filter((p) => !used.has(p.id) && fitLevel(p, sl) === "exact");
      if (!pool.length) pool = PLAYERS.filter((p) => !used.has(p.id) && fitLevel(p, sl) !== "off");
      if (!pool.length) pool = PLAYERS.filter((p) => !used.has(p.id));
      pool.sort((a, b) => b.rating - a.rating);
      const top = pool.slice(0, Math.min(6, pool.length));
      const weights = top.map((p, i) => Math.max(1, 7 - i) * (p.rating - 80));
      let sum = weights.reduce((a, b) => a + b, 0);
      let r = Math.random() * sum;
      let chosen = top[0];
      for (let i = 0; i < top.length; i++) {
        r -= weights[i];
        if (r <= 0) { chosen = top[i]; break; }
      }
      picks[sl.id] = chosen.id;
      used.add(chosen.id);
    });
    state.picks = picks;
    const coaches = COACHES.slice().sort((a, b) => b.rating - a.rating);
    state.coach = coaches[Math.floor(Math.random() * Math.min(5, coaches.length))].id;
    render();
    const rating = $("rating");
    if (!rating.classList.contains("hidden")) rating.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearAll() {
    state.picks = {};
    state.coach = null;
    render();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function drawShare() {
    const r = computeRating();
    if (!r) return null;
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }
    const canvas = $("shareCanvas");
    const W = 1080;
    const H = 1620;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.direction = "rtl";

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0b1c36");
    bg.addColorStop(1, "#060d18");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#e4c36a";
    ctx.font = "800 28px Cairo, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HALA MADRID", W / 2, 70);

    ctx.fillStyle = "#f7f4ea";
    ctx.font = "900 58px Cairo, sans-serif";
    ctx.fillText("تشكيلة ريال مدريد التاريخية", W / 2, 140);

    ctx.fillStyle = "#b7c2d4";
    ctx.font = "700 30px Cairo, sans-serif";
    ctx.direction = "ltr";
    ctx.fillText("الخطة ‭" + state.formation + "‬", W / 2, 190);
    ctx.direction = "rtl";

    const px = 70;
    const py = 220;
    const pw = 940;
    const ph = 1040;
    roundRect(ctx, px, py, pw, ph, 36);
    const pitchGrad = ctx.createLinearGradient(0, py, 0, py + ph);
    pitchGrad.addColorStop(0, "#148554");
    pitchGrad.addColorStop(1, "#0a4e34");
    ctx.fillStyle = pitchGrad;
    ctx.fill();

    ctx.save();
    roundRect(ctx, px, py, pw, ph, 36);
    ctx.clip();
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 28;
    for (let y = py; y < py + ph; y += 56) {
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px + pw, y);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 4;
    ctx.strokeRect(px + 28, py + 28, pw - 56, ph - 56);
    ctx.beginPath();
    ctx.moveTo(px + 28, py + ph / 2);
    ctx.lineTo(px + pw - 28, py + ph / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + pw / 2, py + ph / 2, 90, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(px + pw * 0.22, py + 28, pw * 0.56, 130);
    ctx.strokeRect(px + pw * 0.22, py + ph - 158, pw * 0.56, 130);

    slots().forEach((sl) => {
      const p = byId[state.picks[sl.id]];
      const x = px + (sl.x / 100) * pw;
      const y = py + (sl.y / 100) * ph;
      ctx.beginPath();
      ctx.arc(x, y - 18, 42, 0, Math.PI * 2);
      ctx.fillStyle = "#0b1c36";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#e4c36a";
      ctx.stroke();
      ctx.fillStyle = "#f6e7b2";
      ctx.font = "900 30px Cairo, sans-serif";
      ctx.textAlign = "center";
      ctx.direction = "ltr";
      ctx.fillText(String(p.num), x, y - 8);
      ctx.direction = "rtl";
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 26px Cairo, sans-serif";
      ctx.fillText(p.short, x, y + 48);
      ctx.fillStyle = "#e4c36a";
      ctx.font = "800 18px Cairo, sans-serif";
      ctx.direction = "ltr";
      ctx.fillText(sl.label + " · " + p.rating, x, y + 74);
      ctx.direction = "rtl";
    });

    const coach = coachById[state.coach];
    ctx.fillStyle = "#f7f4ea";
    ctx.font = "800 32px Cairo, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("المدرب: " + coach.name, W / 2, 1310);

    ctx.fillStyle = "#e4c36a";
    ctx.font = "900 64px Cairo, sans-serif";
    ctx.direction = "ltr";
    ctx.fillText(r.overall + "/100", W / 2, 1390);
    ctx.direction = "rtl";
    ctx.fillStyle = "#f7f4ea";
    ctx.font = "800 36px Cairo, sans-serif";
    ctx.fillText(tierOf(r.overall), W / 2, 1446);

    ctx.fillStyle = "#b7c2d4";
    ctx.font = "700 26px Cairo, sans-serif";
    ctx.fillText(`الهجوم ${r.attack}   ·   الوسط ${r.midfield}   ·   الدفاع ${r.defense}   ·   الانسجام ${r.chemistry}`, W / 2, 1496);

    ctx.globalAlpha = 0.72;
    ctx.fillStyle = "#f6e7b2";
    ctx.font = "800 30px Cairo, sans-serif";
    ctx.direction = "ltr";
    ctx.fillText("@Alaadin32", W / 2, 1568);
    ctx.globalAlpha = 1;
    ctx.direction = "rtl";
    return canvas;
  }

  async function downloadImage() {
    const canvas = await drawShare();
    if (!canvas) return;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "real-madrid-xi.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function shareOnX() {
    const r = computeRating();
    if (!r) return;
    const live = location.href.split("#")[0];
    const text = `تقييم تشكيلتي التاريخية لريال مدريد طلع ${r.overall}/100 👑🤍\nمن يقدر يتعداني؟ سو تشكيلتك هنا 👇\n${live}`;
    const url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener");
  }

  $("btnRandom").addEventListener("click", randomXI);
  $("btnClear").addEventListener("click", clearAll);
  $("coachSlot").addEventListener("click", () => openModal({ type: "coach" }));
  $("modalClose").addEventListener("click", closeModal);
  $("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });
  $("search").addEventListener("input", (e) => { state.query = e.target.value; renderModal(); });
  $("showAll").addEventListener("change", (e) => { state.showAll = e.target.checked; renderModal(); });
  $("btnDownload").addEventListener("click", downloadImage);
  $("btnShare").addEventListener("click", shareOnX);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  load();
  // Drop stale picks that no longer match slot ids after a formation mismatch.
  const valid = new Set(slots().map((s) => s.id));
  Object.keys(state.picks).forEach((k) => {
    if (!valid.has(k) || !byId[state.picks[k]]) delete state.picks[k];
  });
  render();

  window.RMXIApp = { state, computeRating, randomXI, FORMATIONS, fitLevel };
})();
