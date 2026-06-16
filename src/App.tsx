import React, { useState, useEffect, useRef } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  Timer, 
  Award, 
  Coins, 
  Lock, 
  Check, 
  RotateCcw, 
  Play, 
  Pause, 
  HelpCircle, 
  Trash2, 
  Flame, 
  User, 
  ShoppingBag, 
  Sparkles,
  ChevronRight,
  BookMarked,
  Atom,
  Clock,
  Volume2,
  VolumeX,
  RefreshCw,
  Trophy
} from "lucide-react";

// Types
interface Grade {
  id: string;
  value: number;
  date: string;
  subject?: string;
}

interface Avatar {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  description: string;
  bgGradient: string;
  color: string;
}

interface HistoryItem {
  id: string;
  year: string;
  title: string;
  desc: string;
  fact: string;
}

interface ChemItem {
  id: string;
  symbol: string;
  name: string;
  atomicNum: number;
  group: string;
  fact: string;
}

interface CustomModalState {
  type: "alert" | "confirm" | "prompt";
  title: string;
  message: string;
  placeholder?: string;
  defaultValue?: string;
  onConfirm: (inputValue?: string) => void;
  onCancel?: () => void;
  okText?: string;
  cancelText?: string;
}

// Avatars definitions
const AVATARS: Avatar[] = [
  { 
    id: "cyber_dranik", 
    name: "Робо-Драник 🤖", 
    emoji: "🤖", 
    cost: 0, 
    description: "Легендарный картофельный киборг. Твой стартовый верный помощник!",
    bgGradient: "from-amber-600 via-orange-500 to-yellow-400",
    color: "#f59e0b"
  },
  { 
    id: "clever_fox", 
    name: "Хитрый Лис 🦊", 
    emoji: "🦊", 
    cost: 15, 
    description: "Помогает развивать отличную интуицию на контрольных работах!",
    bgGradient: "from-blue-600 via-indigo-500 to-cyan-400",
    color: "#2563eb"
  },
  { 
    id: "cheat_code", 
    name: "Геймерский Чит 🎮", 
    emoji: "🎮", 
    cost: 30, 
    description: "Дарует геймерское спокойствие и супер-фокус прямо во время уроков.",
    bgGradient: "from-emerald-600 to-teal-400",
    color: "#059669"
  },
  { 
    id: "royal_zubr", 
    name: "Король Зубр 👑", 
    emoji: "👑", 
    cost: 50, 
    description: "Величавый царь лесов. Дает мощную уверенность в своих силах!",
    bgGradient: "from-amber-500 to-yellow-600",
    color: "#d97706"
  },
  { 
    id: "cosmo_energy", 
    name: "Космо-Напиток 🥤", 
    emoji: "🥤", 
    cost: 70, 
    description: "Заряжен космической энергией для победы над сложнейшей домашкой!",
    bgGradient: "from-sky-400 via-blue-500 to-indigo-600",
    color: "#38bdf8"
  },
  { 
    id: "school_rocket", 
    name: "Турбо-Ракета 🚀", 
    emoji: "🚀", 
    cost: 95, 
    description: "Для быстрого взлета к годовой десятке со сверхзвуковой скоростью!",
    bgGradient: "from-red-600 to-amber-700",
    color: "#dc2626"
  },
  { 
    id: "golden_shield", 
    name: "Золотая Искра ⚡", 
    emoji: "⚡", 
    cost: 120, 
    description: "Легендарная искра гениальности. Удваивает удачу на любом уроке!",
    bgGradient: "from-yellow-500 to-orange-600",
    color: "#eab308"
  },
  { 
    id: "cat_prof", 
    name: "Кот-Профессор 🐱", 
    emoji: "🐱", 
    cost: 150, 
    description: "Умный котик. Спит на твоей тетрадке и передает знания телепатически!",
    bgGradient: "from-purple-600 to-pink-500",
    color: "#a855f7"
  },
  { 
    id: "genius_glasses", 
    name: "Очки Гения 👓", 
    emoji: "👓", 
    cost: 180, 
    description: "Увеличивают скорость решения задач по школьной геометрии на 300%!",
    bgGradient: "from-teal-500 via-emerald-500 to-yellow-400",
    color: "#14b8a6"
  },
  { 
    id: "boba_condensed", 
    name: "Глубокский Чай 🍵", 
    emoji: "🍵", 
    cost: 215, 
    description: "Традиционный бодрящий чай со сгущенкой родом из Глубокого. Очень вкусно!",
    bgGradient: "from-cyan-500 via-blue-500 to-indigo-500",
    color: "#06b6d4"
  },
  { 
    id: "lucky_clover", 
    name: "Клевер Удачи 🍀", 
    emoji: "🍀", 
    cost: 250, 
    description: "Редкий четырехлистник. С ним ты гарантированно получишь самый легкий билет на экзамене!",
    bgGradient: "from-green-500 via-emerald-600 to-teal-700",
    color: "#22c55e"
  },
  { 
    id: "alenka_power", 
    name: "Шоко-Заряд 🍫", 
    emoji: "🍫", 
    cost: 300, 
    description: "Знаменитая народная плитка шоколада. Мгновенно активирует твой мозг перед звонком на контрольную!",
    bgGradient: "from-red-500 via-orange-500 to-yellow-500",
    color: "#ef4444"
  }
];

// History Items
const HISTORY_ITEMS: HistoryItem[] = [
  { id: "h1", year: "967 год", title: "Первое упоминание Полоцка", desc: "Зарождение государственности на наших землях", fact: "Упоминается в 'Повести временных лет' в связи с князем Рогволодом, который правил первой самостоятельной белорусской землей — Полоцким княжеством." },
  { id: "h2", year: "1067 год", title: "Битва на реке Немиге", desc: "Первое упоминание славного города Минска", fact: "3 марта 1067 года произошла знаменитая битва между сыновьями Ярослава Мудрого и полоцким князем Всеславом Чародеем. Описана в 'Слове о полку Игореве'." },
  { id: "h3", year: "1517 год", title: "Франциск Скорина издал первую книгу", desc: "Белорусское книгопечатание в Праге", fact: "6 августа 1517 года Франциск Скорина из Полоцка напечатал Библию (Псалтырь) на понятном старобелорусском языке, опередив многих европейских просветителей." },
  { id: "h4", year: "1588 год", title: "Третий Статут Великого Княжества Литовского", desc: "Выдающийся памятник европейского права", fact: "Уникальный свод законов, разработанный Львом Сапегой. Был написан на старобелорусском языке и оставался непревзойденным кодексом Европы на протяжении веков." },
  { id: "h5", year: "1812 год", title: "Битва на Березине", desc: "Крах великой армии Наполеона", fact: "Недалеко от Борисова армия Наполеона понесла сокрушительные потери при переправе через реку Березина. С тех пор слово 'Березина' во французском языке означает полную катастрофу." },
  { id: "h6", year: "1945 год", title: "Беларусь — сооснователь ООН", desc: "Признание мировым сообществом вклада Беларуси в Победу", fact: "Белорусская ССР была принята в состав стран-основателей Организации Объединенных Наций за огромный вклад и жертвенность белорусского народа в борьбе с фашизмом." },
  { id: "h7", year: "1015 год", title: "Туровское княжество", desc: "Второй важнейший центр образования культуры", fact: "Упоминание Турова в связи со святыми Борисом и Глебом. Туровская земля славилась своей письменностью, здесь было создано знаменитое Туровское Евангелие — древнейшая книга в Беларуси." },
  { id: "h8", year: "1253 год", title: "Коронация Миндовга в Новогрудке", desc: "Становление Великого Княжества Литовского", fact: "Коронация первого и единственного короля ВКЛ состоялась в Новогрудке, который стал первой политической столицей нового мощного государства Восточной Европы." },
  { id: "h9", year: "1385 год", title: "Кревская уния", desc: "Династический союз ВКЛ и Польши", fact: "Подписана в Кревском замке (ныне Сморгонский район). Великий князь Ягайло принял католичество и женился на Ядвиге, соединив силы против крестоносцев." },
  { id: "h10", year: "1410 год", title: "Грюнвальдская битва", desc: "Судьбоносный разгром немецких рыцарей", fact: "Объединенные войска ВКЛ под руководством Витовта и Польши разгромили Тевтонский орден. Белорусские хоругви (включая Полоцкую, Гродненскую, Новогрудскую) проявили феноменальное мужество." },
  { id: "h11", year: "1529 год", title: "Первый Статут ВКЛ", desc: "Начало кодификации законов Сапегой", fact: "Первый в Европе полный светский кодекс законов права, заложивший основы конституционности в Великом Княжестве Литовском за десятилетия до других стран." },
  { id: "h12", year: "1569 год", title: "Люблинская уния", desc: "Создание федерации Речь Посполитая", fact: "Объединение Королевства Польского и ВКЛ в одно государство. Несмотря на федерацию, ВКЛ сохранило свои законы, казну, печать, армию и государственный язык." },
  { id: "h13", year: "1794 год", title: "Восстание Тадеуша Костюшко", desc: "Борьба за национальную свободу и право", fact: "Тадеуш Костюшко — национальный герой Беларуси, Польши и США, почетный гражданин Франции. Родился на Брестчине в Крупчицах и руководил освободительным восстанием." },
  { id: "h14", year: "1863 год", title: "Восстание Кастуся Калиновского", desc: "Борьба за землю и свободу для крестьян", fact: "Калиновский издавал первую газету на белорусском языке латиницей «Мужицкая правда». Боролся за демократию и стал символом мужества белорусского народа." },
  { id: "h15", year: "1918 год", title: "Провозглашение независимости БНР", desc: "Объявление Белорусской Народной Республики", fact: "25 марта 1918 года была принята Третья Уставная грамота, провозгласившая БНР независимым государством. Это стало первой попыткой создания современной белорусской республики." },
  { id: "h16", year: "1919 год", title: "Создание БССР", desc: "Образование советской государственности", fact: "1 января 1919 года в Смоленске было провозглашено создание Временного рабоче-крестьянского советского правительства Белоруссии, что заложило международно-официальные границы." },
  { id: "h17", year: "1941 год", title: "Оборона Брестской крепости", desc: "Бессмертное начало Великой Отечественной войны", fact: "22 июня 1941 года защитники крепости приняли первый удар врага. Героическая оборона продолжалась около месяца в полной изоляции, став вечным символом стойкости духа." },
  { id: "h18", year: "1944 год", title: "Освобождение Минска", desc: "Операция 'Багратион'", fact: "3 июля 1944 года в ходе грандиозной стратегической операции советские войска освободили Минск. Этот день празднуется как День Независимости Республики Беларусь." },
  { id: "h19", year: "1994 год", title: "Принятие Конституции", desc: "Принятие Основного Закона Республики Беларусь", fact: "15 марта 1994 года Верховный Совет принял Конституцию, которая заложила основы суверенного правового государства и учредила институт президентства." }
];

// Chemistry Items
const CHEM_ITEMS: ChemItem[] = [
  { id: "c1", symbol: "H", name: "Водород (Вадарод)", atomicNum: 1, group: "Неметаллы", fact: "Самый распространенный элемент во Вселенной. По белорусским учебникам, образует легчайший газ, который горит красивым голубоватым пламенем." },
  { id: "c2", symbol: "Fe", name: "Железо (Жалеза)", atomicNum: 26, group: "Переходные металлы", fact: "Важнейший компонент стали. В Беларуси крупные запасы железных руд обнаружены в Полесском регионе и верифицируются геологическими сборниками." },
  { id: "c3", symbol: "O", name: "Кислород (Кісларод)", atomicNum: 8, group: "Неметаллы", fact: "Элемент жизни, поддерживающий дыхание и горение. Составляет около 21% объема атмосферного воздуха." },
  { id: "c4", symbol: "Na", name: "Натрий (Натрый)", atomicNum: 11, group: "Щелочные металлы", fact: "Мягкий щелочной металл, режется ножом. Бурно реагирует с водой с выделением водорода. Компонент поваренной соли NaCl, которую добывают на Солигорском калийном комбинате." },
  { id: "c5", symbol: "K", name: "Калий (Калій)", atomicNum: 19, group: "Щелочные металлы", fact: "Беларусь занимает одно из первых мест в мире по добыче калийных солей (сильвинита) ОАО 'Беларуськалий'. Применяется для удобрения благодатных белорусских полей." },
  { id: "c6", symbol: "Al", name: "Алюминий (Алюміній)", atomicNum: 13, group: "Легкие металлы", fact: "Самый распространенный металл в земной коре. Обладает великолепной легкостью и электропроводностью, незаменим в авиастроении и современной технике." },
  { id: "c7", symbol: "C", name: "Углерод (Вуглярод)", atomicNum: 6, group: "Неметаллы", fact: "Основа всей органической жизни. Образует алмаз и графит. Белорусские торфяники содержат тонны органического углерода." },
  { id: "c8", symbol: "N", name: "Азот (Азот)", atomicNum: 7, group: "Неметаллы", fact: "Составляет около 78% объема земной атмосферы. Азотные удобрения активно производят в Республике Беларусь в ОАО 'Гродно Азот' для повышения урожайности." },
  { id: "c9", symbol: "Ca", name: "Кальций (Кальцый)", atomicNum: 20, group: "Щелочноземельные металлы", fact: "Основа костей, ракушек и известняка. Широко применяется в производстве белорусского цемента (например, заводы в Костюковичах и Красносельске)." },
  { id: "c10", symbol: "Cu", name: "Медь (Медзь)", atomicNum: 29, group: "Переходные металлы", fact: "Превосходный проводник электричества и тепла. Отличается красивым красновато-золотистым цветом, основной компонент бронзы и латуни." },
  { id: "c11", symbol: "Au", name: "Золото (Золата)", atomicNum: 79, group: "Благородные металлы", fact: "Мягкий и очень пластичный благородный металл желтого цвета. Практически не подвержен коррозии, веками используется в ювелирном деле." },
  { id: "c12", symbol: "Cl", name: "Хлор (Хлор)", atomicNum: 17, group: "Галогены", fact: "Ядовитый удушливый желто-зеленый газ. В быту применяется для дезинфекции и водоочистки, а также входит в состав поваренной соли." }
];

export default function App() {
  // Telegram WebApp initialization
  const [tg, setTg] = useState<any>(null);
  const [userName, setUserName] = useState<string>(() => {
    const win = window as any;
    if (win.Telegram?.WebApp?.initDataUnsafe?.user) {
      return win.Telegram.WebApp.initDataUnsafe.user.first_name || "Школьник";
    }
    return "Школьник";
  });
  const [userId, setUserId] = useState<string>(() => {
    const win = window as any;
    if (win.Telegram?.WebApp?.initDataUnsafe?.user) {
      return String(win.Telegram.WebApp.initDataUnsafe.user.id || "guest");
    }
    return "guest";
  });

  // Load TG UI themes
  useEffect(() => {
    const win = window as any;
    if (win.Telegram && win.Telegram.WebApp) {
      const telegramApp = win.Telegram.WebApp;
      telegramApp.ready();
      telegramApp.expand();
      setTg(telegramApp);
      
      const user = telegramApp.initDataUnsafe?.user;
      if (user) {
        setUserName(user.first_name || "Школьник");
        setUserId(String(user.id || "guest"));
      }
    }
  }, []);

  const storageKeyPrefix = `schoolhub_2026_${userId}_`;

  // State keys helper helper
  const getStorageItem = (key: string, defaultValue: any) => {
    const fullKey = storageKeyPrefix + key;
    const value = localStorage.getItem(fullKey);
    if (value !== null) {
      try {
        return JSON.parse(value);
      } catch (e) {
        return value;
      }
    }
    return defaultValue;
  };

  const setStorageItem = (key: string, value: any) => {
    const fullKey = storageKeyPrefix + key;
    localStorage.setItem(fullKey, JSON.stringify(value));
  };

  // Dedicated States
  const [activeTab, setActiveTab] = useState<"calc" | "formula" | "pomodoro" | "history">("calc");
  const [grades, setGrades] = useState<Grade[]>(() => {
    const saved = getStorageItem("grades", []);
    return saved.map((g: any) => ({
      ...g,
      subject: g.subject || "Математика"
    }));
  });
  const [coins, setCoins] = useState<number>(() => getStorageItem("coins", 0));
  const [xp, setXp] = useState<number>(() => getStorageItem("xp", 0));
  const [boughtAvatars, setBoughtAvatars] = useState<string[]>(() => getStorageItem("boughtAvatars", ["cyber_dranik"]));
  const [activeAvatarId, setActiveAvatarId] = useState<string>(() => getStorageItem("activeAvatarId", "cyber_dranik"));
  
  // Custom subject list
  const [customSubjects, setCustomSubjects] = useState<string[]>(() => getStorageItem("customSubjects", [
    "Математика",
    "Русский язык",
    "Белорусский язык",
    "Физика",
    "Химия",
    "Английский язык",
    "Биология",
    "История",
    "География",
    "Информатика"
  ]));
  const [selectedSubject, setSelectedSubject] = useState<string>("Математика");
  
  // Audio state
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Custom visual modal overlay state
  const [modal, setModal] = useState<CustomModalState | null>(null);

  const showCustomAlert = (title: string, message: string, onOk?: () => void) => {
    setModal({
      type: "alert",
      title,
      message,
      onConfirm: () => {
        setModal(null);
        if (onOk) onOk();
      },
      okText: "Понятно"
    });
  };

  const showCustomConfirm = (title: string, message: string, onConfirmAction: () => void) => {
    setModal({
      type: "confirm",
      title,
      message,
      onConfirm: () => {
        setModal(null);
        onConfirmAction();
      },
      onCancel: () => setModal(null),
      okText: "Да",
      cancelText: "Отмена"
    });
  };

  const showCustomPrompt = (title: string, message: string, defaultValue: string, placeholder: string, onConfirmAction: (val: string) => void) => {
    setModal({
      type: "prompt",
      title,
      message,
      defaultValue,
      placeholder,
      onConfirm: (val) => {
        setModal(null);
        if (val && val.trim()) {
          onConfirmAction(val.trim());
        }
      },
      onCancel: () => setModal(null),
      okText: "Создать",
      cancelText: "Отмена"
    });
  };

  // Targets calc
  const [targetGrade, setTargetGrade] = useState<number>(9);

  // Physics settings
  const [gValue, setGValue] = useState<number>(10); // Standard Belarus textbooks use g=10, some g=9.8
  
  // Formula screen calculator states
  const [fNewtonMass, setFNewtonMass] = useState<string>("10");
  const [fNewtonAcc, setFNewtonAcc] = useState<string>("9.8");
  const [fKineticMass, setFKineticMass] = useState<string>("50");
  const [fKineticVel, setFKineticVel] = useState<string>("6");
  const [fPotenMass, setFPotenMass] = useState<string>("8");
  const [fPotenHeight, setFPotenHeight] = useState<string>("15");
  const [fPressDensity, setFPressDensity] = useState<string>("1000"); // Water
  const [fPressDepth, setFPressDepth] = useState<string>("5");
  const [formulaSubject, setFormulaSubject] = useState<"physics" | "math" | "chemistry">("physics");
  const [fVietaA, setFVietaA] = useState<string>("1");
  const [fVietaB, setFVietaB] = useState<string>("-5");
  const [fVietaC, setFVietaC] = useState<string>("6");
  const [fCircleRadius, setFCircleRadius] = useState<string>("7");
  const [fTriBase, setFTriBase] = useState<string>("12");
  const [fTriHeight, setFTriHeight] = useState<string>("8");
  const [fChemMass, setFChemMass] = useState<string>("18");
  const [fChemMolar, setFChemMolar] = useState<string>("18");
  const [fChemSolMass, setFChemSolMass] = useState<string>("15");
  const [fChemTotalSol, setFChemTotalSol] = useState<string>("150");

  // Pomodoro states
  const [pTimeLeft, setPTimeLeft] = useState<number>(25 * 60);
  const [pIsActive, setPIsActive] = useState<boolean>(false);
  const [pIsBreak, setPIsBreak] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Historical flipper states
  const [historyFilter, setHistoryFilter] = useState<"history" | "chemistry">("history");
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  
  // Quiz states
  const [isQuizMode, setIsQuizMode] = useState<boolean>(false);
  const [quizCategory, setQuizCategory] = useState<"history" | "chemistry">("history");
  const [currentQuizQIndex, setCurrentQuizQIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizHistoryStreak, setQuizHistoryStreak] = useState<number>(0);
  const [quizNotification, setQuizNotification] = useState<{message: string, isCorrect: boolean} | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);

  // Sound generator (Web Audio API)
  const beep = (type: "success" | "correct" | "error" | "click") => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      if (type === "success") {
        // Complete Pomodoro melody
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.15); // E5
        oscillator.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.3); // G5
        oscillator.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.45); // C6
        gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.9);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.9);
      } else if (type === "correct") {
        oscillator.type = "triangle";
        oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
        oscillator.frequency.setValueAtTime(880.00, audioCtx.currentTime + 0.12); // A5
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.4);
      } else if (type === "error") {
        oscillator.type = "sawtooth";
        oscillator.frequency.setValueAtTime(220.00, audioCtx.currentTime); // A3
        oscillator.frequency.setValueAtTime(146.83, audioCtx.currentTime + 0.12); // D3
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.5);
      } else if (type === "click") {
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.082);
      }
    } catch (e) {
      console.warn("AudioContext block", e);
    }
  };

  // Sync state with LocalStorage on changes
  useEffect(() => { setStorageItem("grades", grades); }, [grades, userId]);
  useEffect(() => { setStorageItem("coins", coins); }, [coins, userId]);
  useEffect(() => { setStorageItem("xp", xp); }, [xp, userId]);
  useEffect(() => { setStorageItem("boughtAvatars", boughtAvatars); }, [boughtAvatars, userId]);
  useEffect(() => { setStorageItem("activeAvatarId", activeAvatarId); }, [activeAvatarId, userId]);
  useEffect(() => { setStorageItem("customSubjects", customSubjects); }, [customSubjects, userId]);

  // Handle lazy state update once real Telegram userID is populated (fixes levels/coins loading as guest)
  useEffect(() => {
    if (userId && userId !== "guest") {
      const activePref = "schoolhub_2026_" + userId + "_";
      
      const loadWithPrefix = (key: string, defaultVal: any) => {
        const stored = localStorage.getItem(activePref + key);
        if (stored !== null) {
          try { return JSON.parse(stored); } catch(e) { return stored; }
        }
        return defaultVal;
      };

      const savedGrades = loadWithPrefix("grades", null);
      if (savedGrades) {
        setGrades(savedGrades.map((g: any) => ({
          ...g,
          subject: g.subject || "Математика"
        })));
      }
      
      const savedCoins = loadWithPrefix("coins", null);
      if (savedCoins !== null) setCoins(Number(savedCoins));

      const savedXp = loadWithPrefix("xp", null);
      if (savedXp !== null) setXp(Number(savedXp));

      const savedBought = loadWithPrefix("boughtAvatars", null);
      if (savedBought) setBoughtAvatars(savedBought);

      const savedActiveAvatar = loadWithPrefix("activeAvatarId", null);
      if (savedActiveAvatar) setActiveAvatarId(savedActiveAvatar);

      const savedSubs = loadWithPrefix("customSubjects", null);
      if (savedSubs && savedSubs.length > 0) setCustomSubjects(savedSubs);
    }
  }, [userId]);

  // Haptic Feedback Helper
  const triggerHaptic = (style: "success" | "warning" | "error" | "light" | "medium") => {
    if (tg && tg.HapticFeedback) {
      if (style === "success" || style === "warning" || style === "error") {
        tg.HapticFeedback.notificationOccurred(style);
      } else {
        tg.HapticFeedback.impactOccurred(style);
      }
    }
  };

  const getSubjectEmoji = (subj: string): string => {
    const s = subj.toLowerCase();
    if (s.includes("матем") || s.includes("алгеб") || s.includes("геом")) return "📐";
    if (s.includes("русск") || s.includes("литер") || s.includes("рус.яз")) return "📖";
    if (s.includes("белор") || s.includes("белар")) return "🇧🇾";
    if (s.includes("физик")) return "⚡";
    if (s.includes("хими")) return "🧪";
    if (s.includes("англ") || s.includes("иностр")) return "🇬🇧";
    if (s.includes("биол")) return "🌿";
    if (s.includes("истор")) return "🏰";
    if (s.includes("геогр")) return "🌍";
    if (s.includes("информ")) return "💻";
    if (s.includes("физк") || s.includes("спорт")) return "🏃";
    if (s.includes("астрон")) return "🪐";
    if (s.includes("общест")) return "⚖️";
    if (s.includes("труд") || s.includes("искусс")) return "🎨";
    return "📓";
  };

  const handleAddCustomSubject = () => {
    triggerHaptic("light");
    beep("click");
    showCustomPrompt(
      "Новый предмет",
      "Введите название нового предмета (например, Обществоведение):",
      "",
      "Обществоведение",
      (name) => {
        const trimmed = name.trim();
        if (customSubjects.includes(trimmed)) {
          showCustomAlert("Предупреждение", "Такой предмет уже есть!");
          return;
        }
        setCustomSubjects(prev => [...prev, trimmed]);
        setSelectedSubject(trimmed);
      }
    );
  };

  // Grade Screen helpers
  const handleAddGrade = (val: number) => {
    triggerHaptic("light");
    beep("click");
    const subjName = selectedSubject || "Математика";
    const newGrade: Grade = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      value: val,
      date: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "short" }),
      subject: subjName
    };
    setGrades(prev => [newGrade, ...prev]);
  };

  const handleDeleteGrade = (id: string) => {
    triggerHaptic("warning");
    beep("click");
    setGrades(prev => prev.filter(g => g.id !== id));
  };

  const handleClearAllGrades = () => {
    if (grades.length === 0) return;
    showCustomConfirm(
      "Очистка оценок",
      `Ты действительно хочешь удалить все оценки по предмету "${selectedSubject}"?`,
      () => {
        triggerHaptic("error");
        setGrades(prev => prev.filter(g => (g.subject || "Математика") !== selectedSubject));
      }
    );
  };

  const handleDeleteSubject = () => {
    if (customSubjects.length <= 1) {
      showCustomAlert("Удаление предмета", "Нельзя удалить единственный предмет в списке!");
      return;
    }
    showCustomConfirm(
      "Удалить предмет?",
      `Вы действительно хотите удалить предмет "${selectedSubject}" и все его оценки?`,
      () => {
        triggerHaptic("error");
        setGrades(prev => prev.filter(g => (g.subject || "Математика") !== selectedSubject));
        const newSubjects = customSubjects.filter(s => s !== selectedSubject);
        setCustomSubjects(newSubjects);
        setSelectedSubject(newSubjects[0]);
      }
    );
  };

  const handleClearAllGradesGlobal = () => {
    if (grades.length === 0) return;
    showCustomConfirm(
      "Сброс табеля",
      "Вы уверены, что хотите удалить СОВЕРШЕННО ВСЕ оценки по всем предметам? Это сбросит твой табель!",
      () => {
        triggerHaptic("error");
        setGrades([]);
      }
    );
  };

  // Computations for grades of the selected subject
  const currentSubjectGrades = grades.filter(g => (g.subject || "Математика") === selectedSubject);
  const sumOfGrades = currentSubjectGrades.reduce((acc, curr) => acc + curr.value, 0);
  const countOfGrades = currentSubjectGrades.length;
  const averageGradeRaw = countOfGrades > 0 ? sumOfGrades / countOfGrades : 0;
  
  // Ministry of Education Belarus specific rounding
  const averageGradeRounded = Math.floor(averageGradeRaw + 0.5);

  // Grade target predictor (specifically for the active subject):
  const getRequiredGradesForTarget = (target: number) => {
    if (countOfGrades === 0) {
      return `Для того чтобы средний балл по предмету "${selectedSubject}" округлился до ${target}, начни вводить текущие оценки!`;
    }

    const targetAvg = target === 10 ? 9.5 : target - 0.5;
    
    if (averageGradeRaw >= targetAvg) {
      return `Поздравляем! Твой балл по предмету "${selectedSubject}" (${averageGradeRaw.toFixed(2)}) уже округляется до ${target}! Всё супер 👍`;
    }

    const solveForGrade = (gVal: number) => {
      if (gVal <= targetAvg) return null;
      const numerator = targetAvg * countOfGrades - sumOfGrades;
      const denominator = gVal - targetAvg;
      const k = numerator / denominator;
      return Math.ceil(k);
    };

    const tensNeeded = solveForGrade(10);
    const ninesNeeded = target < 10 ? solveForGrade(9) : null;
    const eightsNeeded = target < 9 ? solveForGrade(8) : null;

    let resText = `Текущий балл: ${averageGradeRaw.toFixed(2)}. Для достижения годовой/четвертной ${target} тебе необходимо получить дополнительно по предмету "${selectedSubject}":\n`;
    
    const parts: string[] = [];
    if (tensNeeded !== null && tensNeeded > 0) {
      parts.push(`🔴 ${tensNeeded} шт. ${tensNeeded === 1 ? 'десятку' : [2,3,4].includes(tensNeeded % 10) && ![12,13,14].includes(tensNeeded % 100) ? 'десятки' : 'десяток'}`);
    }
    if (ninesNeeded !== null && ninesNeeded > 0) {
      parts.push(`🟠 ${ninesNeeded} шт. ${ninesNeeded === 1 ? 'девятку' : [2,3,4].includes(ninesNeeded % 10) && ![12,13,14].includes(ninesNeeded % 100) ? 'девятки' : 'девяток'}`);
    }
    if (eightsNeeded !== null && eightsNeeded > 0) {
      parts.push(`🟡 ${eightsNeeded} шт. ${eightsNeeded === 1 ? 'восьмерку' : [2,3,4].includes(eightsNeeded % 10) && ![12,13,14].includes(eightsNeeded % 100) ? 'восьмерки' : 'восьмерок'}`);
    }

    if (parts.length === 0) {
      return `Твой балл уже близок к цели! Хватит всего одной высокой оценки 9 или 10!`;
    }

    return resText + parts.join(" или ");
  };

  // Interactive formula calculator values
  const computeChemAmountOfSubstance = () => {
    const m = parseFloat(fChemMass) || 0;
    const M = parseFloat(fChemMolar) || 1; 
    return (m / M).toFixed(2);
  };

  const computeChemMassFraction = () => {
    const mSol = parseFloat(fChemSolMass) || 0;
    const mTot = parseFloat(fChemTotalSol) || 1;
    return ((mSol / mTot) * 100).toFixed(2);
  };

  const computeNewtonForce = () => {
    const m = parseFloat(fNewtonMass) || 0;
    const a = parseFloat(fNewtonAcc) || 0;
    return (m * a).toFixed(2);
  };

  const computeKineticEnergy = () => {
    const m = parseFloat(fKineticMass) || 0;
    const v = parseFloat(fKineticVel) || 0;
    return (0.5 * m * v * v).toFixed(2);
  };

  const computePotentialEnergy = () => {
    const m = parseFloat(fPotenMass) || 0;
    const h = parseFloat(fPotenHeight) || 0;
    return (m * gValue * h).toFixed(2);
  };

  const computeHydrostaticPressure = () => {
    const ro = parseFloat(fPressDensity) || 0;
    const h = parseFloat(fPressDepth) || 0;
    return (ro * gValue * h).toFixed(0);
  };

  const computeVietaRoots = () => {
    const a = parseFloat(fVietaA) || 1;
    const b = parseFloat(fVietaB) || 0;
    const c = parseFloat(fVietaC) || 0;

    if (a === 0) return "Коэффициент 'a' не должен равняться 0";

    const D = b * b - 4 * a * c;
    const sumRoots = -b / a;
    const prodRoots = c / a;

    let solution = `Теорема Виета: x₁ + x₂ = ${sumRoots.toFixed(2)}, x₁ * x₂ = ${prodRoots.toFixed(2)}. `;
    if (D > 0) {
      const x1 = (-b + Math.sqrt(D)) / (2 * a);
      const x2 = (-b - Math.sqrt(D)) / (2 * a);
      return solution + `Корни: x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)} (D = ${D.toFixed(1)})`;
    } else if (D === 0) {
      const x = -b / (2 * a);
      return solution + `Один корень: x₁ = x₂ = ${x.toFixed(2)} (D = 0)`;
    } else {
      return solution + `Нет вещественных корней (D < 0)`;
    }
  };

  const computeCircleArea = () => {
    const r = parseFloat(fCircleRadius) || 0;
    return (Math.PI * r * r).toFixed(2);
  };

  const computeTriangleArea = () => {
    const base = parseFloat(fTriBase) || 0;
    const h = parseFloat(fTriHeight) || 0;
    return (0.5 * base * h).toFixed(2);
  };

  // Pomodoro core actions
  const startTimer = () => {
    triggerHaptic("light");
    beep("click");
    setPIsActive(true);
  };

  const pauseTimer = () => {
    triggerHaptic("light");
    beep("click");
    setPIsActive(false);
  };

  const resetTimer = () => {
    triggerHaptic("medium");
    beep("click");
    setPIsActive(false);
    setPTimeLeft(pIsBreak ? 5 * 60 : 25 * 60);
  };

  // Timer loop
  useEffect(() => {
    if (pIsActive) {
      timerRef.current = setInterval(() => {
        setPTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            
            // Period completed
            if (!pIsBreak) {
              // Work finished
              triggerHaptic("success");
              beep("success");
              setCoins(c => c + 20);
              setXp(x => x + 150);
              setPTimeLeft(5 * 60); // 5 min rest
              setPIsBreak(true);
              showCustomAlert("Отличная работа! 🎯", "Помодоро завершен! Тебе начислено +150 XP и +20 коинов! Отдохни 5 минут.");
            } else {
              // Rest finished
              triggerHaptic("success");
              beep("success");
              setPTimeLeft(25 * 60); // 25 min work
              setPIsBreak(false);
              showCustomAlert("Время учиться 📖", "Перерыв окончен! Пора возвращаться к учебе. Успехов!");
            }
            setPIsActive(false);
            return pIsBreak ? 25 * 60 : 5 * 60;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [pIsActive, pIsBreak]);

  // Listen for Visibility Change to prevent student distraction (Task #4)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (pIsActive) {
          setPIsActive(false);
          setPTimeLeft(25 * 60);
          localStorage.setItem("pump_timer_violation", "true");
        }
      } else if (document.visibilityState === "visible") {
        if (localStorage.getItem("pump_timer_violation") === "true") {
          localStorage.removeItem("pump_timer_violation");
          triggerHaptic("error");
          beep("error");
          showCustomAlert(
            "Таймер сброшен! 🚫",
            "Покидать Telegram или отвлекаться на другие приложения во время учебы строго запрещено! Таймер сброшен в фоновом режиме, чтобы мотивировать тебя не отвлекаться от уроков! 📚🧠"
          );
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    
    // Initial verification on mount
    if (localStorage.getItem("pump_timer_violation") === "true") {
      localStorage.removeItem("pump_timer_violation");
      setTimeout(() => {
        triggerHaptic("error");
        beep("error");
        showCustomAlert(
          "Таймер сброшен! 🚫",
          "Покидать Telegram или отвлекаться на другие приложения во время учебы строго запрещено! Таймер сброшен в фоновом режиме, чтобы мотивировать тебя не отвлекаться от уроков! 📚🧠"
        );
      }, 500);
    }
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pIsActive]);

  // Pomodoro progress calculations
  const totalSeconds = pIsBreak ? 5 * 60 : 25 * 60;
  const progressPercent = ((totalSeconds - pTimeLeft) / totalSeconds) * 100;
  
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Avatar Store handlers
  const buyAvatar = (avatar: Avatar) => {
    if (coins < avatar.cost) {
      triggerHaptic("error");
      beep("error");
      showCustomAlert(
        "Мало коинов 🪙",
        `Недостаточно коинов! Решай квизы или занимайся по Pomodoro, чтобы заработать еще ${avatar.cost - coins} коинов.`
      );
      return;
    }
    
    triggerHaptic("success");
    beep("success");
    setCoins(prev => prev - avatar.cost);
    setBoughtAvatars(prev => [...prev, avatar.id]);
    setActiveAvatarId(avatar.id);
  };

  const selectAvatar = (id: string) => {
    triggerHaptic("light");
    beep("click");
    if (boughtAvatars.includes(id)) {
      setActiveAvatarId(id);
    }
  };

  const activeAvatar = AVATARS.find(a => a.id === activeAvatarId) || AVATARS[0];

  // Calculated level
  const userLevel = Math.floor(xp / 100) + 1;
  const progressToNextLevel = xp % 100;

  // History / Chemistry Flips and Quiz
  const toggleCardFlip = (cardId: string) => {
    triggerHaptic("light");
    beep("click");
    setFlippedCards(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  // Generate interactive Quiz from card sets
  const startQuiz = (category: "history" | "chemistry") => {
    triggerHaptic("medium");
    beep("click");
    setQuizCategory(category);
    setIsQuizMode(true);
    setFlippedCards({});
    setQuizScore(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setQuizNotification(null);
    setCurrentQuizQIndex(0);

    // Build unique questions
    let pool: any[] = [];
    if (category === "history") {
      pool = HISTORY_ITEMS.map((item, index) => {
        // Collect choices
        const choices = [item.year];
        while (choices.length < 4) {
          const randomItem = HISTORY_ITEMS[Math.floor(Math.random() * HISTORY_ITEMS.length)];
          if (!choices.includes(randomItem.year)) {
            choices.push(randomItem.year);
          }
        }
        // Shuffle choices
        choices.sort(() => Math.random() - 0.5);

        return {
          id: item.id,
          question: `Какое важное событие произошло в истории Беларуси в ${item.year}?`,
          text: `Событие: ${item.title} (${item.desc})`,
          correctAnswer: item.year,
          questionDisplay: `В каком году произошло событие: "${item.title}"?`,
          choices,
          fact: item.fact
        };
      });
    } else {
      pool = CHEM_ITEMS.map((item) => {
        const choices = [item.symbol];
        while (choices.length < 4) {
          const randomItem = CHEM_ITEMS[Math.floor(Math.random() * CHEM_ITEMS.length)];
          if (!choices.includes(randomItem.symbol)) {
            choices.push(randomItem.symbol);
          }
        }
        choices.sort(() => Math.random() - 0.5);

        return {
          id: item.id,
          questionDisplay: `Какой химический символ соответствует элементу "${item.name}"?`,
          correctAnswer: item.symbol,
          choices,
          fact: item.fact
        };
      });
    }

    // Shuffle question pool
    pool.sort(() => Math.random() - 0.5);
    setQuizQuestions(pool.slice(0, 5));
  };

  const handleAnswerQuiz = (choice: string) => {
    if (hasAnswered) return;
    setSelectedAnswer(choice);
    setHasAnswered(true);

    const question = quizQuestions[currentQuizQIndex];
    const isCorrect = choice === question.correctAnswer;

    if (isCorrect) {
      triggerHaptic("success");
      beep("correct");
      setQuizScore(s => s + 1);
      setQuizHistoryStreak(st => st + 1);
      // Reward
      setCoins(c => c + 1);
      setXp(x => x + 10);
      setQuizNotification({
        message: "Правильный ответ! Получено +1 коин и +10 XP! 🌟",
        isCorrect: true
      });
    } else {
      triggerHaptic("error");
      beep("error");
      setQuizHistoryStreak(0);
      setQuizNotification({
        message: `Ошибка! Правильный ответ: ${question.correctAnswer}`,
        isCorrect: false
      });
    }
  };

  const handleNextQuizQ = () => {
    triggerHaptic("light");
    beep("click");
    setSelectedAnswer(null);
    setHasAnswered(false);
    setQuizNotification(null);
    
    if (currentQuizQIndex + 1 < quizQuestions.length) {
      setCurrentQuizQIndex(i => i + 1);
    } else {
      // Finished
      showCustomAlert(
        "Квиз завершен! 🏆",
        `Отличный результат: ${quizScore} из ${quizQuestions.length}. Ты отлично потрудился! Твой баланс коинов пополнился в процессе прохождения.`
      );
      setIsQuizMode(false);
    }
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto relative flex flex-col justify-between overflow-x-hidden select-none pb-24 font-sans text-stone-100">
      
      {/* Background Neon Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[240px] h-[240px] rounded-full bg-cornflower/20 blur-[90px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[280px] h-[280px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none"></div>

      {/* Header Widget */}
      <header className="px-5 pt-6 pb-4 flex flex-col gap-3 relative z-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${activeAvatar.bgGradient} flex items-center justify-center text-2xl shadow-lg border border-white/20 relative group overflow-hidden`}>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span>{activeAvatar.emoji}</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-400 font-display">Твой Аватар</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-cornflower/30 text-cornflower-light border border-cornflower/20 font-bold uppercase tracking-wider">ХАБ 2026</span>
              </div>
              <h2 className="text-sm font-bold text-slate-100 font-display flex items-center gap-1">
                Привет, {userName}! 👋
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Audio Toggle button */}
            <button 
              id="sound_toggle_btn"
              onClick={() => { beep("click"); setSoundEnabled(!soundEnabled); }}
              className="p-2.5 rounded-xl glass-panel text-slate-400 hover:text-white transition-colors"
              title={soundEnabled ? "Выключить звук" : "Включить звук"}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            
            {/* Coin balance panel */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-panel border border-yellow-500/20 text-yellow-400 animate-pulse-slow">
              <Coins size={14} className="fill-yellow-400/20" />
              <span className="text-xs font-black font-mono">{coins} кеш</span>
            </div>
          </div>
        </div>

        {/* LVL & XP Progress Bar */}
        <div className="glass-panel p-3.5 rounded-2xl border border-white/5 flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-300 flex items-center gap-1">
              <Award size={14} className="text-cornflower-light" />
              Уровень {userLevel}
            </span>
            <span className="text-[11px] text-slate-400 font-mono font-medium">{progressToNextLevel}/100 XP</span>
          </div>
          <div className="w-full bg-slate-900/60 rounded-full h-2.5 p-0.5 border border-white/5">
            <div 
              className="bg-gradient-to-r from-cornflower to-cornflower-light h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progressToNextLevel}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center mt-1">
            <p className="text-[10px] text-slate-400 italic">"Приветик! Успешной учебы! 🎒🌾"</p>
            <div className="flex items-center gap-1 text-[11px] text-yellow-500 font-bold">
              <Sparkles size={11} />
              <span>{xp} XP всего</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN SCREEN CANVAS */}
      <main className="flex-1 px-5 relative z-10 flex flex-col min-h-0">
        
        {/* TAB 1: 10-GRADE CALCULATOR */}
        {activeTab === "calc" && (
          <div id="tab_calc" className="flex flex-col gap-4 animate-fade-in">
            {/* Horizontal Subjects Selector */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5 whitespace-nowrap overflow-hidden text-ellipsis mr-2">
                  <GraduationCap size={13} className="text-cornflower-light flex-shrink-0" />
                  <span className="truncate">Предмет: {selectedSubject}</span>
                </span>
                <div className="flex gap-1.5 flex-shrink-0 items-center">
                  <button
                    onClick={handleDeleteSubject}
                    className="p-1 px-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/25 text-red-400 hover:text-red-300 border border-red-500/20 transition-all active:scale-95"
                    title="Удалить предмет"
                  >
                    <Trash2 size={13} />
                  </button>
                  <button
                    onClick={handleAddCustomSubject}
                    className="px-2.5 py-1 rounded-lg bg-cornflower/15 hover:bg-cornflower/25 text-cornflower-light hover:text-white text-[10px] font-black border border-cornflower/20 transition-all flex items-center gap-1 active:scale-95"
                  >
                    <span>+ Предмет</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-1.5 overflow-x-auto custom-scrollbar pb-1">
                {customSubjects.map((subj) => {
                  const isActive = selectedSubject === subj;
                  const emoji = getSubjectEmoji(subj);
                  return (
                    <button
                      key={subj}
                      onClick={() => {
                        triggerHaptic("light");
                        beep("click");
                        setSelectedSubject(subj);
                      }}
                      className={`px-3 py-1.5 rounded-xl font-bold text-[11px] flex-shrink-0 transition-all duration-200 flex items-center gap-1.5 border ${
                        isActive
                          ? "bg-gradient-to-tr from-cornflower to-blue-500 text-white shadow-md shadow-cornflower/20 border-cornflower-light/20 scale-102"
                          : "glass-panel text-slate-400 hover:text-slate-300 border-white/5"
                      }`}
                    >
                      <span className="text-xs">{emoji}</span>
                      <span>{subj}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Header indicators */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="glass-panel p-4 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Средний балл</span>
                <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cornflower-light to-blue-400 font-mono mt-2">
                  {countOfGrades > 0 ? averageGradeRaw.toFixed(2) : "0.00"}
                </span>
                <span className="text-[10px] text-slate-400 mt-1">оценок: {countOfGrades} шт</span>
              </div>
              <div className="glass-panel-accent p-4 rounded-3xl border border-cornflower/20 flex flex-col items-center justify-center relative overflow-hidden">
                <span className="text-[10px] font-bold text-cornflower-light uppercase tracking-widest leading-none">Итоговый балл</span>
                <span className="text-4xl font-black text-white font-mono mt-2">
                  {countOfGrades > 0 ? averageGradeRounded : "—"}
                </span>
                <span className="text-[10px] text-slate-300 mt-1">с округлением</span>
              </div>
            </div>

            {/* Assessment Grid 1 to 10 */}
            <div className="glass-panel p-4.5 rounded-3xl border border-white/5">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap size={15} className="text-indigo-400" />
                  Ввести оценки в 10-баллах:
                </h3>
                {countOfGrades > 0 && (
                  <button 
                    id="clear_grades_btn"
                    onClick={handleClearAllGrades}
                    className="p-1 px-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-[10px] font-extrabold flex items-center gap-1 border border-red-500/10 transition-colors"
                  >
                    <Trash2 size={12} />
                    Очистить
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                  let badgeColor = "bg-red-500/20 text-red-400 border-red-500/30";
                  if (num >= 5 && num <= 6) badgeColor = "bg-orange-500/25 text-orange-400 border-orange-500/30";
                  if (num >= 7 && num <= 8) badgeColor = "bg-blue-500/20 text-blue-400 border-blue-500/30";
                  if (num >= 9) badgeColor = "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";

                  return (
                    <button
                      id={`calc_btn_${num}`}
                      key={num}
                      onClick={() => handleAddGrade(num)}
                      className={`h-11 rounded-xl text-lg font-black font-mono border flex flex-col items-center justify-center active:scale-95 transition-transform ${badgeColor}`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Predictor Panel */}
            <div className="glass-panel p-4 rounded-3xl border border-white/5 flex flex-col gap-3">
              <div>
                <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles size={14} className="text-amber-400" />
                  Какой балл ты хочешь? (Цель):
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Приложение высчитает план действий по правилам округления:</p>
              </div>

              {/* Target Selector row */}
              <div className="flex gap-1 overflow-x-auto custom-scrollbar pb-1">
                {[5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    id={`target_btn_${num}`}
                    key={num}
                    onClick={() => { triggerHaptic("light"); beep("click"); setTargetGrade(num); }}
                    className={`px-3 py-1.5 rounded-xl font-bold font-mono text-[11px] flex-shrink-0 transition-all ${
                      targetGrade === num 
                        ? "bg-cornflower-light text-white shadow-md shadow-cornflower/20 scale-105" 
                        : "glass-panel text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Балл {num}
                  </button>
                ))}
              </div>

              {/* Prediction result block */}
              <div className="p-3 bg-slate-900/60 rounded-2xl border border-white/5 text-[11px] text-slate-300 leading-relaxed min-h-[48px] whitespace-pre-wrap">
                {getRequiredGradesForTarget(targetGrade)}
              </div>
            </div>

            {/* Grouped view by subject */}
            <div className="glass-panel p-4 rounded-3xl border border-white/5 flex flex-col gap-3 flex-1 min-h-[220px]">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-1.5 animate-pulse-slow">
                  <Trophy size={14} className="text-yellow-400" />
                  Успеваемость по предметам:
                </h3>
                {grades.length > 0 && (
                  <button
                    onClick={handleClearAllGradesGlobal}
                    className="text-[9px] font-extrabold text-red-400 hover:text-red-300 bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/10 active:scale-95 transition-all text-center"
                  >
                    Сбросить табель
                  </button>
                )}
              </div>

              {grades.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-500 text-xs py-8">
                  <GraduationCap size={28} className="opacity-40 mb-1" />
                  <p>Оценок пока нет. Начни добавлять баллы! 😉</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5 overflow-y-auto custom-scrollbar max-h-[300px] pr-1">
                  {customSubjects.map((subj) => {
                    const subjGrades = grades.filter((g) => (g.subject || "Математика") === subj);
                    if (subjGrades.length === 0) return null;

                    const sum = subjGrades.reduce((acc, curr) => acc + curr.value, 0);
                    const avg = sum / subjGrades.length;
                    const rounded = Math.floor(avg + 0.5);

                    return (
                      <div 
                        key={subj} 
                        className={`p-3 rounded-2xl border transition-all ${
                          selectedSubject === subj 
                            ? "bg-slate-900/80 border-cornflower/30 ring-1 ring-cornflower/10" 
                            : "bg-slate-900/40 border-white/5 hover:border-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <button
                            onClick={() => {
                              triggerHaptic("light");
                              beep("click");
                              setSelectedSubject(subj);
                            }}
                            className="flex items-center gap-1.5 text-xs font-bold text-white hover:text-cornflower-light transition-colors text-left"
                          >
                            <span>{getSubjectEmoji(subj)}</span>
                            <span>{subj}</span>
                            {selectedSubject === subj && (
                              <span className="text-[9px] bg-cornflower/20 text-cornflower-light px-1.5 py-0.2 rounded-full font-black uppercase">
                                активный
                              </span>
                            )}
                          </button>

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-mono font-medium">
                              {subjGrades.length} шт.
                            </span>
                            <div className="flex items-center gap-1 bg-slate-950/60 pl-2 pr-1.5 py-0.5 rounded-lg border border-white/5">
                              <span className="text-[10px] font-bold text-slate-400">Ср:</span>
                              <span className="text-[11px] font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cornflower-light to-emerald-400">
                                {avg.toFixed(2)}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 ml-1">Итог:</span>
                              <span className="text-xs font-black font-mono text-white bg-cornflower/30 px-1.5 rounded-sm">
                                {rounded}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive badges row */}
                        <div className="flex flex-wrap gap-1.5">
                          {subjGrades.map((g) => {
                            let badgeColor = "bg-red-500/15 text-red-300 border-red-500/20";
                            if (g.value >= 5 && g.value <= 6) badgeColor = "bg-orange-500/15 text-orange-300 border-orange-500/20";
                            if (g.value >= 7 && g.value <= 8) badgeColor = "bg-blue-500/15 text-blue-300 border-blue-500/20";
                            if (g.value >= 9) badgeColor = "bg-emerald-500/15 text-emerald-300 border-emerald-500/20";

                            return (
                              <div
                                key={g.id}
                                className={`px-2 py-0.5 rounded-lg border flex items-center gap-1 text-[11px] font-extrabold font-mono ${badgeColor}`}
                              >
                                <span>{g.value}</span>
                                <button
                                  onClick={() => handleDeleteGrade(g.id)}
                                  className="w-3.5 h-3.5 rounded-full bg-black/20 text-white/75 hover:bg-black/40 hover:text-white flex items-center justify-center text-[9px] font-bold"
                                  title="Удалить оценку"
                                >
                                  ×
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {/* Empty custom subjects */}
                  {customSubjects.some(s => grades.filter((g) => (g.subject || "Математика") === s).length === 0) && (
                    <div className="mt-1 pt-2 border-t border-white/5 flex flex-wrap gap-1 items-center">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Еще предметы:</span>
                      {customSubjects.map((s) => {
                        const count = grades.filter((g) => (g.subject || "Математика") === s).length;
                        if (count > 0) return null;
                        return (
                          <button
                            key={s}
                            onClick={() => { triggerHaptic("light"); beep("click"); setSelectedSubject(s); }}
                            className="text-[10px] text-slate-400 bg-slate-900/40 hover:bg-slate-950 px-2 py-0.5 rounded-lg border border-white/5 transition-all"
                          >
                            {getSubjectEmoji(s)} {s}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: BELESRUSSIAN PHYSICS & MATH CONSTRUCTIONS / FORMULAS */}
        {activeTab === "formula" && (
          <div id="tab_formulas" className="flex flex-col gap-4 animate-fade-in pb-4 flex-1">
            {/* Formula Subject Selector */}
            <div className="flex gap-1.5 overflow-x-auto custom-scrollbar pb-1">
              {["physics", "math", "chemistry"].map((subj) => (
                <button
                  key={subj}
                  onClick={() => { triggerHaptic("light"); setFormulaSubject(subj as "physics"|"math"|"chemistry"); }}
                  className={`text-[10px] px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap border ${
                    formulaSubject === subj 
                    ? "bg-cornflower/20 text-cornflower-light border-cornflower/50" 
                    : "bg-slate-900/40 text-slate-400 border-white/5"
                  }`}
                >
                  {subj === "physics" ? "⚡ Физика" : subj === "math" ? "📐 Математика" : "🧪 Химия"}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mb-1">
              <h3 className="text-xs font-extrabold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                <BookOpen size={16} className="text-cornflower" />
                Справочник: {formulaSubject === "physics" ? "Физика" : formulaSubject === "math" ? "Математика" : "Химия"}
              </h3>
              
              {/* Physics Gravitation toggle indicator */}
              {formulaSubject === "physics" && (
                <div className="flex flex-col gap-1 items-end">
                  <div className="flex items-center gap-1 glass-panel p-1 rounded-xl border border-white/5">
                    <span className="text-[9px] leading-none text-slate-400 font-bold px-1.5 uppercase tracking-wide">g учебников:</span>
                    <button 
                      onClick={() => { setGValue(10); triggerHaptic("light"); }}
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold font-mono transition-transform ${gValue === 10 ? "bg-cornflower text-white" : "text-slate-400"}`}
                    >
                      10
                    </button>
                    <button 
                      onClick={() => { setGValue(9.8); triggerHaptic("light"); }}
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold font-mono transition-transform ${gValue === 9.8 ? "bg-cornflower text-white" : "text-slate-400"}`}
                    >
                      9.8
                    </button>
                  </div>
                  <div className="text-[8px] text-slate-500 font-bold max-w-[140px] text-right leading-tight">
                    Для расчетов по учебникам выберите 10 или 9.8
                  </div>
                </div>
              )}
            </div>

            {/* Formula Container scrollable */}
            <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3.5 max-h-[460px] pr-1">
              
              {/* SECTION: PHYSICS */}
              {formulaSubject === "physics" && (
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-extrabold text-red-400 uppercase tracking-wider font-display">⚡ Справочник по Физике</span>
                </div>

                {/* Poten energy Ep = mgh */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Потенциальная энергия: Eₚ = m · g · h</span>
                    <span className="text-[10px] text-slate-300 italic font-mono bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">Ньютон</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Масса (m, кг):</label>
                      <input 
                        type="number" 
                        value={fPotenMass} 
                        onChange={(e) => setFPotenMass(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Высота (h, м):</label>
                      <input 
                        type="number" 
                        value={fPotenHeight} 
                        onChange={(e) => setFPotenHeight(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Результат расчета:</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computePotentialEnergy()} Дж</span>
                  </div>
                </div>

                {/* Hydrostatic pressure P = pgh */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Давление столба жидкости: p = ρ · g · h</span>
                    <span className="text-[10px] text-slate-300 italic font-mono bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">Гидро</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Плотность жидкостей (ρ, кг/м³):</label>
                      <input 
                        type="number" 
                        value={fPressDensity} 
                        onChange={(e) => setFPressDensity(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Глубина (h, м):</label>
                      <input 
                        type="number" 
                        value={fPressDepth} 
                        onChange={(e) => setFPressDepth(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Результат давления:</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeHydrostaticPressure()} Па</span>
                  </div>
                </div>

                {/* Kinetic energy Ek = mv²/2 */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Кинетическая энергия: E_k = m·v² / 2</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Масса (кг):</label>
                      <input 
                        type="number" 
                        value={fKineticMass} 
                        onChange={(e) => setFKineticMass(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Скорость (м/с):</label>
                      <input 
                        type="number" 
                        value={fKineticVel} 
                        onChange={(e) => setFKineticVel(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Энергия:</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeKineticEnergy()} Дж</span>
                  </div>
                </div>

                {/* Newton 2 law */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">II Закон Ньютона: F = m · a</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Масса (м, кг):</label>
                      <input 
                        type="number" 
                        value={fNewtonMass} 
                        onChange={(e) => setFNewtonMass(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Ускорение (а, м/с²):</label>
                      <input 
                        type="number" 
                        value={fNewtonAcc} 
                        onChange={(e) => setFNewtonAcc(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Сила (F):</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeNewtonForce()} Н</span>
                  </div>
                </div>
              </div>
              )}

              {/* SECTION: MATHEMATICS */}
              {formulaSubject === "math" && (
              <div className="flex flex-col gap-2.5 mt-3">
                <div className="flex items-center gap-1.5 animate-slide-up">
                  <span className="text-xs font-extrabold text-blue-400 uppercase tracking-wider font-display">📐 Школьная Математика</span>
                </div>

                {/* Vieta solver */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Квадратное уравнение ax² + bx + c = 0</span>
                    <span className="text-[10px] text-slate-300 italic font-mono bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">Виет</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Коэфф. a:</label>
                      <input 
                        type="number" 
                        value={fVietaA} 
                        onChange={(e) => setFVietaA(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Коэфф. b:</label>
                      <input 
                        type="number" 
                        value={fVietaB} 
                        onChange={(e) => setFVietaB(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Коэфф. c:</label>
                      <input 
                        type="number" 
                        value={fVietaC} 
                        onChange={(e) => setFVietaC(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] text-indigo-300 leading-relaxed font-mono">
                    {computeVietaRoots()}
                  </div>
                </div>

                {/* Area of circle */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Площадь круга: S = π · r²</span>
                  </div>
                  <div className="flex flex-col gap-0.5 mt-2">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Радиус (r):</label>
                    <input 
                      type="number" 
                      value={fCircleRadius} 
                      onChange={(e) => setFCircleRadius(e.target.value)}
                      className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                    />
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Площадь (S):</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeCircleArea()}</span>
                  </div>
                </div>

                {/* Area of triangle */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Площадь треугольника: S = 0.5 · a · h</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Основание (a):</label>
                      <input 
                        type="number" 
                        value={fTriBase} 
                        onChange={(e) => setFTriBase(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Высота (h):</label>
                      <input 
                        type="number" 
                        value={fTriHeight} 
                        onChange={(e) => setFTriHeight(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Площадь (S):</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeTriangleArea()}</span>
                  </div>
                </div>

              </div>
              )}

              {/* SECTION: CHEMISTRY */}
              {formulaSubject === "chemistry" && (
              <div className="flex flex-col gap-2.5 mt-3">
                <div className="flex items-center gap-1.5 animate-slide-up">
                  <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider font-display">🧪 Школьная Химия</span>
                </div>

                {/* Amount of substance */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Химическое количество: n = m / M</span>
                    <span className="text-[10px] text-slate-300 italic font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">Моль</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Масса (m, г):</label>
                      <input 
                        type="number" 
                        value={fChemMass} 
                        onChange={(e) => setFChemMass(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Мол. масса (M, г/моль):</label>
                      <input 
                        type="number" 
                        value={fChemMolar} 
                        onChange={(e) => setFChemMolar(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Количество (n):</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeChemAmountOfSubstance()} моль</span>
                  </div>
                </div>

                {/* Mass fraction */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-slate-200">Массовая доля: ω = 100% · m(в-ва) / m(р-ра)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Масса в-ва (г):</label>
                      <input 
                        type="number" 
                        value={fChemSolMass} 
                        onChange={(e) => setFChemSolMass(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[9px] font-bold text-slate-400">Масса р-ра (г):</label>
                      <input 
                        type="number" 
                        value={fChemTotalSol} 
                        onChange={(e) => setFChemTotalSol(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-2 py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-cornflower"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Доля (ω):</span>
                    <span className="text-sm font-black font-mono text-emerald-400">{computeChemMassFraction()} %</span>
                  </div>
                </div>

              </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: POMODORO TIMER & THEMATIC AVATARS STORE */}
        {activeTab === "pomodoro" && (
          <div id="tab_timer" className="flex flex-col gap-4 animate-fade-in flex-1">
            {/* TIMER CORE WIDGET */}
            <div className="glass-panel p-5 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-2 left-3 flex items-center gap-1">
                <Clock size={11} className="text-slate-400" />
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">
                  {pIsBreak ? "Перерыв на отдых" : "Таймер Помодоро"}
                </span>
              </div>
              <div className="absolute top-2 right-3">
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${
                  pIsBreak ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-cornflower/15 text-cornflower-light border border-cornflower/25"
                }`}>
                  {pIsBreak ? "Релакс" : "Учёба"}
                </span>
              </div>

              {/* Circular SVG Countdown timer */}
              <div className="relative w-36 h-36 flex items-center justify-center mt-3">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Trail Track */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    fill="none" 
                    stroke="rgba(255, 255, 255, 0.04)" 
                    strokeWidth="4"
                  />
                  {/* Glowing Meter bar */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    fill="none" 
                    stroke={pIsBreak ? "#10b981" : "#3f60f6"} 
                    strokeWidth="4.5"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - progressPercent / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                </svg>
                {/* Timer text strictly inside */}
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black font-mono tracking-tighter leading-none text-white">
                    {formatTime(pTimeLeft)}
                  </span>
                  <span className="text-[9px] text-slate-400 font-bold mt-1 uppercase tracking-wider">
                    {pIsActive ? "Тикает..." : "Пауза"}
                  </span>
                </div>
              </div>

              {/* Controls bar */}
              <div className="flex gap-2.5 mt-5 w-full">
                {pIsActive ? (
                  <button 
                    id="pause_timer_btn"
                    onClick={pauseTimer}
                    className="flex-1 py-2.5 rounded-xl bg-orange-500/15 hover:bg-orange-500/20 border border-orange-500/30 text-orange-400 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors active:scale-95"
                  >
                    <Pause size={14} />Пауза
                  </button>
                ) : (
                  <button 
                    id="start_timer_btn"
                    onClick={startTimer}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cornflower to-indigo-600 hover:opacity-90 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-cornflower/20 transition-all active:scale-95"
                  >
                    <Play size={14} className="fill-white" />Старт
                  </button>
                )}
                <button 
                  id="reset_timer_btn"
                  onClick={resetTimer}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-900/50 text-slate-300 border border-white/5 text-xs hover:text-white transition-colors flex items-center justify-center hover:bg-slate-900 active:scale-95"
                  title="Сбросить"
                >
                  <RotateCcw size={14} />
                </button>
              </div>
              <p className="text-[10px] text-slate-400 mt-3 text-center">
                Заверши 25 минут учебы, чтобы нативно повибрировать в TG и получить <span className="text-yellow-400 font-bold font-mono">+20 кеш</span> и <span className="text-emerald-400 font-bold font-mono">+150 XP</span>!
              </p>
            </div>

            {/* AVATAR SHOP SECTION */}
            <div className="glass-panel p-4 rounded-3xl border border-white/5 flex-1 flex flex-col min-h-[160px]">
              <div className="flex justify-between items-center mb-2.5">
                <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                  <ShoppingBag size={14} className="text-yellow-400" />
                  Магазин сувениров:
                </h3>
                <span className="text-[10px] text-slate-400">Баланс: <b className="text-yellow-400 font-mono">{coins} кеш</b></span>
              </div>

              {/* Responsive stable Grid of souvenirs */}
              <div className="flex-1 overflow-y-auto max-h-[340px] custom-scrollbar pr-0.5 mt-2">
                <div className="grid grid-cols-2 gap-2.5">
                  {AVATARS.map((avatar) => {
                    const isBought = boughtAvatars.includes(avatar.id);
                    const isActive = activeAvatarId === avatar.id;

                    return (
                      <div 
                        key={avatar.id}
                        className={`rounded-2xl glass-panel p-3 border flex flex-col justify-between items-center text-center transition-all ${
                          isActive 
                            ? "border-cornflower bg-cornflower/10 shadow-md shadow-cornflower/10" 
                            : isBought 
                              ? "border-slate-700/60 bg-slate-900/45" 
                              : "border-white/5 bg-slate-900/25"
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${avatar.bgGradient} flex items-center justify-center text-xl shadow-inner relative shrink-0`}>
                          {isActive && (
                            <span className="absolute -top-1 -right-1.5 bg-cornflower text-white rounded-full w-4.5 h-4.5 flex items-center justify-center text-[9px] font-black border border-slate-950">
                              ✓
                            </span>
                          )}
                          <span>{avatar.emoji}</span>
                        </div>

                        <div className="mt-1.5 flex flex-col gap-0.5 flex-1 justify-center">
                          <span className="text-[10px] font-black leading-tight text-white block truncate w-full">{avatar.name}</span>
                          <span className="text-[8px] leading-tight text-slate-400 block line-clamp-2 h-5 overflow-hidden">{avatar.description}</span>
                        </div>

                        <div className="w-full mt-2 shrink-0">
                          {isActive ? (
                            <span className="w-full py-1 rounded-lg bg-cornflower/20 text-cornflower-light font-black text-[9px] block">
                              Включен
                            </span>
                          ) : isBought ? (
                            <button
                              onClick={() => selectAvatar(avatar.id)}
                              className="w-full py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors font-extrabold text-[9px] active:scale-95 duration-100"
                            >
                              Выбрать
                            </button>
                          ) : (
                            <button
                              onClick={() => buyAvatar(avatar)}
                              className="w-full py-1 rounded-lg bg-yellow-500/10 hover:bg-yellow-500 text-yellow-500 hover:text-slate-950 transition-all font-black text-[9px] flex items-center justify-center gap-0.5 border border-yellow-500/30 active:scale-95 duration-100"
                            >
                              <Coins size={9} />
                              {avatar.cost}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FLIP CARDS + QUIZ SECTION */}
        {activeTab === "history" && (
          <div id="tab_history" className="flex flex-col gap-4 animate-fade-in flex-1">
            
            {/* Header control switch options */}
            <div className="flex justify-between items-center sm:gap-2">
              <div className="flex gap-1.5 glass-panel p-1 rounded-2xl border border-white/5">
                <button
                  id="tab_hist_btn"
                  onClick={() => { triggerHaptic("light"); beep("click"); setHistoryFilter("history"); setIsQuizMode(false); }}
                  className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                    !isQuizMode && historyFilter === "history" 
                      ? "bg-slate-800 text-white border border-white/10" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  🏫 Исторические
                </button>
                <button
                  id="tab_chem_btn"
                  onClick={() => { triggerHaptic("light"); beep("click"); setHistoryFilter("chemistry"); setIsQuizMode(false); }}
                  className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                    !isQuizMode && historyFilter === "chemistry" 
                      ? "bg-slate-800 text-white border border-white/10" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  🧪 Элементы
                </button>
              </div>

              <button
                id="start_quiz_btn"
                onClick={() => startQuiz(historyFilter)}
                className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all shrink-0"
              >
                <Trophy size={11} className="fill-white/10" />
                Квиз!
              </button>
            </div>

            {/* NORMAL card study mode */}
            {!isQuizMode ? (
              <div className="flex-1 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    {historyFilter === "history" ? "Даты по истории Беларуси" : "Свойства элементов из школьной программы"}
                  </span>
                  <span className="text-[9px] text-slate-400 italic">Нажми на карточку для 3D переворота</span>
                </div>

                {/* 3D Grid flip card list */}
                <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3.5 max-h-[350px] pr-1">
                  {historyFilter === "history" ? (
                    HISTORY_ITEMS.map((item) => {
                      const isFlipped = !!flippedCards[item.id];
                      return (
                        <div 
                          key={item.id}
                          className="w-full h-32 perspective-1000 cursor-pointer relative shrink-0"
                          onClick={() => toggleCardFlip(item.id)}
                        >
                          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                            {/* FRONT Side */}
                            <div className={`absolute top-0 left-0 w-full h-full glass-panel p-4.5 rounded-2xl border border-white/5 flex flex-col justify-between backface-hidden transition-all duration-300 ${isFlipped ? 'opacity-0 pointer-events-none z-0' : 'opacity-100 z-10'}`}>
                              <div className="flex justify-between items-start">
                                <span className="text-xl font-black text-rose-400 font-display">{item.year}</span>
                                <span className="px-2 py-0.5 rounded text-[8px] font-black bg-rose-500/10 text-rose-400 uppercase border border-rose-500/20">Дата</span>
                              </div>
                              <div className="mt-2">
                                <h4 className="text-sm font-extrabold text-white leading-tight">{item.title}</h4>
                                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{item.desc}</p>
                              </div>
                              <span className="text-[8px] text-yellow-400/80 font-bold uppercase tracking-wider self-end flex items-center gap-0.5">Перевернуть <ChevronRight size={8} /></span>
                            </div>
                            
                            {/* BACK Side */}
                            <div className={`absolute top-0 left-0 w-full h-full glass-panel-accent p-4 rounded-2xl border border-cornflower/20 flex flex-col justify-between backface-hidden rotate-y-180 bg-slate-900/95 transition-all duration-300 ${isFlipped ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'}`}>
                              <div className="flex justify-between items-center border-b border-cornflower/10 pb-1">
                                <span className="text-xs font-black text-cornflower-light font-display">{item.year}</span>
                                <span className="text-[8px] text-slate-400">ФАКТ ИЗ УЧЕБНИКА</span>
                              </div>
                              <p className="text-[11px] text-slate-200 leading-relaxed font-medium py-1">{item.fact}</p>
                              <span className="text-[8px] text-slate-400 tracking-wider self-end uppercase">Тапни назад</span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    CHEM_ITEMS.map((item) => {
                      const isFlipped = !!flippedCards[item.id];
                      return (
                        <div 
                          key={item.id}
                          className="w-full h-32 perspective-1000 cursor-pointer relative shrink-0"
                          onClick={() => toggleCardFlip(item.id)}
                        >
                          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                            {/* FRONT Side */}
                            <div className={`absolute top-0 left-0 w-full h-full glass-panel p-4.5 rounded-2xl border border-white/5 flex flex-col justify-between backface-hidden transition-all duration-300 ${isFlipped ? 'opacity-0 pointer-events-none z-0' : 'opacity-100 z-10'}`}>
                              <div className="flex justify-between items-start">
                                <div className="flex items-baseline gap-2">
                                  <span className="text-2xl font-black text-blue-400 font-mono leading-none">{item.symbol}</span>
                                  <span className="text-[11px] text-slate-300 font-bold">{item.name}</span>
                                </div>
                                <span className="text-xs font-black font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">#{item.atomicNum}</span>
                              </div>
                              <div className="text-[10px] text-slate-400 mt-2">
                                <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-bold">{item.group}</span>
                              </div>
                              <span className="text-[8px] text-yellow-400/80 font-bold uppercase tracking-wider self-end flex items-center gap-0.5">Инфо <ChevronRight size={8} /></span>
                            </div>
                            
                            {/* BACK Side */}
                            <div className={`absolute top-0 left-0 w-full h-full glass-panel-accent p-4 rounded-2xl border border-cornflower/20 flex flex-col justify-between backface-hidden rotate-y-180 bg-slate-900/95 font-sans transition-all duration-300 ${isFlipped ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'}`}>
                              <div className="flex justify-between items-center border-b border-cornflower/10 pb-1">
                                <span className="text-xs font-black text-cornflower-light font-mono font-display">{item.symbol} ({item.name})</span>
                                <span className="text-[8px] text-slate-400">СПРАВОЧНИК</span>
                              </div>
                              <p className="text-[11px] text-slate-200 leading-relaxed font-medium py-1">{item.fact}</p>
                              <span className="text-[8px] text-slate-400 tracking-wider self-end uppercase">Тапни назад</span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ) : (
              /* QUIZ active UI mode */
              <div className="flex-1 glass-panel p-5 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[340px]">
                {/* Score bar */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    <Trophy size={11} className="text-yellow-400" />
                    Вопрос {currentQuizQIndex + 1} из {quizQuestions.length}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-slate-400 text-[10px]">Верных:</span>
                    <span className="font-mono font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25">{quizScore}</span>
                  </div>
                </div>

                {/* Question display */}
                <div className="my-4 text-center">
                  <h4 className="text-sm font-bold text-slate-100 leading-snug">
                    {quizQuestions[currentQuizQIndex]?.questionDisplay}
                  </h4>
                  {quizQuestions[currentQuizQIndex]?.text && (
                    <p className="text-[11px] text-slate-400 mt-1.5 italic bg-slate-900/40 py-1.5 rounded-xl border border-white/5 uppercase">
                      {quizQuestions[currentQuizQIndex]?.text}
                    </p>
                  )}
                </div>

                {/* Choices list */}
                <div className="flex flex-col gap-2">
                  {quizQuestions[currentQuizQIndex]?.choices.map((choice: string) => {
                    const isSelected = selectedAnswer === choice;
                    const isCorrect = choice === quizQuestions[currentQuizQIndex].correctAnswer;
                    
                    let choiceStyle = "bg-slate-900/50 text-slate-300 border-white/5 hover:border-white/15";
                    
                    if (hasAnswered) {
                      if (isCorrect) {
                        choiceStyle = "bg-emerald-500/15 border-emerald-500 text-emerald-300";
                      } else if (isSelected) {
                        choiceStyle = "bg-red-500/15 border-red-500 text-red-300";
                      } else {
                        choiceStyle = "bg-slate-900/30 text-slate-500 border-white/5 opacity-60";
                      }
                    } else if (isSelected) {
                      choiceStyle = "bg-cornflower/20 border-cornflower text-white";
                    }

                    return (
                      <button
                        key={choice}
                        disabled={hasAnswered}
                        onClick={() => handleAnswerQuiz(choice)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold border text-left transition-all ${choiceStyle}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {/* Notifications & Action footer panel */}
                <div className="mt-4 pt-3.5 border-t border-white/5 min-h-[70px]">
                  {quizNotification ? (
                    <div className="flex flex-col gap-2">
                      <div className={`text-[10px] font-bold leading-tight ${quizNotification.isCorrect ? "text-emerald-400" : "text-rose-400"}`}>
                        {quizNotification.message}
                      </div>
                      <p className="text-[9px] text-slate-400 leading-relaxed italic truncate">
                        Колонка фактов: {quizQuestions[currentQuizQIndex]?.fact}
                      </p>
                      <button
                        onClick={handleNextQuizQ}
                        className="w-full mt-1.5 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors font-extrabold text-[10px] uppercase tracking-widest text-center"
                      >
                        {currentQuizQIndex + 1 === quizQuestions.length ? "Завершить квиз" : "Следующий вопрос 👉"}
                      </button>
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-500 italic text-center">
                      Выберите один из вариантов ответа выше, чтобы проверить знания и накопить кеш коины!
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER NAVIGATION TAB BAR WITH EMOJIS */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 px-4 flex items-center justify-around bg-slate-950/90 backdrop-blur-md border-t border-white/5 z-40 shadow-2xl">
        <button
          id="nav_calc"
          onClick={() => { triggerHaptic("light"); beep("click"); setActiveTab("calc"); }}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
            activeTab === "calc" 
              ? "text-cornflower-light scale-105" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <span className="text-xl">🎒</span>
          <span className="text-[9px] font-black uppercase tracking-wider font-display">Баллы</span>
        </button>

        <button
          id="nav_formula"
          onClick={() => { triggerHaptic("light"); beep("click"); setActiveTab("formula"); }}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
            activeTab === "formula" 
              ? "text-cornflower-light scale-105" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <span className="text-xl">📏</span>
          <span className="text-[9px] font-black uppercase tracking-wider font-display">Формулы</span>
        </button>

        <button
          id="nav_pomodoro"
          onClick={() => { triggerHaptic("light"); beep("click"); setActiveTab("pomodoro"); }}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
            activeTab === "pomodoro" 
              ? "text-cornflower-light scale-105" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <span className="text-xl">⌛</span>
          <span className="text-[9px] font-black uppercase tracking-wider font-display">Помодоро</span>
        </button>

        <button
          id="nav_history"
          onClick={() => { triggerHaptic("light"); beep("click"); setActiveTab("history"); }}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
            activeTab === "history" 
              ? "text-cornflower-light scale-105" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <span className="text-xl">🗺️</span>
          <span className="text-[9px] font-black uppercase tracking-wider font-display">Мини Квиз</span>
        </button>
      </footer>

      {/* CUSTOM OVERLAY DIALOG MODAL PANEL */}
      {modal && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-panel max-w-xs w-full p-5 rounded-3xl border border-white/10 flex flex-col gap-4 shadow-2xl relative animate-slide-up">
            <h3 className="text-xs font-black text-slate-100 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-2">
              <Sparkles size={11} className="text-yellow-400" />
              {modal.title}
            </h3>
            <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
              {modal.message}
            </p>
            
            {modal.type === "prompt" && (
              <input
                type="text"
                id="custom_modal_input"
                defaultValue={modal.defaultValue}
                placeholder={modal.placeholder}
                className="w-full bg-slate-900/95 border border-white/5 rounded-xl px-3.5 py-2 text-xs font-bold text-white focus:outline-none focus:border-cornflower transition-colors"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const val = (document.getElementById("custom_modal_input") as HTMLInputElement)?.value;
                    modal.onConfirm(val);
                  }
                }}
              />
            )}
            
            <div className="flex gap-2 justify-end mt-1">
              {modal.type !== "alert" && (
                <button
                  onClick={() => {
                    triggerHaptic("light");
                    beep("click");
                    if (modal.onCancel) modal.onCancel();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white text-[9px] font-black uppercase tracking-wider transition-colors"
                >
                  {modal.cancelText || "Отмена"}
                </button>
              )}
              <button
                onClick={() => {
                  triggerHaptic("success");
                  beep("click");
                  const val = modal.type === "prompt" 
                    ? (document.getElementById("custom_modal_input") as HTMLInputElement)?.value 
                    : undefined;
                  modal.onConfirm(val);
                }}
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cornflower to-blue-500 text-white text-[9px] font-black uppercase tracking-wider shadow-lg active:scale-95 transition-all"
              >
                {modal.okText || "ОК"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Typos fixed correctly

