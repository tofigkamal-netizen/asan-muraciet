/* ============================================================
   asan müraciət — admin panel (tam işlək versiya)
   Bütün dəyişikliklər brauzerin yaddaşında (localStorage) saxlanır.
   ============================================================ */

"use strict";

/* ---------------- DEFAULT DATA ---------------- */
const uid = () => Math.random().toString(36).slice(2, 9);

const DEFAULT = {
  orgs: [
    { id: "o1", name: "Azərbaycan Avtomobil Yolları Dövlət Agentliyi", short: "AAYDA", voen: "123456789", web: "www.aayda.gov.az", email: "info@aayda.gov.az", phone: "+994 12 000 00 00", address: "Bakı şəhəri", date: "15.12.2026", status: "Aktiv",
      branches: [
        { id: "b1", name: "Struktur bölmənin adı 1", subs: [{ id: "s1", name: "Alt qurumun adı 1" }, { id: "s2", name: "Alt qurumun adı 2" }, { id: "s3", name: "Alt qurumun adı 3" }] },
        { id: "b2", name: "Struktur bölmənin adı 2", subs: [{ id: "s4", name: "Alt qurumun adı 1" }] }
      ] },
    { id: "o2", name: "Bakı Şəhər İcra Hakimiyyəti", short: "BŞİH", voen: "223456789", web: "www.baku-ih.gov.az", email: "info@baku-ih.gov.az", phone: "+994 12 000 00 01", address: "Bakı şəhəri", date: "15.12.2026", status: "Aktiv",
      branches: [{ id: "b3", name: "Səbail rayon nümayəndəliyi", subs: [] }, { id: "b4", name: "Nəsimi rayon nümayəndəliyi", subs: [] }] },
    { id: "o3", name: "Azərsu Açıq Səhmdar Cəmiyyəti", short: "Azərsu", voen: "323456789", web: "www.azersu.az", email: "info@azersu.az", phone: "+994 12 000 00 02", address: "Bakı şəhəri", date: "13.12.2026", status: "Aktiv",
      branches: [{ id: "b5", name: "Sumqayıt Sukanal İdarəsi", subs: [] }] },
    { id: "o4", name: "Azərişıq Açıq Səhmdar Cəmiyyəti", short: "Azərişıq", voen: "423456789", web: "www.azerishiq.az", email: "info@azerishiq.az", phone: "+994 12 000 00 03", address: "Bakı şəhəri", date: "12.12.2026", status: "Aktiv", branches: [] },
    { id: "o5", name: "Ekologiya və Təbii Sərvətlər Nazirliyi", short: "ETSN", voen: "523456789", web: "www.eco.gov.az", email: "info@eco.gov.az", phone: "+994 12 000 00 04", address: "Bakı şəhəri", date: "10.12.2026", status: "Deaktiv",
      branches: [{ id: "b6", name: "Milli Hidrometeorologiya Xidməti", subs: [] }] },
    { id: "o6", name: "Vatandaşlara Xidmət və Sosial İnnovasiyalar üzrə Dövlət Agentliyi", short: "VXSİDA", voen: "623456789", web: "www.vxsida.gov.az", email: "info@vxsida.gov.az", phone: "+994 12 000 00 05", address: "Bakı şəhəri", date: "08.12.2026", status: "Aktiv", branches: [] }
  ],

  users: [
    { id: "u1", name: "Kiçibəyov Pərviz Zakir", org: "VXSİDA", email: "lorem@loremipsum.com", phone: "+994 50 000 00 00", role: "Super Admin", fin: "5QLXKQD", dob: "1983-11-25" },
    { id: "u2", name: "Mustafayev Murad Sahib", org: "ADRA", email: "lorem@loremipsum.com", phone: "+994 50 000 00 01", role: "Yuxarı qurum", fin: "6ABCXYZ", dob: "1990-04-12" },
    { id: "u3", name: "Yunuszadə Nicat Elşad", org: "Bakı Şəhər İH", email: "lorem@loremipsum.com", phone: "+994 50 000 00 02", role: "Tabeli qurum", fin: "7DEFXYZ", dob: "1988-06-03" },
    { id: "u4", name: "Aydəmirov Tural Qurbanqulu", org: "Gəncə Şəhər İH", email: "lorem@loremipsum.com", phone: "+994 50 000 00 03", role: "Birbaşa icraçı", fin: "8GHIXYZ", dob: "1992-09-17" },
    { id: "u5", name: "Həsənzadə Gülnarə Tanyel", org: "Yasamal Rayon İH", email: "lorem@loremipsum.com", phone: "+994 50 000 00 04", role: "Operator AMİS", fin: "9JKLXYZ", dob: "1995-01-22" },
    { id: "u6", name: "Qasımova Nahidə Tərxan", org: "Sumqayıt Şəhər İH", email: "lorem@loremipsum.com", phone: "+994 50 000 00 05", role: "Birbaşa icraçı", fin: "1MNOXYZ", dob: "1991-03-30" },
    { id: "u7", name: "Rəcəbov Tural Kamil", org: "Bakı Dövlət YPİ", email: "lorem@loremipsum.com", phone: "+994 50 000 00 06", role: "Super Admin", fin: "2PQRXYZ", dob: "1987-12-08" },
    { id: "u8", name: "Əliyev Mirkamil Cəmil", org: "\"Azərsu\" ASC", email: "lorem@loremipsum.com", phone: "+994 50 000 00 07", role: "Yuxarı qurum", fin: "3STUXYZ", dob: "1985-07-14" },
    { id: "u9", name: "Əliyeva Zeynəb Mirzə", org: "AzəristilikTəchizat", email: "lorem@loremipsum.com", phone: "+994 50 000 00 08", role: "Operator AMİS", fin: "4VWXYZA", dob: "1994-10-05" }
  ],

  cats: [
    { id: "c1", name: "Yol", date: "20.05.2026" },
    { id: "c2", name: "Kommunal", date: "20.05.2026" },
    { id: "c3", name: "İnfrastrukturun cari təmiri", date: "20.05.2026" },
    { id: "c4", name: "İnfrastrukturun abadlaşdırılması", date: "20.05.2026" },
    { id: "c5", name: "İnfrastrukturun təmizliyi", date: "20.05.2026" },
    { id: "c6", name: "Digər", date: "20.05.2026" }
  ],

  subcats: [
    { id: "t1", cat: "Yol", org: "VXSİDA", name: "Piyada keçidi nişanının silinməsi", count: 6, date: "20.05.2026" },
    { id: "t2", cat: "Yol", org: "VXSİDA", name: "Piyada keçidində svetofor pozulub", count: 6, date: "20.05.2026" },
    { id: "t3", cat: "Yol", org: "VXSİDA", name: "Yenilənmiş zebra cizgiləri yararsızdır", count: 6, date: "20.05.2026" },
    { id: "t4", cat: "Yol", org: "VXSİDA", name: "Tıxac vaxtı piyada keçidində svetofor qısa", count: 6, date: "20.05.2026" },
    { id: "t5", cat: "Yol", org: "VXSİDA", name: "Əngəlli piyadalar üçün rampa yoxdur", count: 6, date: "20.05.2026" },
    { id: "t6", cat: "Yol", org: "VXSİDA", name: "Gecə görünməz — işıqlandırma lazımdır", count: 6, date: "20.05.2026" },
    { id: "t7", cat: "Yol", org: "AAYDA", name: "Piyada keçidi yanlış yerdədir", count: 6, date: "20.05.2026" },
    { id: "t8", cat: "Yol", org: "AAYDA", name: "Yol örtüyündə çuxurlar", count: 4, date: "19.05.2026" },
    { id: "t9", cat: "Kommunal", org: "Azərsu", name: "Su xəttinin təmiri", count: 8, date: "18.05.2026" },
    { id: "t10", cat: "Kommunal", org: "Azərsu", name: "Kanalizasiya problemi", count: 5, date: "18.05.2026" },
    { id: "t11", cat: "Kommunal", org: "Azərişıq", name: "İşıq kəsintisi", count: 7, date: "17.05.2026" },
    { id: "t12", cat: "İnfrastrukturun cari təmiri", org: "Bakı Şəhər İH", name: "Səki təmiri", count: 3, date: "16.05.2026" },
    { id: "t13", cat: "İnfrastrukturun cari təmiri", org: "Bakı Şəhər İH", name: "Körpü təmiri", count: 2, date: "16.05.2026" },
    { id: "t14", cat: "İnfrastrukturun abadlaşdırılması", org: "Bakı Şəhər İH", name: "Park salınması", count: 4, date: "15.05.2026" },
    { id: "t15", cat: "İnfrastrukturun abadlaşdırılması", org: "Bakı Şəhər İH", name: "Uşaq meydançası", count: 6, date: "15.05.2026" },
    { id: "t16", cat: "İnfrastrukturun təmizliyi", org: "Bakı Şəhər İH", name: "Küçə təmizliyi", count: 5, date: "14.05.2026" },
    { id: "t17", cat: "Digər", org: "VXSİDA", name: "Səs-küy şikayəti", count: 2, date: "13.05.2026" }
  ],

  noteGroups: [
    { id: "g1", title: "Vətəndaşlar üçün", sub: "Vətəndaş bildirişinə göndərilir", items: [
      { id: "n1", title: "Aydın deyil", desc: "Müraciətin məzmunu aydın deyil. Zəhmət olmasa daha ətraflı yazın.", variants: [
        { id: "v1", name: "Standart cavab", text: "Hörmətli {ad} {soyad}, müraciətiniz icra edilib. Park ərazisindəki bütün qırıq oturacaqlar dəyişdirilib. Yaradılan narahatlığa görə üzr istəyirik.\n\nHörmətlə, {qurum}" },
        { id: "v2", name: "Qurumun təmini", text: "Hörmətli sakinimiz, müraciətiniz icra edilib. Park ərazisindəki qırıq oturacaqlar dəyişdirilib." },
        { id: "v3", name: "Müddət uzadılır", text: "Hörmətli sakinimiz, müraciətinizin icra müddəti texniki səbəblərdən uzadılıb. Anlayışınıza görə təşəkkür edirik." },
        { id: "v4", name: "Rəsmi uzun cavab", text: "Hörmətli {ad} {soyad}, müraciətiniz qurum tərəfindən qeydə alınmış və araşdırılmışdır. Nəticə barədə əlavə məlumat veriləcəkdir." }
      ] },
      { id: "n2", title: "Aid deyil", desc: "Bu müraciət bizim səlahiyyət dairəmizə aid deyil.", variants: [
        { id: "v5", name: "Standart cavab", text: "Hörmətli sakinimiz, qeyd olunan məsələ qurumumuzun səlahiyyətlərinə aid deyil. Müraciət aidiyyəti quruma yönləndirilib." }
      ] },
      { id: "n3", title: "İmtina", desc: "Müraciətin şərtə uyğun olmadığı üçün imtina edilir.", variants: [
        { id: "v6", name: "Standart cavab", text: "Hörmətli sakinimiz, müraciətiniz tələblərə uyğun olmadığı üçün baxılmamış saxlanılıb." }
      ] },
      { id: "n4", title: "Bildiriş mətni", desc: "Müraciətinizlə bağlı qərar verildi, icraya təqdim olunub.", variants: [
        { id: "v7", name: "Standart bildiriş", text: "Müraciətinizlə bağlı qərar verildi və icraya təqdim olunub." }
      ] }
    ] },
    { id: "g2", title: "AMİS - Qurum", sub: "Quruma göndərilir", items: [
      { id: "n5", title: "İmtina mətni", desc: "Bu müraciət təsnifatlığı üçün geri qaytarılır.", variants: [{ id: "v8", name: "Standart cavab", text: "Müraciət təsnifat uyğunsuzluğuna görə geri qaytarılır." }] },
      { id: "n6", title: "Təsdiq mətni", desc: "Müraciət icra üçün quruma göndərildi.", variants: [{ id: "v9", name: "Standart cavab", text: "Müraciət icra üçün quruma göndərilmişdir." }] },
      { id: "n7", title: "Qurum əlavə mətni", desc: "Bu müraciətin əlavə qurumun da diqqətinə göndərilməsi.", variants: [{ id: "v10", name: "Standart cavab", text: "Müraciət əlavə olaraq aidiyyəti qurumun diqqətinə çatdırılmışdır." }] }
    ] },
    { id: "g3", title: "Qurum - Vətəndaş", sub: "Vətəndaşa göndərilir", items: [
      { id: "n8", title: "Aydın deyil", desc: "Müraciətin məzmunu aydın deyil. Zəhmət olmasa dəqiqləşdirin.", variants: [{ id: "v11", name: "Standart cavab", text: "Hörmətli sakinimiz, müraciətinizin məzmunu tam aydın deyil. Zəhmət olmasa dəqiq ünvan və məlumat göndərin." }] },
      { id: "n9", title: "Aid deyil", desc: "Bu müraciət qurumun səlahiyyətinə aid deyil.", variants: [{ id: "v12", name: "Standart cavab", text: "Müraciətiniz qurumumuzun fəaliyyət dairəsinə aid deyil." }] },
      { id: "n10", title: "İmtina", desc: "Müraciətin şərtə uyğun olmadığı üçün imtina.", variants: [{ id: "v13", name: "Standart cavab", text: "Müraciətinizə baxılması mümkün olmadı." }] },
      { id: "n11", title: "Bildiriş mətni", desc: "Müraciətinizlə bağlı işlər planlaşdırılıb.", variants: [{ id: "v14", name: "Standart bildiriş", text: "Müraciətinizlə bağlı işlər icra planına daxil edilib." }] }
    ] }
  ],

  infos: [
    { id: "i1", title: "Yasamal metro stansiyasında müvəqqəti dəyişikliklər", org: "VXSİDA", date: "06.05.2026", status: "Təsdiq gözləyən", state: "Aktiv", region: "Yasamal rayonu", from: "2026-05-12", to: "2026-05-14", text: "Hörmətli sakinlər, 12-14 may tarixlərində magistral xəttin təmiri ilə əlaqədar Yasamal rayonunun bir hissəsində su təchizatı müvəqqəti dayandırılacaq. Anlayışınıza görə təşəkkür edirik." },
    { id: "i2", title: "Yasamal rayonunda planlı su kəsintisi", org: "Azərsu", date: "06.05.2026", status: "Təsdiqlənmiş", state: "Deaktiv", region: "Yasamal rayonu", from: "2026-05-12", to: "2026-05-14", text: "Hörmətli sakinlər, 12-14 may tarixlərində magistral xəttin təmiri ilə əlaqədar Yasamal rayonunda bir hissəsində su təchizatı müvəqqəti dayandırılacaq." },
    { id: "i3", title: "Nəsimi rayonunda elektrik təchizatında fasilə", org: "Azərişıq", date: "06.05.2026", status: "Geri qaytarılan", state: "Aktiv", region: "Nəsimi rayonu", from: "2026-05-15", to: "2026-05-16", text: "Profilaktik işlərlə əlaqədar elektrik enerjisinin verilişində qısamüddətli fasilələr olacaq." },
    { id: "i4", title: "Bakı-Sumqayıt yolunda təmir işləri", org: "AAYDA", date: "06.05.2026", status: "Təsdiq gözləyən", state: "Aktiv", region: "Abşeron rayonu", from: "2026-05-18", to: "2026-05-25", text: "Yol təmiri ilə əlaqədar hərəkət məhdudlaşdırılacaq. Alternativ marşrutlardan istifadə etməyiniz xahiş olunur." },
    { id: "i5", title: "Səbail rayonunda abadlıq işləri", org: "Bakı Şəhər İH", date: "05.05.2026", status: "Təsdiqlənmiş", state: "Aktiv", region: "Səbail rayonu", from: "2026-05-10", to: "2026-05-20", text: "Park ərazisində abadlıq işləri aparılır." },
    { id: "i6", title: "Qaz xəttində profilaktik işlər", org: "Azəriqaz", date: "04.05.2026", status: "Bitmiş", state: "Deaktiv", region: "Binəqədi rayonu", from: "2026-05-01", to: "2026-05-03", text: "Profilaktik işlər başa çatıb." },
    { id: "i7", title: "Nərimanov rayonunda yol nişanlarının yenilənməsi", org: "AAYDA", date: "03.05.2026", status: "Təsdiqlənmiş", state: "Aktiv", region: "Nərimanov rayonu", from: "2026-05-05", to: "2026-05-09", text: "Yol nişanları mərhələli şəkildə yenilənir." },
    { id: "i8", title: "Xətai rayonunda su sayğaclarının dəyişdirilməsi", org: "Azərsu", date: "02.05.2026", status: "Geri qaytarılan", state: "Deaktiv", region: "Xətai rayonu", from: "2026-05-06", to: "2026-05-12", text: "Köhnə sayğaclar yeniləri ilə əvəz olunur." }
  ],

  appeals: [
    { id: "a1", no: "123456", icraci: "654321", title: "Park ərazisində oturacaqların təmiri", address: "Nərimanov rayonu, Bakı şəhəri, Təbriz küçəsi, Bərəkət restoranının qarşısı", citizen: "Pərviz Kiçibəyov, Zakir", org: "Bakı Şəhər İH", cat: "İnfrastrukturun cari təmiri", date: "25.05.2026", status: "Yeni", priority: "Orta", state: "İcraya verildi", hue: 25, phone: "+994 50 000 00 00", email: "kicibeyov@gmail.com",
      content: "Park ərazisində 4 oturacağın taxta hissələri çürük, biri tamamilə yerindən çıxıb. Uşaqlar üçün təhlükə yaradır. Xahiş edirəm təcili təmir olunsun. Şəkillər əlavə olunub." },
    { id: "a2", no: "123458", icraci: "654322", title: "Küçə işıqlandırılmasının bərpası", address: "Nərimanov rayonu, Bakı şəhəri, Təbriz küçəsi, Bərəkət restoranının qarşısı", citizen: "Elçin Güətrəli", org: "Azərişıq", cat: "Kommunal", date: "25.05.2026", status: "Təkrar", priority: "Təcili", state: "İcra olundu", hue: 200, phone: "+994 50 111 11 11", email: "elcin@gmail.com",
      content: "Küçə işıqları bir həftədir yanmır, axşam saatlarında hərəkət təhlükəlidir." },
    { id: "a3", no: "123459", icraci: "654323", title: "Səkidə çuxurların təmiri", address: "Yasamal rayonu, Bakı şəhəri, Şərifzadə küçəsi", citizen: "Musa Zaton", org: "Bakı Şəhər İH", cat: "Yol", date: "25.05.2026", status: "Yeni", priority: "Təcili", state: "İcraya verildi", hue: 130, phone: "+994 50 222 22 22", email: "musa@gmail.com",
      content: "Səkidə dərin çuxurlar yaranıb, piyadalar üçün təhlükəlidir." },
    { id: "a4", no: "123460", icraci: "654324", title: "Zibil qutularının quraşdırılması", address: "Səbail rayonu, Bakı şəhəri, Neftçilər prospekti", citizen: "Nigar Əliyeva", org: "Bakı Şəhər İH", cat: "İnfrastrukturun təmizliyi", date: "24.05.2026", status: "Gecikən", priority: "Aşağı", state: "İcrası gecikən", hue: 300, phone: "+994 50 333 33 33", email: "nigar@gmail.com",
      content: "Məhəllədə zibil qutuları azdır, əlavə qutuların qoyulmasını xahiş edirik." },
    { id: "a5", no: "123461", icraci: "654325", title: "Su sızmasının aradan qaldırılması", address: "Nəsimi rayonu, Bakı şəhəri, Azadlıq prospekti", citizen: "Tural Abbasov", org: "Azərsu", cat: "Kommunal", date: "23.05.2026", status: "Geri qaytarılan", priority: "Təcili", state: "İcraya verildi", hue: 180, phone: "+994 50 444 44 44", email: "tural@gmail.com",
      content: "Binanın qarşısında su borusu partlayıb, su boşa axır." },
    { id: "a6", no: "172456", icraci: "654326", title: "Ağacların budanması", address: "Nizami rayonu, Bakı şəhəri, Qara Qarayev prospekti", citizen: "Leyla Kərimova", org: "Bakı Şəhər İH", cat: "İnfrastrukturun abadlaşdırılması", date: "21.05.2026", status: "Bitib", priority: "Orta", state: "İcra olundu", hue: 90, phone: "+994 50 555 55 55", email: "leyla@gmail.com",
      content: "Elektrik xətlərinə toxunan ağac budaqlarının kəsilməsi xahiş olunur." }
  ]
};

/* ---------------- STATE ---------------- */
const LS_KEY = "asan-muraciet-state-v1";
let S;
try { S = JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch (e) { S = null; }
if (!S || !S.orgs) S = JSON.parse(JSON.stringify(DEFAULT));
const save = () => { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------------- HELPERS ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const initials = n => String(n).trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const today = () => { const d = new Date(); return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`; };

const I = {
  plus: '<svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  filter: '<svg viewBox="0 0 20 20"><path d="M4 6h12M6.5 10h7M8.5 14h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  edit: '<svg viewBox="0 0 20 20"><path d="M12.8 4.2l3 3L8 15H5v-3l7.8-7.8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.3 5.7l3 3" stroke="currentColor" stroke-width="1.5"/></svg>',
  trash: '<svg viewBox="0 0 20 20"><path d="M4 6h12M8 6V4.5h4V6M6 6l.7 10h6.6L14 6M8.5 9v4.5M11.5 9v4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 20 20"><path d="M2.5 10S5.5 4.8 10 4.8 17.5 10 17.5 10 14.5 15.2 10 15.2 2.5 10 2.5 10z" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.2" stroke="currentColor" stroke-width="1.5"/></svg>',
  kebab: '<svg viewBox="0 0 20 20"><circle cx="10" cy="4.5" r="1.4" fill="currentColor"/><circle cx="10" cy="10" r="1.4" fill="currentColor"/><circle cx="10" cy="15.5" r="1.4" fill="currentColor"/></svg>',
  chevR: '<svg viewBox="0 0 20 20"><path d="M7.5 5l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 20 20"><path d="M12 4l-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.2" stroke="currentColor" stroke-width="1.5"/><path d="M10 9.2v4M10 6.4v.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  org: '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="12" height="14" rx="1.6" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 6.5h2M7.5 9.5h2M12.5 6.5h.01M12.5 9.5h.01M8.5 17v-3h3v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  users: '<svg viewBox="0 0 20 20"><circle cx="10" cy="6.8" r="2.8" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 16.5c.7-2.7 3-4 5.5-4s4.8 1.3 5.5 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  dot: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="4.5" fill="currentColor"/></svg>',
  branch: '<svg viewBox="0 0 20 20"><circle cx="5.5" cy="5.5" r="1.4" fill="currentColor"/><circle cx="5.5" cy="14.5" r="1.4" fill="currentColor"/><circle cx="14.5" cy="10" r="1.4" fill="currentColor"/><path d="M6.8 6.2l6.4 3M6.8 13.8l6.4-3" stroke="currentColor" stroke-width="1.4"/></svg>',
  copy: '<svg viewBox="0 0 20 20"><rect x="7" y="7" width="9" height="9" rx="1.6" stroke="currentColor" stroke-width="1.5"/><path d="M13 7V5.5A1.5 1.5 0 0011.5 4H5.5A1.5 1.5 0 004 5.5v6A1.5 1.5 0 005.5 13H7" stroke="currentColor" stroke-width="1.5"/></svg>',
  check: '<svg viewBox="0 0 20 20"><path d="M4.5 10.5l3.6 3.6 7.4-8.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  send: '<svg viewBox="0 0 20 20"><path d="M17 3L9.5 10.5M17 3l-4.8 14-2.7-6.5L3 7.8 17 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 20 20"><path d="M10 17.5s5.5-4.6 5.5-8.7A5.5 5.5 0 004.5 8.8c0 4.1 5.5 8.7 5.5 8.7z" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="8.8" r="2" stroke="currentColor" stroke-width="1.5"/></svg>',
  city: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V8l4-2v15M13 21V4l6 3v14" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 10h.01M7 13h.01M7 16h.01M16 10h.01M16 13h.01M16 16h.01" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>'
};

const ROLE_COLOR = { "Super Admin": "green", "Yuxarı qurum": "teal", "Tabeli qurum": "blue", "Birbaşa icraçı": "red", "Operator AMİS": "orange" };
const APPEAL_STATUS_COLOR = { "Yeni": "blue", "Təkrar": "orange", "Gecikən": "red", "Geri qaytarılan": "red", "Bitib": "green" };
const PRIO_COLOR = { "Təcili": "red", "Orta": "orange", "Aşağı": "gray" };
const INFO_STATUS_COLOR = { "Təsdiq gözləyən": "orange", "Təsdiqlənmiş": "green", "Geri qaytarılan": "red", "Bitmiş": "gray" };

const content = $("#content");
let page = "struktur";
let pageArg = null;
let searchTerm = "";
let activeTab = "Hamısı";
let expanded = new Set();

/* ---------------- SHARED PARTIALS ---------------- */
const bc = (...parts) => `
  <div class="breadcrumb">
    <a href="#" data-goto="struktur">Əsas</a>
    ${parts.map((p, i) => `<span class="sep">›</span>${i === parts.length - 1 ? `<span class="current">${esc(p)}</span>` : `<a href="#" data-goto="${p._goto || ""}">${esc(p)}</a>`}`).join("")}
  </div>`;

const searchBox = ph => `<label class="search">${I.search}<input id="searchInput" type="text" placeholder="${esc(ph)}" value="${esc(searchTerm)}"></label>`;

const pill = (color, label, num) => `
  <div class="stat-pill">
    <div class="dot-ico ${color}">${I.dot}</div>
    <div><div class="lbl">${esc(label)}</div><div class="num">${num}</div></div>
  </div>`;

const actions = (entity, id, extra = "") => `
  <div class="row-actions">${extra}
    <button class="icon-btn edit" data-act="edit" data-entity="${entity}" data-id="${id}" title="Redaktə et">${I.edit}</button>
    <button class="icon-btn danger" data-act="del" data-entity="${entity}" data-id="${id}" title="Sil">${I.trash}</button>
  </div>`;

const pager = () => `
  <div class="pagination">
    <button class="page-btn">‹</button><button class="page-btn active">1</button>
    <button class="page-btn">2</button><button class="page-btn">3</button><button class="page-btn">›</button>
  </div>`;

const emptyRow = (cols, msg = "Nəticə tapılmadı") => `<tr><td colspan="${cols}"><div class="empty"><div class="big">${msg}</div>Axtarışı və ya filtri dəyişin</div></td></tr>`;
const m = str => !searchTerm || String(str).toLowerCase().includes(searchTerm.toLowerCase());
const orgOptions = sel => S.orgs.map(o => `<option ${o.short === sel || o.name === sel ? "selected" : ""}>${esc(o.short || o.name)}</option>`).join("");

/* ============================================================
   PAGE: Struktur bölmələr
   ============================================================ */
function pStruktur() {
  const orgs = S.orgs.filter(o => m(o.name));
  const totalBranches = S.orgs.reduce((n, o) => n + o.branches.length, 0);
  const act = S.orgs.filter(o => o.status === "Aktiv").length;

  const rows = orgs.map(o => {
    const open = expanded.has(o.id);
    let html = `
      <tr class="${open ? "open" : ""}">
        <td class="cell-strong">
          <button class="expander" data-exp="${o.id}" ${o.branches.length ? "" : 'style="visibility:hidden"'}>${I.chevR}</button>
          ${esc(o.name)}
        </td>
        <td>${o.branches.length}</td>
        <td class="cell-muted">${esc(o.date)}</td>
        <td><span class="badge ${o.status === "Aktiv" ? "green" : "gray"}">${esc(o.status)}</span></td>
        <td>${actions("org", o.id)}</td>
      </tr>`;
    if (open) {
      o.branches.forEach(b => {
        const bOpen = expanded.has(b.id);
        html += `
          <tr class="lvl2 ${bOpen ? "open" : ""}">
            <td>
              <button class="expander" data-exp="${b.id}" ${b.subs.length ? "" : 'style="visibility:hidden"'}>${I.chevR}</button>
              <span class="cell-muted">${esc(b.name)}</span>
            </td>
            <td>${b.subs.length}</td><td></td><td></td>
            <td>${actions("branch", b.id)}</td>
          </tr>`;
        if (bOpen && b.subs.length) {
          html += `<tr class="no-hover"><td colspan="5" style="padding:0">
            <div class="subs-wrap">
              ${b.subs.map(su => `
                <div class="sub-row">
                  <span class="sub-name"><span class="o-ico"></span>${esc(su.name)}</span>
                  <div class="row-actions">
                    <button class="icon-btn edit" data-act="edit" data-entity="sub" data-id="${su.id}" title="Redaktə et">${I.edit}</button>
                    <button class="icon-btn danger" data-act="del" data-entity="sub" data-id="${su.id}" title="Sil">${I.trash}</button>
                  </div>
                </div>`).join("")}
            </div>
          </td></tr>`;
        }
      });
    }
    return html;
  }).join("");

  content.innerHTML = `
    ${bc("Struktur bölmələr")}
    <div class="page-head">
      <div class="page-title">Struktur bölmələr</div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="filterBtn">${I.filter} Filter</button>
        <button class="btn btn-primary" data-modal="org-add">${I.plus} Əlavə et</button>
      </div>
    </div>
    <div class="toolbar">
      ${searchBox("Axtar")}
      <div class="stat-pills">
        ${pill("c-b", "Ümumi qurumlar", S.orgs.length + 93)}
        ${pill("c-t", "Alt qurumlar", totalBranches + 105)}
        ${pill("c-g", "Aktiv qurumlar", act + 75)}
        ${pill("c-gray", "Deaktiv qurumlar", (S.orgs.length - act) + 18)}
      </div>
    </div>
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Status</label><select id="fStatus"><option>Hamısı</option><option>Aktiv</option><option>Deaktiv</option></select></div>
      <div class="field"><label>Əlavə tarixi</label><select><option>Ən yeni</option><option>Ən köhnə</option></select></div>
      <div class="field"><label>Alt qurum üzrə</label><select><option>Hamısı</option><option>Alt qurumu olan</option><option>Alt qurumu olmayan</option></select></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>Qurumun adı</th><th>Struktur bölmə</th><th>Əlavə tarixi</th><th>Status</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>${rows || emptyRow(5)}</tbody>
      </table>
    </div>${pager()}</div>`;
}

/* ============================================================
   PAGE: İstifadəçilər
   ============================================================ */
function pUsers() {
  const users = S.users.filter(u => m(u.name + " " + u.org + " " + u.role));
  const cnt = r => S.users.filter(u => u.role === r).length;
  content.innerHTML = `
    ${bc("İstifadəçilər")}
    <div class="page-head">
      <div class="page-title">İstifadəçilər</div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="filterBtn">${I.filter} Filter</button>
        <button class="btn btn-primary" data-modal="user-add">${I.plus} Əlavə et</button>
      </div>
    </div>
    <div class="toolbar">
      ${searchBox("Axtar")}
      <div class="stat-pills">
        ${pill("c-g", "Super Admin", cnt("Super Admin") + 3)}
        ${pill("c-t", "Yuxarı qurum", cnt("Yuxarı qurum") + 10)}
        ${pill("c-b", "Tabeli qurum", cnt("Tabeli qurum") + 32)}
        ${pill("c-r", "Birbaşa icraçı", cnt("Birbaşa icraçı") + 15)}
        ${pill("c-o", "Operator AMİS", cnt("Operator AMİS") + 4)}
      </div>
    </div>
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Qurum</label><select><option>Hamısı</option>${orgOptions()}</select></div>
      <div class="field"><label>Rolu</label><select><option>Hamısı</option>${Object.keys(ROLE_COLOR).map(r => `<option>${r}</option>`).join("")}</select></div>
      <div class="field"><label>Əlavə tarixi</label><select><option>Ən yeni</option><option>Ən köhnə</option></select></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>İstifadəçi adı, soyadı, ata adı</th><th>Aid olduğu qurum</th><th>Elektron poçt ünvanı</th><th>Əlaqə nömrəsi</th><th>Rolu</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>
          ${users.map(u => `
            <tr>
              <td><div class="user-cell"><div class="avatar">${initials(u.name)}</div><span class="nm">${esc(u.name)}</span></div></td>
              <td class="cell-muted">${esc(u.org)}</td>
              <td class="cell-muted">${esc(u.email)}</td>
              <td class="cell-muted">${esc(u.phone)}</td>
              <td><span class="badge ${ROLE_COLOR[u.role] || "gray"}">${esc(u.role)}</span></td>
              <td>${actions("user", u.id)}</td>
            </tr>`).join("") || emptyRow(6)}
        </tbody>
      </table>
    </div>${pager()}</div>`;
}

/* ============================================================
   PAGE: Müraciətlərin təsnifatı
   ============================================================ */
function pTesnifat() {
  const cats = S.cats.filter(c => m(c.name));
  content.innerHTML = `
    ${bc("Müraciətlərin təsnifatı")}
    <div class="page-head">
      <div class="page-title">Müraciətlərin təsnifatı</div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="filterBtn">${I.filter} Filter</button>
        <button class="btn btn-primary" data-modal="subcat-add">${I.plus} Əlavə et</button>
      </div>
    </div>
    <div class="toolbar">${searchBox("Axtar")}</div>
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Qurum</label><select><option>Hamısı</option>${orgOptions()}</select></div>
      <div class="field"><label>Sahə sayı</label><select><option>Ən çox</option><option>Ən az</option></select></div>
      <div class="field"><label>Əlavə tarixi</label><select><option>Ən yeni</option><option>Ən köhnə</option></select></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>Fəaliyyət adı</th><th>Qurum sayı</th><th>Alt təsnifat sayı</th><th>Son yenilənmə tarixi</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>
          ${cats.map(c => {
            const subs = S.subcats.filter(t => t.cat === c.name);
            const orgN = new Set(subs.map(t => t.org)).size;
            return `
            <tr>
              <td class="cell-strong"><span style="color:var(--green-dark);vertical-align:middle;margin-right:9px;display:inline-block">${I.branch}</span>${esc(c.name)}</td>
              <td>${orgN || 6}</td>
              <td><span class="count-chip">${subs.length}</span></td>
              <td class="cell-muted">${esc(c.date)}</td>
              <td>${actions("cat", c.id, `<button class="icon-btn" data-act="view-cat" data-id="${c.id}" title="Bax">${I.eye}</button>`)}</td>
            </tr>`;
          }).join("") || emptyRow(5)}
        </tbody>
      </table>
    </div>${pager()}</div>`;
}

/* ---- Təsnifat detalı (Alt təsnifatlar) ---- */
function pTesnifatDetail() {
  const cat = S.cats.find(c => c.id === pageArg);
  if (!cat) { go("tesnifat"); return; }
  const allSubs = S.subcats.filter(t => t.cat === cat.name);
  const orgNames = [...new Set(allSubs.map(t => t.org))];
  if (!pTesnifatDetail.org || !orgNames.includes(pTesnifatDetail.org)) pTesnifatDetail.org = orgNames[0] || null;
  const cur = pTesnifatDetail.org;
  const subs = allSubs.filter(t => (!cur || t.org === cur) && m(t.name));

  content.innerHTML = `
    <button class="back-btn" data-goto="tesnifat" title="Geri">${I.back}</button>
    <div class="breadcrumb"><a href="#" data-goto="struktur">Əsas</a><span class="sep">›</span><a href="#" data-goto="tesnifat">Müraciətlərin təsnifatı</a><span class="sep">›</span><span class="current">${esc(cat.name)}</span></div>
    <div class="page-head">
      <div class="page-title">
        <span class="title-icon">${I.branch}</span>
        <span>${esc(cat.name)}<small>${orgNames.length} qurum, ${allSubs.length} alt təsnifat</small></span>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" data-modal="subcat-add" data-cat="${esc(cat.name)}">${I.plus} Alt təsnifat əlavə et</button>
      </div>
    </div>
    <div class="split">
      <div class="panel">
        <div class="panel-head">Qurumlar</div>
        <div class="p-search"><input id="orgSearch" type="text" placeholder="Axtar"></div>
        <div id="orgList">
          ${orgNames.map(o => `
            <div class="cat-item ${o === cur ? "active" : ""}" data-org="${esc(o)}">
              <span>${esc(o)}</span><span class="count-chip">${allSubs.filter(t => t.org === o).length}</span>
            </div>`).join("") || `<div class="empty">Qurum yoxdur</div>`}
        </div>
      </div>
      <div class="panel">
        <div class="panel-head">${esc(cat.name)} <span class="cell-sub" style="font-weight:400">· ${subs.length} alt təsnifat</span></div>
        <div class="table-scroll"><table>
          <thead><tr><th>Təsnifatın adı</th><th>Müraciət</th><th>Yaradılma tarixi</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
          <tbody>
            ${subs.map(t => `
              <tr>
                <td class="cell-strong"><span style="color:var(--green-dark);vertical-align:middle;margin-right:9px;display:inline-block">${I.branch}</span>${esc(t.name)}</td>
                <td>${t.count}</td>
                <td class="cell-muted">${esc(t.date)}</td>
                <td>${actions("subcat", t.id)}</td>
              </tr>`).join("") || emptyRow(4, "Alt təsnifat yoxdur")}
          </tbody>
        </table></div>
      </div>
    </div>`;

  $$("#orgList .cat-item").forEach(el => el.onclick = () => { pTesnifatDetail.org = el.dataset.org; render(); });
  $("#orgSearch")?.addEventListener("input", e => {
    const q = e.target.value.toLowerCase();
    $$("#orgList .cat-item").forEach(el => el.style.display = el.dataset.org.toLowerCase().includes(q) ? "" : "none");
  });
}

/* ============================================================
   PAGE: Hazır qeyd mətnləri
   ============================================================ */
function pNotes() {
  content.innerHTML = `
    ${bc("Hazır qeyd mətnləri")}
    <div class="page-head">
      <div class="page-title">Hazır qeyd mətnləri</div>
      <div class="page-actions">
        <button class="btn btn-primary" data-modal="note-add">${I.plus} Əlavə et</button>
      </div>
    </div>
    <div class="toolbar">${searchBox("Axtar")}</div>
    <div class="note-cols">
      ${S.noteGroups.map(g => {
        const items = g.items.filter(it => m(it.title + " " + it.desc));
        const total = g.items.reduce((n, it) => n + it.variants.length, 0);
        return `
        <div class="note-col">
          <div class="note-col-head">
            <div><h4>${esc(g.title)}</h4><div class="cell-sub">${esc(g.sub)}</div></div>
            <span class="v-chip">+ ${total} variant</span>
          </div>
          ${items.map(it => `
            <div class="note-item" data-act="view-note" data-gid="${g.id}" data-id="${it.id}">
              <div class="ni-top">
                <span class="ni-title">${esc(it.title)}</span>
                <span class="v-chip">+ ${it.variants.length}</span>
              </div>
              <p>${esc(it.desc)}</p>
            </div>`).join("") || `<div class="empty">Mətn yoxdur</div>`}
        </div>`;
      }).join("")}
    </div>`;
}

/* ============================================================
   PAGE: Məlumatlandırma
   ============================================================ */
function pInfos() {
  const tabs = ["Hamısı", "Təsdiq gözləyən", "Təsdiqlənmiş", "Geri qaytarılan", "Bitmiş"];
  const list = S.infos.filter(i => (activeTab === "Hamısı" || i.status === activeTab) && m(i.title + " " + i.org));
  content.innerHTML = `
    ${bc("Məlumatlandırma")}
    <div class="page-head">
      <div class="page-title">Məlumatlandırma</div>
      <div class="page-actions">
        <button class="btn btn-primary" data-modal="info-add">${I.plus} Əlavə et</button>
      </div>
    </div>
    <div class="tabs">
      ${tabs.map(t => `<button class="tab ${t === activeTab ? "active" : ""}" data-tab="${t}">${t} <span class="n">${t === "Hamısı" ? S.infos.length + 34 : S.infos.filter(i => i.status === t).length + (t === "Təsdiqlənmiş" ? 27 : 1)}</span></button>`).join("")}
    </div>
    <div class="toolbar">${searchBox("Axtar")}</div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr><th>Mətn başlığı</th><th>Qurum</th><th>Yaradılma tarixi</th><th>Status</th><th>Vəziyyət</th><th style="text-align:right">Əməliyyatlar</th></tr></thead>
        <tbody>
          ${list.map(i => `
            <tr>
              <td class="cell-strong">${esc(i.title)}</td>
              <td class="cell-muted">${esc(i.org)}</td>
              <td class="cell-muted">${esc(i.date)}</td>
              <td><span class="badge ${INFO_STATUS_COLOR[i.status] || "gray"}">${esc(i.status)}</span></td>
              <td><span class="badge ${i.state === "Aktiv" ? "green" : "gray"}">${esc(i.state)}</span></td>
              <td>${actions("info", i.id, `<button class="icon-btn" data-act="view-info" data-id="${i.id}" title="Bax">${I.eye}</button>`)}</td>
            </tr>`).join("") || emptyRow(6)}
        </tbody>
      </table>
    </div>${pager()}</div>`;
}

/* ============================================================
   PAGE: Müraciətlər / Bütün müraciətlər
   ============================================================ */
function thumb(hue, big = false) {
  return `<div class="${big ? "big-photo" : "thumb"}" style="background:linear-gradient(135deg,hsl(${hue},45%,55%),hsl(${hue + 40},45%,40%))">${I.city}</div>`;
}

function pAppeals(all) {
  const tabs = all
    ? [["Hamısı", () => true], ["İcraya verilən", a => a.state === "İcraya verildi"], ["İcra olunan", a => a.state === "İcra olundu"], ["İcrası gecikən", a => a.state === "İcrası gecikən"]]
    : [["Hamısı", () => true], ["Yeni müraciət", a => a.status === "Yeni"], ["Təkrar müraciət", a => a.status === "Təkrar"], ["Gecikən", a => a.status === "Gecikən"], ["Geri qaytarılan", a => a.status === "Geri qaytarılan"]];
  const tabDef = tabs.find(t => t[0] === activeTab) || tabs[0];
  const list = S.appeals.filter(a => tabDef[1](a) && m(a.title + " " + a.no + " " + a.citizen + " " + a.address));
  const title = all ? "Bütün müraciətlər" : "Müraciətlər";

  content.innerHTML = `
    ${bc(title)}
    <div class="page-head">
      <div class="page-title">${title}</div>
      <div class="page-actions"><button class="btn btn-ghost" id="filterBtn">${I.filter} Filter</button></div>
    </div>
    <div class="tabs">
      ${tabs.map(([t, fn]) => `<button class="tab ${t === activeTab ? "active" : ""}" data-tab="${t}">${t} <span class="n">${S.appeals.filter(fn).length + (t === "Hamısı" ? 39 : 2)}</span></button>`).join("")}
    </div>
    <div class="toolbar">${searchBox("Axtar")}</div>
    <div class="filter-panel" id="filterPanel">
      <div class="field"><label>Müraciət nömrəsi</label><input placeholder="123456"></div>
      <div class="field"><label>Qurum adı</label><select><option>Hamısı</option>${orgOptions()}</select></div>
      <div class="field"><label>Müraciətin təsnifatı</label><select><option>Hamısı</option>${S.cats.map(c => `<option>${esc(c.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Vətəndaşın adı, soyadı, ata adı</label><input placeholder="Məs., Kiçibəyov Pərviz Zakir"></div>
      <div class="field"><label>Müraciət statusu</label><select><option>Hamısı</option><option>Yeni</option><option>Təkrar</option><option>Gecikən</option><option>Geri qaytarılan</option></select></div>
      <div class="field"><label>Tarix aralığı</label><input type="date"></div>
    </div>
    <div class="table-card"><div class="table-scroll">
      <table>
        <thead><tr>
          <th>Müqabil</th><th>Müraciət №</th>${all ? "<th>İcraçı №</th>" : ""}<th>Ünvan</th><th>Vətəndaş</th>${all ? "<th>Qurum</th>" : ""}<th>Tarix</th>${all ? "<th>Vəziyyət</th>" : ""}<th>Status</th><th>Prioritet</th><th style="text-align:right">Əməliyyatlar</th>
        </tr></thead>
        <tbody>
          ${list.map(a => `
            <tr>
              <td>${thumb(a.hue)}</td>
              <td class="cell-strong">${esc(a.no)}</td>
              ${all ? `<td class="cell-muted">${esc(a.icraci)}</td>` : ""}
              <td class="cell-muted" style="max-width:230px">${esc(a.address)}</td>
              <td class="cell-muted">${esc(a.citizen)}</td>
              ${all ? `<td class="cell-muted">${esc(a.org)}</td>` : ""}
              <td class="cell-muted">${esc(a.date)}</td>
              ${all ? `<td class="cell-muted">${esc(a.state)}</td>` : ""}
              <td><span class="badge ${APPEAL_STATUS_COLOR[a.status] || "gray"}">${esc(a.status)}</span></td>
              <td><span class="badge ${PRIO_COLOR[a.priority] || "gray"}">${esc(a.priority)}</span></td>
              <td><div class="row-actions">
                <button class="icon-btn" data-act="view-appeal" data-id="${a.id}" title="Detallı bax">${I.eye}</button>
                <button class="icon-btn edit" data-act="edit" data-entity="appeal" data-id="${a.id}" title="Redaktə et">${I.edit}</button>
                <button class="icon-btn danger" data-act="del" data-entity="appeal" data-id="${a.id}" title="Sil">${I.trash}</button>
              </div></td>
            </tr>`).join("") || emptyRow(all ? 11 : 9)}
        </tbody>
      </table>
    </div>${pager()}</div>`;
}

/* ---- Müraciət detalı ---- */
function pAppealDetail() {
  const a = S.appeals.find(x => x.id === pageArg);
  if (!a) { go("muracietler"); return; }
  content.innerHTML = `
    <button class="back-btn" data-goto="muracietler" title="Geri">${I.back}</button>
    <div class="breadcrumb"><a href="#" data-goto="struktur">Əsas</a><span class="sep">›</span><a href="#" data-goto="muracietler">Müraciətlər</a><span class="sep">›</span><span class="current">№ ${esc(a.no)}</span></div>

    <div class="detail-head">
      <div>
        <h2>${esc(a.title)}</h2>
        <div class="cell-sub">${esc(a.status)} · ${esc(a.date)} · ${esc(a.address.split(",").slice(0, 2).join(","))}</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" data-modal="unclear" data-id="${a.id}">Aydın olmayan</button>
        <button class="btn btn-ghost" data-modal="notify" data-id="${a.id}">${I.send} Bildiriş göndər</button>
        <button class="btn btn-primary" data-act="approve-appeal" data-id="${a.id}">${I.check} Təsdiqlə</button>
      </div>
    </div>

    <div class="detail-grid">
      <div>
        <div class="card">
          ${thumb(a.hue, true)}
          <div class="photo-strip">${[0, 1, 2, 3].map(k => thumb(a.hue + k * 30)).join("")}</div>
        </div>
        <div class="card">
          <h4>Müraciətin qısa məzmunu</h4>
          <p style="font-size:13px;color:var(--text-2);line-height:1.6">${esc(a.content)}</p>
          <div class="cell-sub" style="margin-top:10px">📅 ${esc(a.date)} &nbsp; 🕐 17:21:48</div>
        </div>
        <div class="card">
          <h4>Yönləndirmə və təsnifat</h4>
          <div class="form-grid-2">
            <div class="field"><label>Qurum adı</label><select id="dOrg">${orgOptions(a.org)}</select></div>
            <div class="field"><label>Müraciət sahəsi</label><select id="dCat">${S.cats.map(c => `<option ${c.name === a.cat ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
          </div>
          <div style="margin-top:12px" class="field"><label>Prioritetlik</label>
            <div class="prio-chips" id="prioChips">
              ${["Təcili", "Orta", "Aşağı"].map(p => `<button class="prio-chip ${a.priority === p ? "sel-" + PRIO_COLOR[p].replace("gray", "gray") : ""}" data-prio="${p}">${p}</button>`).join("")}
            </div>
          </div>
          <div style="margin-top:14px;text-align:right"><button class="btn btn-primary" data-act="save-appeal-meta" data-id="${a.id}">Yadda saxla</button></div>
        </div>
        <div class="card">
          <h4>Vətəndaş məlumatları</h4>
          <div class="kv">
            <div class="avatar">${initials(a.citizen)}</div>
            <div>
              <div class="k-name">${esc(a.citizen)}</div>
              <div class="k-sub">${esc(a.phone)} · ${esc(a.email)}</div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="card">
          <h4>Ünvan</h4>
          <p class="cell-muted" style="margin-bottom:10px">${I.pin} ${esc(a.address)}</p>
          <div class="map-ph">${I.pin}</div>
        </div>
        <div class="card">
          <h4>İcra gedişatı</h4>
          <ul class="timeline">
            <li><strong>Müraciət qəbul olundu</strong><span>${esc(a.date)} · Vətəndaş</span></li>
            <li><strong>AMİS-də yönləndirmə göndərildi</strong><span>${esc(a.date)} · Reyad H.</span></li>
            <li class="pending"><strong>Qurума yönləndirildi</strong><span>Gözlənilir</span></li>
            <li class="pending"><strong>İcra olundu</strong><span>Gözlənilir</span></li>
          </ul>
        </div>
      </div>
    </div>`;

  $$("#prioChips .prio-chip").forEach(ch => ch.onclick = () => {
    $$("#prioChips .prio-chip").forEach(c => c.className = "prio-chip");
    ch.classList.add("sel-" + PRIO_COLOR[ch.dataset.prio]);
  });
}

/* ---- Placeholder pages ---- */
function pPlaceholder(title) {
  content.innerHTML = `
    ${bc(title)}
    <div class="page-head"><div class="page-title">${esc(title)}</div></div>
    <div class="table-card"><div class="empty"><div class="big">${esc(title)}</div>Bu bölmə hazırlanma mərhələsindədir.</div></div>`;
}

/* ============================================================
   MODAL SYSTEM
   ============================================================ */
const overlay = $("#modalOverlay");
const box = $("#modalBox");
function openModal(html, wide = false) {
  box.className = "modal" + (wide ? " wide" : "");
  box.innerHTML = html;
  overlay.hidden = false;
  const first = box.querySelector("input, select, textarea");
  first && first.focus();
}
const closeModal = () => { overlay.hidden = true; box.innerHTML = ""; };
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !overlay.hidden) closeModal(); });

const mHead = (title, extra = "") => `
  <div class="modal-head"><h3>${title}</h3>${extra}
    <button class="icon-btn" data-close title="Bağla"><svg viewBox="0 0 20 20"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>`;
const fld = (label, html, req) => `<div class="field"><label class="${req ? "req" : ""}">${label}</label>${html}</div>`;
const inp = (id, ph = "", val = "", type = "text") => `<input id="${id}" type="${type}" placeholder="${esc(ph)}" value="${esc(val)}">`;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(t._tm);
  t._tm = setTimeout(() => (t.hidden = true), 2400);
}

function confirmDel(msg, onYes) {
  openModal(`
    ${mHead("Silmək istədiyinizə əminsiniz?")}
    <div class="modal-body"><p style="font-size:13px;color:var(--text-2)">${esc(msg)} Bu əməliyyat geri qaytarıla bilməz.</p></div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-danger" id="confirmYes">Sil</button>
    </div>`);
  $("#confirmYes").onclick = () => { onYes(); closeModal(); save(); render(); toast("Silindi"); };
}

/* ---------- Qurum add/edit ---------- */
function orgModal(org) {
  const isEdit = !!org;
  org = org || {};
  openModal(`
    ${mHead(isEdit ? "Qurumu redaktə et" : "Yeni qurum əlavə et")}
    <div class="modal-body">
      ${fld("Qurumun tam adı", inp("mName", "Vatandaşlara Xidmət və Sosial İnnovasiyalar üzrə dövlət agentliyi", org.name), true)}
      ${fld("Alt qurumun adı", inp("mBranch", "\"ASAN\" xidmət mərkəzləri", ""))}
      <div class="row-2">
        ${fld("VÖEN", inp("mVoen", "123456789", org.voen))}
        ${fld("Qurumun struktur bölməsi", `<select id="mLevel"><option>Yuxarı qurum</option><option>Tabeli qurum</option></select>`, true)}
      </div>
      <div class="row-2">
        ${fld("Qurumun qısa adı", inp("mShort", "VXSİDA", org.short), true)}
        ${fld("Veb sayt", inp("mWeb", "www.vxsida.gov.az", org.web))}
      </div>
      <div class="row-2">
        ${fld("Elektron poçt ünvanı", inp("mEmail", "lorem@asan.gov.az", org.email))}
        ${fld("Əlaqə nömrəsi", inp("mPhone", "+994", org.phone))}
      </div>
      ${fld("Ünvan", inp("mAddr", "\"ASAN\" xidmət mərkəzləri", org.address), true)}
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSave">${isEdit ? "Yadda saxla" : "Əlavə et"}</button>
    </div>`);
  $("#mSave").onclick = () => {
    const name = $("#mName").value.trim();
    if (!name) { toast("Qurumun adını daxil edin"); $("#mName").focus(); return; }
    if (isEdit) {
      Object.assign(org, { name, voen: $("#mVoen").value, short: $("#mShort").value, web: $("#mWeb").value, email: $("#mEmail").value, phone: $("#mPhone").value, address: $("#mAddr").value });
      toast("Dəyişikliklər yadda saxlanıldı");
    } else {
      const branches = [];
      const bName = $("#mBranch").value.trim();
      if (bName) branches.push({ id: uid(), name: bName, subs: [] });
      S.orgs.unshift({ id: uid(), name, short: $("#mShort").value, voen: $("#mVoen").value, web: $("#mWeb").value, email: $("#mEmail").value, phone: $("#mPhone").value, address: $("#mAddr").value, date: today(), status: "Aktiv", branches });
      toast("Qurum əlavə edildi");
    }
    save(); closeModal(); render();
  };
}

/* ---------- İstifadəçi add (2 addım) / edit ---------- */
function userModal(user) {
  const isEdit = !!user;
  const data = user ? { ...user } : { fin: "", dob: "", name: "", org: S.orgs[0]?.short || "", role: "Super Admin", email: "", phone: "" };

  const step1 = () => {
    openModal(`
      ${mHead(isEdit ? "İstifadəçini redaktə et" : "Yeni istifadəçi əlavə et", `<div class="steps"><span class="step-dot on">1</span> — <span class="step-dot">2</span> Rol və icazələr</div>`)}
      <div class="modal-body">
        <div class="row-2">
          ${fld("Fərdi identifikasiya nömrəsi (FİN)", inp("mFin", "5QLXKQD", data.fin), true)}
          ${fld("Doğum tarixi", inp("mDob", "", data.dob, "date"))}
        </div>
        <div class="field"><div class="hint">7 simvoldan ibarət olmalıdır</div></div>
        <div class="info-alert">${I.info}<span>FİN-lə düzgün daxil edildikdə şəxsin ad, soyad və digər məlumatları DDRX bazasından avtomatik gətiriləcək. Daxil edilmiş məlumat şəxsin öz razılığı əsasında istifadə olunur.</span></div>
        ${fld("Ad, soyad, ata adı", inp("mUName", "Kiçibəyov Pərviz Zakir", data.name), true)}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" data-close>İmtina et</button>
        <button class="btn btn-primary" id="mNext">Növbəti</button>
      </div>`);
    $("#mNext").onclick = () => {
      data.fin = $("#mFin").value.trim().toUpperCase();
      data.dob = $("#mDob").value;
      data.name = $("#mUName").value.trim();
      if (data.fin.length !== 7) { toast("FİN 7 simvoldan ibarət olmalıdır"); $("#mFin").focus(); return; }
      if (!data.name) { toast("Ad, soyad daxil edin"); $("#mUName").focus(); return; }
      step2();
    };
  };

  const step2 = () => {
    openModal(`
      ${mHead(isEdit ? "İstifadəçini redaktə et" : "Yeni istifadəçi əlavə et", `<div class="steps"><span class="step-dot">1</span> — <span class="step-dot on">2</span> Rol və icazələr</div>`)}
      <div class="modal-body">
        <div class="row-2">
          ${fld("Aid olduğu qurum", `<select id="mOrg">${orgOptions(data.org)}</select>`, true)}
          ${fld("Rolu", `<select id="mRole">${Object.keys(ROLE_COLOR).map(r => `<option ${r === data.role ? "selected" : ""}>${r}</option>`).join("")}</select>`, true)}
        </div>
        <div class="row-2">
          ${fld("Elektron poçt ünvanı", inp("mUEmail", "lorem@loremipsum.com", data.email))}
          ${fld("Əlaqə nömrəsi", inp("mUPhone", "+994 50 000 00 00", data.phone))}
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" id="mBack">Geri</button>
        <button class="btn btn-primary" id="mSave">${isEdit ? "Yadda saxla" : "Əlavə et"}</button>
      </div>`);
    $("#mBack").onclick = step1;
    $("#mSave").onclick = () => {
      data.org = $("#mOrg").value;
      data.role = $("#mRole").value;
      data.email = $("#mUEmail").value;
      data.phone = $("#mUPhone").value;
      if (isEdit) { Object.assign(user, data); toast("Dəyişikliklər yadda saxlanıldı"); }
      else { S.users.unshift({ id: uid(), ...data }); toast("İstifadəçi əlavə edildi"); }
      save(); closeModal(); render();
    };
  };

  step1();
}

/* ---------- Təsnifat / alt təsnifat ---------- */
function subcatModal(sub, presetCat) {
  const isEdit = !!sub;
  sub = sub || {};
  openModal(`
    ${mHead(isEdit ? "Alt təsnifatı redaktə et" : "Yeni təsnifat əlavə et")}
    <div class="modal-body">
      ${fld("Fəaliyyət", `<select id="mCat">${S.cats.map(c => `<option ${(sub.cat || presetCat) === c.name ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>`, true)}
      ${fld("Qurumun adı", `<select id="mOrg">${orgOptions(sub.org)}</select>`, true)}
      ${fld("Alt təsnifat", `<textarea id="mName" placeholder="Piyada keçidi nişanının silinməsi">${esc(sub.name || "")}</textarea>`, true)}
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSave">${isEdit ? "Yadda saxla" : "Əlavə et"}</button>
    </div>`);
  $("#mSave").onclick = () => {
    const name = $("#mName").value.trim();
    if (!name) { toast("Alt təsnifatı daxil edin"); return; }
    const cat = $("#mCat").value, org = $("#mOrg").value;
    if (isEdit) { Object.assign(sub, { name, cat, org }); toast("Dəyişikliklər yadda saxlanıldı"); }
    else {
      S.subcats.unshift({ id: uid(), cat, org, name, count: 0, date: today() });
      const c = S.cats.find(x => x.name === cat);
      if (c) c.date = today();
      toast("Alt təsnifat əlavə edildi");
    }
    save(); closeModal(); render();
  };
}

function catEditModal(cat) {
  openModal(`
    ${mHead("Fəaliyyəti redaktə et")}
    <div class="modal-body">${fld("Fəaliyyət adı", inp("mName", "", cat.name), true)}</div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSave">Yadda saxla</button>
    </div>`);
  $("#mSave").onclick = () => {
    const nv = $("#mName").value.trim();
    if (!nv) return;
    S.subcats.forEach(t => { if (t.cat === cat.name) t.cat = nv; });
    cat.name = nv; cat.date = today();
    save(); closeModal(); render(); toast("Dəyişikliklər yadda saxlanıldı");
  };
}

/* ---------- Hazır qeyd: add + variantlara baxış ---------- */
function noteAddModal() {
  openModal(`
    ${mHead("Yeni qeyd mətni əlavə et")}
    <div class="modal-body">
      ${fld("Alt menyunu seçin", `<select id="mGroup">${S.noteGroups.map(g => `<option value="${g.id}">${esc(g.title)}</option>`).join("")}</select>`, true)}
      <div class="row-2">
        ${fld("Mövcud başlıq seçin", `<select id="mItem"></select>`)}
        ${fld("və ya yeni başlıq yazın", inp("mNewTitle", "Yeni başlıq"))}
      </div>
      ${fld("Variant adı", inp("mVarName", "Standart bildiriş"), true)}
      ${fld("Mətn", `<textarea id="mText" placeholder="Piyada keçidi nişanının silinməsi"></textarea>`, true)}
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSave">Əlavə et</button>
    </div>`);
  const fillItems = () => {
    const g = S.noteGroups.find(x => x.id === $("#mGroup").value);
    $("#mItem").innerHTML = `<option value="">— Seçin —</option>` + g.items.map(it => `<option value="${it.id}">${esc(it.title)}</option>`).join("");
  };
  fillItems();
  $("#mGroup").onchange = fillItems;
  $("#mSave").onclick = () => {
    const g = S.noteGroups.find(x => x.id === $("#mGroup").value);
    const varName = $("#mVarName").value.trim() || "Yeni variant";
    const text = $("#mText").value.trim();
    if (!text) { toast("Mətni daxil edin"); return; }
    let item = g.items.find(it => it.id === $("#mItem").value);
    const newTitle = $("#mNewTitle").value.trim();
    if (!item && newTitle) { item = { id: uid(), title: newTitle, desc: text.slice(0, 70) + "…", variants: [] }; g.items.push(item); }
    if (!item) { toast("Başlıq seçin və ya yazın"); return; }
    item.variants.push({ id: uid(), name: varName, text });
    save(); closeModal(); render(); toast("Qeyd mətni əlavə edildi");
  };
}

function variantsModal(gid, itemId) {
  const g = S.noteGroups.find(x => x.id === gid);
  const item = g?.items.find(x => x.id === itemId);
  if (!item) return;
  let sel = item.variants[0]?.id || null;

  const draw = () => {
    const v = item.variants.find(x => x.id === sel);
    openModal(`
      ${mHead(`Variantlara baxış <span class="cell-sub" style="font-weight:400">· ${esc(item.title)}</span>`)}
      <div class="modal-body">
        <div class="var-pane">
          <div class="var-list">
            ${item.variants.map(x => `
              <div class="var-item ${x.id === sel ? "active" : ""}" data-vid="${x.id}">
                <strong>${esc(x.name)}</strong><span>${esc(x.text)}</span>
              </div>`).join("") || `<div class="empty">Variant yoxdur</div>`}
          </div>
          <div style="display:grid;gap:12px">
            ${fld("Variant adı", inp("vName", "", v ? v.name : ""))}
            <div class="field"><label>Mətn <button class="icon-btn" id="vCopy" style="width:26px;height:26px;vertical-align:middle" title="Kopyala">${I.copy}</button></label>
              <textarea id="vText" style="min-height:170px">${esc(v ? v.text : "")}</textarea>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-foot split-3">
        <button class="btn btn-danger-ghost" id="vDel" ${v ? "" : "disabled"}>Sil</button>
        <button class="btn btn-ghost" id="vNew">${I.plus} Yeni variant</button>
        <button class="btn btn-primary" id="vSave" ${v ? "" : "disabled"}>Yadda saxla</button>
      </div>`, true);

    $$(".var-item", box).forEach(el => el.onclick = () => { sel = el.dataset.vid; draw(); });
    $("#vCopy").onclick = () => { navigator.clipboard?.writeText($("#vText").value); toast("Kopyalandı"); };
    $("#vNew").onclick = () => {
      const nv = { id: uid(), name: "Yeni variant", text: "" };
      item.variants.push(nv); sel = nv.id; save(); draw();
    };
    if (v) {
      $("#vSave").onclick = () => {
        v.name = $("#vName").value.trim() || v.name;
        v.text = $("#vText").value;
        save(); render(); toast("Yadda saxlanıldı"); draw();
      };
      $("#vDel").onclick = () => {
        item.variants = item.variants.filter(x => x.id !== v.id);
        sel = item.variants[0]?.id || null;
        save(); render(); toast("Variant silindi"); draw();
      };
    }
  };
  draw();
}

/* ---------- Məlumatlandırma ---------- */
function infoModal(info) {
  const isEdit = !!info;
  info = info || {};
  openModal(`
    ${mHead(isEdit ? "Məlumatlandırmanı redaktə et" : "Yeni məlumatlandırma")}
    <div class="modal-body">
      ${fld("Mətn başlığı", inp("mTitle", "Yasamal rayonunda planlı su kəsintisi", info.title), true)}
      ${fld("Mətn mövzusu", `<textarea id="mText" placeholder="Hörmətli sakinlər, ...">${esc(info.text || "")}</textarea>`, true)}
      <div class="row-2">
        ${fld("Qurum", `<select id="mOrg">${orgOptions(info.org)}</select>`)}
        ${fld("Ünvan / Rayonlar üzrə", inp("mRegion", "Yasamal rayonu", info.region))}
      </div>
      <div class="row-2">
        ${fld("Başlama tarixi", inp("mFrom", "", info.from, "date"))}
        ${fld("Bitmə tarixi", inp("mTo", "", info.to, "date"))}
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSave">${isEdit ? "Yadda saxla" : "Əlavə et"}</button>
    </div>`);
  $("#mSave").onclick = () => {
    const title = $("#mTitle").value.trim();
    if (!title) { toast("Başlığı daxil edin"); return; }
    const patch = { title, text: $("#mText").value, org: $("#mOrg").value, region: $("#mRegion").value, from: $("#mFrom").value, to: $("#mTo").value };
    if (isEdit) { Object.assign(info, patch); toast("Dəyişikliklər yadda saxlanıldı"); }
    else { S.infos.unshift({ id: uid(), ...patch, date: today(), status: "Təsdiq gözləyən", state: "Aktiv" }); toast("Məlumatlandırma əlavə edildi"); }
    save(); closeModal(); render();
  };
}

function infoViewModal(id) {
  const i = S.infos.find(x => x.id === id);
  if (!i) return;
  const fmt = d => d ? d.split("-").reverse().join(".") : "—";
  openModal(`
    ${mHead(esc(i.title))}
    <div class="modal-body">
      <div class="row-2">
        <div><div class="cell-sub">Qurum</div><div class="cell-strong" style="margin-top:3px">${esc(i.org)}</div></div>
        <div><div class="cell-sub">Tarix aralığı</div><div class="cell-strong" style="margin-top:3px">${fmt(i.from)} — ${fmt(i.to)}</div></div>
      </div>
      <div style="display:flex;gap:8px">
        <span class="badge ${INFO_STATUS_COLOR[i.status]}">${esc(i.status)}</span>
        <span class="badge ${i.state === "Aktiv" ? "green" : "gray"}">${esc(i.state)}</span>
        <span class="badge gray">${esc(i.region || "")}</span>
      </div>
      <div class="field"><label>Mətn</label><p style="font-size:13px;color:var(--text-2);line-height:1.6">${esc(i.text)}</p></div>
    </div>
    <div class="modal-foot split-3">
      <button class="btn btn-ghost" data-close>Bağla</button>
      <button class="btn btn-danger-ghost" id="ivReject">✕ İmtina et</button>
      <button class="btn btn-ghost" id="ivEdit">${I.edit} Redaktə et</button>
      <button class="btn btn-primary" id="ivApprove">${I.check} Təsdiqlə</button>
    </div>`);
  $("#ivReject").onclick = () => { i.status = "Geri qaytarılan"; save(); closeModal(); render(); toast("Geri qaytarıldı"); };
  $("#ivApprove").onclick = () => { i.status = "Təsdiqlənmiş"; save(); closeModal(); render(); toast("Təsdiqləndi"); };
  $("#ivEdit").onclick = () => infoModal(i);
}

/* ---------- Müraciət modalları ---------- */
function appealEditModal(a) {
  openModal(`
    ${mHead("Müraciəti redaktə et")}
    <div class="modal-body">
      ${fld("Mövzu", inp("mTitle", "", a.title), true)}
      ${fld("Ünvan", inp("mAddr", "", a.address))}
      <div class="row-2">
        ${fld("Status", `<select id="mStatus">${Object.keys(APPEAL_STATUS_COLOR).map(s => `<option ${s === a.status ? "selected" : ""}>${s}</option>`).join("")}</select>`)}
        ${fld("Prioritet", `<select id="mPrio">${Object.keys(PRIO_COLOR).map(p => `<option ${p === a.priority ? "selected" : ""}>${p}</option>`).join("")}</select>`)}
      </div>
      <div class="row-2">
        ${fld("Qurum", `<select id="mOrg">${orgOptions(a.org)}</select>`)}
        ${fld("Təsnifat", `<select id="mCat">${S.cats.map(c => `<option ${c.name === a.cat ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>`)}
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSave">Yadda saxla</button>
    </div>`);
  $("#mSave").onclick = () => {
    Object.assign(a, { title: $("#mTitle").value, address: $("#mAddr").value, status: $("#mStatus").value, priority: $("#mPrio").value, org: $("#mOrg").value, cat: $("#mCat").value });
    save(); closeModal(); render(); toast("Dəyişikliklər yadda saxlanıldı");
  };
}

function smallDecisionModal(title, ph, onSend) {
  openModal(`
    ${mHead(title)}
    <div class="modal-body">${fld("Səbəbi qeyd edin", `<textarea id="mText" placeholder="${esc(ph)}"></textarea>`, true)}</div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSend">Göndər</button>
    </div>`);
  $("#mSend").onclick = () => {
    if (!$("#mText").value.trim()) { toast("Mətni daxil edin"); return; }
    onSend($("#mText").value.trim()); closeModal();
  };
}

function notifyModal(a) {
  const opts = S.noteGroups[0].items.map(it => it.title);
  openModal(`
    ${mHead("Bildiriş göndər")}
    <div class="modal-body">
      ${fld("Bildiriş növü", `<select id="mType">${opts.map(o => `<option>${esc(o)}</option>`).join("")}</select>`)}
      ${fld("Mətn", `<textarea id="mText">Hörmətli ${esc(a.citizen)}, müraciətinizlə (№ ${esc(a.no)}) bağlı qərar verildi və icraya təqdim olunub.</textarea>`, true)}
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-close>İmtina et</button>
      <button class="btn btn-primary" id="mSend">${I.send} Göndər</button>
    </div>`);
  $("#mSend").onclick = () => { closeModal(); toast("Bildiriş göndərildi"); };
}

/* ============================================================
   GLOBAL ACTIONS (event delegation)
   ============================================================ */
document.addEventListener("click", e => {
  const closeBtn = e.target.closest("[data-close]");
  if (closeBtn) { closeModal(); return; }

  const goEl = e.target.closest("[data-goto]");
  if (goEl) { e.preventDefault(); go(goEl.dataset.goto || "struktur"); return; }

  const exp = e.target.closest("[data-exp]");
  if (exp) {
    const id = exp.dataset.exp;
    expanded.has(id) ? expanded.delete(id) : expanded.add(id);
    render(); return;
  }

  const tab = e.target.closest("[data-tab]");
  if (tab) { activeTab = tab.dataset.tab; render(); return; }

  const md = e.target.closest("[data-modal]");
  if (md) {
    const k = md.dataset.modal;
    if (k === "org-add") orgModal(null);
    else if (k === "user-add") userModal(null);
    else if (k === "subcat-add") subcatModal(null, md.dataset.cat);
    else if (k === "note-add") noteAddModal();
    else if (k === "info-add") infoModal(null);
    else if (k === "notify") { const a = S.appeals.find(x => x.id === md.dataset.id); a && notifyModal(a); }
    else if (k === "unclear") {
      const a = S.appeals.find(x => x.id === md.dataset.id);
      a && smallDecisionModal("Aydın olmayan müraciət", "Müraciətin hansı hissəsi aydın deyil?", () => { a.status = "Geri qaytarılan"; save(); render(); toast("Vətəndaşa göndərildi"); });
    }
    return;
  }

  const act = e.target.closest("[data-act]");
  if (!act) return;
  const { act: a, entity, id } = act.dataset;

  if (a === "view-cat") { go("tesnifat-detail", id); return; }
  if (a === "view-appeal") { go("muraciet-detail", id); return; }
  if (a === "view-info") { infoViewModal(id); return; }
  if (a === "view-note") { variantsModal(act.dataset.gid, id); return; }
  if (a === "approve-appeal") {
    const ap = S.appeals.find(x => x.id === id);
    if (ap) { ap.status = "Bitib"; ap.state = "İcra olundu"; save(); render(); toast("Müraciət təsdiqləndi"); }
    return;
  }
  if (a === "save-appeal-meta") {
    const ap = S.appeals.find(x => x.id === id);
    if (ap) {
      ap.org = $("#dOrg").value; ap.cat = $("#dCat").value;
      const selP = $("#prioChips .prio-chip[class*='sel-']");
      if (selP) ap.priority = selP.dataset.prio;
      save(); toast("Yönləndirmə yadda saxlanıldı");
    }
    return;
  }

  if (a === "edit") {
    if (entity === "org") orgModal(S.orgs.find(x => x.id === id));
    else if (entity === "branch") {
      let br; S.orgs.forEach(o => o.branches.forEach(b => { if (b.id === id) br = b; }));
      if (br) {
        openModal(`${mHead("Struktur bölməni redaktə et")}<div class="modal-body">${fld("Adı", inp("mName", "", br.name), true)}</div>
          <div class="modal-foot"><button class="btn btn-ghost" data-close>İmtina et</button><button class="btn btn-primary" id="mSave">Yadda saxla</button></div>`);
        $("#mSave").onclick = () => { br.name = $("#mName").value.trim() || br.name; save(); closeModal(); render(); toast("Yadda saxlanıldı"); };
      }
    }
    else if (entity === "sub") {
      let su; S.orgs.forEach(o => o.branches.forEach(b => b.subs.forEach(s => { if (s.id === id) su = s; })));
      if (su) {
        openModal(`${mHead("Alt qurumu redaktə et")}<div class="modal-body">${fld("Adı", inp("mName", "", su.name), true)}</div>
          <div class="modal-foot"><button class="btn btn-ghost" data-close>İmtina et</button><button class="btn btn-primary" id="mSave">Yadda saxla</button></div>`);
        $("#mSave").onclick = () => { su.name = $("#mName").value.trim() || su.name; save(); closeModal(); render(); toast("Yadda saxlanıldı"); };
      }
    }
    else if (entity === "user") userModal(S.users.find(x => x.id === id));
    else if (entity === "cat") catEditModal(S.cats.find(x => x.id === id));
    else if (entity === "subcat") subcatModal(S.subcats.find(x => x.id === id));
    else if (entity === "info") infoModal(S.infos.find(x => x.id === id));
    else if (entity === "appeal") appealEditModal(S.appeals.find(x => x.id === id));
    return;
  }

  if (a === "del") {
    if (entity === "org") { const o = S.orgs.find(x => x.id === id); confirmDel(`"${o.name}" qurumu silinəcək.`, () => S.orgs = S.orgs.filter(x => x.id !== id)); }
    else if (entity === "branch") confirmDel("Struktur bölmə silinəcək.", () => S.orgs.forEach(o => o.branches = o.branches.filter(b => b.id !== id)));
    else if (entity === "sub") confirmDel("Alt qurum silinəcək.", () => S.orgs.forEach(o => o.branches.forEach(b => b.subs = b.subs.filter(s => s.id !== id))));
    else if (entity === "user") { const u = S.users.find(x => x.id === id); confirmDel(`"${u.name}" istifadəçisi silinəcək.`, () => S.users = S.users.filter(x => x.id !== id)); }
    else if (entity === "cat") { const c = S.cats.find(x => x.id === id); confirmDel(`"${c.name}" fəaliyyəti və bütün alt təsnifatları silinəcək.`, () => { S.subcats = S.subcats.filter(t => t.cat !== c.name); S.cats = S.cats.filter(x => x.id !== id); }); }
    else if (entity === "subcat") { const t = S.subcats.find(x => x.id === id); confirmDel(`"${t.name}" alt təsnifatı silinəcək.`, () => S.subcats = S.subcats.filter(x => x.id !== id)); }
    else if (entity === "info") confirmDel("Məlumatlandırma silinəcək.", () => S.infos = S.infos.filter(x => x.id !== id));
    else if (entity === "appeal") { const ap = S.appeals.find(x => x.id === id); confirmDel(`№ ${ap.no} müraciəti silinəcək.`, () => S.appeals = S.appeals.filter(x => x.id !== id)); }
    return;
  }
});

/* ---------------- ROUTER / RENDER ---------------- */
const PAGES = {
  "struktur": pStruktur,
  "istifadeciler": pUsers,
  "tesnifat": pTesnifat,
  "tesnifat-detail": pTesnifatDetail,
  "hazir-qeyd": pNotes,
  "melumatlandirma": pInfos,
  "muracietler": () => pAppeals(false),
  "butun-muracietler": () => pAppeals(true),
  "muraciet-detail": pAppealDetail,
  "bize-yazanlar": () => pPlaceholder("Bizə yazanlar"),
  "hesabatliq": () => pPlaceholder("Hesabatlıq"),
  "keyfiyyet": () => pPlaceholder("Keyfiyyətə nəzarət")
};
const NAV_MAP = { "tesnifat-detail": "tesnifat", "muraciet-detail": "muracietler" };

function render() {
  (PAGES[page] || pStruktur)();
  bindPageEvents();
}

function bindPageEvents() {
  $("#filterBtn")?.addEventListener("click", () => {
    const p = $("#filterPanel");
    if (p) { p.classList.toggle("open"); $("#filterBtn").classList.toggle("on", p.classList.contains("open")); }
  });
  $("#searchInput")?.addEventListener("input", e => {
    searchTerm = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp2 = $("#searchInput");
    if (inp2) { inp2.focus(); try { inp2.setSelectionRange(pos, pos); } catch (err) {} }
  });
  $("#fStatus")?.addEventListener("change", e => {
    const v = e.target.value;
    // sadə status filtri
    $$("tbody tr").forEach(tr => {
      if (v === "Hamısı") { tr.style.display = ""; return; }
      const b = tr.querySelector(".badge");
      tr.style.display = (b && b.textContent.trim() === v) || tr.classList.contains("lvl2") ? "" : "none";
    });
  });
}

function go(p, arg = null) {
  page = p; pageArg = arg;
  searchTerm = "";
  activeTab = "Hamısı";
  const navKey = NAV_MAP[p] || p;
  $$(".nav-item").forEach(x => x.classList.toggle("active", x.dataset.page === navKey));
  render();
  document.title = ($(".nav-item.active")?.textContent.trim() || "asan müraciət") + " — asan müraciət";
  if (window.innerWidth < 960) { $("#sidebar").classList.remove("open"); document.body.classList.remove("nav-open"); }
  window.scrollTo(0, 0);
}

/* ---------------- SHELL EVENTS ---------------- */
$$(".nav-item").forEach(x => x.addEventListener("click", e => { e.preventDefault(); go(x.dataset.page); }));
$("#sidebarToggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
  document.body.classList.toggle("nav-open", $("#sidebar").classList.contains("open"));
});
$("#sidebarBackdrop").addEventListener("click", () => { $("#sidebar").classList.remove("open"); document.body.classList.remove("nav-open"); });

/* dark mode */
const THEME_KEY = "asan-muraciet-theme";
if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
});

expanded.add("o1");
expanded.add("b1");
go("struktur");
