"use strict";

/* Line, station and direction data from the official "Data Dictionary for
 * Next Train API" v1.7 (opendata.mtr.com.hk, 13 March 2025).
 * Station entries are [code, English name, Traditional Chinese name]. */

const LINES = {
  AEL: { name: ["Airport Express", "機場快綫"], color: "#00843A", stations: [
    ["HOK","Hong Kong","香港"], ["KOW","Kowloon","九龍"], ["TSY","Tsing Yi","青衣"],
    ["AIR","Airport","機場"], ["AWE","AsiaWorld-Expo","博覽館"]] },
  TCL: { name: ["Tung Chung Line", "東涌綫"], color: "#F7943E", stations: [
    ["HOK","Hong Kong","香港"], ["KOW","Kowloon","九龍"], ["OLY","Olympic","奧運"],
    ["NAC","Nam Cheong","南昌"], ["LAK","Lai King","荔景"], ["TSY","Tsing Yi","青衣"],
    ["SUN","Sunny Bay","欣澳"], ["TUC","Tung Chung","東涌"]] },
  TML: { name: ["Tuen Ma Line", "屯馬綫"], color: "#923011", stations: [
    ["WKS","Wu Kai Sha","烏溪沙"], ["MOS","Ma On Shan","馬鞍山"], ["HEO","Heng On","恆安"],
    ["TSH","Tai Shui Hang","大水坑"], ["SHM","Shek Mun","石門"], ["CIO","City One","第一城"],
    ["STW","Sha Tin Wai","沙田圍"], ["CKT","Che Kung Temple","車公廟"], ["TAW","Tai Wai","大圍"],
    ["HIK","Hin Keng","顯徑"], ["DIH","Diamond Hill","鑽石山"], ["KAT","Kai Tak","啟德"],
    ["SUW","Sung Wong Toi","宋皇臺"], ["TKW","To Kwa Wan","土瓜灣"], ["HOM","Ho Man Tin","何文田"],
    ["HUH","Hung Hom","紅磡"], ["ETS","East Tsim Sha Tsui","尖東"], ["AUS","Austin","柯士甸"],
    ["NAC","Nam Cheong","南昌"], ["MEF","Mei Foo","美孚"], ["TWW","Tsuen Wan West","荃灣西"],
    ["KSR","Kam Sheung Road","錦上路"], ["YUL","Yuen Long","元朗"], ["LOP","Long Ping","朗屏"],
    ["TIS","Tin Shui Wai","天水圍"], ["SIH","Siu Hong","兆康"], ["TUM","Tuen Mun","屯門"]] },
  EAL: { name: ["East Rail Line", "東鐵綫"], color: "#53B7A8", stations: [
    ["ADM","Admiralty","金鐘"], ["EXC","Exhibition Centre","會展"], ["HUH","Hung Hom","紅磡"],
    ["MKK","Mong Kok East","旺角東"], ["KOT","Kowloon Tong","九龍塘"], ["TAW","Tai Wai","大圍"],
    ["SHT","Sha Tin","沙田"], ["FOT","Fo Tan","火炭"], ["RAC","Racecourse","馬場"],
    ["UNI","University","大學"], ["TAP","Tai Po Market","大埔墟"], ["TWO","Tai Wo","太和"],
    ["FAN","Fanling","粉嶺"], ["SHS","Sheung Shui","上水"], ["LOW","Lo Wu","羅湖"],
    ["LMC","Lok Ma Chau","落馬洲"]] },
  TKL: { name: ["Tseung Kwan O Line", "將軍澳綫"], color: "#7D499D", stations: [
    ["NOP","North Point","北角"], ["QUB","Quarry Bay","鰂魚涌"], ["YAT","Yau Tong","油塘"],
    ["TIK","Tiu Keng Leng","調景嶺"], ["TKO","Tseung Kwan O","將軍澳"], ["LHP","LOHAS Park","康城"],
    ["HAH","Hang Hau","坑口"], ["POA","Po Lam","寶琳"]] },
  SIL: { name: ["South Island Line", "南港島綫"], color: "#A8C31B", stations: [
    ["ADM","Admiralty","金鐘"], ["OCP","Ocean Park","海洋公園"], ["WCH","Wong Chuk Hang","黃竹坑"],
    ["LET","Lei Tung","利東"], ["SOH","South Horizons","海怡半島"]] },
  TWL: { name: ["Tsuen Wan Line", "荃灣綫"], color: "#E2231A", stations: [
    ["CEN","Central","中環"], ["ADM","Admiralty","金鐘"], ["TST","Tsim Sha Tsui","尖沙咀"],
    ["JOR","Jordan","佐敦"], ["YMT","Yau Ma Tei","油麻地"], ["MOK","Mong Kok","旺角"],
    ["PRE","Prince Edward","太子"], ["SSP","Sham Shui Po","深水埗"], ["CSW","Cheung Sha Wan","長沙灣"],
    ["LCK","Lai Chi Kok","荔枝角"], ["MEF","Mei Foo","美孚"], ["LAK","Lai King","荔景"],
    ["KWF","Kwai Fong","葵芳"], ["KWH","Kwai Hing","葵興"], ["TWH","Tai Wo Hau","大窩口"],
    ["TSW","Tsuen Wan","荃灣"]] },
  ISL: { name: ["Island Line", "港島綫"], color: "#0075C2", stations: [
    ["KET","Kennedy Town","堅尼地城"], ["HKU","HKU","香港大學"], ["SYP","Sai Ying Pun","西營盤"],
    ["SHW","Sheung Wan","上環"], ["CEN","Central","中環"], ["ADM","Admiralty","金鐘"],
    ["WAC","Wan Chai","灣仔"], ["CAB","Causeway Bay","銅鑼灣"], ["TIH","Tin Hau","天后"],
    ["FOH","Fortress Hill","炮台山"], ["NOP","North Point","北角"], ["QUB","Quarry Bay","鰂魚涌"],
    ["TAK","Tai Koo","太古"], ["SWH","Sai Wan Ho","西灣河"], ["SKW","Shau Kei Wan","筲箕灣"],
    ["HFC","Heng Fa Chuen","杏花邨"], ["CHW","Chai Wan","柴灣"]] },
  KTL: { name: ["Kwun Tong Line", "觀塘綫"], color: "#00A651", stations: [
    ["WHA","Whampoa","黃埔"], ["HOM","Ho Man Tin","何文田"], ["YMT","Yau Ma Tei","油麻地"],
    ["MOK","Mong Kok","旺角"], ["PRE","Prince Edward","太子"], ["SKM","Shek Kip Mei","石硤尾"],
    ["KOT","Kowloon Tong","九龍塘"], ["LOF","Lok Fu","樂富"], ["WTS","Wong Tai Sin","黃大仙"],
    ["DIH","Diamond Hill","鑽石山"], ["CHH","Choi Hung","彩虹"], ["KOB","Kowloon Bay","九龍灣"],
    ["NTK","Ngau Tau Kok","牛頭角"], ["KWT","Kwun Tong","觀塘"], ["LAT","Lam Tin","藍田"],
    ["YAT","Yau Tong","油塘"], ["TIK","Tiu Keng Leng","調景嶺"]] },
  DRL: { name: ["Disneyland Resort Line", "迪士尼綫"], color: "#E75480", stations: [
    ["SUN","Sunny Bay","欣澳"], ["DIS","Disneyland Resort","迪士尼"]] },
};

/* Direction termini: column labels when no live trains are listed, and how
 * the arriving-only side of a terminal station is recognised. */
const DIR_DESTS = {
  AEL: { UP: ["AIR","AWE"], DOWN: ["HOK"] },
  TCL: { UP: ["TUC"],       DOWN: ["HOK"] },
  TML: { UP: ["TUM"],       DOWN: ["WKS"] },
  EAL: { UP: ["LOW","LMC"], DOWN: ["ADM"] },
  TKL: { UP: ["POA","LHP"], DOWN: ["TIK","NOP"] },
  SIL: { UP: ["SOH"],       DOWN: ["ADM"] },
  TWL: { UP: ["TSW"],       DOWN: ["CEN"] },
  ISL: { UP: ["CHW"],       DOWN: ["KET"] },
  KTL: { UP: ["TIK"],       DOWN: ["WHA"] },
  DRL: { UP: ["SUN"],       DOWN: ["DIS"] },
};

/* UI strings: [English, Traditional Chinese]. */
const STR = {
  pageTitle:   ["HK Next Train — Live MTR arrivals", "港鐵下一班車 — 實時到站時間"],
  appTitle:    ["Next Train", "下一班車"],
  station:     ["Station", "車站"],
  searchSta:   ["Search stations", "搜尋車站"],
  chooseSta:   ["Choose a station", "選擇車站"],
  cancel:      ["Cancel", "取消"],
  clearSearch: ["Clear search", "清除搜尋"],
  noMatch:     ["No matching station", "找不到相符車站"],
  linesNav:    ["Lines serving this station", "經此站的路綫"],
  refreshNow:  ["Refresh now", "立即刷新"],
  to:          ["To ", "往"],
  departing:   ["Departing", "即將開出"],
  minutes:     ["min", "分鐘"],
  platform:    ["Platform", "號月台"],
  departsIn:   ["Departs in", "分鐘後"],   // labels for the two numbers on a card
  departsAt:   ["Departs at", "開出時間"],
  viaRac:      ["via Racecourse", "經馬場"],
  arrival:     ["Arrival", "到站"],
  loading:     ["Loading…", "載入中…"],
  noTimetable: ["No timetable available", "暫無時間表"],
  noTrains:    ["No trains listed", "暫無班次"],
  noTrainsSub: ["Service may have ended for the night.", "列車服務可能已於今晚結束。"],
  updated:     ["Updated", "更新"],
  hkt:         ["HKT", "港時"],
  onTime:      ["On time", "準點"],
  delayed:     ["Delayed", "誤點"],
  refreshEvery:["refreshes every MIN", "每 MIN 刷新"],  // MIN replaced at runtime
  minUnit:     ["min", "分鐘"],
  delayBanner: ["⚠ Trains on this line are currently delayed.", "⚠ 此路綫列車現正延誤。"],
  special:     ["Special train service arrangement in effect — details", "現正實施特別列車服務安排 — 詳情"],
};

const API = "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php";
const REFRESH_MS = 60000;
const DEPART_HOLD_MS = 8000;   // "Departing" shows this long before the card swipes off
const EXIT_MS = 380;           // keep in step with the swipe-off animation
const MATCH_MS = 90000;        // an ETA may drift this far and still be the same train
const STORE_KEY = "hknexttrain.state.v1";

/* Every station code -> names and the lines serving it. Destination codes may
 * sit on another line than the one being viewed. */
const STATIONS = {};
for (const [code, line] of Object.entries(LINES))
  for (const [sta, en, tc] of line.stations)
    (STATIONS[sta] ??= { en, tc, lines: [] }).lines.push(code);
const stationLines = (sta) => (STATIONS[sta] ? STATIONS[sta].lines : []);
const lineServes = (line, sta) => stationLines(sta).includes(line);

const $ = (sel) => document.querySelector(sel);
const els = {
  station: $("#station"), staValue: $("#staValue"), chips: $("#lineChips"), board: $("#board"),
  banners: $("#banners"), statusText: $("#statusText"),
  refresh: $("#refresh"), progress: $("#refreshProgress"),
  langEn: $("#langEn"), langTc: $("#langTc"), staLabel: $(".staLabel"),
  picker: $("#stationPicker"), pickerBox: $("#stationPickerBox"), search: $("#stationSearch"),
  pickerClear: $("#pickerClear"), pickerCancel: $("#pickerCancel"),
  pickerList: $("#stationList"), pickerEmpty: $("#pickerEmpty"),
};

const state = {
  sta: "TSY", line: "AEL", lang: "en",
  trains: { UP: [], DOWN: [] },
  specialUrl: null, isdelay: "N",
  serverOffsetMs: 0,   // Date.now() - serverTime, so countdowns ignore clock skew
  updated: "",         // server curr_time, "HH:MM:SS" in HKT
  ok: false, message: "",
};

const T = (key) => STR[key][state.lang === "tc" ? 1 : 0];
function stationName(code) {
  const s = STATIONS[code];
  return s ? (state.lang === "tc" ? s.tc : s.en) : code;
}
const lineName = (code) => LINES[code].name[state.lang === "tc" ? 1 : 0];

/* ---------- time helpers (API times are Hong Kong wall time) ---------- */

function parseHKT(s) {
  const [d, t] = s.split(" ");
  const [y, mo, da] = d.split("-").map(Number);
  const [h, mi, se] = t.split(":").map(Number);
  return Date.UTC(y, mo - 1, da, h, mi, se) - 8 * 3600000;
}
const serverNow = () => Date.now() - state.serverOffsetMs;

/* Minutes until departure, rounded up to match the clock: a train 1:50 away
 * leaves in 2 min, one leaving this minute in 1. */
function showRemaining(cd, ms) {
  const mins = Math.ceil(ms / 60000);
  cd.querySelector(".num").textContent = mins > 0 ? mins : T("departing");
  cd.querySelector(".unit").hidden = mins <= 0;
  cd.classList.toggle("now", mins <= 0);
}

/* ---------- state persistence ---------- */

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ sta: state.sta, line: state.line, lang: state.lang }));
  } catch {}
  const hash = `#${state.sta}/${state.line}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

function restoreState() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY)); } catch {}
  let s = saved;
  let m = location.hash.match(/^#([A-Z]+)\/([A-Z]+)$/);
  // Links from before the station-first layout were #LINE/STA/DIR.
  const old = location.hash.match(/^#([A-Z]+)\/([A-Z]+)\/(?:UP|DOWN)$/);
  if (!m && old && LINES[old[1]]) m = [old[0], old[2], old[1]];
  if (m) s = { sta: m[1], line: m[2], lang: saved?.lang };
  if (s && STATIONS[s.sta]) {
    state.sta = s.sta;
    if (lineServes(s.line, s.sta)) state.line = s.line;
  }
  if (s?.lang === "tc" || s?.lang === "en") state.lang = s.lang;
  else state.lang = (navigator.language || "").toLowerCase().startsWith("zh") ? "tc" : "en";
  if (!lineServes(state.line, state.sta)) state.line = stationLines(state.sta)[0];
}

/* ---------- rendering ---------- */

let codesLang = "", codesSorted = [];   // the list below, kept per language

/* Every station, alphabetical in the UI language. */
function stationCodes() {
  if (codesLang !== state.lang) {
    codesLang = state.lang;
    codesSorted = Object.keys(STATIONS).sort((a, b) =>
      stationName(a).localeCompare(stationName(b), state.lang === "tc" ? "zh-Hant" : "en"));
  }
  return codesSorted;
}

/* The station field in the header, which opens the picker. */
function renderStationField() {
  els.staValue.textContent = stationName(state.sta);
}

/* Only the lines that serve the chosen station. */
function renderChips() {
  els.chips.innerHTML = "";
  for (const code of stationLines(state.sta)) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (code === state.line ? " active" : "");
    b.style.setProperty("--line", LINES[code].color);
    b.setAttribute("aria-pressed", code === state.line);
    b.textContent = lineName(code);
    b.onclick = () => {
      if (state.line === code) return;
      state.line = code;
      renderChips();
      reloadBoard();
    };
    els.chips.appendChild(b);
  }
}

/* A direction that only runs into this station (the Hong Kong–bound side
 * while at Hong Kong) has no departures to show. */
function dirHidden(dir) {
  const live = [...new Set(state.trains[dir].map((t) => t.dest))];
  if (live.length) return live.every((c) => c === state.sta);
  return DIR_DESTS[state.line][dir].includes(state.sta);
}

/* Column heading. When several short-workings are listed (East Rail) the
 * termini name the direction and each card carries its own destination. */
function dirLabel(dir, trains) {
  const live = [...new Set(trains.map((t) => t.dest))];
  const codes = live.length >= 1 && live.length <= 2 ? live : DIR_DESTS[state.line][dir];
  return codes.map(stationName).join(" / ");
}

const visibleDirs = () => ["UP", "DOWN"].filter((d) => !dirHidden(d));
const trainKey = (t) => t.time + t.dest;
const mixes = (trains) => new Set(trains.map((t) => t.dest)).size > 1;

/* Trains still to depart from a direction, nearest first. One that left more
 * than a moment ago is dropped even while the API still lists it. */
function upcoming(dir) {
  const cutoff = serverNow() - DEPART_HOLD_MS;
  return state.trains[dir]
    .filter((t) => t.time && t.dest !== state.sta && parseHKT(t.time) >= cutoff)
    .sort((a, b) => Number(a.seq) - Number(b.seq));
}

function badge(text, cls) {
  const s = document.createElement("span");
  s.className = "badge" + (cls ? " " + cls : "");
  s.textContent = text;
  return s;
}

/* The board is one grid: a column per direction, rows 1–2 its headings. */
function place(el, col, row) {
  el.dataset.col = col;
  el.style.gridColumn = col;
  el.style.gridRow = row;
  // a departing card swipes off towards the nearer edge of the board
  el.style.setProperty("--exit", col === 1 ? "-115%" : "115%");
}

/* Small labels for the two numbers on the cards below. */
function subHead(col) {
  const s = document.createElement("div");
  s.className = "colSub";
  s.innerHTML = "<span></span><span></span>";
  s.children[0].textContent = T("departsAt");
  s.children[1].textContent = T("departsIn");
  place(s, col, 2);
  return s;
}

/* Departure time. English reads as a 12-hour clock with AM/PM, so it cannot be
 * mistaken for the minutes beside it; Chinese keeps the 24-hour timetable. */
function fillTime(el, s) {
  const h = Number(s.slice(11, 13)), m = s.slice(14, 16);
  if (state.lang === "tc") { el.textContent = s.slice(11, 16); return; }
  el.textContent = `${h % 12 || 12}:${m}`;
  const half = document.createElement("span");
  half.className = "meridiem";
  half.textContent = h < 12 ? "AM" : "PM";
  el.appendChild(half);
}

/* Card contents: departure time, then minutes until it leaves, then details. */
function fillCard(card, t, showDest) {
  const time = document.createElement("div");
  time.className = "time";
  fillTime(time, t.time);

  const cd = document.createElement("div");
  cd.className = "countdown";
  cd.innerHTML = '<span class="num"></span><span class="unit"></span>';
  cd.lastChild.textContent = T("minutes");
  showRemaining(cd, Number(card.dataset.eta) - serverNow());

  const row = document.createElement("div");
  row.className = "timeRow";
  row.append(time, cd);

  // Only when the column mixes destinations; its heading names the direction.
  const dest = document.createElement("div");
  dest.className = "dest";
  dest.textContent = T("to") + stationName(t.dest);
  dest.hidden = !showDest;

  const meta = document.createElement("div");
  meta.className = "meta";
  meta.appendChild(badge(
    state.lang === "tc"
      ? `${t.plat || "—"}${T("platform")}`
      : `${T("platform")} ${t.plat || "—"}`));
  if (state.line === "EAL" && t.route === "RAC") meta.appendChild(badge(T("viaRac"), "soft"));
  if (state.line === "EAL" && t.timetype === "A") meta.appendChild(badge(T("arrival"), "soft"));
  card.replaceChildren(row, dest, meta);
}

function trainCard(t, showDest) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.key = trainKey(t);
  card.dataset.dest = t.dest;
  card.dataset.eta = parseHKT(t.time);
  fillCard(card, t, showDest);
  return card;
}

function emptyCard(title, sub, col) {
  const d = document.createElement("div");
  d.className = "empty";
  d.innerHTML = `<div class="emptyTitle"></div><div class="emptySub"></div>`;
  d.querySelector(".emptyTitle").textContent = title;
  d.querySelector(".emptySub").textContent = sub || "";
  if (col) place(d, col, 3);
  return d;
}

/* One column per direction that departs from this station. */
function renderBoard() {
  document.documentElement.style.setProperty("--line", LINES[state.line].color);
  const dirs = visibleDirs();
  const columns = state.ok && dirs.length > 0;
  els.board.className = "board" + (dirs.length < 2 ? " single" : "") + (columns ? "" : " flat");
  els.board.dataset.shape = columns ? "c" + dirs.join("") : "flat";
  els.board.innerHTML = "";

  if (!columns) {
    els.board.appendChild(emptyCard(
      state.message ? T("noTimetable") : state.ok ? T("noTrains") : T("loading"),
      state.message || (state.ok ? T("noTrainsSub") : undefined)));
    return;
  }
  dirs.forEach((dir, i) => {
    const col = i + 1;
    const trains = upcoming(dir);
    const head = document.createElement("h2");
    head.className = "colHead";
    head.textContent = T("to") + dirLabel(dir, trains);
    place(head, col, 1);
    els.board.append(head, subHead(col));
    if (!trains.length) els.board.appendChild(emptyCard(T("noTrains"), T("noTrainsSub"), col));
    trains.forEach((t, idx) => {
      const card = trainCard(t, mixes(trains));
      card.dataset.idx = idx;
      place(card, col, 3 + idx);
      els.board.appendChild(card);
    });
    markNext(col);
  });
  tickCountdowns();
}

/* Fresh data for the same columns: keep the cards that are still listed, so a
 * departed one can swipe off and a newly listed one slide in. */
function updateBoard() {
  const dirs = visibleDirs();
  if ((state.ok && dirs.length ? "c" + dirs.join("") : "flat") !== els.board.dataset.shape) return renderBoard();

  dirs.forEach((dir, i) => {
    const col = i + 1;
    const trains = upcoming(dir);
    els.board.querySelector(`.colHead[data-col="${col}"]`).textContent = T("to") + dirLabel(dir, trains);

    const listed = [...els.board.querySelectorAll(`.card[data-col="${col}"]`)];
    const used = new Set();
    trains.forEach((t, idx) => {
      const eta = parseHKT(t.time);
      let card = listed.find((c) => !used.has(c) && c.dataset.key === trainKey(t));
      if (!card) card = listed.find((c) => !used.has(c)   // same train, revised ETA
        && c.dataset.dest === t.dest && Math.abs(Number(c.dataset.eta) - eta) <= MATCH_MS);
      if (!card) card = enterCard(t, mixes(trains));
      else if (card.classList.contains("out")) return;   // already swiping off
      used.add(card);
      card.dataset.key = trainKey(t);
      card.dataset.eta = eta;
      card.dataset.idx = idx;
      fillCard(card, t, mixes(trains));
      place(card, col, 3 + idx);
    });
    for (const c of listed) if (!used.has(c)) startExit(c);

    const empty = els.board.querySelector(`.empty[data-col="${col}"]`);
    if (trains.length) empty?.remove();
    else if (!empty) els.board.appendChild(emptyCard(T("noTrains"), T("noTrainsSub"), col));
    markNext(col);
  });
  tickCountdowns();
}

const columnCards = (col) => [...els.board.querySelectorAll(`.card[data-col="${col}"]:not(.out)`)]
  .sort((a, b) => Number(a.dataset.idx) - Number(b.dataset.idx));

/* The nearest train of a column is the highlighted one. */
function markNext(col) {
  columnCards(col).forEach((c, i) => c.classList.toggle("next", i === 0));
}

/* A newly listed train rises in at the foot of its column. */
function enterCard(t, showDest) {
  const card = trainCard(t, showDest);
  card.classList.add("in");
  card.addEventListener("animationend", () => card.classList.remove("in"), { once: true });
  els.board.appendChild(card);
  return card;
}

/* Swipe a departed train off the board. */
function startExit(card) {
  if (card.classList.contains("out")) return;
  const col = Number(card.dataset.col);
  card.classList.remove("next");
  card.classList.add("out");
  markNext(col);
  setTimeout(() => { card.remove(); stack(col); }, EXIT_MS);
}

/* Close the gap a removed card left, sliding the rest of its column up. */
function stack(col) {
  const cards = columnCards(col);
  const tops = cards.map((c) => c.offsetTop);   // layout position, unlike a transform
  cards.forEach((c, i) => { c.dataset.idx = i; place(c, col, 3 + i); });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  cards.forEach((c, i) => {
    const dy = tops[i] - c.offsetTop;
    if (dy) c.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 320, easing: "ease-out" });
  });
}

function tickCountdowns() {
  const now = serverNow();
  for (const cd of els.board.querySelectorAll(".countdown")) {
    const card = cd.closest(".card");
    const remaining = Number(card.dataset.eta) - now;
    showRemaining(cd, remaining);
    if (remaining < -DEPART_HOLD_MS) startExit(card);
  }
}

function renderBanners() {
  els.banners.innerHTML = "";
  if (state.isdelay === "Y") {
    const d = document.createElement("div");
    d.className = "banner warn";
    d.textContent = T("delayBanner");
    els.banners.appendChild(d);
  }
  if (state.specialUrl) {
    const d = document.createElement("div");
    d.className = "banner info";
    const a = document.createElement("a");
    a.href = state.specialUrl;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = T("special");
    d.appendChild(a);
    els.banners.appendChild(d);
  }
}

function renderStatus(error) {
  if (error) {
    els.statusText.textContent = state.lang === "tc" ? "連線錯誤 — 重試中" : "Connection error — retrying";
    els.statusText.className = "err";
    return;
  }
  if (!state.ok) {
    els.statusText.textContent = state.lang === "tc" ? "載入中…" : "Loading…";
    els.statusText.className = "";
    return;
  }
  const mins = Math.max(1, Math.round(REFRESH_MS / 60000));
  const onTime = state.isdelay === "Y" ? T("delayed") : T("onTime");
  els.statusText.className = state.isdelay === "Y" ? "err" : "";
  els.statusText.textContent = state.lang === "tc"
    ? `${T("updated")} ${state.updated || "—"} ${T("hkt")} · ${onTime} · 每 ${mins} ${T("minUnit")}刷新`
    : `${T("updated")} ${state.updated || "—"} ${T("hkt")} · ${onTime} · ${T("refreshEvery").replace("MIN", `${mins} ${T("minUnit")}`)}`;
}

/* Apply language to the static chrome, then re-render dynamic sections. */
function applyLang() {
  const tc = state.lang === "tc";
  document.documentElement.lang = tc ? "zh-Hant" : "en";
  document.title = T("pageTitle");
  document.querySelector("h1").textContent = T("appTitle");
  els.staLabel.textContent = T("station");
  els.chips.setAttribute("aria-label", T("linesNav"));
  els.pickerBox.setAttribute("aria-label", T("chooseSta"));
  els.pickerList.setAttribute("aria-label", T("station"));
  els.search.placeholder = T("searchSta");
  els.pickerClear.setAttribute("aria-label", T("clearSearch"));
  els.pickerCancel.textContent = T("cancel");
  els.pickerEmpty.textContent = T("noMatch");
  els.refresh.setAttribute("aria-label", T("refreshNow"));
  els.refresh.title = T("refreshNow");
  els.langEn.classList.toggle("active", !tc);
  els.langTc.classList.toggle("active", tc);
  renderStationField();
  renderChips();
  renderBoard();
  renderBanners();
  renderStatus();
}

/* ---------- data ---------- */

let refreshTimer = null;
let inFlight = null;   // AbortController of the request that owns the board

async function fetchSchedule(manual) {
  clearTimeout(refreshTimer);
  inFlight?.abort();   // a newer selection always wins
  const ctl = new AbortController();
  inFlight = ctl;
  const to = setTimeout(() => ctl.abort(), 10000);
  if (manual) els.refresh.classList.add("spin");
  try {
    const res = await fetch(`${API}?line=${state.line}&sta=${state.sta}&lang=${state.lang}`, { signal: ctl.signal, cache: "no-store" });
    const json = await res.json();
    if (ctl !== inFlight) return;   // superseded while in flight

    const entry = (json.data || {})[`${state.line}-${state.sta}`] || {};
    state.trains = { UP: entry.UP || [], DOWN: entry.DOWN || [] };
    state.isdelay = json.isdelay === "Y" ? "Y" : "N";
    state.specialUrl = json.url || null;
    if (json.curr_time) state.serverOffsetMs = Date.now() - parseHKT(json.curr_time);
    state.updated = (json.curr_time || "").slice(11, 19);
    state.ok = json.status === 1 || !!(entry.UP || entry.DOWN);
    state.message = json.status !== 1 ? (json.message || "") : "";

    updateBoard();
    renderBanners();
    renderStatus();
    restartProgress();
    scheduleRefresh();
  } catch (e) {
    if (ctl !== inFlight) return;
    renderStatus(true);
    scheduleRefresh(5000);
  } finally {
    clearTimeout(to);
    if (ctl === inFlight) {
      inFlight = null;
      els.refresh.classList.remove("spin");
    }
  }
}

function scheduleRefresh(delay = REFRESH_MS) {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => fetchSchedule(false), delay);
}

function restartProgress() {
  els.progress.style.animation = "none";
  void els.progress.offsetWidth;
  els.progress.style.animation = "";
}

/* Station or line changed: drop the old trains and load the new selection. */
function reloadBoard() {
  state.trains = { UP: [], DOWN: [] };
  state.ok = false;
  state.message = "";
  renderBoard();
  saveState();
  fetchSchedule(false);
}

/* ---------- station picker: scroll the list, or type to search ---------- */

let activeRow = -1;     // highlighted row; Enter picks it

/* Stations matching the typed text, best matches first. The English name, the
 * Chinese name and the station code are all searched, so "tsing", "青衣" and
 * "tsy" each find Tsing Yi, and "tst" finds Tsim Sha Tsui by its initials. */
function matchStations(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const codes = stationCodes();
  if (!terms.length) return codes;
  const text = terms.join(" ");
  const hits = [];
  for (const [i, code] of codes.entries()) {
    const s = STATIONS[code];
    const en = s.en.toLowerCase(), tc = s.tc, lc = code.toLowerCase();
    const words = en.split(" "), ini = words.map((w) => w[0]).join("");
    // every word typed has to appear in a name, or start the code or the initials
    if (!terms.every((t) => en.includes(t) || tc.includes(t) || lc.startsWith(t) || ini.startsWith(t))) continue;
    let rank = 3;                                       // inside a name
    if (words.some((w) => w.startsWith(text))) rank = 2;   // at the start of a word
    if (en.startsWith(text) || tc.startsWith(text) || lc.startsWith(text)
        || ini.startsWith(text)) rank = 1;             // at the start of the name, code or initials
    hits.push([rank, i]);
  }
  hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return hits.map(([, i]) => codes[i]);
}

/* The list for the text typed so far. */
function renderPicker() {
  const rows = matchStations(els.search.value).map((code) => {
    const li = document.createElement("li");
    li.id = "sta-" + code;
    li.dataset.code = code;
    li.setAttribute("role", "option");
    const text = document.createElement("span");
    const name = document.createElement("span");
    name.className = "staName";
    name.textContent = stationName(code);
    const lines = document.createElement("span");
    lines.className = "staLines";
    for (const l of stationLines(code)) {
      const dot = document.createElement("i");
      dot.style.setProperty("--line", LINES[l].color);
      const line = document.createElement("span");
      line.textContent = lineName(l);
      lines.append(dot, line);
    }
    text.append(name, lines);
    li.append(text);
    // a tick on the station already shown
    if (code === state.sta)
      li.insertAdjacentHTML("beforeend",
        '<svg class="staTick" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>');
    return li;
  });
  els.pickerList.replaceChildren(...rows);
  els.pickerEmpty.hidden = rows.length > 0;
  setActiveRow(activeRow);
}

/* Highlight a row (wrapping round the ends) and scroll it into view. */
function setActiveRow(i) {
  const rows = els.pickerList.children, list = els.pickerList;
  if (!rows.length) {
    activeRow = -1;
    els.search.removeAttribute("aria-activedescendant");
    return;
  }
  activeRow = (i + rows.length) % rows.length;
  for (let k = 0; k < rows.length; k++) {
    rows[k].classList.toggle("active", k === activeRow);
    rows[k].setAttribute("aria-selected", k === activeRow);
  }
  els.search.setAttribute("aria-activedescendant", rows[activeRow].id);
  const row = rows[activeRow], top = row.offsetTop, bottom = top + row.offsetHeight;
  if (top < list.scrollTop) list.scrollTop = top - 6;
  else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 6;
}

/* A phone's keyboard covers the bottom of the screen: keep the picker on the
 * part that is still visible. */
function fitPicker() {
  if (els.picker.hidden || !window.visualViewport) return;
  els.picker.style.top = `${window.visualViewport.offsetTop}px`;
  els.picker.style.height = `${window.visualViewport.height}px`;
  setActiveRow(activeRow);   // the list is shorter now: bring the highlighted row back
}

function onSearch() {
  activeRow = 0;
  els.pickerList.scrollTop = 0;
  els.pickerClear.hidden = !els.search.value;
  renderPicker();
}

function openPicker() {
  activeRow = stationCodes().indexOf(state.sta);
  els.picker.hidden = false;
  els.station.setAttribute("aria-expanded", "true");
  // nothing behind the picker can be tapped or read until it closes
  for (const el of document.body.children) el.inert = el !== els.picker;
  els.search.value = "";
  els.pickerClear.hidden = true;
  renderPicker();
  fitPicker();
  // start the list on the station being shown
  const row = els.pickerList.children[activeRow], list = els.pickerList;
  if (row) list.scrollTop = row.offsetTop - list.clientHeight / 2 + row.offsetHeight / 2;
  els.search.focus({ preventScroll: true });
}

function closePicker() {
  if (els.picker.hidden) return;
  els.picker.hidden = true;
  els.search.value = "";
  els.station.setAttribute("aria-expanded", "false");
  for (const el of document.body.children) el.inert = false;
  els.station.focus({ preventScroll: true });
}

function chooseStation(code) {
  closePicker();
  if (code === state.sta) return;
  state.sta = code;
  // Keep the current line if it also serves the new station.
  if (!lineServes(state.line, state.sta)) state.line = stationLines(state.sta)[0];
  renderStationField();
  renderChips();
  reloadBoard();
}

/* ---------- wiring ---------- */

els.station.addEventListener("click", openPicker);
els.pickerList.addEventListener("click", (e) => {
  const row = e.target.closest("li[data-code]");
  if (row) chooseStation(row.dataset.code);
});
els.picker.addEventListener("click", (e) => { if (e.target === els.picker) closePicker(); });   // the dimmed page
els.pickerCancel.addEventListener("click", closePicker);
els.pickerClear.addEventListener("click", () => {
  els.search.value = "";
  onSearch();
  els.search.focus();
});

/* Every keystroke filters the list, including while an input method is still
 * choosing a word: Android keyboards compose even plain English text. */
els.search.addEventListener("input", onSearch);

els.picker.addEventListener("keydown", (e) => {
  // Enter and the arrows go to an input method while it is choosing a word
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === "ArrowDown") { setActiveRow(activeRow + 1); e.preventDefault(); }
  else if (e.key === "ArrowUp") { setActiveRow(activeRow - 1); e.preventDefault(); }
  else if (e.key === "Enter" && e.target === els.search) {
    const row = els.pickerList.children[activeRow];
    if (row) chooseStation(row.dataset.code);
    e.preventDefault();
  }
  else if (e.key === "Escape") closePicker();
});

/* The keyboard, and the browser's own toolbars, change the visible height. */
for (const ev of ["resize", "scroll"]) window.visualViewport?.addEventListener(ev, fitPicker);

els.refresh.addEventListener("click", () => fetchSchedule(true));

for (const [btn, lang] of [[els.langEn, "en"], [els.langTc, "tc"]]) {
  btn.addEventListener("click", () => {
    if (state.lang === lang) return;
    state.lang = lang;
    saveState();
    applyLang();
    fetchSchedule(false);  // so API messages/banners come back in this language
  });
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) fetchSchedule(false);
});

restoreState();
applyLang();
saveState();
fetchSchedule(false);
setInterval(tickCountdowns, 1000);
