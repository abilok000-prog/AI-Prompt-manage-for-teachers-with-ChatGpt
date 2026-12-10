"use strict";
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function toast(m) {
  const t = $("toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.remove("show"), 2200);
}
const today = () => {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
};
const lsGet = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch (e) {
    return null;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};

/* ================= THEME ================= */
(function () {
  const saved = lsGet("aiteacher.theme");
  if (saved) document.documentElement.dataset.theme = saved;
  $("themeBtn").onclick = () => {
    const cur =
      document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    lsSet("aiteacher.theme", next);
    toast(next === "dark" ? "Қараңғы режим" : "Жарық режим");
  };
})();

/* ================= LESSON CATALOG ================= */
const L = (id, subj, title, sum, quiz) => ({ id, subj, title, sum, quiz });
const LESSONS = [
  L(
    "inf1",
    "Информатика",
    "Алгоритм және оның түрлері",
    "Алгоритм — мақсатқа жетуге арналған әрекеттердің реттелген тізбегі. Сызықтық, тармақталған және циклдік түрлері бар.",
    [
      [
        "Алгоритм дегеніміз не?",
        [
          "Компьютер бөлігі",
          "Мақсатқа жетуге арналған әрекеттердің реттелген тізбегі",
          "Бағдарламалау тілі",
          "Деректер қоры",
        ],
        1,
        "Алгоритм — нәтижеге жеткізетін нақты қадамдар тізбегі.",
      ],
      [
        "Әрекеттер бірінен соң бірі орындалатын алгоритм:",
        ["Циклдік", "Тармақталған", "Сызықтық", "Рекурсивті"],
        2,
        "Сызықтық алгоритмде әр қадам ретімен бір рет орындалады.",
      ],
      [
        "Шартқа байланысты әр түрлі жолмен орындалатын алгоритм:",
        ["Тармақталған", "Сызықтық", "Циклдік", "Кездейсоқ"],
        0,
        "Тармақталған алгоритм «егер… онда…» шартына сүйенеді.",
      ],
      [
        "Қай мысал циклдік алгоритмге жатады?",
        [
          "Есікті ашу",
          "Жаттығуды 10 рет қайталау",
          "Жаңбыр жауса, қолшатыр алу",
          "Шай қайнату",
        ],
        1,
        "Цикл — бір әрекетті бірнеше рет қайталау.",
      ],
      [
        "Блок-схемада шарт қандай фигурамен белгіленеді?",
        ["Тіктөртбұрыш", "Сопақша", "Ромб", "Параллелограмм"],
        2,
        "Ромб — шарт тексеру блогы.",
      ],
    ],
  ),
  L(
    "inf2",
    "Информатика",
    "Ақпарат және оның өлшем бірліктері",
    "Ақпараттың ең кіші бірлігі — бит. 8 бит = 1 байт, 1024 байт = 1 Кбайт.",
  ),
  L(
    "inf3",
    "Информатика",
    "Компьютердің құрылғылары",
    "Енгізу, шығару, сақтау және өңдеу құрылғылары. Процессор — компьютердің «миы».",
  ),
  L(
    "inf4",
    "Информатика",
    "Интернеттегі қауіпсіздік",
    "Күшті құпиясөз, екі факторлы растау және фишингтен сақтану ережелері.",
  ),
  L(
    "mat1",
    "Математика",
    "Бөлшектерді қосу және азайту",
    "Бөлшектерді қосу үшін ортақ бөлімге келтіріп, алымдарын қосамыз.",
    [
      [
        "1/2 + 1/4 = ?",
        ["2/6", "3/4", "1/6", "2/4"],
        1,
        "Ортақ бөлім 4: 2/4 + 1/4 = 3/4.",
      ],
      ["9-дың 2/3 бөлігі неге тең?", ["3", "6", "4", "7"], 1, "9 : 3 × 2 = 6."],
      [
        "6/8 бөлшегін қысқартыңыз:",
        ["3/4", "2/3", "1/2", "4/6"],
        0,
        "Алымы мен бөлімін 2-ге бөлеміз: 3/4.",
      ],
      [
        "1 − 2/7 = ?",
        ["1/7", "5/7", "2/7", "6/7"],
        1,
        "1 = 7/7, сондықтан 7/7 − 2/7 = 5/7.",
      ],
      [
        "3/5 бөлшегі қай ондық бөлшекке тең?",
        ["0,35", "0,6", "0,53", "0,3"],
        1,
        "3 : 5 = 0,6.",
      ],
    ],
  ),
  L(
    "mat2",
    "Математика",
    "Пайыздар",
    "Пайыз — санның жүзден бір бөлігі. 25% = 1/4.",
  ),
  L(
    "mat3",
    "Математика",
    "Теңдеулер шешу",
    "Белгісізді табу үшін теңдеудің екі жағына бірдей амал қолданамыз.",
  ),
  L(
    "mat4",
    "Математика",
    "Периметр және аудан",
    "Тіктөртбұрыштың ауданы S = a·b, периметрі P = 2(a+b).",
  ),
  L(
    "phy1",
    "Физика",
    "Ньютон заңдары",
    "Инерция заңы, F = m·a және әсер мен қарсы әсер заңы.",
    [
      [
        "Ньютонның бірінші заңы қалай аталады?",
        [
          "Инерция заңы",
          "Бүкіләлемдік тартылыс заңы",
          "Архимед заңы",
          "Ом заңы",
        ],
        0,
        "Сыртқы күш әсер етпесе, дене тыныштықта не бірқалыпты қозғалыста болады.",
      ],
      [
        "Ньютонның екінші заңының формуласы:",
        ["F = m·a", "P = m·g", "E = m·c²", "U = I·R"],
        0,
        "Күш масса мен үдеудің көбейтіндісіне тең.",
      ],
      [
        "Күштің өлшем бірлігі:",
        ["Джоуль", "Ньютон", "Ватт", "Паскаль"],
        1,
        "Күш ньютонмен (Н) өлшенеді.",
      ],
      [
        "Массасы 2 кг денеге 10 Н күш әсер етсе, үдеуі қандай?",
        ["20 м/с²", "5 м/с²", "12 м/с²", "0,2 м/с²"],
        1,
        "a = F / m = 10 / 2 = 5 м/с².",
      ],
      [
        "«Әсер қарсы әсерге тең» — қай заң?",
        ["Бірінші", "Екінші", "Үшінші", "Төртінші"],
        2,
        "Ньютонның үшінші заңы.",
      ],
    ],
  ),
  L(
    "phy2",
    "Физика",
    "Жылдамдық және қозғалыс",
    "Жылдамдық v = s / t. Бірқалыпты және бірқалыпсыз қозғалыс.",
  ),
  L(
    "phy3",
    "Физика",
    "Электр тогы",
    "Ток күші, кернеу және кедергі. Ом заңы: I = U / R.",
  ),
  L(
    "phy4",
    "Физика",
    "Жарық құбылыстары",
    "Жарықтың шағылуы, сынуы және түрлі түске жіктелуі.",
  ),
  L(
    "bio1",
    "Биология",
    "Жасуша құрылысы",
    "Жасуша — тірі ағзаның ең кіші бірлігі. Ядро, мембрана, митохондрия.",
    [
      [
        "Тірі ағзаның ең кіші құрылымдық бірлігі:",
        ["Мүше", "Жасуша", "Ұлпа", "Атом"],
        1,
        "Барлық тірі ағзалар жасушалардан тұрады.",
      ],
      [
        "Тұқым қуалау ақпараты (ДНҚ) қай жерде сақталады?",
        ["Ядрода", "Мембранада", "Вакуольде", "Цитоплазмада"],
        0,
        "ДНҚ негізінен ядрода орналасқан.",
      ],
      [
        "Жасушаның «энергия станциясы»:",
        ["Рибосома", "Митохондрия", "Лизосома", "Гольджи аппараты"],
        1,
        "Митохондрия энергия (АТФ) түзеді.",
      ],
      [
        "Өсімдік жасушасында бар, жануар жасушасында жоқ:",
        ["Ядро", "Мембрана", "Хлоропласт", "Цитоплазма"],
        2,
        "Хлоропласт фотосинтез жүргізеді.",
      ],
      [
        "Жасушаны сыртынан қоршап, заттарды өткізетін бөлік:",
        ["Мембрана", "Ядро", "Вакуоль", "Рибосома"],
        0,
        "Жасуша мембранасы заттардың кіріп-шығуын реттейді.",
      ],
    ],
  ),
  L(
    "bio2",
    "Биология",
    "Фотосинтез",
    "Өсімдік жарық энергиясын пайдаланып, көмірқышқыл газы мен судан органикалық зат түзеді.",
  ),
  L(
    "bio3",
    "Биология",
    "Адамның қан айналым жүйесі",
    "Жүрек, артерия, вена, капилляр. Қанның үлкен және кіші айналым шеңбері.",
  ),
  L(
    "bio4",
    "Биология",
    "Экожүйе және қоректік тізбек",
    "Өндіруші, тұтынушы және ыдыратушы ағзалар арасындағы байланыс.",
  ),
  L(
    "kaz1",
    "Қазақ тілі",
    "Етістіктің шақтары",
    "Етістік өткен, осы және келер шақ болып бөлінеді.",
    [
      [
        "Етістіктің неше шағы бар?",
        ["2", "3", "4", "5"],
        1,
        "Өткен, осы, келер — үш шақ.",
      ],
      [
        "«Біз кеше футбол ойнадық» — қай шақ?",
        ["Осы шақ", "Келер шақ", "Өткен шақ", "Шақ жоқ"],
        2,
        "«Кеше», «-дық» жұрнағы өткен шақты білдіреді.",
      ],
      [
        "«Ол ертең келеді» — қай шақ?",
        ["Өткен шақ", "Келер шақ", "Нақ осы шақ", "Бұйрық рай"],
        1,
        "«Ертең» болашақты, яғни келер шақты көрсетеді.",
      ],
      [
        "«Мен қазір кітап оқып отырмын» — қай шақ?",
        ["Нақ осы шақ", "Өткен шақ", "Келер шақ", "Шартты рай"],
        0,
        "Сөйлеп тұрған сәтте болып жатқан іс — нақ осы шақ.",
      ],
      [
        "Етістік нені білдіреді?",
        ["Заттың атын", "Заттың сынын", "Қимыл-әрекетті", "Санды"],
        2,
        "Етістік қимылды, іс-әрекетті білдіреді.",
      ],
    ],
  ),
  L(
    "kaz2",
    "Қазақ тілі",
    "Зат есім",
    "Заттың атын білдіретін сөз табы. Жалқы және жалпы есімдер.",
  ),
  L(
    "kaz3",
    "Қазақ тілі",
    "Сын есім",
    "Заттың сынын, түсін, көлемін білдіреді. Шырай түрлері.",
  ),
  L(
    "kaz4",
    "Қазақ тілі",
    "Сөйлем мүшелері",
    "Бастауыш, баяндауыш, толықтауыш, анықтауыш, пысықтауыш.",
  ),
  L(
    "his1",
    "Қазақстан тарихы",
    "Алтын Орда",
    "XIII ғасырда Жошы ұлысы негізінде құрылған мемлекет. Астанасы — Сарай-Бату.",
    [
      [
        "Алтын Орданың негізін қалаған:",
        ["Шыңғыс хан", "Бату хан", "Әбілқайыр хан", "Керей хан"],
        1,
        "Мемлекетті Жошының ұлы Бату хан құрды.",
      ],
      [
        "Алтын Орда қай ұлыс негізінде құрылды?",
        ["Шағатай ұлысы", "Жошы ұлысы", "Үгедей ұлысы", "Төле ұлысы"],
        1,
        "Жошы ұлысының батыс бөлігі негізінде құрылды.",
      ],
      [
        "Алтын Орданың астанасы:",
        ["Түркістан", "Сарай-Бату", "Отырар", "Сығанақ"],
        1,
        "Еділ бойындағы Сарай-Бату қаласы.",
      ],
      [
        "Өзбек хан тұсында мемлекеттік дін болып жарияланды:",
        ["Христиан", "Буддизм", "Ислам", "Тәңіршілдік"],
        2,
        "XIV ғасырда Өзбек хан исламды мемлекеттік дін етті.",
      ],
      [
        "Алтын Орда шамамен қай жылы құрылды?",
        ["1243", "1465", "1218", "1520"],
        0,
        "Көп дерекке сәйкес 1243 жыл.",
      ],
    ],
  ),
  L(
    "his2",
    "Қазақстан тарихы",
    "Қазақ хандығының құрылуы",
    "1465 жылы Керей мен Жәнібек хандар негізін қалады.",
  ),
  L(
    "his3",
    "Қазақстан тарихы",
    "Ұлы Жібек жолы",
    "Шығыс пен Батысты байланыстырған сауда жолы. Отырар, Тараз, Түркістан қалалары.",
  ),
  L(
    "his4",
    "Қазақстан тарихы",
    "Тәуелсіз Қазақстан",
    "1991 жылы 16 желтоқсанда тәуелсіздік жарияланды.",
  ),
];
const SUBJECTS = [...new Set(LESSONS.map((l) => l.subj))];
const lessonById = (id) => LESSONS.find((l) => l.id === id);

/* ================= PROGRESS STORE ================= */
const DEF = {
  name: "",
  points: 0,
  goal: 30,
  done: {},
  days: {},
  results: [],
  mistakes: [],
};
let P = structuredClone(DEF),
  saveP = () => {},
  dbRef = null,
  writing = Promise.resolve(),
  saveTimer = null;
function normalize(o) {
  const p = { ...structuredClone(DEF), ...(o || {}) };
  for (const k of ["done", "days"])
    if (typeof p[k] !== "object" || !p[k] || Array.isArray(p[k])) p[k] = {};
  for (const k of ["results", "mistakes"]) if (!Array.isArray(p[k])) p[k] = [];
  p.points = Math.max(0, +p.points || 0);
  p.goal = [20, 30, 50, 80].includes(+p.goal) ? +p.goal : 30;
  return p;
}
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const snap = JSON.parse(JSON.stringify(P));
    if (dbRef) {
      writing = writing
        .then(() => dbRef.set(snap))
        .catch((e) => {
          toast(
            e && e.code === "quota_exceeded"
              ? "Сақтау орны толды"
              : "Прогресс сақталмады, кейін қайталанады",
          );
        });
    } else lsSet("aiteacher.progress", snap);
  }, 600);
}
function addPoints(n, why) {
  if (n <= 0) return;
  const d = today(),
    before = P.days[d] || 0;
  P.points += n;
  P.days[d] = before + n;
  if (before < P.goal && P.days[d] >= P.goal)
    setTimeout(() => toast("🎯 Бүгінгі мақсат орындалды!"), 900);
  persist();
  renderPts();
  if (why) toast(`+${n} ұпай · ${why}`);
}
function streak() {
  let s = 0;
  const d = new Date();
  if (!P.days[today()]) d.setDate(d.getDate() - 1);
  for (;;) {
    const k =
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0");
    if (P.days[k]) {
      s++;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return s;
}
const LEVEL_STEP = 100;
const level = () => Math.floor(P.points / LEVEL_STEP) + 1;
const levelLabel = () => {
  const l = level();
  return l <= 2 ? "базалық" : l <= 5 ? "орта" : "жоғары";
};

async function initProgress() {
  let db = null,
    uid = null;
  try {
    if (window.claude && claude.use) {
      db = await claude.use("db");
      const u = await claude.use("user");
      uid = u ? await u.id() : null;
    }
  } catch (e) {}
  if (db && uid) {
    try {
      dbRef = db.doc("data/users/" + uid + "/app/progress");
      const snap = await dbRef.get();
      P = normalize(snap.exists ? snap.data() : null);
      $("cabSaved").textContent =
        "Прогресс тіркелгіңізде сақталады, тек сізге көрінеді.";
    } catch (e) {
      dbRef = null;
      P = normalize(lsGet("aiteacher.progress"));
      $("cabSaved").textContent = "Прогресс осы браузерде сақталады.";
    }
  } else {
    P = normalize(lsGet("aiteacher.progress"));
    $("cabSaved").textContent = "Прогресс осы браузерде сақталады.";
  }
  renderAll();
  return { db, uid };
}

/* ================= ROUTER ================= */
const VIEWS = ["home", "learn", "quiz", "ai", "cabinet", "teacher"];
function route() {
  let v = (location.hash || "#home").slice(1);
  if (!VIEWS.includes(v)) v = "home";
  if (v === "quiz" && !Q.active) {
    v = "learn";
    history.replaceState(null, "", "#learn");
  }
  document.querySelectorAll(".view").forEach((s) => {
    const on = s.dataset.view === v;
    if (on && s.hidden) {
      s.hidden = false;
      s.classList.remove("enter");
      void s.offsetWidth;
      s.classList.add("enter");
    } else if (!on) s.hidden = true;
  });
  document
    .querySelectorAll(".tab")
    .forEach((a) =>
      a.setAttribute(
        "aria-current",
        a.getAttribute("href") === "#" + (v === "quiz" ? "learn" : v)
          ? "page"
          : "false",
      ),
    );
  if (v === "cabinet") renderCabinet();
  if (v === "learn") renderLessons();
  if (v === "ai")
    setTimeout(() => $("aiIn").focus({ preventScroll: true }), 50);
  window.scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("hashchange", route);
function go(v) {
  if (location.hash === "#" + v) route();
  else location.hash = v;
}

/* ================= RENDER: header & home ================= */
function renderPts() {
  $("hdrPts").textContent = P.points;
  const d = P.days[today()] || 0,
    pct = Math.min(100, (d / P.goal) * 100);
  $("goalText").textContent =
    `${d} / ${P.goal} ұпай · ${d >= P.goal ? "мақсат орындалды ✓" : "тағы " + (P.goal - d) + " ұпай қалды"}`;
  $("goalBar").style.width = pct + "%";
}
function renderAll() {
  renderPts();
  renderLessons();
  if (!$("v-cabinet").hidden) renderCabinet();
}

/* ================= LEARN ================= */
let learnSubj = "";
function buildLearnChips() {
  const box = $("learnSubj");
  box.innerHTML = "";
  ["", ...SUBJECTS].forEach((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = s || "Барлығы";
    b.setAttribute("aria-pressed", s === learnSubj);
    b.onclick = () => {
      learnSubj = s;
      [...box.children].forEach((c) => c.setAttribute("aria-pressed", c === b));
      renderLessons();
    };
    box.appendChild(b);
  });
}
function renderLessons() {
  const q = $("q").value.trim().toLowerCase();
  const list = LESSONS.filter(
    (l) =>
      (!learnSubj || l.subj === learnSubj) &&
      (!q || (l.title + " " + l.sum + " " + l.subj).toLowerCase().includes(q)),
  );
  const doneN = LESSONS.filter((l) => P.done[l.id]).length;
  $("learnCount").textContent = `${doneN} / ${LESSONS.length} оқылды`;
  $("lessons").innerHTML = list.length
    ? list
        .map((l) => {
          const d = !!P.done[l.id];
          return `<article class="card hover lesson">
    <div class="top"><span class="tag">${esc(l.subj)}</span>${d ? '<span class="tag done">✓ Оқылды</span>' : ""}</div>
    <h3>${esc(l.title)}</h3><p>${esc(l.sum)}</p>
    <div class="acts">
      <button class="btn sm ${d ? "line" : ""}" data-act="done" data-id="${l.id}" type="button">${d ? "Оқылды ✓" : "Оқыдым · +10"}</button>
      <button class="btn sm line" data-act="quiz" data-id="${l.id}" type="button">${l.quiz ? "Тест" : "AI тест"}</button>
      <button class="btn sm ghost" data-act="explain" data-id="${l.id}" type="button">AI түсіндірсін</button>
    </div></article>`;
        })
        .join("")
    : `<div class="empty card" style="grid-column:1/-1">«${esc($("q").value)}» бойынша ештеңе табылмады. Басқа сөзбен іздеп көріңіз немесе сүзгіні «Барлығы» етіңіз.</div>`;
}
$("q").addEventListener("input", renderLessons);
$("lessons").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const l = lessonById(b.dataset.id);
  if (!l) return;
  if (b.dataset.act === "done") {
    if (P.done[l.id]) {
      toast("Бұл сабақ бұрын белгіленген");
      return;
    }
    P.done[l.id] = today();
    addPoints(10, "сабақ оқылды");
    renderLessons();
  } else if (b.dataset.act === "quiz") {
    l.quiz
      ? startQuiz(
          l,
          l.quiz.map((q) => ({ q: q[0], opts: q[1], a: q[2], expl: q[3] })),
          false,
        )
      : aiQuiz(l, b);
  } else if (b.dataset.act === "explain") {
    askAIPreset(
      `«${l.title}» (${l.subj}) тақырыбын ${levelLabel()} деңгейдегі оқушыға қарапайым тілмен түсіндір. Негізгі ұғымдар, 2 өмірлік мысал және соңында 3 өзін-өзі тексеру сұрағы болсын.`,
    );
  }
});

/* ================= QUIZ ENGINE ================= */
const Q = {
  active: false,
  lesson: null,
  items: [],
  i: 0,
  score: 0,
  answered: false,
  ai: false,
  wrong: [],
};
function startQuiz(lesson, items, ai) {
  Object.assign(Q, {
    active: true,
    lesson,
    items,
    i: 0,
    score: 0,
    answered: false,
    ai,
    wrong: [],
  });
  go("quiz");
  renderQ();
}
function renderQ() {
  const it = Q.items[Q.i],
    n = Q.items.length;
  $("quizBox").innerHTML = `
   <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
     <div><span class="tag">${esc(Q.lesson.subj)}</span> <span class="meta">${Q.ai ? "AI құрастырған тест" : "Тест"}</span></div>
     <button class="btn sm ghost" id="qQuit" type="button">Шығу</button></div>
   <h2 style="margin-top:12px">${esc(Q.lesson.title)}</h2>
   <div style="display:flex;justify-content:space-between;margin:18px 0 8px" class="meta"><span>Сұрақ ${Q.i + 1} / ${n}</span><span>Дұрыс: ${Q.score}</span></div>
   <div class="prog"><i style="width:${(Q.i / n) * 100}%"></i></div>
   <p class="qtext">${esc(it.q)}</p>
   <div id="opts">${it.opts.map((o, j) => `<button class="opt" data-j="${j}" type="button"><b>${"ABCD"[j]}</b><span>${esc(o)}</span></button>`).join("")}</div>
   <div id="qAfter"></div>`;
  $("qQuit").onclick = () => {
    Q.active = false;
    go("learn");
  };
  $("opts").onclick = (e) => {
    const b = e.target.closest(".opt");
    if (!b || Q.answered) return;
    answer(+b.dataset.j);
  };
}
function answer(j) {
  Q.answered = true;
  const it = Q.items[Q.i],
    ok = j === it.a,
    btns = [...document.querySelectorAll("#opts .opt")];
  btns.forEach((b) => (b.disabled = true));
  btns[it.a].classList.add("ok");
  if (!ok) btns[j].classList.add("bad");
  if (ok) Q.score++;
  else
    Q.wrong.push({
      q: it.q,
      your: it.opts[j],
      right: it.opts[it.a],
      expl: it.expl || "",
      title: Q.lesson.title,
      subj: Q.lesson.subj,
      d: today(),
    });
  const last = Q.i === Q.items.length - 1;
  $("qAfter").innerHTML =
    `<div class="expl ${ok ? "" : "bad"}"><b>${ok ? "Дұрыс!" : "Қате."}</b> ${esc(it.expl || "")}${ok ? "" : ` Дұрыс жауап: <b>${esc(it.opts[it.a])}</b>.`}</div>
    <button class="btn" id="qNext" type="button">${last ? "Нәтижені көру" : "Келесі сұрақ →"}</button>`;
  const nx = $("qNext");
  nx.focus({ preventScroll: true });
  nx.onclick = () => {
    nx.disabled = true;
    if (last) finishQuiz();
    else {
      Q.i++;
      Q.answered = false;
      renderQ();
    }
  };
}
function finishQuiz() {
  if (!Q.active) return;
  Q.active = false;
  const n = Q.items.length,
    pct = Math.round((Q.score / n) * 100);
  let pts = Q.score * 5 + (pct >= 80 ? 10 : 0);
  P.results.unshift({
    d: today(),
    id: Q.lesson.id,
    title: Q.lesson.title,
    subj: Q.lesson.subj,
    score: Q.score,
    total: n,
    ai: Q.ai,
  });
  P.results = P.results.slice(0, 60);
  P.mistakes = [...Q.wrong, ...P.mistakes].slice(0, 80);
  addPoints(pts, null);
  $("mEye").textContent = "Тест аяқталды";
  $("mTitle").textContent =
    pct === 100
      ? "Керемет, қатесіз!"
      : pct >= 80
        ? "Жарайсың!"
        : pct >= 50
          ? "Жаман емес!"
          : "Тағы қайталайық";
  $("mScore").textContent = `${Q.score}/${n}`;
  $("mText").textContent =
    `${pct}% дұрыс · +${pts} ұпай${pct >= 80 ? " (бонус +10)" : ""}.${Q.wrong.length ? " Қате жауаптарды кабинеттен қайта қарай аласыз." : ""}`;
  $("mActs").innerHTML = "";
  const mk = (t, cls, fn) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn " + cls;
    b.textContent = t;
    b.onclick = () => {
      closeModal();
      fn();
    };
    $("mActs").appendChild(b);
  };
  if (Q.wrong.length)
    mk("Қателерді қарау", "line", () => {
      go("cabinet");
      setTimeout(
        () =>
          $("mistakes").scrollIntoView({ behavior: "smooth", block: "center" }),
        100,
      );
    });
  mk("Сабақтарға оралу", "", () => go("learn"));
  $("modal").hidden = false;
  $("mActs").lastChild.focus();
}
function closeModal() {
  $("modal").hidden = true;
}
$("modal").addEventListener("click", (e) => {
  if (e.target === $("modal")) {
    closeModal();
    go("learn");
  }
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("modal").hidden) {
    closeModal();
    go("learn");
  }
});

/* ================= AI ================= */
let sample = null,
  aiReady = false,
  aiBusy = false,
  ctl = null,
  turns = [];
const AI_RULES =
  "Сен — қазақ мектеп оқушыларына арналған мейірімді, дәл AI мұғалімсің. Әрқашан қазақ тілінде, қысқа абзацтармен және қарапайым тілмен жаз. Фактілерде сенімсіз болсаң, мұны ашық айт. Оқушының үй жұмысын жай көшіріп беруге емес, түсінуге көмектес: түсіндір, мысал келтір, ойлануға сұрақ қой. Тізімдер үшін «- » белгісін, маңызды сөз үшін **қалың** белгісін қолдан.";
const ERR = {
  not_granted:
    "Сіз бұл бетке Claude-ты пайдалануға рұқсат бермедіңіз. AI функциялары осы ашылымда өшірулі.",
  sampling_disabled: "Бұл тіркелгіде Claude қолжетімсіз.",
  rate_limited:
    "Сұрау тым көп болды немесе пайдалану лимиті бітті. Біраз уақыттан кейін қайталап көріңіз.",
  session_expired: "Қайта кіру керек: тіркелгіге қайта кіріңіз.",
  refused: "AI бұл сұраққа жауап бермеді. Сұрақты басқаша қойып көріңіз.",
  prompt_too_large: "Сұрақ тым ұзын. Қысқартып жазыңыз.",
  empty_completion: "AI бос жауап қайтарды. Сұрақты нақтылап көріңіз.",
  invalid_json:
    "AI тестті дұрыс форматта құрастыра алмады. Қайта басып көріңіз.",
  upstream_error:
    "Байланыс үзілді немесе AI уақытша қолжетімсіз. Интернетті тексеріп, қайталаңыз.",
};
const errText = (e) => ERR[e && e.code] || ERR.upstream_error;
const PERMANENT = [
  "not_granted",
  "sampling_disabled",
  "not_declared",
  "capability_disabled",
  "capability_removed",
];
function aiOff(msg) {
  aiReady = false;
  $("aiNotice").hidden = false;
  $("aiNotice").textContent = msg;
  ["aiSend", "aiIn"].forEach((id) => ($(id).disabled = true));
  document
    .querySelectorAll("#aiActs .chip")
    .forEach((c) => (c.disabled = true));
}
function fmt(t) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/^#{1,4}\s*(.+)$/gm, "<b>$1</b>");
}
function bubble(role, html, cls = "") {
  const d = document.createElement("div");
  d.className = "msg " + role + (cls ? " " + cls : "");
  d.innerHTML = html;
  $("msgs").appendChild(d);
  $("msgs").scrollTop = $("msgs").scrollHeight;
  return d;
}
function welcome() {
  $("msgs").innerHTML = "";
  bubble(
    "a",
    fmt(
      `Сәлем${P.name ? ", " + P.name : ""}! Мен AI көмекшімін. Қай тақырып қиын болып тұр? Сұрағыңды жаз немесе жоғарыдағы дайын әрекетті таңда.\n\nСенің деңгейің: **${level()}-деңгей (${levelLabel()})**.`,
    ),
  );
}
const ACTS = [
  ["Тақырыпты түсіндір", "Мына тақырыпты маған қарапайым тілмен түсіндір: "],
  ["Мысал келтір", "Мына тақырыпқа өмірден 3 мысал келтір: "],
  [
    "Жауабымды тексер",
    "Сұрақ: \nМенің жауабым: \nЖауабым дұрыс па? Қате болса, қай жерде қателескенімді түсіндір.",
  ],
  [
    "Деңгейіме сай тапсырма",
    () =>
      `Маған ${level()}-деңгейдегі (${levelLabel()}) оқушыға сай 3 тапсырма бер. Пән: `,
  ],
  [
    "Қатемді түсіндір",
    () => {
      const m = P.mistakes[0];
      return m
        ? `Мен мына сұрақта қателестім:\n«${m.q}»\nМенің жауабым: ${m.your}. Дұрыс жауап: ${m.right}.\nНеге қате екенін түсіндірші.`
        : "Мен мына сұрақта қателестім: ";
    },
  ],
];
function buildAIActs() {
  const box = $("aiActs");
  ACTS.forEach(([t, v]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = t;
    b.onclick = () => {
      const txt = typeof v === "function" ? v() : v;
      $("aiIn").value = txt;
      autoGrow();
      $("aiIn").focus();
      const p = txt.indexOf(": \n");
      $("aiIn").setSelectionRange(
        p > -1 ? p + 2 : txt.length,
        p > -1 ? p + 2 : txt.length,
      );
    };
    box.appendChild(b);
  });
}
function autoGrow() {
  const t = $("aiIn");
  t.style.height = "auto";
  t.style.height = Math.min(160, t.scrollHeight) + "px";
  $("aiLen").textContent = t.value.length + " / 2000";
}
$("aiIn").addEventListener("input", autoGrow);
$("aiIn").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    $("aiForm").requestSubmit();
  }
});
$("aiForm").addEventListener("submit", (e) => {
  e.preventDefault();
  sendAI($("aiIn").value);
});
$("aiStop").onclick = () => ctl && ctl.abort();
$("aiClear").onclick = () => {
  if (aiBusy) {
    toast("Алдымен жауапты тоқтатыңыз");
    return;
  }
  turns = [];
  welcome();
  toast("Чат тазаланды");
};
function askAIPreset(text) {
  go("ai");
  if (!aiReady) {
    toast("AI қазір қолжетімсіз");
    return;
  }
  setTimeout(() => sendAI(text), 80);
}
async function sendAI(raw) {
  const text = String(raw || "").trim();
  if (!aiReady) {
    toast("AI қазір қолжетімсіз");
    return;
  }
  if (aiBusy) {
    toast("AI әлі жауап беріп жатыр");
    return;
  }
  if (!text) {
    toast("Сұрағыңызды жазыңыз");
    $("aiIn").focus();
    return;
  }
  if (text.length > 2000) {
    toast("Сұрақ 2000 таңбадан аспауы керек");
    return;
  }
  aiBusy = true;
  $("aiSend").hidden = true;
  $("aiStop").hidden = false;
  $("aiIn").value = "";
  autoGrow();
  bubble("u", esc(text));
  turns.push({ role: "user", content: text });
  const out = bubble(
    "a",
    '<span class="dots" aria-label="AI ойланып жатыр"><i></i><i></i><i></i></span>',
  );
  ctl = new AbortController();
  try {
    const ctx = turns.slice(-12);
    if (ctx[0].role !== "user") ctx.shift();
    const { text: ans, truncated } = await sample(
      [{ role: "user", content: AI_RULES }, ...ctx],
      {
        cache: false,
        signal: ctl.signal,
        onText: ({ text: t }) => {
          out.innerHTML = fmt(t);
          $("msgs").scrollTop = $("msgs").scrollHeight;
        },
      },
    );
    out.innerHTML =
      fmt(ans) +
      (truncated
        ? '<br><span class="meta">Жауап қысқартылды. Сұрақты бөліп қойыңыз.</span>'
        : "");
    turns.push({ role: "assistant", content: ans });
  } catch (e) {
    if (e && e.code === "cancelled") {
      out.innerHTML =
        (e.text ? fmt(e.text) + "<br>" : "") +
        '<span class="meta">Тоқтатылды.</span>';
      if (e.text) turns.push({ role: "assistant", content: e.text });
      else turns.pop();
    } else {
      out.classList.add("err");
      out.innerHTML =
        (e && e.text ? fmt(e.text) + "<br><br>" : "") + esc(errText(e));
      turns.pop();
      if (PERMANENT.includes(e && e.code)) aiOff(errText(e));
    }
  } finally {
    aiBusy = false;
    ctl = null;
    $("aiSend").hidden = false;
    $("aiStop").hidden = true;
  }
}
async function aiQuiz(lesson, btn) {
  if (!aiReady) {
    toast("Бұл тақырыптың тесті AI арқылы жасалады, ал AI қазір қолжетімсіз");
    return;
  }
  if (btn.disabled) return;
  const old = btn.textContent;
  btn.disabled = true;
  btn.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
  toast("AI тест құрастырып жатыр…");
  try {
    const data = await sample.json(
      `«${lesson.title}» (${lesson.subj}) тақырыбы бойынша ${levelLabel()} деңгейдегі мектеп оқушысына қазақ тілінде 5 тест сұрағын құрастыр. Қысқаша мазмұны: ${lesson.sum}
Тек JSON массивін қайтар, басқа мәтін жазба. Әр элемент: {"q": "сұрақ", "opts": ["A","B","C","D"], "a": дұрыс нұсқаның индексі 0-3, "expl": "неге дұрыс екенінің 1 сөйлемдік түсіндірмесі"}.
Мысал: [{"q":"2+2=?","opts":["3","4","5","6"],"a":1,"expl":"2 мен 2-ні қосқанда 4 шығады."}]`,
      { cache: false },
    );
    const items = (Array.isArray(data) ? data : [])
      .filter(
        (x) =>
          x &&
          typeof x.q === "string" &&
          Array.isArray(x.opts) &&
          x.opts.length === 4 &&
          Number.isInteger(+x.a) &&
          +x.a >= 0 &&
          +x.a < 4,
      )
      .slice(0, 8)
      .map((x) => ({
        q: String(x.q),
        opts: x.opts.map(String),
        a: +x.a,
        expl: String(x.expl || ""),
      }));
    if (items.length < 3) throw { code: "invalid_json" };
    startQuiz(lesson, items, true);
  } catch (e) {
    toast(errText(e));
    if (PERMANENT.includes(e && e.code)) aiOff(errText(e));
  } finally {
    btn.disabled = false;
    btn.textContent = old;
  }
}
async function initAI() {
  buildAIActs();
  welcome();
  try {
    if (window.claude && claude.use) sample = await claude.use("sample");
  } catch (e) {
    sample = null;
  }
  if (sample) {
    aiReady = true;
    $("aiNotice").hidden = true;
  } else
    aiOff(
      "AI көмекші тек сайт Claude ішінде (claude.ai сілтемесі арқылы) ашылғанда жұмыс істейді. Қазір ол қолжетімсіз, сондықтан AI жауаптары көрсетілмейді. Сабақтар, дайын тесттер, ұпай мен кабинет AI-сыз да жұмыс істейді.",
    );
}

/* ================= CABINET ================= */
const ACH = [
  ["📖", "Алғашқы сабақ", () => Object.keys(P.done).length >= 1],
  ["📚", "5 сабақ оқылды", () => Object.keys(P.done).length >= 5],
  ["✅", "Алғашқы тест", () => P.results.length >= 1],
  ["💯", "Қатесіз тест", () => P.results.some((r) => r.score === r.total)],
  ["⭐", "100 ұпай", () => P.points >= 100],
  ["🔥", "3 күн қатарынан", () => streak() >= 3],
  [
    "🎯",
    "Күнделікті мақсат",
    () => Object.values(P.days).some((v) => v >= P.goal),
  ],
  [
    "🏆",
    "Барлық пәннен тест",
    () => SUBJECTS.every((s) => P.results.some((r) => r.subj === s)),
  ],
];
function renderCabinet() {
  $("cabTitle").textContent = P.name ? `${P.name}, сәлем!` : "Жеке кабинет";
  if (document.activeElement !== $("myName")) $("myName").value = P.name;
  const lv = level(),
    into = P.points % LEVEL_STEP;
  $("lvlName").textContent = `${lv}-деңгей · ${levelLabel()}`;
  $("lvlNext").textContent = `келесі деңгейге ${LEVEL_STEP - into} ұпай`;
  $("lvlBar").style.width = into + "%";
  const res = P.results,
    avg = res.length
      ? Math.round(
          (res.reduce((a, r) => a + r.score / r.total, 0) / res.length) * 100,
        )
      : 0;
  const stats = [
    [P.points, "жалпы ұпай"],
    [Object.keys(P.done).length + " / " + LESSONS.length, "оқылған сабақ"],
    [res.length, "тапсырылған тест"],
    [res.length ? avg + "%" : "—", "орташа нәтиже"],
    [streak() + " күн", "қатарынан оқу"],
  ];
  $("stats").innerHTML = stats
    .map(
      ([b, s]) =>
        `<div class="card stat"><b>${esc(b)}</b><span>${s}</span></div>`,
    )
    .join("");
  // goal + calendar
  $("goalSel").value = String(P.goal);
  const d = P.days[today()] || 0;
  $("goalText2").textContent = `Бүгін: ${d} / ${P.goal} ұпай`;
  $("goalBar2").style.width = Math.min(100, (d / P.goal) * 100) + "%";
  const now = new Date(),
    y = now.getFullYear(),
    m = now.getMonth(),
    first = (new Date(y, m, 1).getDay() + 6) % 7,
    dim = new Date(y, m + 1, 0).getDate();
  const months = [
    "Қаңтар",
    "Ақпан",
    "Наурыз",
    "Сәуір",
    "Мамыр",
    "Маусым",
    "Шілде",
    "Тамыз",
    "Қыркүйек",
    "Қазан",
    "Қараша",
    "Желтоқсан",
  ];
  $("calTitle").textContent = `Оқу күнтізбесі · ${months[m]} ${y}`;
  let cal =
    ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"]
      .map((h) => `<div class="h">${h}</div>`)
      .join("") + "<div></div>".repeat(first);
  for (let i = 1; i <= dim; i++) {
    const k = `${y}-${String(m + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
    cal += `<div class="d ${P.days[k] ? "on" : ""} ${i === now.getDate() ? "today" : ""}" title="${P.days[k] ? P.days[k] + " ұпай" : ""}">${i}</div>`;
  }
  $("cal").innerHTML = cal;
  // subject progress
  $("subjProg").innerHTML = SUBJECTS.map((s) => {
    const ls = LESSONS.filter((l) => l.subj === s),
      dn = ls.filter((l) => P.done[l.id]).length,
      rs = res.filter((r) => r.subj === s),
      a = rs.length
        ? Math.round(
            (rs.reduce((x, r) => x + r.score / r.total, 0) / rs.length) * 100,
          )
        : null;
    return `<div><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:5px"><span>${esc(s)}</span><span class="meta">${dn}/${ls.length} сабақ${a !== null ? " · тест " + a + "%" : ""}</span></div><div class="prog"><i style="width:${(dn / ls.length) * 100}%"></i></div></div>`;
  }).join("");
  // recommendations
  const recs = [];
  const bySubj = SUBJECTS.map((s) => {
    const rs = res.filter((r) => r.subj === s);
    return {
      s,
      a: rs.length
        ? rs.reduce((x, r) => x + r.score / r.total, 0) / rs.length
        : null,
    };
  });
  const weak = bySubj
    .filter((x) => x.a !== null && x.a < 0.7)
    .sort((a, b) => a.a - b.a)[0];
  if (weak) {
    const l = LESSONS.find((l) => l.subj === weak.s && l.quiz);
    recs.push([
      "Қайталау керек",
      `${weak.s} бойынша нәтиже ${Math.round(weak.a * 100)}%. «${l.title}» тесін қайта тапсырып көр.`,
      "quiz",
      l.id,
    ]);
  }
  if (P.mistakes.length)
    recs.push([
      "Қателерді талда",
      `Сенде ${P.mistakes.length} қате жауап бар. Төменде оларды қарап, AI-дан түсіндірме сұра.`,
      "mist",
      "",
    ]);
  const next =
    LESSONS.find((l) => !P.done[l.id] && (!weak || l.subj === weak.s)) ||
    LESSONS.find((l) => !P.done[l.id]);
  if (next)
    recs.push([
      "Келесі сабақ",
      `«${next.title}» (${next.subj}). Оқып шық та, +10 ұпай ал.`,
      "lesson",
      next.id,
    ]);
  const untested = SUBJECTS.find((s) => !res.some((r) => r.subj === s));
  if (untested) {
    const l = LESSONS.find((l) => l.subj === untested && l.quiz);
    recs.push([
      "Жаңа пән",
      `${untested} бойынша әлі тест тапсырмадың. «${l.title}» тесін байқап көр.`,
      "quiz",
      l.id,
    ]);
  }
  if (!recs.length)
    recs.push([
      "Керемет!",
      "Барлық сабақ оқылды. AI көмекшіден деңгейіңе сай қосымша тапсырма сұра.",
      "ai",
      "",
    ]);
  $("recs").innerHTML = recs
    .slice(0, 3)
    .map(
      ([t, x, a, id]) =>
        `<div class="item"><div><b style="font-size:14.5px">${esc(t)}</b><div class="meta" style="font-size:13.5px">${esc(x)}</div></div><button class="btn sm line" type="button" data-rec="${a}" data-id="${id}">Ашу</button></div>`,
    )
    .join("");
  // achievements
  $("ach").innerHTML = ACH.map(([e, t, f]) => {
    const g = f();
    return `<div class="${g ? "got" : ""}"><span class="em">${e}</span>${esc(t)}${g ? "" : '<br><span class="meta">жабық</span>'}</div>`;
  }).join("");
  // mistakes
  $("mistCount").textContent = P.mistakes.length;
  $("mistakes").innerHTML = P.mistakes.length
    ? P.mistakes
        .slice(0, 15)
        .map(
          (
            m,
            i,
          ) => `<div class="item"><div><div style="font-size:14.5px;font-weight:600">${esc(m.q)}</div>
     <div class="meta" style="font-size:13.5px">Сенің жауабың: <span style="color:var(--bad)">${esc(m.your)}</span> · Дұрысы: <span style="color:var(--ok)">${esc(m.right)}</span></div>
     ${m.expl ? `<div class="meta" style="font-size:13.5px">${esc(m.expl)}</div>` : ""}</div>
     <div style="display:flex;flex-direction:column;gap:6px"><button class="btn sm line" type="button" data-mx="ai" data-i="${i}">AI түсіндір</button><button class="btn sm ghost" type="button" data-mx="ok" data-i="${i}">Түсіндім ✓</button></div></div>`,
        )
        .join("")
    : '<div class="empty">Қате жауап жоқ. Тест тапсырғанда қателер осында жиналады.</div>';
  // results
  $("results").innerHTML = res.length
    ? res
        .slice(0, 10)
        .map(
          (r) =>
            `<div class="item"><div><div style="font-size:14.5px;font-weight:600">${esc(r.title)}</div><div class="meta">${esc(r.subj)} · ${esc(r.d)}${r.ai ? " · AI тест" : ""}</div></div><span class="score" style="color:${r.score / r.total >= 0.8 ? "var(--ok)" : r.score / r.total >= 0.5 ? "var(--gold)" : "var(--bad)"}">${r.score}/${r.total}</span></div>`,
        )
        .join("")
    : '<div class="empty">Әзірге тест жоқ. «Сабақтар» бөлімінен алғашқы тестті тапсырыңыз.</div>';
  // done lessons
  const done = Object.entries(P.done).sort((a, b) => b[1].localeCompare(a[1]));
  $("doneList").innerHTML = done.length
    ? done
        .map(([id, d]) => {
          const l = lessonById(id);
          return l
            ? `<div class="item"><div><div style="font-size:14.5px;font-weight:600">${esc(l.title)}</div><div class="meta">${esc(l.subj)} · ${esc(d)}</div></div><button class="btn sm ghost" type="button" data-again="${l.id}">${l.quiz ? "Тест" : "AI тест"}</button></div>`
            : "";
        })
        .join("")
    : '<div class="empty">Әзірге оқылған сабақ жоқ.</div>';
}
$("v-cabinet").addEventListener("click", (e) => {
  const r = e.target.closest("[data-rec]"),
    mx = e.target.closest("[data-mx]"),
    ag = e.target.closest("[data-again]");
  if (r) {
    const a = r.dataset.rec,
      l = lessonById(r.dataset.id);
    if (a === "quiz" && l)
      startQuiz(
        l,
        l.quiz.map((q) => ({ q: q[0], opts: q[1], a: q[2], expl: q[3] })),
        false,
      );
    else if (a === "lesson" && l) {
      learnSubj = l.subj;
      buildLearnChips();
      $("q").value = "";
      go("learn");
    } else if (a === "mist")
      $("mistakes").scrollIntoView({ behavior: "smooth", block: "center" });
    else go("ai");
  }
  if (mx) {
    const i = +mx.dataset.i,
      m = P.mistakes[i];
    if (!m) return;
    if (mx.dataset.mx === "ok") {
      P.mistakes.splice(i, 1);
      addPoints(2, "қате талданды");
      renderCabinet();
    } else
      askAIPreset(
        `Мен мына сұрақта қателестім:\n«${m.q}»\nМенің жауабым: ${m.your}. Дұрыс жауап: ${m.right}.\nНеге менің жауабым қате, ал дұрыс жауап неге дұрыс екенін қарапайым түсіндір және ұқсас 1 жаттығу бер.`,
      );
  }
  if (ag) {
    const l = lessonById(ag.dataset.again);
    if (!l) return;
    l.quiz
      ? startQuiz(
          l,
          l.quiz.map((q) => ({ q: q[0], opts: q[1], a: q[2], expl: q[3] })),
          false,
        )
      : aiQuiz(l, ag);
  }
});
$("goalSel").onchange = () => {
  P.goal = +$("goalSel").value;
  persist();
  renderPts();
  renderCabinet();
  toast("Мақсат: күніне " + P.goal + " ұпай");
};
$("nameForm").onsubmit = (e) => {
  e.preventDefault();
  const v = $("myName").value.trim().replace(/\s+/g, " ");
  if (!v) {
    toast("Атыңызды жазыңыз");
    $("myName").focus();
    return;
  }
  if (v === P.name) {
    toast("Аты өзгерген жоқ");
    return;
  }
  P.name = v;
  persist();
  renderCabinet();
  toast("Сақталды");
};

/* ================= TEACHER: prompt builder (unchanged logic) ================= */
const SUBJ = {
  Информатика: "Алгоритм және оның түрлері",
  Математика: "Бөлшектерді қосу және азайту",
  Алгебра: "Квадрат теңдеулер",
  Геометрия: "Үшбұрыштың ауданы",
  Физика: "Ньютон заңдары",
  Химия: "Химиялық реакция түрлері",
  Биология: "Жасуша құрылысы",
  География: "Қазақстанның табиғат зоналары",
  "Қазақстан тарихы": "Алтын Орда",
  "Дүниежүзі тарихы": "Ұлы географиялық ашылулар",
  "Қазақ тілі": "Етістіктің шақтары",
  "Қазақ әдебиеті": "Абай Құнанбайұлы. Қара сөздер",
  "Орыс тілі": "Имя существительное",
  "Ағылшын тілі": "Present Perfect",
  Жаратылыстану: "Су айналымы",
  "Бастауыш сынып": "Жыл мезгілдері",
};
const TYPES = [
  {
    k: "mat",
    n: "Оқу материалы",
    d: "түсіндірме мәтін",
    c: "Көлемі (абзац)",
    v: 6,
  },
  {
    k: "diff",
    n: "Деңгейлік материал",
    d: "А / В / С",
    c: "Тапсырма саны",
    v: 3,
  },
  { k: "test", n: "Тест", d: "кілтімен", c: "Сұрақ саны", v: 10 },
  {
    k: "task",
    n: "Практикалық тапсырма",
    d: "дескриптормен",
    c: "Тапсырма саны",
    v: 4,
  },
  { k: "pres", n: "Презентация", d: "слайд құрылымы", c: "Слайд саны", v: 10 },
  { k: "plan", n: "Сабақ жоспары", d: "ҚМЖ", c: "Кезең саны", v: 5 },
  { k: "hw", n: "Үй жұмысы", d: "деңгейлік", c: "Тапсырма саны", v: 3 },
  { k: "refl", n: "Рефлексия", d: "кері байланыс", c: "Сұрақ саны", v: 5 },
];
let subj = "Информатика",
  type = "test";
const sBox = $("subjects");
Object.keys(SUBJ).forEach((s) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.textContent = s;
  b.setAttribute("aria-pressed", s === subj);
  b.onclick = () => {
    subj = s;
    $("topic").value = SUBJ[s];
    [...sBox.children].forEach((c) => c.setAttribute("aria-pressed", c === b));
    gen();
  };
  sBox.appendChild(b);
});
const tBox = $("types");
TYPES.forEach((t) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "type";
  b.innerHTML = `${t.n}<small>${t.d}</small>`;
  b.setAttribute("aria-pressed", t.k === type);
  b.onclick = () => {
    type = t.k;
    [...tBox.children].forEach((c) => c.setAttribute("aria-pressed", c === b));
    $("countLbl").textContent = t.c;
    $("count").value = t.v;
    gen();
  };
  tBox.appendChild(b);
});
for (let i = 1; i <= 11; i++) $("grade").add(new Option(i + "-сынып", i));
$("grade").value = 8;
$("topic").value = SUBJ[subj];
function gen() {
  const topicRaw = $("topic").value.trim();
  $("topicHint").hidden = !!topicRaw;
  const g = $("grade").value,
    t = topicRaw || "[тақырыпты жазыңыз]",
    n = Math.min(60, Math.max(1, Math.round(+$("count").value) || 5)),
    l = $("lang").value,
    lv = $("level").value,
    dur = $("dur").value,
    goal = $("goal").value.trim(),
    x = $("extra").value.trim();
  const T = TYPES.find((o) => o.k === type);
  const head = `# РӨЛ
Сен ${subj} пәнінен 15 жылдық тәжірибесі бар, Қазақстанның жаңартылған білім беру мазмұнын жақсы білетін әдіскер-мұғалімсің.

# КОНТЕКСТ
- Пән: ${subj}
- Сынып: ${g}-сынып
- Тақырып: «${t}»
- Оқушылар деңгейі: ${lv}
- Сабақ ұзақтығы: ${dur} минут
- Оқыту тілі: ${l}${goal ? `\n- Оқу мақсаты: ${goal}` : ""}${x ? `\n- Ерекше жағдай: ${x}` : ""}
`;
  const body = {
    mat: `# ТАПСЫРМА
«${t}» тақырыбы бойынша оқушыға арналған түсіндірме оқу материалын жаз.

# ТАЛАПТАР
1. Құрылымы: кіріспе (оқушыны қызықтыратын сұрақ немесе дерек) → негізгі ұғымдар мен анықтамалар → ${n} абзацтан тұратын түсіндірме → қорытынды.
2. Әр жаңа ұғымды **қалың** қаріппен белгіле және бірден қарапайым анықтама бер.
3. Әр ұғымға Қазақстан өмірінен немесе оқушының күнделікті тұрмысынан 1 мысал келтір.
4. Пәнаралық байланыс: тақырыпты басқа пәнмен байланыстыратын 1 абзац қос.
5. Соңында «Есте сақта!» блогы: 5 негізгі тұжырым тізімі.
6. Түсінуді тексеруге арналған 3 қысқа сұрақ (жауаптарымен бөлек).
7. Сөйлемдер қысқа, ${g}-сынып жасына сай, терминдер оқулықпен сәйкес болсын.`,
    diff: `# ТАПСЫРМА
«${t}» тақырыбы бойынша үш деңгейлі (саралап оқыту) материал дайында.

# ТАЛАПТАР
1. **А деңгейі (қолдау қажет):** жеңілдетілген мәтін, сурет/сызба ұсынысы, ${n} тапсырма (толықтыру, сәйкестендіру).
2. **В деңгейі (орта):** стандарт мәтін, ${n} тапсырма (түсіндіру, салыстыру, мысал келтіру).
3. **С деңгейі (жоғары):** күрделендірілген мәтін, ${n} тапсырма (талдау, бағалау, шығармашылық).
4. Әр деңгейге бағалау критерийі мен дескрипторлар.
5. Әр деңгейдің тапсырмаларына дұрыс жауаптар немесе жауап үлгісін бөлек бер.
6. Мұғалімге: оқушыларды деңгейге бөлу бойынша 3 кеңес.`,
    test: `# ТАПСЫРМА
«${t}» тақырыбы бойынша ${n} сұрақтан тұратын тест құрастыр.

# ТАЛАПТАР
1. Әр сұрақта 4 жауап нұсқасы (A, B, C, D), тек біреуі дұрыс.
2. Блум таксономиясы бойынша бөл: ~30% білу, ~30% түсіну, ~25% қолдану, ~15% талдау. Әр сұрақтың жанында деңгейін жақшада көрсет.
3. Қате нұсқалар (дистракторлар) оқушылардың жиі жіберетін қателеріне негізделсін, анық күлкілі нұсқалар болмасын.
4. Дұрыс жауаптың орны (A–D) кездейсоқ таралсын.
5. «Барлығы дұрыс / ешқайсысы дұрыс емес» нұсқаларын қолданба.
6. Соңында: жауаптар кілті кестесі (№ | Дұрыс жауап | Қысқа түсіндірме).
7. Бағалау шкаласы: ұпайды «5, 4, 3, 2» бағаларына айналдыру кестесі.`,
    task: `# ТАПСЫРМА
«${t}» тақырыбы бойынша ${n} практикалық тапсырма құрастыр.

# ТАЛАПТАР
1. Тапсырма типтері әр түрлі болсын: өмірлік жағдаят (кейс), қатені табу, зерттеу/эксперимент, шығармашылық, топтық жұмыс.
2. Әр тапсырмада: атауы, мақсаты, нұсқаулық (оқушыға қадамдап), қажетті ресурстар, орындау уақыты.
3. Әр тапсырмаға бағалау критерийі мен дескрипторлар кестесі (Критерий | Дескриптор | Балл).
4. Күтілетін жауап немесе орындау үлгісін мұғалімге бөлек бер.
5. Кемінде бір тапсырма функционалдық сауаттылыққа (PISA форматы) бағытталсын.`,
    pres: `# ТАПСЫРМА
«${t}» тақырыбы бойынша ${n} слайдтан тұратын сабаққа арналған презентацияның толық мазмұнын жаса.

# ТАЛАПТАР
1. Әр слайд үшін бер:
   - **Слайд №, тақырыбы**
   - **Слайдтағы мәтін:** 3–5 қысқа тезис (әр тезис 10 сөзден аспасын)
   - **Көрнекілік:** қандай сурет, сызба, диаграмма немесе икон қою керек (нақты сипатта)
   - **Баяндамашы мәтіні:** мұғалім айтатын 3–5 сөйлем
2. Құрылымы: титул слайды → оқу мақсаты → қызығушылықты ояту (сұрақ/дерек) → негізгі мазмұн → мысалдар → интерактивті тапсырма слайды → қорытынды → рефлексия → үй жұмысы.
3. Дизайн бойынша ұсыныс: түс палитрасы (3 түс), қаріп, бір слайдқа мәтін мөлшері.
4. Кемінде 1 интерактивті слайд (сұрақ, викторина, «ойлан-жұптас»).
5. Соңында: презентацияны Gamma, Canva немесе PowerPoint Designer-де жасау үшін қысқаша промпт (1 абзац).`,
    plan: `# ТАПСЫРМА
«${t}» тақырыбы бойынша ${dur} минуттық қысқа мерзімді сабақ жоспарын (ҚМЖ) құрастыр.

# ТАЛАПТАР
1. Бас бөлім: оқу мақсаты, сабақ мақсаттары (барлығы / көпшілігі / кейбірі), бағалау критерийлері, тілдік мақсаттар (пәндік лексика), құндылықтар, пәнаралық байланыс.
2. Сабақ барысы — ${n} кезеңге бөлінген кесте: Кезең мен уақыты | Мұғалім әрекеті | Оқушы әрекеті | Бағалау | Ресурстар.
3. Әр кезеңде нақты белсенді оқыту әдісін ата (мысалы: «Ойлан-жұптас-бөліс», «Джигсо», «Жалғасын тап»).
4. Саралау: қабілеті жоғары және қолдау қажет оқушыларға арналған тәсілдер.
5. Формативті бағалау және кері байланыс тәсілдері.
6. Сабақ соңында рефлексия мен үй жұмысы.`,
    hw: `# ТАПСЫРМА
«${t}» тақырыбы бойынша деңгейлік үй жұмысын дайында.

# ТАЛАПТАР
1. Үш деңгей: А (міндетті), В (қосымша), С (шығармашылық), әр деңгейде ${n} тапсырма.
2. Орындау уақыты жалпы 20–30 минуттан аспасын.
3. Кемінде бір тапсырма отбасымен немесе өмірлік бақылаумен байланысты болсын.
4. Әр тапсырмаға қысқа нұсқаулық және тексеру үшін жауап кілті (мұғалімге бөлек).
5. Ата-анаға арналған 2 сөйлемдік түсіндірме.`,
    refl: `# ТАПСЫРМА
«${t}» тақырыбындағы сабақ соңына рефлексия және кері байланыс материалын дайында.

# ТАЛАПТАР
1. ${n} рефлексия сұрағы: білім, түсіну, сезім, келесі қадам туралы.
2. 3 рефлексия әдісінің нұсқаулығы («Бағдаршам», «Екі жұлдыз, бір тілек», «Шығу билеті»).
3. Шығу билетінің дайын үлгісі (3 қысқа сұрақ).
4. Мұғалімге: рефлексия нәтижесін келесі сабақта қалай қолдану керегі туралы 3 кеңес.`,
  }[type];
  const tail = `

# ШЫҒАРУ ФОРМАТЫ
- Тілі: ${l} тілі, грамматикасы мен пәндік терминдері дұрыс.
- Тақырыпшалар, нөмірленген тізімдер және қажет жерде кесте қолдан.
- Артық кіріспе сөз жазба, бірден мазмұннан баста.

# ӨЗІН-ӨЗІ ТЕКСЕРУ
Жауапты бермес бұрын тексер: фактілер дұрыс па, ${g}-сынып жасына сай ма, оқу мақсатына жауап бере ме. Күмәнді дерек болса, оны белгілеп көрсет.`;
  $("out").value = head + "\n" + body + tail;
  $("outTitle").textContent = T.n + " · промпт";
  $("outMeta").textContent = $("out").value.length + " таңба";
}
["topic", "grade", "lang", "count", "level", "dur", "goal", "extra"].forEach(
  (id) => $(id).addEventListener("input", gen),
);
$("count").addEventListener("change", () => {
  const v = Math.min(60, Math.max(1, Math.round(+$("count").value) || 5));
  if (+$("count").value !== v) {
    $("count").value = v;
    toast("Саны 1-ден 60-қа дейін болуы керек");
  }
});
$("copy").onclick = () => {
  const v = $("out").value;
  if (!$("topic").value.trim()) {
    toast("Алдымен тақырыпты жазыңыз");
    $("topic").focus();
    return;
  }
  (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
    .then(() => toast("Көшірілді"))
    .catch(() => {
      $("out").select();
      toast("Мәтін белгіленді: Ctrl+C басыңыз");
    });
};
gen();

/* ================= TEACHER: students ================= */
let students = [],
  store = null;
function renderSt() {
  const f = $("stFilter").value,
    classes = [...new Set(students.map((s) => s.cls))].sort((a, b) =>
      a.localeCompare(b, "kk", { numeric: true }),
    );
  $("stFilter").innerHTML =
    '<option value="">Барлығы</option>' +
    classes
      .map((c) => `<option ${c === f ? "selected" : ""}>${esc(c)}</option>`)
      .join("");
  const list = students
    .filter((s) => !f || s.cls === f)
    .sort(
      (a, b) =>
        a.cls.localeCompare(b.cls, "kk", { numeric: true }) ||
        a.name.localeCompare(b.name, "kk"),
    );
  $("stCount").textContent = list.length + " оқушы";
  $("stBody").innerHTML = list.length
    ? list
        .map(
          (s, i) =>
            `<tr><td class="num">${i + 1}</td><td>${esc(s.name)}</td><td><span class="tag">${esc(s.cls)}</span></td><td style="color:var(--mute)">${esc(s.note || "")}</td><td style="text-align:right"><button class="x" data-id="${esc(s.id)}" type="button" aria-label="Өшіру">Өшіру</button></td></tr>`,
        )
        .join("")
    : `<tr><td colspan="5" class="empty">Тізім бос. Жоғарыдағы формаға бірінші оқушыны жазып, «Қосу» батырмасын басыңыз.</td></tr>`;
}
$("stFilter").onchange = renderSt;
$("stBody").onclick = async (e) => {
  const b = e.target.closest(".x");
  if (!b || !store) return;
  if (b.dataset.armed) {
    b.disabled = true;
    try {
      await store.remove(b.dataset.id);
      toast("Өшірілді");
    } catch (err) {
      b.disabled = false;
      toast("Өшірілмеді, қайталап көріңіз");
    }
  } else {
    b.dataset.armed = 1;
    b.textContent = "Растау?";
    b.style.color = "var(--bad)";
    setTimeout(() => {
      if (b.isConnected) {
        delete b.dataset.armed;
        b.textContent = "Өшіру";
        b.style.color = "";
      }
    }, 3000);
  }
};
let adding = false;
$("stForm").onsubmit = async (e) => {
  e.preventDefault();
  if (adding || !store) return;
  const s = {
    name: $("stName").value.trim().replace(/\s+/g, " "),
    cls: $("stClass").value.trim().toUpperCase(),
    note: $("stNote").value.trim(),
  };
  if (!s.name) {
    toast("Оқушының аты-жөнін жазыңыз");
    $("stName").focus();
    return;
  }
  if (!s.cls) {
    toast("Сыныпты жазыңыз, мысалы 8А");
    $("stClass").focus();
    return;
  }
  if (
    students.some(
      (o) => o.name.toLowerCase() === s.name.toLowerCase() && o.cls === s.cls,
    )
  ) {
    toast("Бұл оқушы " + s.cls + " сыныбында бар");
    return;
  }
  adding = true;
  const btn = e.submitter || $("stForm").querySelector("button");
  btn.disabled = true;
  try {
    await store.add(s);
    $("stName").value = "";
    $("stNote").value = "";
    $("stName").focus();
    toast("Қосылды");
  } catch (err) {
    toast(
      err && err.code === "quota_exceeded"
        ? "Орын толды: кейбір жазбаларды өшіріңіз"
        : "Сақталмады, қайталап көріңіз",
    );
  } finally {
    adding = false;
    btn.disabled = false;
  }
};
const LS = "aiteacher.students";
const localStore = {
  load() {
    students = (lsGet(LS) || []).filter((s) => s && s.name);
    renderSt();
  },
  save() {
    lsSet(LS, students);
  },
  async add(s) {
    s.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    students.push(s);
    this.save();
    renderSt();
  },
  async remove(id) {
    students = students.filter((s) => s.id !== id);
    this.save();
    renderSt();
  },
};
function initStudents(db, uid) {
  renderSt();
  if (!db || !uid) {
    store = localStore;
    store.load();
    $("stStatus").textContent = "Тізім осы браузерде сақталады.";
    return;
  }
  const col = db.collection("data/users/" + uid);
  store = {
    add: (s) => col.add({ ...s, created: Date.now() }),
    remove: (id) => col.doc(id).delete(),
  };
  const timer = setTimeout(
    () => ($("stStatus").textContent = "Деректерге әзірге қол жетпей тұр…"),
    10000,
  );
  col.onSnapshot(
    (snap) => {
      students = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((s) => typeof s.name === "string" && typeof s.cls === "string");
      renderSt();
      if (!snap.metadata.fromCache) {
        clearTimeout(timer);
        $("stStatus").textContent =
          "Тізім тіркелгіңізде сақталады, тек сізге көрінеді.";
      }
    },
    () => {
      clearTimeout(timer);
      $("stStatus").textContent = "Тізімді жүктеу мүмкін болмады.";
    },
  );
}

/* ================= TEACHER: checklist ================= */
const C = [
  "Фактілер мен анықтамалар оқулықпен сәйкес",
  "Қазақ тілінің грамматикасы мен терминдері дұрыс",
  "Тест кілтін өзім шешіп тексердім",
  "Күрделілігі сынып жасына сай",
  "Оқу мақсатына жауап береді",
  "Оқушылардың жеке деректері ЖИ-ге берілмеді",
];
$("checks").innerHTML = C.map(
  (c, i) =>
    `<label><input type="checkbox" id="c${i}"> <span>${c}</span></label>`,
).join("");
function upd() {
  const k = document.querySelectorAll("#checks input:checked").length;
  $("prog").style.width = (k / C.length) * 100 + "%";
  $("checkMsg").textContent =
    k === C.length
      ? "Материал сабаққа дайын."
      : `${k} / ${C.length} тексерілді`;
}
$("checks").addEventListener("change", upd);
upd();

/* ================= BOOT ================= */
buildLearnChips();
renderPts();
renderLessons();
route();
initAI();
initProgress().then(({ db, uid }) => initStudents(db, uid));
