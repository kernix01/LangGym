const radicalGroups = {
  all: "Все",
  nature: "Природа и мир",
  people: "Человек и действия",
  objects: "Предметы и быт",
  form: "Форма и положение"
};

const radicals = [
  { id: "rad-water", character: "水", forms: ["水", "氵"], pinyin: "shuǐ", meaning: "вода", group: "nature", level: 1 },
  { id: "rad-fire", character: "火", forms: ["火", "灬"], pinyin: "huǒ", meaning: "огонь", group: "nature", level: 1 },
  { id: "rad-tree", character: "木", forms: ["木"], pinyin: "mù", meaning: "дерево", group: "nature", level: 1 },
  { id: "rad-earth", character: "土", forms: ["土"], pinyin: "tǔ", meaning: "земля", group: "nature", level: 1 },
  { id: "rad-sun", character: "日", forms: ["日"], pinyin: "rì", meaning: "солнце, день", group: "nature", level: 1 },
  { id: "rad-moon", character: "月", forms: ["月"], pinyin: "yuè", meaning: "луна, месяц", group: "nature", level: 1 },
  { id: "rad-mountain", character: "山", forms: ["山"], pinyin: "shān", meaning: "гора", group: "nature", level: 1 },
  { id: "rad-stone", character: "石", forms: ["石"], pinyin: "shí", meaning: "камень", group: "nature", level: 1 },
  { id: "rad-metal", character: "金", forms: ["金", "钅"], pinyin: "jīn", meaning: "металл, золото", group: "nature", level: 1 },
  { id: "rad-rain", character: "雨", forms: ["雨"], pinyin: "yǔ", meaning: "дождь", group: "nature", level: 2 },
  { id: "rad-wind", character: "风", forms: ["风"], pinyin: "fēng", meaning: "ветер", group: "nature", level: 2 },
  { id: "rad-air", character: "气", forms: ["气"], pinyin: "qì", meaning: "воздух, энергия", group: "nature", level: 2 },

  { id: "rad-person", character: "人", forms: ["人", "亻"], pinyin: "rén", meaning: "человек", group: "people", level: 1 },
  { id: "rad-woman", character: "女", forms: ["女"], pinyin: "nǚ", meaning: "женщина", group: "people", level: 1 },
  { id: "rad-child", character: "子", forms: ["子"], pinyin: "zǐ", meaning: "ребёнок", group: "people", level: 1 },
  { id: "rad-hand", character: "手", forms: ["手", "扌"], pinyin: "shǒu", meaning: "рука", group: "people", level: 1 },
  { id: "rad-mouth", character: "口", forms: ["口"], pinyin: "kǒu", meaning: "рот", group: "people", level: 1 },
  { id: "rad-heart", character: "心", forms: ["心", "忄"], pinyin: "xīn", meaning: "сердце, чувства", group: "people", level: 1 },
  { id: "rad-foot", character: "足", forms: ["足"], pinyin: "zú", meaning: "ступня, нога", group: "people", level: 1 },
  { id: "rad-walk", character: "走", forms: ["走"], pinyin: "zǒu", meaning: "идти", group: "people", level: 1 },
  { id: "rad-motion", character: "辶", forms: ["辶"], pinyin: "chuò", meaning: "движение, путь", group: "people", level: 2 },
  { id: "rad-step", character: "彳", forms: ["彳"], pinyin: "chì", meaning: "шаг", group: "people", level: 2 },
  { id: "rad-strength", character: "力", forms: ["力"], pinyin: "lì", meaning: "сила", group: "people", level: 1 },
  { id: "rad-eye", character: "目", forms: ["目"], pinyin: "mù", meaning: "глаз", group: "people", level: 1 },
  { id: "rad-ear", character: "耳", forms: ["耳"], pinyin: "ěr", meaning: "ухо", group: "people", level: 2 },

  { id: "rad-roof", character: "宀", forms: ["宀"], pinyin: "mián", meaning: "крыша", group: "objects", level: 1 },
  { id: "rad-grass", character: "艹", forms: ["艹"], pinyin: "cǎo", meaning: "трава, растения", group: "objects", level: 1 },
  { id: "rad-silk", character: "糸", forms: ["糸", "纟"], pinyin: "mì", meaning: "шёлковая нить", group: "objects", level: 2 },
  { id: "rad-speech", character: "言", forms: ["言", "讠"], pinyin: "yán", meaning: "речь, слово", group: "objects", level: 1 },
  { id: "rad-food", character: "食", forms: ["食", "饣"], pinyin: "shí", meaning: "еда", group: "objects", level: 1 },
  { id: "rad-clothes", character: "衣", forms: ["衣", "衤"], pinyin: "yī", meaning: "одежда", group: "objects", level: 2 },
  { id: "rad-gate", character: "门", forms: ["门"], pinyin: "mén", meaning: "дверь, ворота", group: "objects", level: 1 },
  { id: "rad-cart", character: "车", forms: ["车"], pinyin: "chē", meaning: "повозка, транспорт", group: "objects", level: 1 },
  { id: "rad-knife", character: "刀", forms: ["刀", "刂"], pinyin: "dāo", meaning: "нож", group: "objects", level: 2 },
  { id: "rad-dish", character: "皿", forms: ["皿"], pinyin: "mǐn", meaning: "сосуд, посуда", group: "objects", level: 2 },
  { id: "rad-shell", character: "贝", forms: ["贝"], pinyin: "bèi", meaning: "раковина, деньги", group: "objects", level: 2 },
  { id: "rad-bamboo", character: "竹", forms: ["竹"], pinyin: "zhú", meaning: "бамбук", group: "objects", level: 2 },
  { id: "rad-rice", character: "米", forms: ["米"], pinyin: "mǐ", meaning: "рис", group: "objects", level: 1 },

  { id: "rad-one", character: "一", forms: ["一"], pinyin: "yī", meaning: "один, горизонталь", group: "form", level: 1 },
  { id: "rad-two", character: "二", forms: ["二"], pinyin: "èr", meaning: "два", group: "form", level: 1 },
  { id: "rad-big", character: "大", forms: ["大"], pinyin: "dà", meaning: "большой", group: "form", level: 1 },
  { id: "rad-small", character: "小", forms: ["小"], pinyin: "xiǎo", meaning: "маленький", group: "form", level: 1 },
  { id: "rad-up", character: "上", forms: ["上"], pinyin: "shàng", meaning: "верх, над", group: "form", level: 1 },
  { id: "rad-down", character: "下", forms: ["下"], pinyin: "xià", meaning: "низ, под", group: "form", level: 1 },
  { id: "rad-middle", character: "中", forms: ["中"], pinyin: "zhōng", meaning: "середина", group: "form", level: 1 },
  { id: "rad-enclosure", character: "囗", forms: ["囗"], pinyin: "wéi", meaning: "ограда, окружение", group: "form", level: 2 },
  { id: "rad-action", character: "攵", forms: ["攵"], pinyin: "pū", meaning: "действие, удар", group: "form", level: 2 }
];

const characters = [
  { id: "h1-ni", character: "你", pinyin: "nǐ", meaning: "ты", level: 1 },
  { id: "h1-wo", character: "我", pinyin: "wǒ", meaning: "я", level: 1 },
  { id: "h1-ta", character: "他", pinyin: "tā", meaning: "он", level: 1 },
  { id: "h1-hao", character: "好", pinyin: "hǎo", meaning: "хороший, хорошо", level: 1 },
  { id: "h1-shi", character: "是", pinyin: "shì", meaning: "быть, являться", level: 1 },
  { id: "h1-bu", character: "不", pinyin: "bù", meaning: "не", level: 1 },
  { id: "h1-you", character: "有", pinyin: "yǒu", meaning: "иметь, есть", level: 1 },
  { id: "h1-zai", character: "在", pinyin: "zài", meaning: "находиться, в", level: 1 },
  { id: "h1-lai", character: "来", pinyin: "lái", meaning: "приходить", level: 1 },
  { id: "h1-qu", character: "去", pinyin: "qù", meaning: "уходить, ехать", level: 1 },
  { id: "h1-kan", character: "看", pinyin: "kàn", meaning: "смотреть, читать", level: 1 },
  { id: "h1-chi", character: "吃", pinyin: "chī", meaning: "есть", level: 1 },
  { id: "h1-he", character: "喝", pinyin: "hē", meaning: "пить", level: 1 },
  { id: "h1-xue", character: "学", pinyin: "xué", meaning: "учиться", level: 1 },
  { id: "h1-sheng", character: "生", pinyin: "shēng", meaning: "рождаться, ученик", level: 1 },

  { id: "h2-jia", character: "家", pinyin: "jiā", meaning: "дом, семья", level: 2 },
  { id: "h2-you", character: "友", pinyin: "yǒu", meaning: "друг", level: 2 },
  { id: "h2-gong", character: "工", pinyin: "gōng", meaning: "труд, работа", level: 2 },
  { id: "h2-zuo", character: "作", pinyin: "zuò", meaning: "делать, создавать", level: 2 },
  { id: "h2-xiao", character: "校", pinyin: "xiào", meaning: "школа", level: 2 },
  { id: "h2-lao", character: "老", pinyin: "lǎo", meaning: "старый", level: 2 },
  { id: "h2-shi", character: "师", pinyin: "shī", meaning: "учитель, мастер", level: 2 },
  { id: "h2-shu", character: "书", pinyin: "shū", meaning: "книга", level: 2 },
  { id: "h2-che", character: "车", pinyin: "chē", meaning: "машина, транспорт", level: 2 },
  { id: "h2-lu", character: "路", pinyin: "lù", meaning: "дорога", level: 2 },
  { id: "h2-kai", character: "开", pinyin: "kāi", meaning: "открывать", level: 2 },
  { id: "h2-zhu", character: "住", pinyin: "zhù", meaning: "жить", level: 2 },
  { id: "h2-mai", character: "买", pinyin: "mǎi", meaning: "покупать", level: 2 },
  { id: "h2-qian", character: "钱", pinyin: "qián", meaning: "деньги", level: 2 },
  { id: "h2-wen", character: "问", pinyin: "wèn", meaning: "спрашивать", level: 2 },

  { id: "h3-ti", character: "题", pinyin: "tí", meaning: "тема, вопрос", level: 3 },
  { id: "h3-ke", character: "课", pinyin: "kè", meaning: "урок", level: 3 },
  { id: "h3-xi", character: "习", pinyin: "xí", meaning: "упражняться", level: 3 },
  { id: "h3-jin", character: "进", pinyin: "jìn", meaning: "входить, продвигаться", level: 3 },
  { id: "h3-yuan", character: "远", pinyin: "yuǎn", meaning: "далёкий", level: 3 },
  { id: "h3-lv", character: "旅", pinyin: "lǚ", meaning: "путешествие", level: 3 },
  { id: "h3-yun", character: "运", pinyin: "yùn", meaning: "перевозить, движение", level: 3 },
  { id: "h3-dong", character: "动", pinyin: "dòng", meaning: "двигаться", level: 3 },
  { id: "h3-bing", character: "病", pinyin: "bìng", meaning: "болезнь", level: 3 },
  { id: "h3-yao", character: "药", pinyin: "yào", meaning: "лекарство", level: 3 },
  { id: "h3-chuan", character: "穿", pinyin: "chuān", meaning: "надевать, проходить", level: 3 },
  { id: "h3-xi-wash", character: "洗", pinyin: "xǐ", meaning: "мыть", level: 3 },
  { id: "h3-bang", character: "帮", pinyin: "bāng", meaning: "помогать", level: 3 },
  { id: "h3-shi", character: "始", pinyin: "shǐ", meaning: "начинать", level: 3 },
  { id: "h3-xu", character: "需", pinyin: "xū", meaning: "нуждаться", level: 3 },

  { id: "h4-yi", character: "议", pinyin: "yì", meaning: "обсуждать", level: 4 },
  { id: "h4-lun", character: "论", pinyin: "lùn", meaning: "обсуждение, теория", level: 4 },
  { id: "h4-jing", character: "经", pinyin: "jīng", meaning: "проходить, опыт", level: 4 },
  { id: "h4-huan", character: "环", pinyin: "huán", meaning: "кольцо, окружение", level: 4 },
  { id: "h4-jing-border", character: "境", pinyin: "jìng", meaning: "граница, среда", level: 4 },
  { id: "h4-ke", character: "科", pinyin: "kē", meaning: "наука, предмет", level: 4 },
  { id: "h4-ji", character: "技", pinyin: "jì", meaning: "навык, техника", level: 4 },
  { id: "h4-guan", character: "管", pinyin: "guǎn", meaning: "управлять", level: 4 },
  { id: "h4-li", character: "理", pinyin: "lǐ", meaning: "принцип, управлять", level: 4 },
  { id: "h4-she", character: "社", pinyin: "shè", meaning: "общество", level: 4 },
  { id: "h4-hui", character: "会", pinyin: "huì", meaning: "уметь, встреча", level: 4 },
  { id: "h4-lian", character: "联", pinyin: "lián", meaning: "соединять, связывать", level: 4 },

  { id: "h5-ze", character: "责", pinyin: "zé", meaning: "ответственность", level: 5 },
  { id: "h5-ren", character: "任", pinyin: "rèn", meaning: "обязанность, назначать", level: 5 },
  { id: "h5-quan", character: "权", pinyin: "quán", meaning: "право, власть", level: 5 },
  { id: "h5-li", character: "利", pinyin: "lì", meaning: "польза, выгода", level: 5 },
  { id: "h5-zheng", character: "政", pinyin: "zhèng", meaning: "политика, управление", level: 5 },
  { id: "h5-fa", character: "法", pinyin: "fǎ", meaning: "закон, способ", level: 5 },
  { id: "h5-lv", character: "律", pinyin: "lǜ", meaning: "закон, правило", level: 5 },
  { id: "h5-zi", character: "资", pinyin: "zī", meaning: "ресурсы, средства", level: 5 },
  { id: "h5-yuan", character: "源", pinyin: "yuán", meaning: "источник", level: 5 },
  { id: "h5-yan", character: "研", pinyin: "yán", meaning: "исследовать", level: 5 },
  { id: "h5-jiu", character: "究", pinyin: "jiū", meaning: "исследовать до конца", level: 5 },
  { id: "h5-guan", character: "观", pinyin: "guān", meaning: "наблюдать, взгляд", level: 5 },

  { id: "h6-zhe", character: "哲", pinyin: "zhé", meaning: "мудрость, философия", level: 6 },
  { id: "h6-ji", character: "辑", pinyin: "jí", meaning: "редактировать, собирать", level: 6 },
  { id: "h6-heng", character: "衡", pinyin: "héng", meaning: "равновесие, измерять", level: 6 },
  { id: "h6-qu", character: "趋", pinyin: "qū", meaning: "стремиться, тенденция", level: 6 },
  { id: "h6-shi", character: "势", pinyin: "shì", meaning: "положение, сила", level: 6 },
  { id: "h6-ce", character: "策", pinyin: "cè", meaning: "стратегия, план", level: 6 },
  { id: "h6-lue", character: "略", pinyin: "lüè", meaning: "стратегия, кратко", level: 6 },
  { id: "h6-wei", character: "维", pinyin: "wéi", meaning: "поддерживать", level: 6 },
  { id: "h6-hu", character: "护", pinyin: "hù", meaning: "защищать", level: 6 },
  { id: "h6-rong", character: "融", pinyin: "róng", meaning: "сливаться, соединяться", level: 6 },
  { id: "h6-zong", character: "综", pinyin: "zōng", meaning: "обобщать", level: 6 },
  { id: "h6-he", character: "合", pinyin: "hé", meaning: "соединять, подходить", level: 6 },

  { id: "h7-jian", character: "鉴", pinyin: "jiàn", meaning: "рассматривать, оценивать", level: 7 },
  { id: "h7-bian", character: "辨", pinyin: "biàn", meaning: "различать", level: 7 },
  { id: "h7-zhan", character: "瞻", pinyin: "zhān", meaning: "смотреть вперёд", level: 7 },
  { id: "h7-zhu", character: "瞩", pinyin: "zhǔ", meaning: "внимательно смотреть", level: 7 },
  { id: "h7-yun", character: "蕴", pinyin: "yùn", meaning: "содержать, накапливать", level: 7 },
  { id: "h7-han", character: "涵", pinyin: "hán", meaning: "вмещать, охватывать", level: 7 },
  { id: "h7-zhen", character: "臻", pinyin: "zhēn", meaning: "достигать", level: 7 },
  { id: "h7-chan", character: "阐", pinyin: "chǎn", meaning: "разъяснять", level: 7 },
  { id: "h7-shi", character: "释", pinyin: "shì", meaning: "объяснять, освобождать", level: 7 },
  { id: "h7-wo", character: "斡", pinyin: "wò", meaning: "посредничать, вращать", level: 7 },
  { id: "h7-xuan", character: "旋", pinyin: "xuán", meaning: "вращаться", level: 7 },
  { id: "h7-shu", character: "梳", pinyin: "shū", meaning: "расчёсывать", level: 7 }
];

const elements = {
  modeTabs: document.querySelector("#writing-mode-tabs"),
  levelPicker: document.querySelector("#writing-level-picker"),
  levelBadge: document.querySelector("#writing-level-badge"),
  search: document.querySelector("#writing-search"),
  groupFilters: document.querySelector("#writing-group-filters"),
  grid: document.querySelector("#writing-card-grid"),
  empty: document.querySelector("#writing-empty"),
  libraryKicker: document.querySelector("#writing-library-kicker"),
  libraryTitle: document.querySelector("#writing-library-title"),
  resultCount: document.querySelector("#writing-result-count"),
  visibleCount: document.querySelector("#writing-visible-count"),
  completedCount: document.querySelector("#writing-completed-count"),
  trainerKind: document.querySelector("#trainer-kind"),
  trainerCharacter: document.querySelector("#trainer-character"),
  trainerPinyin: document.querySelector("#trainer-pinyin"),
  trainerMeaning: document.querySelector("#trainer-meaning"),
  trainerState: document.querySelector("#trainer-state"),
  trainerVariants: document.querySelector("#trainer-variants"),
  trainerStroke: document.querySelector("#trainer-stroke"),
  trainerMistakes: document.querySelector("#trainer-mistakes"),
  trainerNote: document.querySelector("#trainer-note"),
  target: document.querySelector("#hanzi-target"),
  stage: document.querySelector("#hanzi-stage"),
  loading: document.querySelector("#hanzi-loading"),
  startButton: document.querySelector("#start-quiz-button"),
  animateButton: document.querySelector("#animate-button"),
  resetButton: document.querySelector("#reset-button")
};

const state = {
  mode: "radicals",
  level: 1,
  group: "all",
  query: "",
  activeItem: radicals[0],
  activeGlyph: radicals[0].character,
  writer: null,
  renderToken: 0,
  correctStrokes: 0,
  mistakes: 0,
  completed: new Set(JSON.parse(localStorage.getItem("langgym-writing-completed") || "[]"))
};

function normalized(value) {
  return value.toLocaleLowerCase("ru").trim();
}

function getVisibleItems() {
  const source = state.mode === "radicals"
    ? radicals.filter((item) => item.level <= state.level)
    : characters.filter((item) => item.level === state.level);
  const query = normalized(state.query);

  return source.filter((item) => {
    if (state.mode === "radicals" && state.group !== "all" && item.group !== state.group) return false;
    if (!query) return true;
    const searchable = [item.character, item.pinyin, item.meaning, ...(item.forms || [])].join(" ").toLocaleLowerCase("ru");
    return searchable.includes(query);
  });
}

function renderGroupFilters() {
  elements.groupFilters.hidden = state.mode !== "radicals";
  elements.groupFilters.innerHTML = "";
  if (state.mode !== "radicals") return;

  Object.entries(radicalGroups).forEach(([key, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(state.group === key));
    button.addEventListener("click", () => {
      state.group = key;
      renderLibrary();
    });
    elements.groupFilters.appendChild(button);
  });
}

function renderLibrary() {
  const items = getVisibleItems();
  elements.grid.innerHTML = "";
  elements.empty.hidden = items.length > 0;
  elements.resultCount.textContent = `${items.length} ${items.length === 1 ? "знак" : "знаков"}`;
  elements.visibleCount.textContent = items.length;
  elements.libraryKicker.textContent = state.mode === "radicals" ? "Стартовый набор" : `HSK 3.0 · Уровень ${state.level === 7 ? "7–9" : state.level}`;
  elements.libraryTitle.textContent = state.mode === "radicals" ? "Частые ключи" : "Иероглифы для письма";

  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "writing-card";
    if (item.id === state.activeItem?.id) button.classList.add("active");
    if (state.completed.has(item.id)) button.classList.add("completed");
    button.setAttribute("aria-pressed", String(item.id === state.activeItem?.id));

    const glyph = document.createElement("strong");
    glyph.lang = "zh-Hans";
    glyph.textContent = item.character;
    const copy = document.createElement("span");
    const pinyin = document.createElement("b");
    pinyin.textContent = item.pinyin;
    const meaning = document.createElement("small");
    meaning.textContent = item.meaning;
    copy.append(pinyin, meaning);
    button.append(glyph, copy);

    button.addEventListener("click", () => selectItem(item));
    elements.grid.appendChild(button);
  });

  renderGroupFilters();
  updateCompletedCount();
}

function selectItem(item, glyph = item.character) {
  state.activeItem = item;
  state.activeGlyph = glyph;
  elements.trainerCharacter.textContent = glyph;
  elements.trainerPinyin.textContent = item.pinyin;
  elements.trainerMeaning.textContent = item.meaning;
  elements.trainerKind.textContent = state.mode === "radicals"
    ? `Ключ · ${radicalGroups[item.group].toLocaleLowerCase("ru")}`
    : `HSK 3.0 · уровень ${item.level === 7 ? "7–9" : item.level}`;
  renderVariants(item);
  renderLibrary();
  createWriter();
}

function renderVariants(item) {
  elements.trainerVariants.innerHTML = "";
  const forms = item.forms || [item.character];
  if (forms.length < 2) {
    elements.trainerVariants.hidden = true;
    return;
  }

  elements.trainerVariants.hidden = false;
  const label = document.createElement("span");
  label.textContent = "Форма";
  elements.trainerVariants.appendChild(label);
  forms.forEach((form) => {
    const button = document.createElement("button");
    button.type = "button";
    button.lang = "zh-Hans";
    button.textContent = form;
    button.setAttribute("aria-pressed", String(form === state.activeGlyph));
    button.addEventListener("click", () => selectItem(item, form));
    elements.trainerVariants.appendChild(button);
  });
}

function setTrainerState(message, status = "ready") {
  elements.trainerState.textContent = message;
  elements.trainerState.dataset.status = status;
}

function resetFeedback() {
  state.correctStrokes = 0;
  state.mistakes = 0;
  elements.trainerStroke.textContent = "0";
  elements.trainerMistakes.textContent = "0";
}

function createWriter() {
  const token = ++state.renderToken;
  resetFeedback();
  elements.target.innerHTML = "";
  elements.loading.hidden = false;
  setTrainerState("Загрузка черт…", "loading");

  if (!window.HanziWriter) {
    elements.loading.textContent = "Не удалось загрузить Hanzi Writer";
    setTrainerState("Нет соединения", "error");
    return;
  }

  const size = Math.min(360, Math.max(250, elements.stage.clientWidth - 48));
  elements.target.style.width = `${size}px`;
  elements.target.style.height = `${size}px`;

  state.writer = window.HanziWriter.create(elements.target, state.activeGlyph, {
    width: size,
    height: size,
    padding: Math.round(size * 0.08),
    showOutline: true,
    showCharacter: false,
    strokeColor: "#102f28",
    radicalColor: "#d74b35",
    outlineColor: "#cdd5cd",
    drawingColor: "#116a53",
    highlightColor: "#e2b74c",
    highlightCompleteColor: "#73c3ac",
    drawingWidth: Math.max(5, Math.round(size / 55)),
    strokeAnimationSpeed: 1.15,
    delayBetweenStrokes: 180,
    showHintAfterMisses: 2,
    onLoadCharDataSuccess() {
      if (token !== state.renderToken) return;
      elements.loading.hidden = true;
      setTrainerState("Готово к обводке");
      startQuiz();
    },
    onLoadCharDataError() {
      if (token !== state.renderToken) return;
      elements.loading.textContent = "Для этой формы пока нет данных о чертах";
      elements.loading.hidden = false;
      setTrainerState("Форма недоступна", "error");
    }
  });
}

function startQuiz() {
  if (!state.writer) return;
  resetFeedback();
  setTrainerState("Обводи по контуру", "active");
  elements.trainerNote.textContent = "Проведи первую черту по бледному контуру. После двух ошибок появится подсказка.";
  state.writer.quiz({
    showHintAfterMisses: 2,
    onCorrectStroke(data) {
      state.correctStrokes = data.strokeNum + 1;
      elements.trainerStroke.textContent = state.correctStrokes;
    },
    onMistake() {
      state.mistakes += 1;
      elements.trainerMistakes.textContent = state.mistakes;
      setTrainerState("Попробуй ещё раз", "mistake");
    },
    onComplete(summary) {
      state.completed.add(state.activeItem.id);
      localStorage.setItem("langgym-writing-completed", JSON.stringify([...state.completed]));
      setTrainerState("Знак завершён", "complete");
      elements.trainerNote.textContent = summary.totalMistakes
        ? `Готово. Ошибок: ${summary.totalMistakes}. Можно повторить знак ещё раз.`
        : "Готово без ошибок. Отличная точность.";
      renderLibrary();
    }
  });
}

function animateCharacter() {
  if (!state.writer) return;
  state.writer.cancelQuiz();
  resetFeedback();
  setTrainerState("Смотри порядок черт", "active");
  state.writer.animateCharacter({
    onComplete() {
      setTrainerState("Теперь повтори сам");
      elements.trainerNote.textContent = "Нажми «Обводить», чтобы повторить знак по памяти.";
    }
  });
}

function updateCompletedCount() {
  const activeIds = new Set((state.mode === "radicals" ? radicals : characters).map((item) => item.id));
  elements.completedCount.textContent = [...state.completed].filter((id) => activeIds.has(id)).length;
}

function setMode(mode) {
  state.mode = mode;
  state.group = "all";
  state.query = "";
  elements.search.value = "";
  elements.modeTabs.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
  const firstItem = getVisibleItems()[0];
  if (firstItem) selectItem(firstItem);
  else renderLibrary();
}

function setLevel(level) {
  state.level = level;
  elements.levelBadge.textContent = `HSK 3.0 · Ур. ${level === 7 ? "7–9" : level}`;
  elements.levelPicker.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.level) === level));
  });
  const firstItem = getVisibleItems()[0];
  if (firstItem) selectItem(firstItem);
  else renderLibrary();
}

elements.modeTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-mode]");
  if (button) setMode(button.dataset.mode);
});

elements.levelPicker.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-level]");
  if (button) setLevel(Number(button.dataset.level));
});

elements.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderLibrary();
});

elements.startButton.addEventListener("click", startQuiz);
elements.animateButton.addEventListener("click", animateCharacter);
elements.resetButton.addEventListener("click", createWriter);

let resizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(createWriter, 180);
});

renderLibrary();
selectItem(radicals[0]);
