/* =============================================
   SKIPSLIM — Fitness App JS with Multi-language
   ============================================= */

// ---- DATA ----
const WEEKS_DATA = [
  {
    title: 'Неделя 1', subtitle: 'Начало пути', difficulty: 'Лёгкая', badge: 'easy',
    exercises: [
      { icon: '🪢', name: 'Скакалка', param: '30 сек × 5', workTime: 30, rounds: 5 },
      { icon: '🦵', name: 'Приседания', param: '10 × 3', workTime: 30, rounds: 3 },
      { icon: '🏋️', name: 'Планка', param: '20 сек × 3', workTime: 20, rounds: 3 }
    ],
    restDays: [6, 7], totalDays: 7
  },
  {
    title: 'Неделя 2', subtitle: 'Набираем темп', difficulty: 'Средняя', badge: 'medium',
    exercises: [
      { icon: '🪢', name: 'Скакалка', param: '45 сек × 6', workTime: 45, rounds: 6 },
      { icon: '🦵', name: 'Приседания', param: '15 × 3', workTime: 35, rounds: 3 },
      { icon: '🏋️', name: 'Планка', param: '30 сек × 3', workTime: 30, rounds: 3 },
      { icon: '🦿', name: 'Выпады', param: '10 × 2', workTime: 30, rounds: 2 }
    ],
    restDays: [7], totalDays: 7
  },
  {
    title: 'Неделя 3', subtitle: 'Полная сила', difficulty: 'Сложная', badge: 'hard',
    exercises: [
      { icon: '🪢', name: 'Скакалка', param: '60 сек × 7', workTime: 60, rounds: 7 },
      { icon: '🦵', name: 'Приседания', param: '20 × 3', workTime: 40, rounds: 3 },
      { icon: '🏋️', name: 'Планка', param: '40 сек × 3', workTime: 40, rounds: 3 },
      { icon: '🦿', name: 'Выпады', param: '12 × 3', workTime: 35, rounds: 3 }
    ],
    restDays: [7], totalDays: 7
  },
  {
    title: 'Неделя 4', subtitle: 'Финальный рывок', difficulty: 'Интенсивная', badge: 'intense',
    exercises: [
      { icon: '🪢', name: 'Скакалка', param: '90 сек × 8', workTime: 90, rounds: 8 },
      { icon: '🦵', name: 'Приседания', param: '25 × 3', workTime: 50, rounds: 3 },
      { icon: '🏋️', name: 'Планка', param: '60 сек × 3', workTime: 60, rounds: 3 },
      { icon: '🦿', name: 'Выпады', param: '15 × 3', workTime: 45, rounds: 3 }
    ],
    restDays: [7], totalDays: 7
  }
];

const BADGE_CONFIG = {
  first:  { icon: '🌸', label: 'Первый шаг', desc: 'Первая тренировка выполнена!' },
  week1:  { icon: '🌷', label: 'Неделя 1', desc: 'Неделя 1 завершена!' },
  streak3:{ icon: '🔥', label: '3 дня подряд', desc: '3 дня без пропуска!' },
  streak7:{ icon: '⚡', label: '7 дней подряд', desc: 'Недельная серия!' },
  week2:  { icon: '🌺', label: 'Неделя 2', desc: 'Неделя 2 завершена!' },
  half:   { icon: '🌙', label: '50% программы', desc: 'Половина пути!' },
  week3:  { icon: '🌸', label: 'Неделя 3', desc: 'Неделя 3 завершена!' },
  finish: { icon: '👑', label: 'Программа!', desc: 'Весь курс завершён!' }
};

// =============================================
//   MULTI-LANGUAGE SYSTEM (RU / KZ)
// =============================================

const translations = {
  ru: {
    'nav.home': 'Главная',
    'nav.program': 'Программа',
    'nav.timer': 'Таймер',
    'nav.calendar': 'Календарь',
    'nav.progress': 'Прогресс',
    'nav.reset': 'Сбросить',
    'ob.title': 'SkipSlim',
    'ob.subtitle': 'Похудение дома со скакалкой',
    'ob.step1.title': 'Привет, красотка!',
    'ob.step1.text': 'Твоя 4-недельная программа похудения дома. Только скакалка и сила воли.',
    'ob.step2.title': 'Как это работает',
    'ob.step2.text': 'Ежедневные тренировки 20–30 минут. Прогрессия нагрузки каждую неделю. Результат — через 4 недели.',
    'ob.step3.title': 'Ты готова?',
    'ob.step3.text': 'Трекер дней, таймер, статистика — всё в одном месте. Начнём вместе!',
    'ob.btn.next': 'Далее',
    'ob.btn.start': '🚀 Начать!',
    'hero.badge': '4-недельная программа',
    'hero.title': 'Программа<br/><em>похудения дома</em>',
    'hero.subtitle': 'Тренировки со скакалкой и своим весом · Без зала · Дома',
    'hero.done': 'выполнено',
    'hero.streak': 'дней подряд',
    'hero.week': 'неделя',
    'hero.cta': 'Начать сегодня',
    'hero.status.done': '✅ Выполнено!',
    'hero.status.notdone': 'Тренировка не выполнена',
    'today.label': 'Сегодняшняя тренировка',
    'today.badge.done': '✅ Выполнено',
    'today.badge.rest': '😴 День отдыха',
    'today.badge.notdone': 'Не выполнено',
    'today.rest': 'Сегодня день отдыха',
    'today.rest.detail': 'Восстановление',
    'today.btn.timer': '🕐 Открыть таймер',
    'today.btn.mark': '✓ Отметить выполнено',
    'today.btn.already': '✓ Уже выполнено',
    'missed.title': 'Ты пропустила {count} {days}',
    'missed.sub': 'Главное — вернуться! Даже один пропуск — это не конец.',
    'missed.btn': 'Продолжить',
    'missed.days.1': 'день',
    'missed.days.2': 'дня',
    'missed.days.3': 'дней',
    'journey.title': 'Твой путь за 4 недели',
    'journey.week1': 'Старт',
    'journey.week1.desc': 'Разгон',
    'journey.week2': 'Ускорение',
    'journey.week2.desc': 'Привычка',
    'journey.week3': 'Темп',
    'journey.week3.desc': 'Сила',
    'journey.week4': 'Финал',
    'journey.week4.desc': 'Результат',
    'badges.title': 'Достижения',
    'badge.first': 'Первый шаг',
    'badge.week1': 'Неделя 1',
    'badge.streak3': '3 дня подряд',
    'badge.streak7': '7 дней подряд',
    'badge.week2': 'Неделя 2',
    'badge.half': '50% программы',
    'badge.week3': 'Неделя 3',
    'badge.finish': 'Программа!',
    'program.title': 'Программа',
    'program.subtitle': '4 недели · Прогрессия нагрузки',
    'week.easy': 'Лёгкая',
    'week.medium': 'Средняя',
    'week.hard': 'Сложная',
    'week.intense': 'Интенсивная',
    'week.btn.start': '▶ Начать',
    'week.btn.mark': '✓ Отметить',
    'week.btn.done': '✅ Выполнено',
    'timer.title': 'Таймер',
    'timer.subtitle': 'Интервальный тренировочный таймер',
    'timer.select': 'Выбери неделю:',
    'timer.week': 'Нед.',
    'timer.ready': 'Готова к тренировке?',
    'timer.work': 'Работа',
    'timer.rest': 'Отдых',
    'timer.round': 'Раунд',
    'timer.queue.title': 'Очередь упражнений',
    'timer.btn.done': '✓ Тренировка завершена!',
    'timer.finished': '🎉 Тренировка завершена!',
    'timer.finished.phase': 'Готово',
    'calendar.title': 'Календарь',
    'calendar.subtitle': 'История активности',
    'cal.streak': 'серия',
    'cal.done': 'выполнено',
    'cal.missed': 'пропущено',
    'cal.percent': 'план',
    'cal.legend.done': 'Выполнено',
    'cal.legend.missed': 'Пропущено',
    'cal.legend.today': 'Сегодня',
    'cal.legend.rest': 'Отдых',
    'cal.activity': 'Активность (28 дней)',
    'progress.title': 'Прогресс',
    'progress.subtitle': 'Твои результаты',
    'progress.total': 'Общий прогресс программы',
    'progress.remaining': 'дней осталось до конца программы',
    'progress.workouts': 'тренировок',
    'progress.streak': 'дней подряд',
    'progress.week': 'неделя',
    'progress.missed': 'пропусков',
    'progress.weeks': 'Прогресс по неделям',
    'progress.tips.title': '💡 Советы перед тренировкой',
    'progress.tips.1': 'Разомнись 2–3 минуты перед началом',
    'progress.tips.2': 'Пей воду каждые 10 минут',
    'progress.tips.3': 'Скакалку держи расслабленно',
    'progress.tips.4': 'При боли в суставах — уменьши темп',
    'progress.tips.5': 'После тренировки потянись 5 минут',
    'progress.reset': '🗑 Сбросить весь прогресс',
    'modal.great': 'Отлично!',
    'modal.workout.done': 'Тренировка выполнена! Ты молодец!',
    'modal.continue': 'Продолжить',
    'modal.reset.title': 'Сбросить прогресс?',
    'modal.reset.text': 'Все данные о тренировках будут удалены. Это нельзя отменить.',
    'modal.reset.confirm': 'Сбросить',
    'modal.reset.cancel': 'Отмена',
    'week1.title': 'Неделя 1',
    'week1.subtitle': 'Начало пути',
    'week2.title': 'Неделя 2',
    'week2.subtitle': 'Набираем темп',
    'week3.title': 'Неделя 3',
    'week3.subtitle': 'Полная сила',
    'week4.title': 'Неделя 4',
    'week4.subtitle': 'Финальный рывок',
    'ex.jumprope': 'Скакалка',
    'ex.squats': 'Приседания',
    'ex.plank': 'Планка',
    'ex.lunges': 'Выпады',
    'ex.rest': 'Отдых',
    'success.week': 'Неделя {week} отмечена как выполненная! 🎉',
    'success.workout': 'Отличная работа! Тренировка засчитана! 💪',
    'success.reset': 'Прогресс сброшен. Начинай заново! 💪'
  },
  kz: {
    'nav.home': 'Басты бет',
    'nav.program': 'Бағдарлама',
    'nav.timer': 'Таймер',
    'nav.calendar': 'Күнтізбе',
    'nav.progress': 'Прогресс',
    'nav.reset': 'Қалпына келтіру',
    'ob.title': 'SkipSlim',
    'ob.subtitle': 'Үйде секіргішпен арықтау',
    'ob.step1.title': 'Сәлем, сұлу!',
    'ob.step1.text': 'Үйде арықтаудың 4 апталық бағдарламасы. Тек секіргіш және ерік күші.',
    'ob.step2.title': 'Бұл қалай жұмыс істейді',
    'ob.step2.text': 'Күнделікті 20–30 минуттық жаттығулар. Жүктеме апта сайын артады. Нәтиже — 4 аптадан кейін.',
    'ob.step3.title': 'Дайынсың ба?',
    'ob.step3.text': 'Күн трекері, таймер, статистика — бәрі бір жерде. Бірге бастайық!',
    'ob.btn.next': 'Келесі',
    'ob.btn.start': '🚀 Бастау!',
    'hero.badge': '4 апталық бағдарлама',
    'hero.title': 'Үйде <em>арықтау</em> бағдарламасы',
    'hero.subtitle': 'Секіргіш және дене салмағымен жаттығулар · Залсыз · Үйде',
    'hero.done': 'орындалды',
    'hero.streak': 'күн қатарынан',
    'hero.week': 'апта',
    'hero.cta': 'Бүгін бастау',
    'hero.status.done': '✅ Орындалды!',
    'hero.status.notdone': 'Жаттығу орындалмады',
    'today.label': 'Бүгінгі жаттығу',
    'today.badge.done': '✅ Орындалды',
    'today.badge.rest': '😴 Демалыс күні',
    'today.badge.notdone': 'Орындалмады',
    'today.rest': 'Бүгін демалыс күні',
    'today.rest.detail': 'Қалпына келу',
    'today.btn.timer': '🕐 Таймерді ашу',
    'today.btn.mark': '✓ Орындалды деп белгілеу',
    'today.btn.already': '✓ Қазірдің өзінде орындалды',
    'missed.title': 'Сіз {count} {days} жіберіп алдыңыз',
    'missed.sub': 'Ең бастысы — оралу! Тіпті бір жіберу — ақыр соңы емес.',
    'missed.btn': 'Жалғастыру',
    'missed.days.1': 'күн',
    'missed.days.2': 'күн',
    'missed.days.3': 'күн',
    'journey.title': '4 апталық жолың',
    'journey.week1': 'Бастау',
    'journey.week1.desc': 'Жылдамдату',
    'journey.week2': 'Жеделдету',
    'journey.week2.desc': 'Әдет',
    'journey.week3': 'Қарқын',
    'journey.week3.desc': 'Күш',
    'journey.week4': 'Финал',
    'journey.week4.desc': 'Нәтиже',
    'badges.title': 'Жетістіктер',
    'badge.first': 'Алғашқы қадам',
    'badge.week1': '1-апта',
    'badge.streak3': '3 күн қатарынан',
    'badge.streak7': '7 күн қатарынан',
    'badge.week2': '2-апта',
    'badge.half': 'Бағдарламаның 50%',
    'badge.week3': '3-апта',
    'badge.finish': 'Бағдарлама!',
    'program.title': 'Бағдарлама',
    'program.subtitle': '4 апта · Жүктеме прогрессиясы',
    'week.easy': 'Жеңіл',
    'week.medium': 'Орташа',
    'week.hard': 'Қиын',
    'week.intense': 'Қарқынды',
    'week.btn.start': '▶ Бастау',
    'week.btn.mark': '✓ Белгілеу',
    'week.btn.done': '✅ Орындалды',
    'timer.title': 'Таймер',
    'timer.subtitle': 'Интервалды жаттығу таймері',
    'timer.select': 'Аптаны таңда:',
    'timer.week': 'Апт.',
    'timer.ready': 'Жаттығуға дайынсың ба?',
    'timer.work': 'Жұмыс',
    'timer.rest': 'Демалыс',
    'timer.round': 'Раунд',
    'timer.queue.title': 'Жаттығулар кезегі',
    'timer.btn.done': '✓ Жаттығу аяқталды!',
    'timer.finished': '🎉 Жаттығу аяқталды!',
    'timer.finished.phase': 'Дайын',
    'calendar.title': 'Күнтізбе',
    'calendar.subtitle': 'Белсенділік тарихы',
    'cal.streak': 'серия',
    'cal.done': 'орындалды',
    'cal.missed': 'жіберілді',
    'cal.percent': 'жоспар',
    'cal.legend.done': 'Орындалды',
    'cal.legend.missed': 'Жіберілді',
    'cal.legend.today': 'Бүгін',
    'cal.legend.rest': 'Демалыс',
    'cal.activity': 'Белсенділік (28 күн)',
    'progress.title': 'Прогресс',
    'progress.subtitle': 'Сенің нәтижелерің',
    'progress.total': 'Бағдарламаның жалпы прогрессі',
    'progress.remaining': 'күн қалды бағдарлама аяқталғанша',
    'progress.workouts': 'жаттығу',
    'progress.streak': 'күн қатарынан',
    'progress.week': 'апта',
    'progress.missed': 'жіберу',
    'progress.weeks': 'Апталар бойынша прогресс',
    'progress.tips.title': '💡 Жаттығу алдындағы кеңестер',
    'progress.tips.1': 'Бастар алдында 2–3 минут жылын',
    'progress.tips.2': 'Әр 10 минут сайын су іш',
    'progress.tips.3': 'Секіргішті босаң ұста',
    'progress.tips.4': 'Буын ауырса — қарқынды азайт',
    'progress.tips.5': 'Жаттығудан кейін 5 минут созыл',
    'progress.reset': '🗑 Барлық прогресті қалпына келтіру',
    'modal.great': 'Керемет!',
    'modal.workout.done': 'Жаттығу орындалды! Жарайсың!',
    'modal.continue': 'Жалғастыру',
    'modal.reset.title': 'Прогресті қалпына келтіру?',
    'modal.reset.text': 'Барлық жаттығу деректері жойылады. Бұл әрекетті қайтару мүмкін емес.',
    'modal.reset.confirm': 'Қалпына келтіру',
    'modal.reset.cancel': 'Болдырмау',
    'week1.title': '1-апта',
    'week1.subtitle': 'Жолдың басы',
    'week2.title': '2-апта',
    'week2.subtitle': 'Қарқын алу',
    'week3.title': '3-апта',
    'week3.subtitle': 'Толық күш',
    'week4.title': '4-апта',
    'week4.subtitle': 'Финалдық серпіліс',
    'ex.jumprope': 'Секіргіш',
    'ex.squats': 'Отжимание',
    'ex.plank': 'Планка',
    'ex.lunges': 'Қарқылдау',
    'ex.rest': 'Демалыс',
    'success.week': '{week}-апта орындалды деп белгіленді! 🎉',
    'success.workout': 'Керемет жұмыс! Жаттығу есепке алынды! 💪',
    'success.reset': 'Прогресс қалпына келтірілді. Қайта баста! 💪'
  }
};

let currentLang = localStorage.getItem('skipslim_lang') || 'ru';

function t(key, replacements = {}) {
  let text = translations[currentLang]?.[key] || translations.ru[key] || key;
  for (const [k, v] of Object.entries(replacements)) {
    text = text.replace(`{${k}}`, v);
  }
  return text;
}
// ---- STATE ----
let state = {
  startDate: null,
  completedDays: {},
  currentWeek: 0,
  streak: 0,
  maxStreak: 0,
  badges: { first: true }
};

// ---- TIMER STATE ----
let timer = {
  weekIdx: 0,
  exerciseIdx: 0,
  roundIdx: 0,
  phase: 'work',
  remaining: 0,
  total: 0,
  running: false,
  interval: null,
  restTime: 45
};

let timerQueue = [];
let timerQueueIdx = 0;

// ---- AUDIO ----
function beep(freq = 880, dur = 200, vol = 0.3) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = freq;
    gain.gain.value = vol;
    osc.start();
    osc.stop(ctx.currentTime + dur / 1000);
    osc.onended = () => ctx.close();
  } catch(e) {}
}
function beepDone() { beep(660,150,0.3); setTimeout(()=>beep(880,300,0.3),200); }
function beepStart() { beep(440,100,0.2); }

// ---- DATE UTILS ----
function toISO(d) {
  return d.toISOString().slice(0,10);
}
function today() { return toISO(new Date()); }
function daysBetween(a, b) {
  const msA = new Date(a).setHours(0,0,0,0);
  const msB = new Date(b).setHours(0,0,0,0);
  return Math.round((msB - msA) / 86400000);
}
function addDays(isoDate, n) {
  const d = new Date(isoDate);
  d.setDate(d.getDate() + n);
  return toISO(d);
}

// ---- STORAGE ----
function saveState() {
  localStorage.setItem('skipslim_state', JSON.stringify(state));
}
function loadState() {
  const raw = localStorage.getItem('skipslim_state');
  if (raw) { state = { ...state, ...JSON.parse(raw) }; }
}
function resetState() {
  state = {
    startDate: today(),
    completedDays: {},
    currentWeek: 0,
    streak: 0,
    maxStreak: 0,
    badges: { first: true }
  };
  saveState();
  showSuccess(t('success.reset'));
}

// ---- COMPUTED ----
function getActiveDayIdx() {
  if (!state.startDate) return 0;
  return Math.max(0, daysBetween(state.startDate, today()));
}
function getProgramDay(dayOffset) {
  return state.startDate ? addDays(state.startDate, dayOffset) : null;
}
function isRestDay(dayOffset) {
  const weekIdx = Math.floor(dayOffset / 7);
  const dayInWeek = (dayOffset % 7) + 1;
  if (weekIdx >= 4) return true;
  return WEEKS_DATA[weekIdx].restDays.includes(dayInWeek);
}
function getCompletedCount() {
  return Object.keys(state.completedDays).length;
}
function getMissedCount() {
  if (!state.startDate) return 0;
  const today_ = today();
  let missed = 0;
  for (let i = 0; i < 28; i++) {
    const d = getProgramDay(i);
    if (!d || d > today_) break;
    if (!isRestDay(i) && !state.completedDays[d]) missed++;
  }
  return missed;
}
function calcStreak() {
  let streak = 0;
  let d = today();
  while (true) {
    const dayOff = daysBetween(state.startDate, d);
    if (dayOff < 0 || dayOff > 27) break;
    if (isRestDay(dayOff)) { d = addDays(d, -1); continue; }
    if (state.completedDays[d]) { streak++; d = addDays(d, -1); }
    else break;
  }
  return streak;
}
function calcPercent() {
  const done = getCompletedCount();
  const total = 20;
  return Math.min(100, Math.round((done / total) * 100));
}
function getWeekProgress(weekIdx) {
  const workDays = [0,1,2,3,4,5].filter(d => !WEEKS_DATA[weekIdx].restDays.includes(d+1));
  const done = workDays.filter(d => {
    const off = weekIdx * 7 + d;
    const dt = getProgramDay(off);
    return dt && state.completedDays[dt];
  }).length;
  return { done, total: workDays.length };
}
function pluralDays(n) {
  if (n === 1) return t('missed.days.1');
  if (n >= 2 && n <= 4) return t('missed.days.2');
  return t('missed.days.3');
}

// ---- LANGUAGE FUNCTIONS ----
function updateAllTexts() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t(key);
      } else {
        el.innerHTML = t(key);
      }
    }
  });
  
  updateWeeksTexts();
  updateExerciseNames();
  updateTimerQueueTexts();
  updateMissedAlertText();
  updateCalendarLegend();
  
  const motiEl = document.getElementById('moti-quote');
  if (motiEl && !motiEl.getAttribute('data-i18n')) {
    const idx = Math.floor(Math.random() * 8);
    motiEl.textContent = t(`moti.${idx}`);
  }
  
  document.querySelectorAll('.hs-label').forEach((el, idx) => {
    if (idx === 0) el.textContent = t('hero.done');
    else if (idx === 1) el.textContent = t('hero.streak');
    else if (idx === 2) el.textContent = t('hero.week');
  });
  
  const pmLabel = document.querySelector('.pm-label');
  if (pmLabel) pmLabel.textContent = t('progress.total');
  
  const ptTitle = document.querySelector('.pt-title');
  if (ptTitle) ptTitle.textContent = t('progress.tips.title');
  
  const ptList = document.querySelectorAll('.pt-list li');
  if (ptList.length) {
    for (let i = 0; i < ptList.length && i < 5; i++) {
      ptList[i].textContent = t(`progress.tips.${i+1}`);
    }
  }
  
  const resetBtns = document.querySelectorAll('#reset-btn-desk, #reset-btn-prog');
  resetBtns.forEach(btn => {
    if (btn.textContent.includes('Сбросить') || btn.textContent.includes('Қалпына') || btn.textContent.includes('🗑')) {
      btn.innerHTML = t('progress.reset');
    }
  });
  
  const modalTitle = document.querySelector('#success-modal .modal-title');
  if (modalTitle) modalTitle.textContent = t('modal.great');
  
  const modalClose = document.querySelector('#modal-close-btn');
  if (modalClose) modalClose.textContent = t('modal.continue');
  
  const resetModalTitle = document.querySelector('#reset-modal .modal-title');
  if (resetModalTitle) resetModalTitle.textContent = t('modal.reset.title');
  
  const resetModalSub = document.querySelector('#reset-modal .modal-sub');
  if (resetModalSub) resetModalSub.textContent = t('modal.reset.text');
  
  const confirmBtn = document.querySelector('#confirm-reset-btn');
  if (confirmBtn) confirmBtn.textContent = t('modal.reset.confirm');
  
  const cancelBtn = document.querySelector('#cancel-reset-btn');
  if (cancelBtn) cancelBtn.textContent = t('modal.reset.cancel');
}

function updateWeeksTexts() {
  const weekCards = document.querySelectorAll('.week-card');
  weekCards.forEach((card, idx) => {
    const weekNum = idx + 1;
    const titleEl = card.querySelector('.wc-title');
    const subtitleEl = card.querySelector('.wc-prog-label span:first-child');
    const badgeEl = card.querySelector('.wc-badge');
    const startBtn = card.querySelector('.wc-start-btn');
    const markBtn = card.querySelector('.wc-mark-btn');
    
    if (titleEl) titleEl.textContent = t(`week${weekNum}.title`);
    if (subtitleEl && idx < 4) subtitleEl.textContent = t(`week${weekNum}.subtitle`);
    
    if (badgeEl) {
      const difficulty = badgeEl.classList.contains('easy') ? 'easy' : 
                        badgeEl.classList.contains('medium') ? 'medium' : 
                        badgeEl.classList.contains('hard') ? 'hard' : 'intense';
      badgeEl.textContent = t(`week.${difficulty}`);
    }
    
    if (startBtn) startBtn.innerHTML = t('week.btn.start');
    
    if (markBtn) {
      if (markBtn.classList.contains('done')) {
        markBtn.innerHTML = t('week.btn.done');
      } else {
        markBtn.innerHTML = t('week.btn.mark');
      }
    }
  });
}

function updateExerciseNames() {
  const exerciseItems = document.querySelectorAll('.tb-ex-item');
  exerciseItems.forEach(item => {
    const nameSpan = item.querySelector('.tb-ex-name');
    const isRestDayText = nameSpan && (nameSpan.textContent === 'Сегодня день отдыха' || nameSpan.textContent === 'Бүгін демалыс күні');
    
    if (nameSpan && !isRestDayText) {
      const exName = nameSpan.textContent;
      let exKey = null;
      if (exName === 'Скакалка' || exName === 'Секіргіш') exKey = 'ex.jumprope';
      else if (exName === 'Приседания' || exName === 'Отжимание') exKey = 'ex.squats';
      else if (exName === 'Планка') exKey = 'ex.plank';
      else if (exName === 'Выпады' || exName === 'Қарқылдау') exKey = 'ex.lunges';
      if (exKey) nameSpan.textContent = t(exKey);
    } else if (nameSpan && isRestDayText) {
      nameSpan.textContent = t('today.rest');
      const detailSpan = item.querySelector('.tb-ex-detail');
      if (detailSpan) detailSpan.textContent = t('today.rest.detail');
    }
  });
}

function updateTimerQueueTexts() {
  const queueItems = document.querySelectorAll('.tq-item');
  queueItems.forEach(item => {
    const nameSpan = item.querySelector('.tq-item-name');
    if (nameSpan) {
      let text = nameSpan.textContent;
      if (text.includes('Отдых') || text.includes('Демалыс')) {
        nameSpan.innerHTML = nameSpan.innerHTML.replace(/Отдых|Демалыс/, t('ex.rest'));
      } else {
        if (text.includes('Скакалка') || text.includes('Секіргіш')) {
          nameSpan.innerHTML = nameSpan.innerHTML.replace(/Скакалка|Секіргіш/, t('ex.jumprope'));
        } else if (text.includes('Приседания') || text.includes('Отжимание')) {
          nameSpan.innerHTML = nameSpan.innerHTML.replace(/Приседания|Отжимание/, t('ex.squats'));
        } else if (text.includes('Планка')) {
          nameSpan.innerHTML = nameSpan.innerHTML.replace('Планка', t('ex.plank'));
        } else if (text.includes('Выпады') || text.includes('Қарқылдау')) {
          nameSpan.innerHTML = nameSpan.innerHTML.replace(/Выпады|Қарқылдау/, t('ex.lunges'));
        }
      }
    }
  });
}

function updateMissedAlertText() {
  const missed = getMissedCount();
  const titleEl = document.getElementById('ma-title');
  if (titleEl) {
    titleEl.textContent = t('missed.title', { count: missed, days: pluralDays(missed) });
  }
  
  const subEl = document.querySelector('#missed-alert .ma-sub');
  if (subEl) subEl.textContent = t('missed.sub');
  
  const btnEl = document.querySelector('#missed-alert .ma-btn');
  if (btnEl) btnEl.textContent = t('missed.btn');
}

function updateCalendarLegend() {
  const legendItems = document.querySelectorAll('.cl-item');
  if (legendItems.length >= 4) {
    legendItems[0].innerHTML = `<span class="cl-dot done"></span>${t('cal.legend.done')}`;
    legendItems[1].innerHTML = `<span class="cl-dot missed"></span>${t('cal.legend.missed')}`;
    legendItems[2].innerHTML = `<span class="cl-dot today"></span>${t('cal.legend.today')}`;
    legendItems[3].innerHTML = `<span class="cl-dot rest"></span>${t('cal.legend.rest')}`;
  }
  
  const caTitle = document.querySelector('.ca-title');
  if (caTitle) caTitle.textContent = t('cal.activity');
}

function setLanguage(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem('skipslim_lang', lang);
  updateAllTexts();
  
  document.querySelectorAll('.lang-btn, .lang-btn-mobile').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function initLanguageSwitcher() {
  const btns = document.querySelectorAll('.lang-btn, .lang-btn-mobile');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });
  
  document.querySelectorAll('.lang-btn, .lang-btn-mobile').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
  
  updateAllTexts();
}
// ---- RENDER FUNCTIONS ----
function renderAll() {
  detectCurrentWeek();
  renderHero();
  renderToday();
  renderMissedAlert();
  renderMotivation();
  renderJourney();
  renderBadges();
  renderWeeks();
  renderCalendar();
  renderProgress();
  renderTimerQueue();
  checkBadges();
}

function detectCurrentWeek() {
  const dayIdx = getActiveDayIdx();
  state.currentWeek = Math.min(3, Math.floor(dayIdx / 7));
  state.streak = calcStreak();
  saveState();
}

function renderHero() {
  document.getElementById('hero-done').textContent = getCompletedCount();
  document.getElementById('hero-streak').textContent = state.streak;
  document.getElementById('hero-week').textContent = state.currentWeek + 1;

  const todayDone = state.completedDays[today()];
  const statusEl = document.getElementById('today-status-hero');
  if (statusEl) {
    statusEl.textContent = todayDone ? t('hero.status.done') : t('hero.status.notdone');
  }
}

function renderToday() {
  const dateLabel = new Date().toLocaleDateString('ru-RU', { weekday:'long', day:'numeric', month:'long' });
  document.getElementById('today-date-label').textContent = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);

  const dayOff = getActiveDayIdx();
  const isRest = isRestDay(dayOff);
  const todayDone = state.completedDays[today()];
  const weekData = WEEKS_DATA[state.currentWeek];

  const weekLabel = document.getElementById('tb-week-name');
  if (weekLabel) {
    weekLabel.textContent = t(`week${state.currentWeek + 1}.title`) + ' · ' + t(`week${state.currentWeek + 1}.subtitle`);
  }

  const badge = document.getElementById('today-badge');
  if (badge) {
    if (todayDone) {
      badge.textContent = t('today.badge.done');
      badge.classList.add('done');
    } else if (isRest) {
      badge.textContent = t('today.badge.rest');
      badge.classList.remove('done');
    } else {
      badge.textContent = t('today.badge.notdone');
      badge.classList.remove('done');
    }
  }

  const list = document.getElementById('today-exercises-list');
  if (list) {
    list.innerHTML = '';
    if (isRest) {
      list.innerHTML = '<div class="tb-ex-item"><span class="tb-ex-icon">😴</span><span class="tb-ex-name">' + t('today.rest') + '</span><span class="tb-ex-detail">' + t('today.rest.detail') + '</span></div>';
    } else {
      weekData.exercises.forEach(ex => {
        const div = document.createElement('div');
        div.className = 'tb-ex-item';
        const exName = ex.name === 'Скакалка' ? t('ex.jumprope') :
                       ex.name === 'Приседания' ? t('ex.squats') :
                       ex.name === 'Планка' ? t('ex.plank') :
                       ex.name === 'Выпады' ? t('ex.lunges') : ex.name;
        div.innerHTML = `<span class="tb-ex-icon">${ex.icon}</span><span class="tb-ex-name">${exName}</span><span class="tb-ex-detail">${ex.param}</span>`;
        list.appendChild(div);
      });
    }
  }

  const markBtn = document.getElementById('mark-done-today-btn');
  if (markBtn) {
    markBtn.textContent = todayDone ? t('today.btn.already') : t('today.btn.mark');
    markBtn.disabled = !!todayDone;
    if (todayDone) markBtn.style.opacity = '0.5';
  }
}

function renderMissedAlert() {
  const missed = getMissedCount();
  const el = document.getElementById('missed-alert');
  if (el) {
    if (missed >= 1) {
      el.style.display = 'flex';
      const titleEl = document.getElementById('ma-title');
      if (titleEl) titleEl.textContent = t('missed.title', { count: missed, days: pluralDays(missed) });
    } else {
      el.style.display = 'none';
    }
  }
}

function renderMotivation() {
  const idx = Math.floor(Math.random() * 8);
  const motiEl = document.getElementById('moti-quote');
  if (motiEl) {
    const quotes = [
      t('moti.0') || '"Ты справишься — каждый день делает тебя сильнее!"',
      t('moti.1') || '"Главное — регулярность. Маленькие шаги ведут к большой цели."',
      t('moti.2') || '"Даже маленький шаг лучше полной остановки."',
      t('moti.3') || '"Твоё тело способно на больше, чем думает твой разум."',
      t('moti.4') || '"Каждая тренировка — это подарок себе."',
      t('moti.5') || '"Прогресс, а не совершенство. Продолжай!"',
      t('moti.6') || '"Сегодня ты заложила фундамент завтрашнего результата."',
      t('moti.7') || '"Сделай это для себя — ты этого достойна!"'
    ];
    motiEl.textContent = quotes[idx % quotes.length];
  }
}

function renderJourney() {
  document.querySelectorAll('.jc').forEach(jc => {
    const w = parseInt(jc.dataset.w);
    const prog = getWeekProgress(w);
    jc.classList.remove('done', 'active-week');
    if (prog.done >= prog.total && prog.total > 0) jc.classList.add('done');
    else if (w === state.currentWeek) jc.classList.add('active-week');
  });
}

function checkBadges() {
  const done = getCompletedCount();
  const streak = state.streak;
  if (done >= 1) state.badges.first = true;
  const w1 = getWeekProgress(0); if (w1.done >= w1.total) state.badges.week1 = true;
  const w2 = getWeekProgress(1); if (w2.done >= w2.total) state.badges.week2 = true;
  const w3 = getWeekProgress(2); if (w3.done >= w3.total) state.badges.week3 = true;
  if (streak >= 3) state.badges.streak3 = true;
  if (streak >= 7) state.badges.streak7 = true;
  if (calcPercent() >= 50) state.badges.half = true;
  const w4 = getWeekProgress(3); if (w4.done >= w4.total) state.badges.finish = true;
  saveState();
}

function renderBadges() {
  const grid = document.getElementById('badges-grid');
  if (!grid) return;
  grid.innerHTML = '';
  Object.entries(BADGE_CONFIG).forEach(([key, cfg]) => {
    const unlocked = state.badges[key];
    const div = document.createElement('div');
    div.className = 'badge-item' + (unlocked ? ' unlocked' : ' locked');
    const label = t(`badge.${key}`) || cfg.label;
    div.innerHTML = `<div class="badge-icon">${unlocked ? cfg.icon : '🔒'}</div><div class="badge-label">${label}</div>`;
    if (unlocked) div.title = cfg.desc;
    grid.appendChild(div);
  });
}

function renderWeeks() {
  const grid = document.getElementById('weeks-grid');
  if (!grid) return;
  grid.innerHTML = '';
  WEEKS_DATA.forEach((w, idx) => {
    const prog = getWeekProgress(idx);
    const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
    const isActive = idx === state.currentWeek;
    const isComplete = pct === 100;

    const card = document.createElement('div');
    card.className = `week-card glass-card reveal${isActive ? ' active-week' : ''}${isComplete ? ' completed' : ''}`;
    card.dataset.week = idx;

    let exHTML = w.exercises.map(ex => {
      const exName = ex.name === 'Скакалка' ? t('ex.jumprope') :
                     ex.name === 'Приседания' ? t('ex.squats') :
                     ex.name === 'Планка' ? t('ex.plank') :
                     ex.name === 'Выпады' ? t('ex.lunges') : ex.name;
      return `<div class="wc-ex"><span class="wce-icon">${ex.icon}</span><span class="wce-name">${exName}</span><span class="wce-param">${ex.param}</span></div>`;
    }).join('');

    card.innerHTML = `
      <div class="wc-header">
        <div class="wc-title">${t(`week${idx+1}.title`)}</div>
        <div class="wc-badge ${w.badge}">${t(`week.${w.badge}`)}</div>
      </div>
      <div class="wc-exercises">${exHTML}</div>
      <div class="wc-prog-wrap">
        <div class="wc-prog-label"><span>${t(`week${idx+1}.subtitle`)}</span><span>${pct}%</span></div>
        <div class="wc-prog-bar"><div class="wc-prog-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="wc-actions">
        <button class="btn-primary wc-start-btn" data-w="${idx}">${t('week.btn.start')}</button>
        <button class="btn-secondary wc-mark-btn${isComplete ? ' done' : ''}" data-w="${idx}">${isComplete ? t('week.btn.done') : t('week.btn.mark')}</button>
      </div>
    `;

    grid.appendChild(card);
  });

  grid.querySelectorAll('.wc-start-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const w = parseInt(btn.dataset.w);
      timer.weekIdx = w;
      timer.exerciseIdx = 0;
      timer.roundIdx = 0;
      switchSection('timer');
      initTimer(w);
    });
  });

  grid.querySelectorAll('.wc-mark-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const w = parseInt(btn.dataset.w);
      markWeekDone(w);
    });
  });

  setTimeout(() => setupReveal(), 50);
}

function markWeekDone(weekIdx) {
  for (let d = 0; d < 7; d++) {
    const off = weekIdx * 7 + d;
    if (!isRestDay(off)) {
      const dt = getProgramDay(off);
      if (dt) state.completedDays[dt] = true;
    }
  }
  state.streak = calcStreak();
  checkBadges();
  saveState();
  renderAll();
  showSuccess(t('success.week', { week: weekIdx + 1 }));
}

function markTodayDone() {
  const td = today();
  if (state.completedDays[td]) return;
  state.completedDays[td] = true;
  state.streak = calcStreak();
  if (state.streak > state.maxStreak) state.maxStreak = state.streak;
  checkBadges();
  saveState();
  renderAll();
  showSuccess(t('success.workout'));
}
// ---- TIMER FUNCTIONS ----
function buildTimerQueue(weekIdx) {
  const w = WEEKS_DATA[weekIdx];
  const queue = [];
  w.exercises.forEach(ex => {
    for (let r = 0; r < ex.rounds; r++) {
      const exName = ex.name === 'Скакалка' ? t('ex.jumprope') :
                     ex.name === 'Приседания' ? t('ex.squats') :
                     ex.name === 'Планка' ? t('ex.plank') :
                     ex.name === 'Выпады' ? t('ex.lunges') : ex.name;
      queue.push({ name: exName, icon: ex.icon, workTime: ex.workTime, isRest: false });
      queue.push({ name: t('ex.rest'), icon: '💨', workTime: timer.restTime, isRest: true });
    }
  });
  if (queue.length > 0 && queue[queue.length-1].isRest) queue.pop();
  return queue;
}

function initTimer(weekIdx) {
  timerQueue = buildTimerQueue(weekIdx);
  timerQueueIdx = 0;
  timer.running = false;
  clearInterval(timer.interval);
  loadQueueItem(0);
  renderTimerQueue();
}

function loadQueueItem(idx) {
  if (idx >= timerQueue.length) { timerFinished(); return; }
  const item = timerQueue[idx];
  timer.remaining = item.workTime;
  timer.total = item.workTime;
  timerQueueIdx = idx;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const item = timerQueue[timerQueueIdx] || {};
  const labelEl = document.getElementById('timer-ex-label');
  if (labelEl) labelEl.textContent = (item.icon || '') + ' ' + (item.name || '');
  
  const phaseEl = document.getElementById('timer-phase');
  if (phaseEl) {
    phaseEl.textContent = item.isRest ? t('timer.rest') : t('timer.work');
    phaseEl.className = 'timer-phase-badge' + (item.isRest ? ' rest' : '');
  }

  const workItems = timerQueue.filter(i => !i.isRest);
  const currentWorkIdx = timerQueue.slice(0, timerQueueIdx + 1).filter(i => !i.isRest).length;
  const roundLabel = document.getElementById('timer-round-label');
  if (roundLabel) {
    roundLabel.innerHTML = `<span data-i18n="timer.round">${t('timer.round')}</span> ${currentWorkIdx} / ${workItems.length}`;
  }

  const m = Math.floor(timer.remaining / 60);
  const s = timer.remaining % 60;
  const digitsEl = document.getElementById('timer-digits');
  if (digitsEl) digitsEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

  const pct = timer.total > 0 ? (timer.remaining / timer.total) : 0;
  const circumference = 553;
  const offset = circumference - (circumference * (1 - pct));
  const prog = document.getElementById('tc-prog');
  if (prog) prog.style.strokeDashoffset = offset;

  document.querySelectorAll('.tq-item').forEach((el, i) => {
    el.classList.toggle('active', i === timerQueueIdx);
    el.classList.toggle('done', i < timerQueueIdx);
  });
}

function renderTimerQueue() {
  const weekIdx = timer.weekIdx;
  
  document.querySelectorAll('.twb').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.w) === weekIdx);
  });

  const svgEl = document.querySelector('.timer-svg');
  if (svgEl && !svgEl.querySelector('defs')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `<linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f472b6"/>
      <stop offset="100%" style="stop-color:#a855f7"/>
    </linearGradient>`;
    svgEl.insertBefore(defs, svgEl.firstChild);
    const prog = document.getElementById('tc-prog');
    if (prog) prog.setAttribute('stroke', 'url(#timerGrad)');
  }

  timerQueue = buildTimerQueue(weekIdx);
  const list = document.getElementById('tq-list');
  if (list) {
    list.innerHTML = '';
    timerQueue.forEach((item, i) => {
      const div = document.createElement('div');
      div.className = 'tq-item';
      const roundNum = item.isRest ? '💤' : Math.floor(i/2)+1;
      div.innerHTML = `
        <div class="tq-item-num">${roundNum}</div>
        <div class="tq-item-name">${item.icon} ${item.name}</div>
        <div class="tq-item-param">${item.workTime}с</div>
      `;
      list.appendChild(div);
    });
  }

  if (!timer.running) loadQueueItem(0);
}

function timerTick() {
  if (timer.remaining > 0) {
    timer.remaining--;
    updateTimerDisplay();
    if (timer.remaining === 0) beepDone();
  } else {
    timerQueueIdx++;
    if (timerQueueIdx >= timerQueue.length) {
      clearInterval(timer.interval);
      timer.running = false;
      const playBtn = document.getElementById('tcb-play');
      if (playBtn) playBtn.textContent = '▶';
      timerFinished();
    } else {
      loadQueueItem(timerQueueIdx);
      beepStart();
    }
  }
}

function timerFinished() {
  const labelEl = document.getElementById('timer-ex-label');
  if (labelEl) labelEl.textContent = t('timer.finished');
  const phaseEl = document.getElementById('timer-phase');
  if (phaseEl) phaseEl.textContent = t('timer.finished.phase');
  const digitsEl = document.getElementById('timer-digits');
  if (digitsEl) digitsEl.textContent = '00:00';
}

// ---- CALENDAR FUNCTIONS ----
function renderCalendar() {
  const streak = calcStreak();
  const done = getCompletedCount();
  const missed = getMissedCount();
  const total = 20;
  const pct = Math.min(100, Math.round((done / total) * 100));

  const calStreak = document.getElementById('cal-streak');
  const calDone = document.getElementById('cal-done');
  const calMissed = document.getElementById('cal-missed');
  const calPercent = document.getElementById('cal-percent');
  
  if (calStreak) calStreak.textContent = streak;
  if (calDone) calDone.textContent = done;
  if (calMissed) calMissed.textContent = missed;
  if (calPercent) calPercent.textContent = pct + '%';

  renderCalGrid();
  renderActivityGrid();
}

function renderCalGrid() {
  const grid = document.getElementById('cal-grid');
  if (!grid) return;
  grid.innerHTML = '';

  ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].forEach(d => {
    const el = document.createElement('div');
    el.className = 'cal-day cal-day-header';
    el.textContent = d;
    grid.appendChild(el);
  });

  if (!state.startDate) return;

  const start = new Date(state.startDate);
  const today_ = today();
  const startDow = (start.getDay() + 6) % 7;
  const gridStart = new Date(start);
  gridStart.setDate(gridStart.getDate() - startDow);

  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart);
    d.setDate(d.getDate() + i);
    const iso = toISO(d);
    const dayOff = daysBetween(state.startDate, iso);

    const el = document.createElement('div');
    el.className = 'cal-day';

    if (dayOff < 0 || dayOff > 27) {
      el.className += ' empty';
      el.innerHTML = `<span class="cal-day-num" style="opacity:0.2">${d.getDate()}</span>`;
    } else if (iso === today_) {
      el.className += ' today-day';
      el.innerHTML = `<span class="cal-day-num">${d.getDate()}</span>`;
    } else if (isRestDay(dayOff)) {
      el.className += ' rest-day';
      el.innerHTML = `<span class="cal-day-num">${d.getDate()}</span>`;
    } else if (state.completedDays[iso]) {
      el.className += ' done-day';
      el.innerHTML = `<span class="cal-day-num">${d.getDate()}</span>`;
    } else if (iso < today_) {
      el.className += ' missed-day';
      el.innerHTML = `<span class="cal-day-num">${d.getDate()}</span>`;
    } else {
      el.className += ' future';
      el.innerHTML = `<span class="cal-day-num">${d.getDate()}</span>`;
    }

    grid.appendChild(el);
  }
}

function renderActivityGrid() {
  const grid = document.getElementById('activity-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const today_ = today();
  for (let i = 0; i < 28; i++) {
    const dt = getProgramDay(i);
    const cell = document.createElement('div');
    cell.className = 'ag-cell';
    if (!dt) { cell.className += ' none'; }
    else if (dt > today_) { cell.className += ' none'; }
    else if (dt === today_) { cell.className += ' today'; }
    else if (isRestDay(i)) { cell.className += ' rest'; }
    else if (state.completedDays[dt]) { cell.className += ' done'; }
    else { cell.className += ' missed'; }
    cell.title = dt || '';
    grid.appendChild(cell);
  }
}

// ---- PROGRESS FUNCTIONS ----
function renderProgress() {
  const done = getCompletedCount();
  const missed = getMissedCount();
  const pct = calcPercent();
  const streak = calcStreak();
  const remaining = Math.max(0, 28 - getActiveDayIdx());

  const progTotalPct = document.getElementById('prog-total-pct');
  const progBarFill = document.getElementById('prog-bar-fill');
  const progRemaining = document.getElementById('prog-remaining');
  const progDoneCount = document.getElementById('prog-done-count');
  const progStreak = document.getElementById('prog-streak');
  const progWeekNum = document.getElementById('prog-week-num');
  const progMissed = document.getElementById('prog-missed');

  if (progTotalPct) progTotalPct.textContent = pct + '%';
  if (progBarFill) progBarFill.style.width = pct + '%';
  if (progRemaining) progRemaining.textContent = `${remaining} ${t('progress.remaining')}`;
  if (progDoneCount) progDoneCount.textContent = done;
  if (progStreak) progStreak.textContent = streak;
  if (progWeekNum) progWeekNum.textContent = state.currentWeek + 1;
  if (progMissed) progMissed.textContent = missed;

  const wpList = document.getElementById('weeks-prog-list');
  if (wpList) {
    wpList.innerHTML = '';
    WEEKS_DATA.forEach((w, i) => {
      const prog = getWeekProgress(i);
      const pct2 = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
      const item = document.createElement('div');
      item.className = 'wp-item';
      item.innerHTML = `
        <div class="wp-item-header">
          <span class="wp-item-name">${t(`week${i+1}.title`)} — ${t(`week${i+1}.subtitle`)}</span>
          <span class="wp-item-pct">${pct2}%</span>
        </div>
        <div class="wp-bar"><div class="wp-fill" style="width:${pct2}%"></div></div>
      `;
      wpList.appendChild(item);
    });
  }
}
// ---- MODAL & UI FUNCTIONS ----
function showSuccess(msg) {
  const modal = document.getElementById('success-modal');
  const modalSub = document.getElementById('modal-sub-text');
  if (modalSub) modalSub.textContent = msg;
  if (modal) modal.style.display = 'flex';
  launchConfetti();
}

function launchConfetti() {
  const container = document.getElementById('modal-confetti');
  if (!container) return;
  container.innerHTML = '';
  const colors = ['#f472b6','#a855f7','#93c5fd','#fbbf24','#34d399'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      width: ${6 + Math.random() * 6}px;
      height: ${6 + Math.random() * 6}px;
      --x: ${(Math.random() - 0.5) * 100}px;
      animation-delay: ${Math.random() * .5}s;
      animation-duration: ${1.5 + Math.random()}s;
    `;
    container.appendChild(piece);
  }
}

function showResetModal() {
  const modal = document.getElementById('reset-modal');
  if (modal) modal.style.display = 'flex';
}

// ---- NAVIGATION ----
function setupNav() {
  document.querySelectorAll('[data-section]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const s = el.dataset.section;
      switchSection(s);
    });
  });
}

function switchSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const targetSection = document.getElementById('section-' + name);
  if (targetSection) targetSection.classList.add('active');
  
  document.querySelectorAll('[data-section]').forEach(el => {
    el.classList.toggle('active', el.dataset.section === name);
  });
  
  if (name === 'calendar') renderCalendar();
  if (name === 'progress') renderProgress();
  if (name === 'timer') renderTimerQueue();
  if (name === 'program') renderWeeks();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ---- ONBOARDING ----
let obStep = 0;

function showOnboarding() {
  const onboarding = document.getElementById('onboarding');
  const app = document.getElementById('app');
  if (onboarding) onboarding.classList.remove('hidden');
  if (app) app.classList.add('hidden');
}

function startApp() {
  if (!state.startDate) {
    state.startDate = today();
    saveState();
  }
  const onboarding = document.getElementById('onboarding');
  const app = document.getElementById('app');
  if (onboarding) onboarding.classList.add('hidden');
  if (app) app.classList.remove('hidden');
  renderAll();
  setupNav();
  setupReveal();
  initLanguageSwitcher();
}

// ---- EVENT LISTENERS ----
function initEventListeners() {
  // Onboarding next button
  const obNextBtn = document.getElementById('ob-next-btn');
  if (obNextBtn) {
    obNextBtn.addEventListener('click', () => {
      const steps = document.querySelectorAll('.ob-step');
      const dots = document.querySelectorAll('.ob-dot');
      if (steps.length && dots.length) {
        steps[obStep].classList.remove('active');
        dots[obStep].classList.remove('active');
        obStep++;
        if (obStep >= steps.length) { startApp(); return; }
        steps[obStep].classList.add('active');
        dots[obStep].classList.add('active');
        obNextBtn.textContent = obStep === steps.length - 1 ? t('ob.btn.start') : t('ob.btn.next');
      }
    });
  }

  // Today buttons
  const markTodayBtn = document.getElementById('mark-done-today-btn');
  if (markTodayBtn) markTodayBtn.addEventListener('click', markTodayDone);
  
  const startTodayBtn = document.getElementById('start-today-btn');
  if (startTodayBtn) startTodayBtn.addEventListener('click', () => { switchSection('timer'); });
  
  const openTimerBtn = document.getElementById('open-timer-btn');
  if (openTimerBtn) openTimerBtn.addEventListener('click', () => { switchSection('timer'); });

  // Timer controls
  const playBtn = document.getElementById('tcb-play');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (timerQueue.length === 0) initTimer(timer.weekIdx);
      if (timer.running) {
        clearInterval(timer.interval);
        timer.running = false;
        playBtn.textContent = '▶';
      } else {
        timer.interval = setInterval(timerTick, 1000);
        timer.running = true;
        playBtn.textContent = '⏸';
        beepStart();
      }
    });
  }

  const resetTimerBtn = document.getElementById('tcb-reset');
  if (resetTimerBtn) {
    resetTimerBtn.addEventListener('click', () => {
      clearInterval(timer.interval);
      timer.running = false;
      const playBtnEl = document.getElementById('tcb-play');
      if (playBtnEl) playBtnEl.textContent = '▶';
      initTimer(timer.weekIdx);
    });
  }

  const skipBtn = document.getElementById('tcb-skip');
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      timerQueueIdx++;
      if (timerQueueIdx >= timerQueue.length) { timerFinished(); return; }
      loadQueueItem(timerQueueIdx);
    });
  }

  const timerDoneBtn = document.getElementById('timer-done-btn');
  if (timerDoneBtn) timerDoneBtn.addEventListener('click', markTodayDone);

  // Week buttons
  document.querySelectorAll('.twb').forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(timer.interval);
      timer.running = false;
      const playBtnEl = document.getElementById('tcb-play');
      if (playBtnEl) playBtnEl.textContent = '▶';
      timer.weekIdx = parseInt(btn.dataset.w);
      initTimer(timer.weekIdx);
    });
  });

  // Reset buttons
  const resetBtnDesk = document.getElementById('reset-btn-desk');
  if (resetBtnDesk) resetBtnDesk.addEventListener('click', showResetModal);
  
  const resetBtnProg = document.getElementById('reset-btn-prog');
  if (resetBtnProg) resetBtnProg.addEventListener('click', showResetModal);

  // Modal buttons
  const modalCloseBtn = document.getElementById('modal-close-btn');
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      const modal = document.getElementById('success-modal');
      if (modal) modal.style.display = 'none';
    });
  }

  const confirmResetBtn = document.getElementById('confirm-reset-btn');
  if (confirmResetBtn) {
    confirmResetBtn.addEventListener('click', () => {
      const modal = document.getElementById('reset-modal');
      if (modal) modal.style.display = 'none';
      resetState();
      renderAll();
    });
  }

  const cancelResetBtn = document.getElementById('cancel-reset-btn');
  if (cancelResetBtn) {
    cancelResetBtn.addEventListener('click', () => {
      const modal = document.getElementById('reset-modal');
      if (modal) modal.style.display = 'none';
    });
  }

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target === el) el.style.display = 'none';
    });
  });
}

// ---- MOTIVATION ROTATION ----
setInterval(() => {
  const el = document.getElementById('moti-quote');
  if (el && document.getElementById('section-home').classList.contains('active')) {
    el.style.opacity = '0';
    setTimeout(() => {
      const idx = Math.floor(Math.random() * 8);
      const quotes = [
        t('moti.0') || '"Ты справишься — каждый день делает тебя сильнее!"',
        t('moti.1') || '"Главное — регулярность. Маленькие шаги ведут к большой цели."',
        t('moti.2') || '"Даже маленький шаг лучше полной остановки."',
        t('moti.3') || '"Твоё тело способно на больше, чем думает твой разум."',
        t('moti.4') || '"Каждая тренировка — это подарок себе."',
        t('moti.5') || '"Прогресс, а не совершенство. Продолжай!"',
        t('moti.6') || '"Сегодня ты заложила фундамент завтрашнего результата."',
        t('moti.7') || '"Сделай это для себя — ты этого достойна!"'
      ];
      el.textContent = quotes[idx % quotes.length];
      el.style.opacity = '1';
    }, 400);
    el.style.transition = 'opacity .4s';
  }
}, 8000);

// ---- INITIALIZATION ----
function init() {
  loadState();
  if (!state.startDate) {
    showOnboarding();
  } else {
    startApp();
  }
  initEventListeners();
  initLanguageSwitcher();
}

// Start the app
init();x`x`