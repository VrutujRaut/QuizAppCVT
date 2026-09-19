/**
 * ==============================================================================
 * CODEQUEST APPLICATION ENGINE (app.js)
 * Chinmaya Vidyalaya Tarapur — Programming Quiz Platform
 * ==============================================================================
 * 
 * CORE MODULE ARCHITECTURE:
 * 1. Database Parsing & Loading:
 *    - `parseJSONQuizDatabase(jsonText)`: Reads the structured JSON database.
 *    - `parseCSVQuizDatabase(csvText)`: Reads the portable CSV fallback.
 *    - `loadQuizDatabase()`: Tries JSON first, then falls back to embedded CSV
 *      for offline / file:// protocol support.
 * 2. State & Storage Management:
 *    - `appState`: Central reactive state store for user score, timer, and current level.
 *    - `localStorage`: Remembers user achievements, best score, sound, and dark theme.
 * 3. User Interface Renderer:
 *    - Screen switching, animated card transitions, option buttons, and timer bar.
 * 4. Sound Synthesis Engine:
 *    - Real-time Web Audio API sound synthesizer (no external MP3/WAV files required).
 * 5. Event Listeners & Keyboard Accessibility:
 *    - Full keyboard navigation (1-4 answers, N for next, M for sound, D for theme).
 * ==============================================================================
 */

/**
 * Dynamic quiz bank data structure populated from the JSON database.
 * Formatted as: { foundation: [...], explorer: [...], challenger: [...] }
 */
let quizBank = {
  foundation: [],
  explorer: [],
  challenger: [],
};

/**
 * Points rewarded per correct answer for each difficulty level.
 */
const levelPoints = { foundation: 10, explorer: 15, challenger: 20 };

/**
 * Option key labels corresponding to indices 0, 1, 2, 3.
 */
const labels = ["A", "B", "C", "D"];

/**
 * Result screen messaging based on the total number of correct answers (0-10).
 */
const scoreResponses = [
  {
    kicker: "Every expert begins here",
    title: "Your next<br /><em>chapter.</em>",
    message: "Today was a starting point. Revisit the explanations, try one small coding exercise, and return ready to improve.",
  },
  {
    kicker: "The first spark",
    title: "Curiosity<br /><em>unlocked.</em>",
    message: "You found your first answer. Keep asking why code behaves the way it does—that is where programming begins.",
  },
  {
    kicker: "Building momentum",
    title: "Two wins.<br /><em>Keep going.</em>",
    message: "You are already spotting useful ideas. A quick review of the notes will turn these early wins into confidence.",
  },
  {
    kicker: "Logic in motion",
    title: "A solid<br /><em>start.</em>",
    message: "Three correct answers show that your foundations are taking shape. Practise a little, often, and the patterns will click.",
  },
  {
    kicker: "Halfway to mastery",
    title: "Nice work,<br /><em>thinker.</em>",
    message: "You are connecting the dots. Focus on the questions you missed and you will be ready to level up soon.",
  },
  {
    kicker: "A balanced run",
    title: "Right in<br /><em>the zone.</em>",
    message: "You handled half the challenge with confidence. That is a strong platform for your next round.",
  },
  {
    kicker: "Growing confidence",
    title: "Code sense<br /><em>activated.</em>",
    message: "Six correct answers is a smart result. Your problem-solving instincts are becoming more reliable with every question.",
  },
  {
    kicker: "A sharp result",
    title: "You are<br /><em>on a roll.</em>",
    message: "Seven correct answers means you have real momentum. Keep experimenting and challenge yourself with the next level.",
  },
  {
    kicker: "Excellent thinking",
    title: "Bright<br /><em>logic.</em>",
    message: "Eight correct answers is excellent work. You are reading code and concepts with a confident programmer's eye.",
  },
  {
    kicker: "Almost flawless",
    title: "So close to<br /><em>perfect.</em>",
    message: "Nine correct answers is an outstanding run. One more careful check and you will have the full challenge mastered.",
  },
  {
    kicker: "Challenge mastered",
    title: "Perfect<br /><em>logic.</em>",
    message: "A flawless score! Your focus, reasoning, and programming knowledge came together brilliantly today.",
  },
];

/**
 * LocalStorage keys for saving progress, profile, and browser preferences.
 */
const storageKeys = {
  profile: "codequest-profile",
  progress: "codequest-progress",
  sound: "codequest-sound",
  theme: "codequest-theme",
};

/**
 * Achievement badge definitions and evaluation conditions.
 */
const achievementDefinitions = [
  { id: "first-run", icon: "✦", label: "First Run", meets: (profile) => profile.completedQuizzes >= 1 },
  { id: "three-streak", icon: "⚡", label: "On a Roll", meets: (_profile, state) => state.bestStreak >= 3 },
  { id: "quick-thinker", icon: "⏱", label: "Quick Thinker", meets: (_profile, state) => state.fastCorrectAnswers >= 3 },
  { id: "perfect-score", icon: "★", label: "Perfect Logic", meets: (_profile, state) => state.correctAnswers === 10 },
  { id: "pathfinder", icon: "◆", label: "Pathfinder", meets: (profile) => profile.completedLevels.length === 3 },
];

/**
 * Helper function to safely read JSON values from LocalStorage with fallback.
 * @param {string} key - LocalStorage key name.
 * @param {any} fallback - Default value if key is absent or invalid.
 */
function readStoredValue(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Helper function to safely serialize and write values to LocalStorage.
 * @param {string} key - LocalStorage key name.
 * @param {any} value - Value object or primitive to serialize.
 */
function writeStoredValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Graceful silent fallback if browser storage is restricted.
  }
}

/**
 * Parses raw CSV database text into a structured JS quizBank object.
 * Ignores comment lines starting with '#', column headers, and parses quoted multiline strings.
 * @param {string} csvText - Content of quiz-database.csv file.
 * @returns {object} Parsed database object grouped by difficulty level.
 */
function parseCSVQuizDatabase(csvText) {
  const bank = { foundation: [], explorer: [], challenger: [] };
  if (!csvText || typeof csvText !== "string") return bank;

  // Split lines while respecting double-quoted multiline strings
  const rows = [];
  let currentRow = "";
  let insideQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentRow += '"';
        i++; // skip escaped quote pair ""
      } else {
        insideQuotes = !insideQuotes;
        currentRow += '"';
      }
    } else if ((char === "\r" || char === "\n") && !insideQuotes) {
      if (char === "\r" && nextChar === "\n") i++;
      if (currentRow.trim()) rows.push(currentRow);
      currentRow = "";
    } else {
      currentRow += char;
    }
  }
  if (currentRow.trim()) rows.push(currentRow);

  // Process rows and map cells into question objects
  rows.forEach((row) => {
    const trimmed = row.trim();
    // Skip human documentation header comments starting with #
    if (trimmed.startsWith("#") || !trimmed) return;

    // Parse CSV cells respecting quotes and delimiters
    const cells = [];
    let currentCell = "";
    let inQuotes = false;

    for (let i = 0; i < row.length; i++) {
      const c = row[i];
      const next = row[i + 1];

      if (c === '"') {
        if (inQuotes && next === '"') {
          currentCell += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (c === "," && !inQuotes) {
        cells.push(currentCell);
        currentCell = "";
      } else {
        currentCell += c;
      }
    }
    cells.push(currentCell);

    // Skip CSV header line ("id,level,topic...")
    if (cells[0] && cells[0].toLowerCase() === "id") return;

    if (cells.length >= 8) {
      const level = cells[1].trim().toLowerCase();
      const topic = cells[2].trim();
      const question = cells[3].trim();
      const code = cells[4];
      const rawOptions = cells[5].trim();
      const answer = parseInt(cells[6].trim(), 10);
      const note = cells[7].trim();

      const options = rawOptions ? rawOptions.split("|").map((opt) => opt.trim()) : [];

      if (bank[level] && question && options.length === 4) {
        const item = {
          topic,
          question,
          options,
          answer: Number.isNaN(answer) ? 0 : answer,
          note,
        };
        if (code && code.trim()) {
          item.code = code;
        }
        bank[level].push(item);
      }
    }
  });

  return bank;
}

/**
 * Converts the structured JSON database into the same shape used by the quiz.
 *
 * JSON is the canonical source because arrays and optional code blocks are
 * represented naturally. Keeping this small adapter here means the rest of
 * the quiz never needs to know which file format supplied the questions.
 * @param {string} jsonText - Content of quiz-database.json.
 * @returns {object} Parsed database object grouped by difficulty level.
 */
function parseJSONQuizDatabase(jsonText) {
  const bank = { foundation: [], explorer: [], challenger: [] };
  if (!jsonText || typeof jsonText !== "string") return bank;

  try {
    const database = JSON.parse(jsonText);
    Object.keys(bank).forEach((level) => {
      if (!Array.isArray(database[level])) return;
      bank[level] = database[level].filter((item) => (
        item && typeof item.question === "string" && Array.isArray(item.options) && item.options.length === 4
      )).map((item) => ({
        topic: String(item.topic || "General programming"),
        question: item.question,
        options: item.options.map(String),
        answer: Number.isInteger(item.answer) ? item.answer : 0,
        note: String(item.note || "Review the concept and try again."),
        ...(item.code ? { code: String(item.code) } : {}),
      }));
    });
  } catch {
    // A malformed edit should not stop the app from trying its CSV fallback.
  }

  return bank;
}

/**
 * Asynchronously loads quiz questions from the canonical JSON database.
 * Falls back to CSV when JSON is unavailable, then to the embedded CSV bundle
 * when the page is opened directly over `file://`.
 */
async function loadQuizDatabase() {
  try {
    // JSON keeps nested choices and optional code snippets easy for humans to edit.
    const response = await fetch("./quiz-database.json");
    if (response.ok) {
      const jsonText = await response.text();
      const parsedBank = parseJSONQuizDatabase(jsonText);
      if (parsedBank.foundation.length > 0) {
        quizBank = parsedBank;
        return;
      }
    }
  } catch {
    // Ignore fetch errors (e.g. file:// protocol restriction) and proceed to fallback
  }

  // CSV remains useful as a simple import/export format and a resilient fallback.
  try {
    const response = await fetch("./quiz-database.csv");
    if (response.ok) {
      const parsedBank = parseCSVQuizDatabase(await response.text());
      if (parsedBank.foundation.length > 0) {
        quizBank = parsedBank;
        return;
      }
    }
  } catch {
    // Direct file opens may block fetch; use the bundled copy below.
  }

  // Final fallback: read the embedded CSV from quiz-database.js.
  if (window.QUIZ_DATABASE && window.QUIZ_DATABASE.rawCSV) {
    quizBank = parseCSVQuizDatabase(window.QUIZ_DATABASE.rawCSV);
  }
}

/**
 * Initializes stored user profile metadata.
 */
function createProfile() {
  const storedProfile = readStoredValue(storageKeys.profile, {});
  return {
    completedQuizzes: Number.isInteger(storedProfile.completedQuizzes) ? storedProfile.completedQuizzes : 0,
    bestScore: Number.isFinite(storedProfile.bestScore) ? storedProfile.bestScore : 0,
    completedLevels: Array.isArray(storedProfile.completedLevels) ? storedProfile.completedLevels : [],
    achievements: Array.isArray(storedProfile.achievements) ? storedProfile.achievements : [],
  };
}

/**
 * Central application state object.
 */
const appState = {
  level: "foundation",
  questions: [],
  currentIndex: 0,
  score: 0,
  correctAnswers: 0,
  streak: 0,
  bestStreak: 0,
  fastCorrectAnswers: 0,
  answered: false,
  selectedAnswer: null,
  timerId: null,
  secondsLeft: 45,
  soundEnabled: localStorage.getItem(storageKeys.sound) !== "off",
  profile: createProfile(),
};

let audioContext;
let deferredInstallPrompt;

/**
 * DOM Element References dictionary for UI manipulation.
 */
const elements = {
  screens: document.querySelectorAll(".screen"),
  levelOptions: document.querySelectorAll(".level-option"),
  startButton: document.querySelector("#start-quiz"),
  resumeButton: document.querySelector("#resume-quiz"),
  resumeDetail: document.querySelector("#resume-detail"),
  questionNumber: document.querySelector("#question-number"),
  questionTopic: document.querySelector("#question-topic"),
  timerValue: document.querySelector("#timer-value"),
  progressFill: document.querySelector("#progress-fill"),
  questionTitle: document.querySelector("#question-title"),
  codeSnippet: document.querySelector("#code-snippet code"),
  codeBlock: document.querySelector("#code-snippet"),
  questionCard: document.querySelector(".question-card"),
  answerOptions: document.querySelector("#answer-options"),
  feedback: document.querySelector("#feedback"),
  hint: document.querySelector("#question-hint"),
  nextButton: document.querySelector("#next-question"),
  resultMessage: document.querySelector("#result-message"),
  resultKicker: document.querySelector("#result-kicker"),
  resultsTitle: document.querySelector("#results-title"),
  scoreValue: document.querySelector("#score-value"),
  correctValue: document.querySelector("#correct-value"),
  streakValue: document.querySelector("#streak-value"),
  achievementSummary: document.querySelector("#achievement-summary"),
  achievementList: document.querySelector("#achievement-list"),
  playAgain: document.querySelector("#play-again"),
  soundToggle: document.querySelector("#sound-toggle"),
  themeToggle: document.querySelector("#theme-toggle"),
  installButton: document.querySelector("#install-button"),
  helpToggle: document.querySelector("#help-toggle"),
  helpPanel: document.querySelector("#help-panel"),
  helpClose: document.querySelector("#help-close"),
};

/**
 * Toggles dark/light visual theme and updates DOM classes & LocalStorage.
 * @param {string} theme - "dark" or "light".
 */
function setTheme(theme) {
  const isDarkMode = theme === "dark";
  document.body.classList.toggle("dark-mode", isDarkMode);
  elements.themeToggle.setAttribute("aria-pressed", String(isDarkMode));
  elements.themeToggle.setAttribute("aria-label", isDarkMode ? "Switch to light mode" : "Switch to dark mode");
  elements.themeToggle.title = isDarkMode ? "Dark mode" : "Light mode";
  localStorage.setItem(storageKeys.theme, theme);
}

/**
 * Toggles Web Audio sound synthesis on or off.
 * @param {boolean} enabled - Sound state boolean.
 */
function setSound(enabled) {
  appState.soundEnabled = enabled;
  elements.soundToggle.classList.toggle("is-muted", !enabled);
  elements.soundToggle.setAttribute("aria-pressed", String(enabled));
  elements.soundToggle.setAttribute("aria-label", enabled ? "Turn sound off" : "Turn sound on");
  elements.soundToggle.title = enabled ? "Sound on" : "Sound off";
  localStorage.setItem(storageKeys.sound, enabled ? "on" : "off");
}

/**
 * Synthesizes audio feedback tones using browser Web Audio API oscillators.
 * @param {string} kind - Audio event type ("start", "correct", "incorrect", "hurry", "complete").
 */
function playSound(kind) {
  const BrowserAudioContext = window.AudioContext || window.webkitAudioContext;
  if (!appState.soundEnabled || !BrowserAudioContext) return;

  audioContext ??= new BrowserAudioContext();
  const now = audioContext.currentTime;
  const patterns = {
    start: { wave: "square", volume: 0.035, notes: [[392, 0], [523, 0.09], [659, 0.18]] },
    correct: { wave: "sine", volume: 0.075, notes: [[523, 0], [659, 0.08], [784, 0.16]] },
    incorrect: { wave: "sawtooth", volume: 0.045, notes: [[220, 0], [165, 0.11], [110, 0.22]] },
    hurry: { wave: "square", volume: 0.025, notes: [[740, 0]] },
    complete: { wave: "sine", volume: 0.08, notes: [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.32]] },
  };

  patterns[kind].notes.forEach(([frequency, delay]) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = patterns[kind].wave;
    oscillator.frequency.setValueAtTime(frequency, now + delay);
    gain.gain.setValueAtTime(0.0001, now + delay);
    gain.gain.exponentialRampToValueAtTime(patterns[kind].volume, now + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.18);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now + delay);
    oscillator.stop(now + delay + 0.2);
  });
}

/**
 * Fisher-Yates array shuffling algorithm.
 * @param {Array} items - Source array to shuffle.
 * @returns {Array} Shuffled copy of array.
 */
function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

/**
 * Displays specified screen section and scrolls to top.
 * @param {string} screenId - Target screen section ID ("home", "quiz", "results").
 */
function changeScreen(screenId) {
  elements.screens.forEach((screen) => screen.classList.toggle("active", screen.id === screenId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Selects difficulty level and updates UI indicators.
 * @param {string} level - Difficulty level string ("foundation", "explorer", "challenger").
 */
function selectLevel(level) {
  appState.level = level;
  elements.levelOptions.forEach((option) => {
    const isSelected = option.dataset.level === level;
    option.classList.toggle("selected", isSelected);
    option.setAttribute("aria-checked", String(isSelected));
  });
  updateResumeButton();
}

/**
 * Validates saved progress object from LocalStorage.
 */
function validProgress(progress) {
  return (
    progress &&
    typeof progress === "object" &&
    Array.isArray(progress.questions) &&
    progress.questions.length > 0 &&
    Number.isInteger(progress.currentIndex) &&
    progress.currentIndex >= 0 &&
    progress.currentIndex < progress.questions.length &&
    typeof progress.level === "string"
  );
}

/**
 * Persists current active quiz progress to LocalStorage for session resuming.
 */
function saveProgress() {
  writeStoredValue(storageKeys.progress, {
    level: appState.level,
    questions: appState.questions,
    currentIndex: appState.currentIndex,
    score: appState.score,
    correctAnswers: appState.correctAnswers,
    streak: appState.streak,
    bestStreak: appState.bestStreak,
    fastCorrectAnswers: appState.fastCorrectAnswers,
    answered: appState.answered,
    selectedAnswer: appState.selectedAnswer,
    secondsLeft: appState.secondsLeft,
  });
  updateResumeButton();
}

/**
 * Clears saved quiz progress from LocalStorage upon completion.
 */
function clearProgress() {
  localStorage.removeItem(storageKeys.progress);
  updateResumeButton();
}

/**
 * Updates visibility and text of the "Resume Quiz" button on home screen.
 */
function updateResumeButton() {
  const progress = readStoredValue(storageKeys.progress, null);
  if (validProgress(progress)) {
    elements.resumeButton.hidden = false;
    elements.resumeDetail.textContent = `${progress.level.toUpperCase()} · Q${progress.currentIndex + 1}/${progress.questions.length}`;
  } else {
    elements.resumeButton.hidden = true;
    elements.resumeDetail.textContent = "";
  }
}

/**
 * Renders question content into DOM.
 */
function renderQuestionContent() {
  const question = appState.questions[appState.currentIndex];
  const questionCount = appState.questions.length;

  elements.questionNumber.textContent = `Question ${String(appState.currentIndex + 1).padStart(2, "0")}`;
  elements.questionTopic.textContent = question.topic;
  elements.questionTitle.textContent = question.question;
  elements.progressFill.style.width = `${((appState.currentIndex + 1) / questionCount) * 100}%`;
  elements.hint.textContent = "Choose the answer that best fits.";
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "";
  elements.nextButton.disabled = true;
  elements.nextButton.innerHTML = appState.currentIndex === questionCount - 1 ? 'See results <span aria-hidden="true">→</span>' : 'Next question <span aria-hidden="true">→</span>';

  if (question.code) {
    elements.codeBlock.classList.add("show");
    elements.codeSnippet.textContent = question.code;
  } else {
    elements.codeBlock.classList.remove("show");
    elements.codeSnippet.textContent = "";
  }

  elements.answerOptions.replaceChildren();
  question.options.forEach((answer, index) => {
    const option = document.createElement("button");
    const key = document.createElement("span");
    const text = document.createElement("span");
    option.type = "button";
    option.className = "answer-option";
    option.dataset.answerIndex = index;
    key.className = "answer-key";
    key.textContent = labels[index];
    text.className = "answer-text";
    text.textContent = answer;
    option.append(key, text);
    option.addEventListener("click", () => selectAnswer(index));
    elements.answerOptions.append(option);
  });

  // Staggered reveal for answer options
  if (!appState.answered) {
    const optionButtons = Array.from(elements.answerOptions.children);
    optionButtons.forEach((btn, idx) => {
      btn.classList.remove("animate-in");
      btn.classList.remove("animate-out");
      btn.style.transitionDelay = `${idx * 70}ms`;
      btn.style.opacity = "0";
    });
    window.setTimeout(() => {
      optionButtons.forEach((btn, idx) => {
        setTimeout(() => {
          btn.classList.add("animate-in");
          btn.style.opacity = "";
        }, idx * 70 + 20);
      });
    }, 10);
  }

  updateTimer();
  clearInterval(appState.timerId);
  if (appState.answered) restoreAnsweredQuestion();
  else appState.timerId = setInterval(tickTimer, 1000);
  saveProgress();
}

/**
 * Triggers card slide-out/slide-in transition and calls renderQuestionContent.
 */
function renderQuestion() {
  const card = elements.questionCard;
  if (!card) {
    renderQuestionContent();
    return;
  }

  card.classList.remove("animate-in");
  card.classList.add("animate-out");
  window.setTimeout(() => {
    renderQuestionContent();
    // eslint-disable-next-line no-unused-expressions
    card.offsetWidth;
    card.classList.remove("animate-out");
    card.classList.add("animate-in");
    window.setTimeout(() => card.classList.remove("animate-in"), 320);
  }, 220);
}

/**
 * Starts a fresh quiz round for the selected level.
 */
function startQuiz() {
  clearInterval(appState.timerId);
  const pool = quizBank[appState.level] && quizBank[appState.level].length > 0 ? quizBank[appState.level] : [];
  appState.questions = shuffle(pool).slice(0, 10);
  appState.currentIndex = 0;
  appState.score = 0;
  appState.correctAnswers = 0;
  appState.streak = 0;
  appState.bestStreak = 0;
  appState.fastCorrectAnswers = 0;
  appState.answered = false;
  appState.selectedAnswer = null;
  appState.secondsLeft = 45;
  changeScreen("quiz");
  playSound("start");
  renderQuestion();
}

/**
 * Resumes a saved quiz session from LocalStorage.
 */
function resumeQuiz() {
  const progress = readStoredValue(storageKeys.progress, null);
  if (!validProgress(progress)) return;

  clearInterval(appState.timerId);
  Object.assign(appState, progress);
  selectLevel(appState.level);
  changeScreen("quiz");
  renderQuestion();
}

/**
 * Formats and renders remaining seconds on the countdown timer display.
 */
function updateTimer() {
  const seconds = String(Math.max(0, appState.secondsLeft)).padStart(2, "0");
  elements.timerValue.textContent = `00:${seconds}`;
}

/**
 * Timer tick callback invoked every 1000ms during an active question.
 */
function tickTimer() {
  if (appState.answered) return;
  appState.secondsLeft -= 1;
  updateTimer();
  if (appState.secondsLeft === 10) playSound("hurry");
  if (appState.secondsLeft <= 0) {
    clearInterval(appState.timerId);
    handleAnswer(-1);
    return;
  }
  if (appState.secondsLeft % 5 === 0) saveProgress();
}

/**
 * User choice handler triggered on answer click or number key press.
 * @param {number} selectedIndex - Option index (0-3).
 */
function selectAnswer(selectedIndex) {
  if (appState.answered) return;
  clearInterval(appState.timerId);
  handleAnswer(selectedIndex);
}

/**
 * Colors answer buttons green for correct and red for incorrect choices.
 * @param {number} selectedIndex - Selected option index.
 * @returns {boolean} Whether selected answer was correct.
 */
function paintAnswerState(selectedIndex) {
  const question = appState.questions[appState.currentIndex];
  const isCorrect = selectedIndex === question.answer;
  elements.answerOptions.querySelectorAll(".answer-option").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("incorrect");
  });
  return isCorrect;
}

/**
 * Restores visual feedback for an already answered question.
 */
function restoreAnsweredQuestion() {
  const question = appState.questions[appState.currentIndex];
  const isCorrect = paintAnswerState(appState.selectedAnswer);
  elements.feedback.textContent = appState.selectedAnswer === -1 ? `Time's up. ${question.note}` : isCorrect ? `Correct! ${question.note}` : `Not quite. ${question.note}`;
  elements.feedback.className = `feedback show ${isCorrect ? "good" : "try-again"}`;
  elements.hint.textContent = isCorrect ? `+${levelPoints[appState.level]} points, plus a time bonus` : "Every question is a chance to learn.";
  elements.nextButton.disabled = false;
}

/**
 * Evaluates answer correctness, updates score/streak state, and plays audio feedback.
 * @param {number} selectedIndex - Selected option index or -1 for timeout.
 */
function handleAnswer(selectedIndex) {
  appState.answered = true;
  appState.selectedAnswer = selectedIndex;
  const isCorrect = paintAnswerState(selectedIndex);
  const question = appState.questions[appState.currentIndex];

  if (isCorrect) {
    const timeBonus = Math.ceil(appState.secondsLeft / 9);
    appState.score += levelPoints[appState.level] + timeBonus;
    appState.correctAnswers += 1;
    appState.streak += 1;
    appState.bestStreak = Math.max(appState.bestStreak, appState.streak);
    if (appState.secondsLeft >= 30) appState.fastCorrectAnswers += 1;
    elements.feedback.textContent = `Correct! ${question.note}`;
    elements.feedback.className = "feedback show good";
    playSound("correct");
  } else {
    appState.streak = 0;
    elements.feedback.textContent = selectedIndex === -1 ? `Time's up. ${question.note}` : `Not quite. ${question.note}`;
    elements.feedback.className = "feedback show try-again";
    playSound("incorrect");
  }

  elements.hint.textContent = isCorrect ? `+${levelPoints[appState.level]} points, plus a time bonus` : "Every question is a chance to learn.";
  elements.nextButton.disabled = false;
  saveProgress();
  elements.nextButton.focus();
}

/**
 * Advances to the next question or finishes the quiz if on question 10.
 */
function nextQuestion() {
  if (!appState.answered) return;
  if (appState.currentIndex === appState.questions.length - 1) {
    showResults();
    return;
  }
  appState.currentIndex += 1;
  appState.answered = false;
  appState.selectedAnswer = null;
  appState.secondsLeft = 45;
  renderQuestion();
}

/**
 * Checks condition criteria for unlocking achievement badges.
 */
function unlockAchievements() {
  const newlyUnlocked = achievementDefinitions.filter((achievement) => (
    achievement.meets(appState.profile, appState) && !appState.profile.achievements.includes(achievement.id)
  ));
  appState.profile.achievements.push(...newlyUnlocked.map((achievement) => achievement.id));
  writeStoredValue(storageKeys.profile, appState.profile);
  return newlyUnlocked;
}

/**
 * Renders achievement chips on results screen.
 */
function renderAchievements(achievements) {
  elements.achievementSummary.hidden = achievements.length === 0;
  elements.achievementList.replaceChildren();
  achievements.forEach((achievement) => {
    const chip = document.createElement("span");
    const icon = document.createElement("span");
    const label = document.createElement("span");
    chip.className = "achievement-chip";
    icon.textContent = achievement.icon;
    label.textContent = achievement.label;
    chip.append(icon, label);
    elements.achievementList.append(chip);
  });
}

/**
 * Shows results screen with final score, statistics, and achievement badges.
 */
function showResults() {
  clearInterval(appState.timerId);
  const response = scoreResponses[appState.correctAnswers] || scoreResponses[0];
  appState.profile.completedQuizzes += 1;
  appState.profile.bestScore = Math.max(appState.profile.bestScore, appState.score);
  if (!appState.profile.completedLevels.includes(appState.level)) appState.profile.completedLevels.push(appState.level);
  const newlyUnlocked = unlockAchievements();

  elements.resultKicker.textContent = response.kicker;
  elements.resultsTitle.innerHTML = response.title;
  elements.resultMessage.textContent = response.message;
  elements.scoreValue.textContent = appState.score;
  elements.correctValue.textContent = `${appState.correctAnswers}/10`;
  elements.streakValue.textContent = appState.bestStreak;
  renderAchievements(newlyUnlocked);
  clearProgress();
  changeScreen("results");
  playSound("complete");
}

/**
 * Opens or closes the shortcut guide overlay dialog.
 */
function setHelpOpen(isOpen) {
  elements.helpPanel.hidden = !isOpen;
  elements.helpToggle.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) elements.helpClose.focus();
  else elements.helpToggle.focus();
}

/**
 * Updates PWA install button state based on beforeinstallprompt event.
 */
function toggleInstallButton() {
  elements.installButton.hidden = !deferredInstallPrompt;
}

/**
 * Registers PWA service worker and handles install prompt events.
 */
function registerPwa() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
  }
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    toggleInstallButton();
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    toggleInstallButton();
  });
}

/**
 * Keydown keyboard shortcut event listener.
 */
function handleKeyboard(event) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  const key = event.key.toLowerCase();

  if (event.key === "Escape") {
    if (!elements.helpPanel.hidden) {
      event.preventDefault();
      setHelpOpen(false);
    }
    return;
  }
  if (key === "h") {
    event.preventDefault();
    setHelpOpen(elements.helpPanel.hidden);
    return;
  }
  if (key === "m") {
    event.preventDefault();
    setSound(!appState.soundEnabled);
    return;
  }
  if (key === "d") {
    event.preventDefault();
    setTheme(document.body.classList.contains("dark-mode") ? "light" : "dark");
    return;
  }
  if (document.querySelector("#results").classList.contains("active") && key === "r") {
    event.preventDefault();
    startQuiz();
    return;
  }
  if (!document.querySelector("#quiz").classList.contains("active")) return;
  if (appState.answered && (key === "n" || event.key === "ArrowRight")) {
    event.preventDefault();
    nextQuestion();
    return;
  }
  if (!appState.answered && /^[1-4]$/.test(event.key)) {
    event.preventDefault();
    selectAnswer(Number(event.key) - 1);
  }
}

// Bind DOM event listeners
elements.levelOptions.forEach((option) => option.addEventListener("click", () => selectLevel(option.dataset.level)));
elements.startButton.addEventListener("click", startQuiz);
elements.resumeButton.addEventListener("click", resumeQuiz);
elements.nextButton.addEventListener("click", nextQuestion);
elements.soundToggle.addEventListener("click", () => setSound(!appState.soundEnabled));
elements.themeToggle.addEventListener("click", () => setTheme(document.body.classList.contains("dark-mode") ? "light" : "dark"));
elements.helpToggle.addEventListener("click", () => setHelpOpen(elements.helpPanel.hidden));
elements.helpClose.addEventListener("click", () => setHelpOpen(false));
elements.installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  toggleInstallButton();
});
elements.playAgain.addEventListener("click", () => {
  changeScreen("home");
  window.setTimeout(() => elements.startButton.focus(), 350);
});
document.addEventListener("keydown", handleKeyboard);

// Initialization sequence
(async function initApp() {
  await loadQuizDatabase();
  setTheme(localStorage.getItem(storageKeys.theme) || "light");
  setSound(appState.soundEnabled);
  updateResumeButton();
  registerPwa();
})();
