const quizBank = {
  foundation: [
    {
      topic: "JavaScript basics",
      question: "Which keyword creates a variable that can be updated later?",
      options: ["const", "let", "fixed", "value"],
      answer: 1,
      note: "let creates a block-scoped variable whose value may be reassigned.",
    },
    {
      topic: "HTML fundamentals",
      question: "Which HTML element is used for the largest page heading?",
      options: ["<heading>", "<head>", "<h1>", "<title>"],
      answer: 2,
      note: "<h1> represents the top-level heading in a page section.",
    },
    {
      topic: "Python basics",
      question: "What does this Python code print?",
      code: 'print(3 * "hi")',
      options: ["hi hi hi", "hihihi", "6", "An error"],
      answer: 1,
      note: "Multiplying a string repeats it, so the text becomes hihihi.",
    },
    {
      topic: "Computational thinking",
      question: "An algorithm is best described as…",
      options: ["A programming language", "A step-by-step way to solve a problem", "A computer part", "A type of website"],
      answer: 1,
      note: "Algorithms are clear instructions for completing a task or solving a problem.",
    },
    {
      topic: "CSS basics",
      question: "Which CSS property changes the colour of text?",
      options: ["font-color", "text-colour", "color", "ink"],
      answer: 2,
      note: "The color property controls the foreground text colour in CSS.",
    },
    {
      topic: "Boolean logic",
      question: "Which value is a Boolean value?",
      options: ['"yes"', "42", "true", "null"],
      answer: 2,
      note: "A Boolean can only be true or false.",
    },
    {
      topic: "Programming concepts",
      question: "What is a loop useful for?",
      options: ["Repeating an instruction", "Drawing a web page", "Naming a variable", "Turning off a computer"],
      answer: 0,
      note: "Loops run a set of instructions again, often while a condition is true.",
    },
    {
      topic: "Debugging",
      question: "What is a bug in a program?",
      options: ["A feature that works well", "An error that causes an unexpected result", "A small computer", "A type of loop"],
      answer: 1,
      note: "A bug is a mistake or flaw that makes the program behave incorrectly.",
    },
    {
      topic: "Data types",
      question: "Which data type is most suitable for a whole number like 18?",
      options: ["String", "Boolean", "Integer", "Array"],
      answer: 2,
      note: "An integer stores a whole number with no decimal part.",
    },
    {
      topic: "Web basics",
      question: "What does URL stand for?",
      options: ["Universal Reading Link", "Uniform Resource Locator", "User Result List", "Unified Route Language"],
      answer: 1,
      note: "A URL is the address used to locate a resource on the web.",
    },
    {
      topic: "HTTP basics",
      question: "Which status code usually means 'Not Found'?",
      options: ["200", "301", "404", "500"],
      answer: 2,
      note: "404 is the standard HTTP status code when a resource cannot be found.",
    },
    {
      topic: "Variables",
      question: "Which type can hold a sequence of characters?",
      options: ["Integer", "String", "Boolean", "Object"],
      answer: 1,
      note: "Strings are used to store text.",
    },
    {
      topic: "Debugging",
      question: "What tool helps inspect a web page's DOM and styles?",
      options: ["Browser DevTools", "Text editor", "FTP client", "Email"],
      answer: 0,
      note: "Browser DevTools provide inspectors, consoles and network debugging.",
    },
    {
      topic: "Algorithms",
      question: "Which term describes breaking a problem into smaller pieces?",
      options: ["Compilation", "Refactoring", "Decomposition", "Inheritance"],
      answer: 2,
      note: "Decomposition simplifies complex problems by dividing them into manageable tasks.",
    },
  ],
  explorer: [
    {
      topic: "JavaScript arrays",
      question: "What is the result of this expression?",
      code: "[2, 4, 6].length",
      options: ["2", "3", "6", "12"],
      answer: 1,
      note: "The length property counts how many items are in the array.",
    },
    {
      topic: "Python conditionals",
      question: "What will the code print?",
      code: "score = 76\nif score >= 75:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
      options: ["Pass", "Try again", "76", "Nothing"],
      answer: 0,
      note: "Because 76 is at least 75, the first branch runs.",
    },
    {
      topic: "Functions",
      question: "Why do programmers create functions?",
      options: ["To group reusable instructions", "To make files bigger", "To avoid variables", "To turn code into HTML"],
      answer: 0,
      note: "Functions package a useful task so it can be called whenever needed.",
    },
    {
      topic: "HTML semantics",
      question: "Which element best represents the main content of a page?",
      options: ["<main>", "<div>", "<body>", "<section>"],
      answer: 0,
      note: "<main> marks the dominant content unique to that document.",
    },
    {
      topic: "Loops",
      question: "How many times does this loop run?",
      code: "for (let index = 0; index < 4; index++) {\n  console.log(index);\n}",
      options: ["3", "4", "5", "It never stops"],
      answer: 1,
      note: "The index takes the values 0, 1, 2 and 3—four runs in total.",
    },
    {
      topic: "Binary",
      question: "What is binary 1010 in decimal?",
      options: ["8", "10", "12", "14"],
      answer: 1,
      note: "1010 is 8 + 2, which equals 10 in decimal.",
    },
    {
      topic: "JavaScript methods",
      question: "Which array method adds an item to the end of an array?",
      options: ["pop()", "shift()", "push()", "slice()"],
      answer: 2,
      note: "push() appends one or more items to an array.",
    },
    {
      topic: "Problem solving",
      question: "What is a good first step before coding a larger project?",
      options: ["Write every line quickly", "Plan the problem and break it into parts", "Choose the longest variable names", "Search for a finished project to copy"],
      answer: 1,
      note: "Breaking a problem into smaller tasks makes it much easier to design and test.",
    },
    {
      topic: "CSS layout",
      question: "Which CSS layout system is especially useful for rows and columns?",
      options: ["Grid", "Opacity", "Border", "Transform"],
      answer: 0,
      note: "CSS Grid is designed for two-dimensional page layouts.",
    },
    {
      topic: "Python lists",
      question: "Which line creates a Python list?",
      options: ['names = ("Asha", "Ravi")', 'names = {"Asha", "Ravi"}', 'names = ["Asha", "Ravi"]', 'names = "Asha, Ravi"'],
      answer: 2,
      note: "Square brackets create a list in Python.",
    },
    {
      topic: "Asynchronous JS",
      question: "Which pattern helps manage async code in modern JavaScript?",
      options: ["Callbacks", "Promises", "Goto", "Macros"],
      answer: 1,
      note: "Promises (and async/await) make it easier to sequence asynchronous work.",
    },
    {
      topic: "CSS selectors",
      question: "Which selector targets elements by id?",
      options: [".class", "#id", "*", ":hover"],
      answer: 1,
      note: "An id selector begins with # and matches the element with that id.",
    },
    {
      topic: "Data structures",
      question: "Which structure stores key/value pairs in JavaScript?",
      options: ["Array", "Object", "Set", "Tuple"],
      answer: 1,
      note: "Objects map string keys to values; Maps are an alternative for arbitrary keys.",
    },
    {
      topic: "Testing",
      question: "What is a unit test for?",
      options: ["To test a small unit of code", "To test entire system", "To style CSS", "To deploy"],
      answer: 0,
      note: "Unit tests check individual functions or modules in isolation.",
    },
  ],
  challenger: [
    {
      topic: "JavaScript equality",
      question: "What is logged by this code?",
      code: "console.log(\"5\" === 5);",
      options: ["true", "false", "5", "An error"],
      answer: 1,
      note: "Strict equality compares both value and type, and these types are different.",
    },
    {
      topic: "Algorithms",
      question: "Which search strategy checks the middle of a sorted list first?",
      options: ["Linear search", "Binary search", "Bubble sort", "Recursion"],
      answer: 1,
      note: "Binary search halves the remaining sorted range after each comparison.",
    },
    {
      topic: "Python strings",
      question: "What does this expression evaluate to?",
      code: '"Tarapur"[2:5]',
      options: ['"rap"', '"rapu"', '"Tar"', '"apur"'],
      answer: 0,
      note: "A slice includes index 2 up to, but not including, index 5.",
    },
    {
      topic: "Big O notation",
      question: "What does O(1) usually describe?",
      options: ["Constant time", "One line of code", "A one-item array", "A slow algorithm"],
      answer: 0,
      note: "Constant-time work stays about the same as the input size grows.",
    },
    {
      topic: "JavaScript scope",
      question: "Which keyword creates a block-scoped variable that cannot be reassigned?",
      options: ["var", "let", "const", "static"],
      answer: 2,
      note: "const is block-scoped and prevents reassignment of the variable binding.",
    },
    {
      topic: "Databases",
      question: "Which SQL command reads data from a table?",
      options: ["GET", "SELECT", "FETCH", "OPEN"],
      answer: 1,
      note: "SELECT queries rows and columns from a database table.",
    },
    {
      topic: "Recursion",
      question: "What is essential in a recursive function?",
      options: ["A base case", "A global variable", "A while loop", "An HTML tag"],
      answer: 0,
      note: "A base case stops the function from calling itself forever.",
    },
    {
      topic: "Objects",
      question: "How would you access the value of the name property?",
      code: 'const student = { name: "Ira", grade: 9 };',
      options: ["student(name)", "student[name]", "student.name", "name.student"],
      answer: 2,
      note: "Dot notation reads a named property from an object.",
    },
    {
      topic: "Security basics",
      question: "What is the safest way to manage a password?",
      options: ["Share it with teammates", "Use a short memorable word", "Store it in a trusted password manager", "Put it in source code"],
      answer: 2,
      note: "A password manager can create and store strong, unique passwords safely.",
    },
    {
      topic: "Debugging",
      question: "What is the most useful first response to an unexpected error message?",
      options: ["Ignore it and keep coding", "Read it carefully and isolate the failing step", "Delete random lines", "Restart without checking"],
      answer: 1,
      note: "Error messages and a small reproducible example are valuable debugging clues.",
    },
    {
      topic: "Optimisation",
      question: "Which approach improves algorithm performance by reducing repeated work?",
      options: ["Memoization", "Recursion", "Compilation", "Inlining"],
      answer: 0,
      note: "Memoization caches previous results to avoid repeated expensive calls.",
    },
    {
      topic: "Security",
      question: "What's an important practice to protect user passwords?",
      options: ["Store plaintext", "Hash and salt", "Email them", "Log them to console"],
      answer: 1,
      note: "Hashing with a salt secures passwords against simple leaks.",
    },
    {
      topic: "Datatypes",
      question: "Which JavaScript value represents absence of value?",
      options: ["0", "null", "undefined", "NaN"],
      answer: 1,
      note: "null is a deliberate absence value; undefined indicates uninitialized.",
    },
    {
      topic: "Algorithms",
      question: "Which algorithm sorts by repeatedly swapping adjacent out-of-order items?",
      options: ["Quick sort", "Merge sort", "Bubble sort", "Heap sort"],
      answer: 2,
      note: "Bubble sort repeatedly steps through the list and swaps adjacent items.",
    },
  ],
};

const levelPoints = { foundation: 10, explorer: 15, challenger: 20 };
const labels = ["A", "B", "C", "D"];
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

const storageKeys = {
  profile: "codequest-profile",
  progress: "codequest-progress",
  sound: "codequest-sound",
  theme: "codequest-theme",
};

const achievementDefinitions = [
  { id: "first-run", icon: "✦", label: "First Run", meets: (profile) => profile.completedQuizzes >= 1 },
  { id: "three-streak", icon: "⚡", label: "On a Roll", meets: (_profile, state) => state.bestStreak >= 3 },
  { id: "quick-thinker", icon: "⏱", label: "Quick Thinker", meets: (_profile, state) => state.fastCorrectAnswers >= 3 },
  { id: "perfect-score", icon: "★", label: "Perfect Logic", meets: (_profile, state) => state.correctAnswers === 10 },
  { id: "pathfinder", icon: "◆", label: "Pathfinder", meets: (profile) => profile.completedLevels.length === 3 },
];

function readStoredValue(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Saving is optional; the quiz remains playable when browser storage is unavailable.
  }
}

function createProfile() {
  const storedProfile = readStoredValue(storageKeys.profile, {});
  return {
    completedQuizzes: Number.isInteger(storedProfile.completedQuizzes) ? storedProfile.completedQuizzes : 0,
    bestScore: Number.isFinite(storedProfile.bestScore) ? storedProfile.bestScore : 0,
    completedLevels: Array.isArray(storedProfile.completedLevels) ? storedProfile.completedLevels : [],
    achievements: Array.isArray(storedProfile.achievements) ? storedProfile.achievements : [],
  };
}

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

function setTheme(theme) {
  const isDarkMode = theme === "dark";
  document.body.classList.toggle("dark-mode", isDarkMode);
  elements.themeToggle.setAttribute("aria-pressed", String(isDarkMode));
  elements.themeToggle.setAttribute("aria-label", isDarkMode ? "Switch to light mode" : "Switch to dark mode");
  elements.themeToggle.title = isDarkMode ? "Dark mode" : "Light mode";
  localStorage.setItem(storageKeys.theme, theme);
}

function setSound(enabled) {
  appState.soundEnabled = enabled;
  elements.soundToggle.classList.toggle("is-muted", !enabled);
  elements.soundToggle.setAttribute("aria-pressed", String(enabled));
  elements.soundToggle.setAttribute("aria-label", enabled ? "Turn sound off" : "Turn sound on");
  elements.soundToggle.title = enabled ? "Sound on" : "Sound off";
  localStorage.setItem(storageKeys.sound, enabled ? "on" : "off");
}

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

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function changeScreen(screenId) {
  elements.screens.forEach((screen) => screen.classList.toggle("active", screen.id === screenId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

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
      // ensure starting state
      btn.style.opacity = "0";
    });
    // trigger reveal on next tick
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

function renderQuestion() {
  const card = elements.questionCard;
  if (!card) {
    renderQuestionContent();
    return;
  }

  // Play exit animation, update content, then play enter animation.
  card.classList.remove("animate-in");
  card.classList.add("animate-out");
  window.setTimeout(() => {
    renderQuestionContent();
    // Force reflow to ensure animation plays
    // eslint-disable-next-line no-unused-expressions
    card.offsetWidth;
    card.classList.remove("animate-out");
    card.classList.add("animate-in");
    window.setTimeout(() => card.classList.remove("animate-in"), 320);
  }, 220);
}
function startQuiz() {
  clearInterval(appState.timerId);
  appState.questions = shuffle(quizBank[appState.level]).slice(0, 10);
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

function resumeQuiz() {
  const progress = readStoredValue(storageKeys.progress, null);
  if (!validProgress(progress)) return;

  clearInterval(appState.timerId);
  Object.assign(appState, progress);
  selectLevel(appState.level);
  changeScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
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

  updateTimer();
  clearInterval(appState.timerId);
  if (appState.answered) restoreAnsweredQuestion();
  else appState.timerId = setInterval(tickTimer, 1000);
  saveProgress();
}



function updateTimer() {
  const seconds = String(Math.max(0, appState.secondsLeft)).padStart(2, "0");
  elements.timerValue.textContent = `00:${seconds}`;
}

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

function selectAnswer(selectedIndex) {
  if (appState.answered) return;
  clearInterval(appState.timerId);
  handleAnswer(selectedIndex);
}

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

function restoreAnsweredQuestion() {
  const question = appState.questions[appState.currentIndex];
  const isCorrect = paintAnswerState(appState.selectedAnswer);
  elements.feedback.textContent = appState.selectedAnswer === -1 ? `Time's up. ${question.note}` : isCorrect ? `Correct! ${question.note}` : `Not quite. ${question.note}`;
  elements.feedback.className = `feedback show ${isCorrect ? "good" : "try-again"}`;
  elements.hint.textContent = isCorrect ? `+${levelPoints[appState.level]} points, plus a time bonus` : "Every question is a chance to learn.";
  elements.nextButton.disabled = false;
}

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

function unlockAchievements() {
  const newlyUnlocked = achievementDefinitions.filter((achievement) => (
    achievement.meets(appState.profile, appState) && !appState.profile.achievements.includes(achievement.id)
  ));
  appState.profile.achievements.push(...newlyUnlocked.map((achievement) => achievement.id));
  writeStoredValue(storageKeys.profile, appState.profile);
  return newlyUnlocked;
}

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

function showResults() {
  clearInterval(appState.timerId);
  const response = scoreResponses[appState.correctAnswers];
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

function setHelpOpen(isOpen) {
  elements.helpPanel.hidden = !isOpen;
  elements.helpToggle.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) elements.helpClose.focus();
  else elements.helpToggle.focus();
}

function toggleInstallButton() {
  elements.installButton.hidden = !deferredInstallPrompt;
}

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

setTheme(localStorage.getItem(storageKeys.theme) || "light");
setSound(appState.soundEnabled);
updateResumeButton();
registerPwa();
