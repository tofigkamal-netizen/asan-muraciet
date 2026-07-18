/* ================= asan müraciət — admin panel ================= */

/* ---------- DATA ---------- */
const ORGS = [
  { name: "Azərbaycan Avtomobil Yolları Dövlət Agentliyi", subs: ["Alt qurum adı 1", "Alt qurum adı 2", "Alt qurum adı 3"], date: "15.12.2026", status: "Aktiv" },
  { name: "Bakı Şəhər İcra Hakimiyyəti", subs: ["Səbail rayon nümayəndəliyi", "Nəsimi rayon nümayəndəliyi"], date: "15.12.2026", status: "Aktiv" },
  { name: "Azərsu Açıq Səhmdar Cəmiyyəti", subs: ["Sumqayıt Sukanal İdarəsi"], date: "13.12.2026", status: "Aktiv" },
  { name: "Azərişıq Açıq Səhmdar Cəmiyyəti", subs: [], date: "12.12.2026", status: "Aktiv" },
  { name: "Ekologiya və Təbii Sərvətlər Nazirliyi", subs: ["Milli Hidrometeorologiya Xidməti"], date: "10.12.2026", status: "Deaktiv" },
  { name: "Dövlət Şəhərsalma və Arxitektura Komitəsi", subs: [], date: "08.12.2026", status: "Aktiv" },
];

const USERS = [
  { name: "Kızılbəyov Pərviz Zeki", pos: "İdarəedici", org: "VASİDA", email: "parviz@nomiqayen.com", phone: "+994 50 000 00 00", role: "Super Admin", roleColor: "green" },
  { name: "Xəsəbəyev Abbas Sahib", pos: "Şöbə müdiri", org: "ADRA", email: "abbas@nomiqayen.com", phone: "+994 50 000 00 01", role: "Qurum admin", roleColor: "blue" },
  { name: "Tunc Ludə Mirəl Uqod", pos: "Baki Şəhər İH", email: "mirel@nomiqayen.com", org: "Bakı Şəhər İH", phone: "+994 50 000 00 02", role: "Nəzil qurur", roleColor: "orange" },
  { name: "Aydemhan Tosə Qəzfərəqiza", pos: "Operator", org: "Sumsu Şəhər İH", email: "tose@nomiqayen.com", phone: "+994 50 000 00 03", role: "Bölgə icraçı", roleColor: "purple" },
  { name: "Kavezolada Gülnarə Tənşit", pos: "Baş mütəxəssis", org: "Yasomon Rayon İH", email: "gulnare@nomiqayen.com", phone: "+994 50 000 00 04", role: "Şöbə icraçı", roleColor: "red" },
  { name: "Qasımova Nəhidə Tursan", pos: "Mütəxəssis", org: "Sumqayıt Şəhər İH", email: "nahide@nomiqayen.com", phone: "+994 50 000 00 05", role: "Bölgə icraçı", roleColor: "blue" },
  { name: "Bavalzon Torol Ədnill", pos: "Operator", org: "Bakı, Bülvar Y.M.", email: "torol@nomiqayen.com", phone: "+994 50 000 00 06", role: "Nəzil qurur", roleColor: "green" },
  { name: "Bilyev Kirikandi Camil", pos: "Baş inspektor", org: "Tuzəsu' ASC", email: "camil@nomiqayen.com", phone: "+994 50 000 00 07", role: "Qurum admin", roleColor: "orange" },
  { name: "Bilyera Zeyricə Mirzə", pos: "Mütəxəssis", org: "Kəndrilifəllər bölük", email: "zeyrice@nomiqayen.com", phone: "+994 50 000 00 08", role: "Operator ASRB", roleColor: "gray" },
];

const CATS = [
  { name: "Yol", count: 8, date: "20.05.2026" },
  { name: "Kommunal", count: 6, date: "20.05.2026" },
  { name: "İnfrastruktur və sərt bərəit", count: 5, date: "20.05.2026" },
  { name: "İnfrastrukturun abadlaşdırılması", count: 7, date: "19.05.2026" },
  { name: "İnfrastrukturun təmizliyi", count: 4, date: "20.05.2026" },
  { name: "Digər", count: 3, date: "16.05.2026" },
];

const SUBCATS = {
  "Yol": [
    "Piyada keçidi işıqlarını göstərməli",
    "Piyada keçidində svetofor quraşdırılması",
    "Yerölaşdırıq zebra xəttinin çəkilməsi",
    "Fasilə vərdi əziyada keçidində svetoforlar oyna",
    "Anqahli piyadaların üçün nəqliyyə yavdası",
    "Sıra, göl-üstəak – tıqılşamlanma tıqvəsləri",
    "Piyada keçidə yaxsız yenidəsli",
    "Piyada keçidə partlıq yenidənlik"
  ],
  "Kommunal": ["Su xəttinin təmiri", "Kanalizasiya problemi", "Qaz sızması", "İşıq kəsintisi", "İstilik problemi", "Zibil daşınması"],
  "İnfrastruktur və sərt bərəit": ["Yol çuxurları", "Səki təmiri", "Körpü təmiri", "Keçid təmiri", "Divar bərpası"],
  "İnfrastrukturun abadlaşdırılması": ["Park salınması", "Ağac əkilməsi", "Skamya quraşdırılması", "İşıqlandırma", "Uşaq meydançası", "İdman meydançası", "Yaşıllaşdırma"],
  "İnfrastrukturun təmizliyi": ["Küçə təmizliyi", "Park təmizliyi", "Zibil qutuları", "Kanalların təmizlənməsi"],
  "Digər": ["Səs-küy şikayəti", "Reklam lövhələri", "Digər müraciətlər"]
};

const NOTES = [
  { title: "Təhvil alındı", cat: "Ümumi", text: "Müraciətiniz qeydə alındı və aidiyyəti quruma yönləndirildi. İcra vəziyyəti barədə məlumatlandırılacaqsınız.", date: "12.05.2026" },
  { title: "Araşdırılır", cat: "Yol", text: "Müraciətiniz üzrə baxış keçirilir. Yerində araşdırma aparıldıqdan sonra nəticə barədə məlumat veriləcək.", date: "10.05.2026" },
  { title: "İcra edildi", cat: "Kommunal", text: "Müraciətinizdə qeyd olunan problem aradan qaldırılmışdır. Xidmətlərimizdən istifadə etdiyiniz üçün təşəkkür edirik.", date: "08.05.2026" },
  { title: "Əlavə məlumat tələb olunur", cat: "Ümumi", text: "Müraciətinizin icrası üçün əlavə məlumat (dəqiq ünvan və ya foto) təqdim etməyiniz xahiş olunur.", date: "05.05.2026" },
  { title: "Aidiyyəti üzrə deyil", cat: "Digər", text: "Qeyd olunan məsələ qurumumuzun səlahiyyətlərinə aid deyil. Müraciət aidiyyəti quruma yönləndirilmişdir.", date: "02.05.2026" },
  { title: "Planlaşdırılıb", cat: "İnfrastruktur", text: "Qeyd etdiyiniz işlər növbəti təmir-bərpa planına daxil edilmişdir və qrafik üzrə icra olunacaqdır.", date: "28.04.2026" },
];

const INFOS = [
  { title: "Su xəttində təmir işləri", org: "Azərsu ASC", region: "Nəsimi rayonu", date: "14.05.2026", status: "Aktiv", statusColor: "green" },
  { title: "Yol təmiri ilə bağlı hərəkət məhdudiyyəti", org: "AAYDA", region: "Bakı-Sumqayıt yolu", date: "13.05.2026", status: "Gözləmədə", statusColor: "orange" },
  { title: "Elektrik enerjisinin verilişində fasilə", org: "Azərişıq ASC", region: "Yasamal rayonu", date: "12.05.2026", status: "Aktiv", statusColor: "green" },
  { title: "Qaz xəttində profilaktik işlər", org: "Azəriqaz İB", region: "Binəqədi rayonu", date: "11.05.2026", status: "Bitib", statusColor: "gray" },
  { title: "Park ərazisində abadlıq işləri", org: "Bakı Şəhər İH", region: "Səbail rayonu", date: "10.05.2026", status: "Aktiv", statusColor: "green" },
];

const APPEALS = [
  { id: "MR-2481", subject: "Piyada keçidində svetofor quraşdırılması", citizen: "Ramil Hüseynov", org: "AAYDA", cat: "Yol", date: "16.05.2026", status: "Yeni", statusColor: "blue" },
  { id: "MR-2480", subject: "Küçə işıqlandırılmasının bərpası", citizen: "Aygün Məmmədova", org: "Azərişıq ASC", cat: "Kommunal", date: "16.05.2026", status: "İcrada", statusColor: "orange" },
  { id: "MR-2479", subject: "Səkidə çuxurların təmiri", citizen: "Elvin Quliyev", org: "Bakı Şəhər İH", cat: "İnfrastruktur", date: "15.05.2026", status: "İcra edildi", statusColor: "green" },
  { id: "MR-2478", subject: "Zibil qutularının quraşdırılması", citizen: "Nigar Əliyeva", org: "Bakı Şəhər İH", cat: "Təmizlik", date: "15.05.2026", status: "Gecikir", statusColor: "red" },
  { id: "MR-2477", subject: "Su sızmasının aradan qaldırılması", citizen: "Tural Abbasov", org: "Azərsu ASC", cat: "Kommunal", date: "14.05.2026", status: "İcrada", statusColor: "orange" },
  { id: "MR-2476", subject: "Parkda skamyaların təmiri", citizen: "Leyla Kərimova", org: "Bakı Şəhər İH", cat: "Abadlıq", date: "14.05.2026", status: "Yeni", statusColor: "blue" },
];

/* ---------- HELPERS ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const initials = n => n.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();

const ICONS = {
  plus: '<svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  filter: '<svg viewBox="0 0 20 20"><path d="M3 5h14M6 10h8M8.5 15h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  edit: '<svg viewBox="0 0 20 20"><path d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  trash: '<svg viewBox="0 0 20 20"><path d="M4 6h12M8 6V4h4v2M6 6l.7 10h6.6L14 6M8.5 9v4M11.5 9v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 20 20"><path d="M2.5 10S5.5 4.8 10 4.8 17.5 10 17.5 10 14.5 15.2 10 15.2 2.5 10 2.5 10z" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.2" stroke="currentColor" stroke-width="1.5"/></svg>',
  chevR: '<svg viewBox="0 0 20 20"><path d="M8 5l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/><path d="M10 9v4M10 6.5v.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  org: '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="12" height="14" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 7h1.5M11 7h1.5M7.5 10.5h1.5M11 10.5h1.5M8.5 17v-3h3v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  users: '<svg viewBox="0 0 20 20"><circle cx="10" cy="6.5" r="2.8" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 16.5c.7-2.7 3-4 5.5-4s4.8 1.3 5.5 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  layers: '<svg viewBox="0 0 20 20"><path d="M10 3l7 4-7 4-7-4 7-4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 11l7 4 7-4" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
};

const PAGE_TITLES = {
  "struktur": "Struktur bölmələr",
  "istifadeciler": "İstifadəçilər",
  "tesnifat": "Müraciətlərin təsnifatı",
  "alt-tesnifat": "Alt təsnifatlar",
  "hazir-qeyd": "Hazır qeyd mətnləri",
  "melumatlandirma": "Məlumatlandırma",
  "muracietler": "Müraciətlər",
  "butun-muracietler": "Bütün müraciətlər",
  "bloq": "Bloq yazıları",
  "hesabatliq": "Hesabatlıq",
  "keyfiyyet": "Keyfiyyətə nəzarət"
};

const content = $("#content");
let currentPage = "struktur";
let activeCat = "Yol";
let searchTerm = "";

/* ---------- SHARED UI PARTIALS ---------- */
function breadcrumb(title) {
  return `<div class="breadcrumb">Əsas <span class="sep">/</span> <span class="current">${esc(title)}</span></div>`;
}

function pageHead(title, sub, addLabel) {
  return `
    <div class="page-head">
      <div class="page-title">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="filterBtn">${ICONS.filter} Filter</button>
        ${addLabel ? `<button class="btn btn-primary" id="addBtn">${ICONS.plus} ${esc(addLabel)}</button>` : ""}
      </div>
    </div>`;
}

function toolbar(placeholder, pills) {
  return `
    <div class="toolbar">
      <label class="search">${ICONS.search}<input id="searchInput" type="text" placeholder="${esc(placeholder)}" value="${esc(searchTerm)}"></label>
      <div class="stat-pills">${pills || ""}</div>
    </div>`;
}

function pill(color, icon, label, num) {
  return `<div class="stat-pill"><div class="ico ${color}">${icon}</div><div><div class="lbl">${esc(label)}</div><div class="num">${num}</div></div></div>`;
}

function rowActions(extra = "") {
  return `<div class="row-actions">${extra}
    <button class="icon-btn edit" title="Redaktə et">${ICONS.edit}</button>
    <button class="icon-btn danger" title="Sil">${ICONS.trash}</button>
  </div>`;
}

function pagination() {
  return `
    <div class="pagination">
      <button class="page-btn">‹</button>
      <button class="page-btn active">1</button>
      <button class="page-btn">2</button>
      <button class="page-btn">3</button>
      <button class="page-btn">›</button>
    </div>`;
}

function matches(str) {
  return !searchTerm || str.toLowerCase().includes(searchTerm.toLowerCase());
}

/* ---------- PAGES ---------- */
function renderStruktur() {
  const orgs = ORGS.filter(o => matches(o.name));
  const rows = orgs.map((o, i) => {
    const main = `
      <tr class="org-row" data-i="${i}">
        <td class="cell-strong">
          ${o.subs.length ? `<button class="expander" title="Alt qurumlar">${ICONS.chevR}</button>` : `<span class="expander" style="visibility:hidden"></span>`}
          ${esc(o.name)}
        </td>
        <td><span class="count-chip">${o.subs.length}</span></td>
        <td class="cell-muted">${o.date}</td>
        <td><span class="badge ${o.status === "Aktiv" ? "green" : "gray"}">${o.status}</span></td>
        <td>${rowActions()}</td>
      </tr>`;
    const children = o.subs.map(s => `
      <tr class="child-row hidden-child" data-parent="${i}" hidden>
        <td class="child-name">${esc(s)}</td>
        <td></td><td class="cell-muted">${o.date}</td>
        <td><span class="badge green">Aktiv</span></td>
        <td>${rowActions()}</td>
      </tr>`).join("");
    return main + children;
  }).join("");

  content.innerHTML = `
    ${breadcrumb("Struktur bölmələr")}
    ${pageHead("Struktur bölmələr", null, "Əlavə et")}
    ${toolbar("Axtar...",
      pill("g", ICONS.org, "Qurum sayı", 99) +
      pill("b", ICONS.layers, "Alt qurum", 112) +
      pill("o", ICONS.check, "Aktiv qurum", 80) +
      pill("p", ICONS.users, "Deaktiv qurum", 19)
    )}
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Status</label><select><option>Hamısı</option><option>Aktiv</option><option>Deaktiv</option></select></div>
      <div class="field"><label>Alt qurum</label><select><option>Hamısı</option><option>Var</option><option>Yoxdur</option></select></div>
      <div class="field"><label>Yaradılma tarixi</label><input type="date"></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>Qurumun adı</th><th>Alt qurum</th><th>Yaradılma tarixi</th><th>Status</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5"><div class="empty"><div class="big">Nəticə tapılmadı</div>Axtarış sözünü dəyişin</div></td></tr>`}</tbody>
      </table>
    </div>${pagination()}</div>`;

  $$(".org-row .expander", content).forEach(btn => {
    btn.addEventListener("click", () => {
      const tr = btn.closest("tr");
      tr.classList.toggle("open");
      $$(`.child-row[data-parent="${tr.dataset.i}"]`, content).forEach(c => c.hidden = !c.hidden);
    });
  });

  $("#addBtn")?.addEventListener("click", () => openModal("org"));
}

function renderIstifadeciler() {
  const users = USERS.filter(u => matches(u.name + " " + u.org + " " + u.role));
  const rows = users.map(u => `
    <tr>
      <td><div class="user-cell">
        <div class="avatar">${initials(u.name)}</div>
        <div><div class="nm">${esc(u.name)}</div><div class="sub">${esc(u.pos)}</div></div>
      </div></td>
      <td class="cell-muted">${esc(u.org)}</td>
      <td class="cell-muted">${esc(u.email)}</td>
      <td class="cell-muted">${esc(u.phone)}</td>
      <td><span class="badge ${u.roleColor}">${esc(u.role)}</span></td>
      <td>${rowActions()}</td>
    </tr>`).join("");

  content.innerHTML = `
    ${breadcrumb("İstifadəçilər")}
    ${pageHead("İstifadəçilər", null, "Əlavə et")}
    ${toolbar("Axtar...",
      pill("g", ICONS.users, "Super admin", 5) +
      pill("b", ICONS.users, "Qurum admin", 12) +
      pill("o", ICONS.users, "İcraçı", 33) +
      pill("p", ICONS.users, "Operator", 17)
    )}
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Qurum</label><select><option>Hamısı</option>${ORGS.map(o => `<option>${esc(o.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Rol</label><select><option>Hamısı</option><option>Super Admin</option><option>Qurum admin</option><option>İcraçı</option><option>Operator</option></select></div>
      <div class="field"><label>Status</label><select><option>Hamısı</option><option>Aktiv</option><option>Deaktiv</option></select></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>İstifadəçi adı, soyadı, vəzifəsi</th><th>Qurum</th><th>Elektron poçt ünvanı</th><th>Əlaqə nömrəsi</th><th>Rol</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6"><div class="empty"><div class="big">Nəticə tapılmadı</div>Axtarış sözünü dəyişin</div></td></tr>`}</tbody>
      </table>
    </div>${pagination()}</div>`;

  $("#addBtn")?.addEventListener("click", () => openModal("user"));
}

function renderTesnifat() {
  const cats = CATS.filter(c => matches(c.name));
  const rows = cats.map(c => `
    <tr>
      <td class="cell-strong">${esc(c.name)}</td>
      <td><span class="count-chip">${c.count}</span></td>
      <td><span class="count-chip">${Math.max(2, c.count - 2)}</span></td>
      <td class="cell-muted">${c.date}</td>
      <td>${rowActions(`<button class="icon-btn" title="Bax">${ICONS.eye}</button>`)}</td>
    </tr>`).join("");

  content.innerHTML = `
    ${breadcrumb("Müraciətlərin təsnifatı")}
    ${pageHead("Müraciətlərin təsnifatı", null, "Əlavə et")}
    ${toolbar("Axtar...")}
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Fəaliyyət sahəsi</label><select><option>Hamısı</option>${CATS.map(c => `<option>${esc(c.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Qeydə alınma tarixi</label><input type="date"></div>
      <div class="field"><label>Alt təsnifat sayı</label><select><option>Hamısı</option><option>1–5</option><option>5+</option></select></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>Fəaliyyət adı</th><th>Qurum sayı</th><th>Alt təsnifat sayı</th><th>Son əməliyyat tarixi</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5"><div class="empty"><div class="big">Nəticə tapılmadı</div></div></td></tr>`}</tbody>
      </table>
    </div>${pagination()}</div>`;

  $("#addBtn")?.addEventListener("click", () => openModal("cat"));
}

function renderAltTesnifat() {
  const subs = (SUBCATS[activeCat] || []).filter(s => matches(s));
  content.innerHTML = `
    ${breadcrumb("Alt təsnifatlar")}
    <div class="page-head">
      <div class="page-title">${esc(activeCat)}<small>${(SUBCATS[activeCat] || []).length} alt təsnifat</small></div>
      <div class="page-actions">
        <button class="btn btn-primary" id="addBtn">${ICONS.plus} Alt təsnifat əlavə et</button>
      </div>
    </div>
    <div class="split">
      <div class="cat-list">
        <div class="cat-search"><input id="catSearch" type="text" placeholder="Axtar"></div>
        ${CATS.map(c => `
          <div class="cat-item ${c.name === activeCat ? "active" : ""}" data-cat="${esc(c.name)}">
            <span>${esc(c.name)}</span><span class="count-chip">${(SUBCATS[c.name] || []).length}</span>
          </div>`).join("")}
      </div>
      <div class="table-card"><div class="table-scroll">
        <table>
          <thead><tr><th>Təsnifatın adı</th><th>Müraciət</th><th>Yaradılma tarixi</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
          <tbody>${subs.map((s, i) => `
            <tr>
              <td class="cell-strong">${esc(s)}</td>
              <td><span class="count-chip">${(i * 3) % 9}</span></td>
              <td class="cell-muted">${CATS.find(c => c.name === activeCat)?.date || "20.05.2026"}</td>
              <td>${rowActions()}</td>
            </tr>`).join("") || `<tr><td colspan="4"><div class="empty"><div class="big">Alt təsnifat yoxdur</div>Yeni alt təsnifat əlavə edin</div></td></tr>`}
          </tbody>
        </table>
      </div></div>
    </div>`;

  $$(".cat-item", content).forEach(el => el.addEventListener("click", () => {
    activeCat = el.dataset.cat;
    renderAltTesnifat();
  }));
  $("#addBtn")?.addEventListener("click", () => openModal("subcat"));
}

function renderHazirQeyd() {
  const notes = NOTES.filter(n => matches(n.title + " " + n.text));
  content.innerHTML = `
    ${breadcrumb("Hazır qeyd mətnləri")}
    ${pageHead("Hazır qeyd mətnləri", "Müraciətlərə cavab üçün hazır mətn şablonları", "Əlavə et")}
    ${toolbar("Axtar...")}
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Kateqoriya</label><select><option>Hamısı</option><option>Ümumi</option><option>Yol</option><option>Kommunal</option><option>Digər</option></select></div>
      <div class="field"><label>Tarix</label><input type="date"></div>
    </div>
    <div class="note-grid">
      ${notes.map(n => `
        <div class="note-card">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h4>${esc(n.title)}</h4>
            <span class="badge green">${esc(n.cat)}</span>
          </div>
          <p>${esc(n.text)}</p>
          <div class="note-foot">
            <span class="cell-muted">${n.date}</span>
            ${rowActions()}
          </div>
        </div>`).join("") || `<div class="empty"><div class="big">Nəticə tapılmadı</div></div>`}
    </div>`;
  $("#addBtn")?.addEventListener("click", () => openModal("note"));
}

function renderMelumatlandirma() {
  const infos = INFOS.filter(i => matches(i.title + " " + i.org));
  content.innerHTML = `
    ${breadcrumb("Məlumatlandırma")}
    ${pageHead("Məlumatlandırma", "Planlı işlər barədə vətəndaşların məlumatlandırılması", "Əlavə et")}
    ${toolbar("Axtar...")}
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Qurum</label><select><option>Hamısı</option>${ORGS.map(o => `<option>${esc(o.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Status</label><select><option>Hamısı</option><option>Aktiv</option><option>Gözləmədə</option><option>Bitib</option></select></div>
      <div class="field"><label>Tarix</label><input type="date"></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>Başlıq</th><th>Qurum</th><th>Ərazi</th><th>Tarix</th><th>Status</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>${infos.map(i => `
          <tr>
            <td class="cell-strong">${esc(i.title)}</td>
            <td class="cell-muted">${esc(i.org)}</td>
            <td class="cell-muted">${esc(i.region)}</td>
            <td class="cell-muted">${i.date}</td>
            <td><span class="badge ${i.statusColor}">${esc(i.status)}</span></td>
            <td>${rowActions()}</td>
          </tr>`).join("") || `<tr><td colspan="6"><div class="empty"><div class="big">Nəticə tapılmadı</div></div></td></tr>`}
        </tbody>
      </table>
    </div>${pagination()}</div>`;
  $("#addBtn")?.addEventListener("click", () => openModal("info"));
}

function renderMuracietler(all = false) {
  const list = APPEALS.filter(a => matches(a.subject + " " + a.citizen + " " + a.id));
  content.innerHTML = `
    ${breadcrumb(all ? "Bütün müraciətlər" : "Müraciətlər")}
    ${pageHead(all ? "Bütün müraciətlər" : "Müraciətlər", "Vətəndaş müraciətlərinin icra vəziyyəti")}
    ${toolbar("Müraciət axtar...",
      pill("b", ICONS.layers, "Yeni", 24) +
      pill("o", ICONS.check, "İcrada", 41) +
      pill("g", ICONS.check, "İcra edildi", 118) +
      pill("p", ICONS.info, "Gecikir", 7)
    )}
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Status</label><select><option>Hamısı</option><option>Yeni</option><option>İcrada</option><option>İcra edildi</option><option>Gecikir</option></select></div>
      <div class="field"><label>Qurum</label><select><option>Hamısı</option>${ORGS.map(o => `<option>${esc(o.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Təsnifat</label><select><option>Hamısı</option>${CATS.map(c => `<option>${esc(c.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Tarix</label><input type="date"></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>№</th><th>Mövzu</th><th>Vətəndaş</th><th>Qurum</th><th>Təsnifat</th><th>Tarix</th><th>Status</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>${list.map(a => `
          <tr>
            <td class="cell-muted">${a.id}</td>
            <td class="cell-strong">${esc(a.subject)}</td>
            <td class="cell-muted">${esc(a.citizen)}</td>
            <td class="cell-muted">${esc(a.org)}</td>
            <td><span class="badge gray">${esc(a.cat)}</span></td>
            <td class="cell-muted">${a.date}</td>
            <td><span class="badge ${a.statusColor}">${esc(a.status)}</span></td>
            <td>${rowActions(`<button class="icon-btn" title="Detallı bax">${ICONS.eye}</button>`)}</td>
          </tr>`).join("") || `<tr><td colspan="8"><div class="empty"><div class="big">Nəticə tapılmadı</div></div></td></tr>`}
        </tbody>
      </table>
    </div>${pagination()}</div>`;
}

function renderPlaceholder(title) {
  content.innerHTML = `
    ${breadcrumb(title)}
    <div class="page-head"><div class="page-title">${esc(title)}</div></div>
    <div class="table-card"><div class="empty">
      <div class="big">${esc(title)} bölməsi</div>
      Bu bölmə hazırlanma mərhələsindədir.
    </div></div>`;
}

/* ---------- MODALS ---------- */
const MODALS = {
  org: {
    title: "Yeni qurum əlavə et",
    body: `
      <div class="field"><label class="req">Qurumun tam adı</label><input placeholder="Azərbaycan Avtomobil Yolları Dövlət Agentliyi"></div>
      <div class="field"><label>Alt qurumun adı</label><input placeholder="'ASAN' qurum nəşəqidər"></div>
      <div class="row-2">
        <div class="field"><label>VÖEN</label><input placeholder="1234567890"></div>
        <div class="field"><label class="req">Baş və ya struktur bölmə</label><select><option>Fərdi qurum</option><option>Alt qurum</option></select></div>
      </div>
      <div class="row-2">
        <div class="field"><label>Qurumun qısa adı</label><input placeholder="AAYDA"></div>
        <div class="field"><label>Veb sayt</label><input placeholder="www.aayda.gov.az"></div>
      </div>
      <div class="row-2">
        <div class="field"><label>Elektron poçt ünvanı</label><input placeholder="lawin@aayda.gov.az"></div>
        <div class="field"><label>Əlaqə nömrəsi</label><input placeholder="+994 12 000 00 00"></div>
      </div>
      <div class="field"><label>Ünvan</label><input placeholder="'ASAN' qurum nəşəqidər"></div>`,
    submit: "Əlavə et"
  },
  user: {
    title: "Yeni istifadəçi əlavə et",
    body: `
      <div class="row-2">
        <div class="field"><label class="req">Fərdi identifikasiya nömrəsi (FİN)</label><input placeholder="5DL4KQD" maxlength="7"></div>
        <div class="field"><label>Doğum tarixi</label><input type="date"></div>
      </div>
      <div class="info-alert">${ICONS.info}<span>FİN 7 simvolna kombiyanın avtomatlaşdırılması dəqiqləşdirilib gətiriləcək. Daxil məlumat şəxsin öz razılığı əsasında əldə olunur.</span></div>
      <div class="row-2">
        <div class="field"><label class="req">Qurum</label><select>${ORGS.map(o => `<option>${o.name}</option>`).join("")}</select></div>
        <div class="field"><label class="req">Rol</label><select><option>Super Admin</option><option>Qurum admin</option><option>İcraçı</option><option>Operator</option></select></div>
      </div>
      <div class="field"><label>Vəzifə</label><input placeholder="Şöbə müdiri"></div>`,
    submit: "Yadda saxla"
  },
  cat: {
    title: "Yeni təsnifat əlavə et",
    body: `
      <div class="field"><label class="req">Fəaliyyət sahəsi</label><select><option>İnfrastruktur və abadlaşdırılması</option>${CATS.map(c => `<option>${c.name}</option>`).join("")}</select></div>
      <div class="field"><label class="req">Qurumun adı</label><select>${ORGS.map(o => `<option>${o.name}</option>`).join("")}</select></div>
      <div class="field"><label>Alt təsnifat</label><input placeholder="Piyada keçidi, dayanacaq əlavəsi"></div>`,
    submit: "Əlavə et"
  },
  subcat: {
    title: "Yeni alt təsnifat əlavə et",
    body: `
      <div class="field"><label class="req">Təsnifat</label><select>${CATS.map(c => `<option ${c.name === "Yol" ? "selected" : ""}>${c.name}</option>`).join("")}</select></div>
      <div class="field"><label class="req">Alt təsnifatın adı</label><input placeholder="Piyada keçidində svetofor quraşdırılması"></div>`,
    submit: "Əlavə et"
  },
  note: {
    title: "Yeni qeyd mətni əlavə et",
    body: `
      <div class="field"><label class="req">Başlıq</label><input placeholder="Təhvil alındı"></div>
      <div class="field"><label class="req">Kateqoriya</label><select><option>Ümumi</option><option>Yol</option><option>Kommunal</option><option>Digər</option></select></div>
      <div class="field"><label class="req">Mətn</label><input placeholder="Müraciətiniz qeydə alındı..."></div>`,
    submit: "Əlavə et"
  },
  info: {
    title: "Yeni məlumatlandırma əlavə et",
    body: `
      <div class="field"><label class="req">Başlıq</label><input placeholder="Su xəttində təmir işləri"></div>
      <div class="row-2">
        <div class="field"><label class="req">Qurum</label><select>${ORGS.map(o => `<option>${o.name}</option>`).join("")}</select></div>
        <div class="field"><label>Ərazi</label><input placeholder="Nəsimi rayonu"></div>
      </div>
      <div class="row-2">
        <div class="field"><label>Başlama tarixi</label><input type="date"></div>
        <div class="field"><label>Bitmə tarixi</label><input type="date"></div>
      </div>`,
    submit: "Əlavə et"
  }
};

const overlay = $("#modalOverlay");
const modalBox = $("#modalBox");

function openModal(key) {
  const m = MODALS[key];
  if (!m) return;
  modalBox.innerHTML = `
    <div class="modal-head">
      <h3>${m.title}</h3>
      <button class="icon-btn" id="modalClose" title="Bağla">
        <svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="modal-body">${m.body}</div>
    <div class="modal-foot">
      <button class="btn btn-ghost" id="modalCancel">İmtina et</button>
      <button class="btn btn-primary" id="modalSubmit">${m.submit}</button>
    </div>`;
  overlay.hidden = false;
  $("#modalClose").onclick = closeModal;
  $("#modalCancel").onclick = closeModal;
  $("#modalSubmit").onclick = () => { closeModal(); showToast("Uğurla əlavə edildi"); };
  const first = modalBox.querySelector("input, select");
  first && first.focus();
}
function closeModal() { overlay.hidden = true; }
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !overlay.hidden) closeModal(); });

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(t._tm);
  t._tm = setTimeout(() => (t.hidden = true), 2400);
}

/* ---------- ROUTER ---------- */
const RENDERERS = {
  "struktur": renderStruktur,
  "istifadeciler": renderIstifadeciler,
  "tesnifat": renderTesnifat,
  "alt-tesnifat": renderAltTesnifat,
  "hazir-qeyd": renderHazirQeyd,
  "melumatlandirma": renderMelumatlandirma,
  "muracietler": () => renderMuracietler(false),
  "butun-muracietler": () => renderMuracietler(true)
};

function goTo(page) {
  currentPage = page;
  searchTerm = "";
  $$(".nav-item").forEach(a => a.classList.toggle("active", a.dataset.page === page));
  (RENDERERS[page] || (() => renderPlaceholder(PAGE_TITLES[page] || page)))();
  bindCommon();
  document.title = `${PAGE_TITLES[page] || "asan müraciət"} — asan müraciət`;
  if (window.innerWidth < 960) $("#sidebar").classList.remove("open");
}

function bindCommon() {
  $("#filterBtn")?.addEventListener("click", () => {
    const p = $("#filterPanel");
    if (p) { p.classList.toggle("open"); $("#filterBtn").classList.toggle("on", p.classList.contains("open")); }
  });
  $("#searchInput")?.addEventListener("input", e => {
    searchTerm = e.target.value;
    const pos = e.target.selectionStart;
    (RENDERERS[currentPage] || (() => {}))();
    bindCommon();
    const inp = $("#searchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });
}

$$(".nav-item").forEach(a => a.addEventListener("click", e => { e.preventDefault(); goTo(a.dataset.page); }));
$("#sidebarToggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

goTo("struktur");
