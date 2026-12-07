const paths = {
  plane: '<path d="M17 21v-8l-5-3-5 3v8l5-2 5 2ZM12 10V3m0 0-2 3m2-3 2 3M7 13l-4 2v-3l4-4m10 5 4 2v-3l-4-4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  cards: '<rect x="7" y="7" width="13" height="13" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  up: '<path d="M7 17 17 7M7 7h10v10"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  sliders: '<path d="M4 7h16M4 12h16M4 17h16M8 5v4m8 1v4m-6 1v4"/>',
  tower: '<path d="M7 4h10l3 6H4l3-6Zm2 6v10m6-10v10M6 20h12M9 7h6"/>',
  prev: '<path d="m14 6-6 6 6 6"/>',
  next: '<path d="m10 6 6 6-6 6"/>',
  flip: '<path d="M4 11a8 8 0 0 1 14-5l2 2m0-5v5h-5M20 13a8 8 0 0 1-14 5l-2-2m0 5v-5h5"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
document.querySelectorAll("[data-icon]").forEach(element => { element.innerHTML = icon(element.dataset.icon); });

const main = document.querySelector("main");
const storageKey = "flight-deck-progress-v1";
let progress = { completed: [], known: [], best: null };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && Array.isArray(saved.completed) && Array.isArray(saved.known) && (saved.best === null || Number.isInteger(saved.best))) progress = saved;
} catch { /* Storage may be unavailable. Study features still work for this session. */ }

let deck = { chapter: "all", index: 0, revealed: false };
let quiz = { chapter: "all", items: [], index: 0, selected: null, responses: [], finished: false };
const navNames = { overview: "Overview", lessons: "Lessons", flashcards: "Flashcards", quiz: "Practice quiz", library: "PDF library" };
const label = lesson => `Week ${String(lesson.week).padStart(2, "0")}`;
const source = (lesson, page = lesson.page) => `${lesson.pdf}#page=${page}`;
const group = chapter => lessons.filter(item => chapter === "all" || item.chapter === Number(chapter));

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch { /* Keep current session progress when storage is blocked. */ }
  renderProgress();
}

function renderProgress() {
  const count = progress.completed.length;
  document.querySelector("#side-progress").innerHTML = `
    <div><strong>Study progress</strong><span>${Math.round(count / lessons.length * 100)}%</span></div>
    <progress value="${count}" max="${lessons.length}" aria-label="Study progress"></progress>
    <small>${count} of ${lessons.length} lessons reviewed</small>`;
}

function overview() {
  const next = lessons.find(lesson => !progress.completed.includes(lesson.id));
  return `
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow"><span></span> AVIATION HUMAN FACTORS</p>
        <h1>Human Factors<br>Study Lab</h1>
        <p>Study how people design, operate and train for safer flight.</p>
        <div class="hero-actions">
          <a class="button primary" href="${next ? "#lesson/" + next.id : "#lessons"}">${progress.completed.length && next ? "Continue studying" : next ? "Start studying" : "Review lessons"} ${icon("arrow")}</a>
          <a class="button ghost" href="#quiz">Take a practice quiz</a>
        </div>
      </div>
    </section>
    <section class="stats" aria-label="Your study activity">
      ${stat("book", "Lessons reviewed", `${progress.completed.length}<small> / ${lessons.length}</small>`, "blue")}
      ${stat("cards", "Flashcards learned", `${progress.known.length}<small> / ${lessons.length}</small>`, "amber")}
      ${stat("target", "Best practice score", progress.best === null ? "—" : progress.best + "%", "green")}
    </section>
    <section aria-labelledby="chapter-title">
      <div class="section-header"><div><h2 id="chapter-title">Explore the modules</h2><p>Review the lecture topics from weeks 08–14.</p></div><a href="#lessons">All lessons ${icon("arrow")}</a></div>
      <div class="chapter-grid">${chapters.map((chapter, index) => {
        const items = group(index);
        const reviewed = items.filter(item => progress.completed.includes(item.id)).length;
        return `<a class="chapter-card" href="#lessons/${index}">
          <div class="card-top"><span class="tile ${["blue", "amber", "green"][index]}">${icon(chapter.icon)}</span><span class="week-label">${chapter.weeks}</span></div>
          <p class="chapter-code">CHAPTER ${chapter.code}</p><h3>${chapter.name}</h3><p class="chapter-description">${chapter.description}</p>
          <div class="chapter-foot"><span>${reviewed} / ${items.length} lessons reviewed</span>${icon("arrow")}</div>
        </a>`;
      }).join("")}</div>
    </section>`;
}

function stat(symbol, title, value, color) {
  return `<article class="stat"><span class="tile ${color}">${icon(symbol)}</span><div><p>${title}</p><strong>${value}</strong></div></article>`;
}

function heading(title, description) {
  return `<div class="page-heading"><h1>${title}</h1><p>${description}</p></div>`;
}

function library(chapter, isLibrary) {
  const base = isLibrary ? "#library" : "#lessons";
  return heading(isLibrary ? "PDF library" : "Lessons", isLibrary ? "Open the original lecture slides from weeks 08–14." : "Study a concept, test your recall, and check the source slide.") +
    `<nav class="filters" aria-label="Filter by chapter">${["all", 0, 1, 2].map(index => {
      const active = String(index) === chapter;
      return `<a href="${index === "all" ? base : base + "/" + index}" ${active ? 'aria-current="page"' : ""}>${index === "all" ? "All chapters" : "Chapter " + chapters[index].code}</a>`;
    }).join("")}</nav>
    <div class="list-panel">${group(chapter).map(item => `
      <a class="list-row" href="${isLibrary ? item.pdf : "#lesson/" + item.id}" ${isLibrary ? 'target="_blank" rel="noopener"' : ""}>
        <span class="tile blue">${icon(isLibrary ? "file" : "book")}</span>
        <span class="row-title"><small>${label(item)} · Chapter ${chapters[item.chapter].code}</small><strong>${item.title}</strong></span>
        ${!isLibrary && progress.completed.includes(item.id) ? '<span class="reviewed">Reviewed</span>' : ""}
        ${icon(isLibrary ? "up" : "arrow")}
      </a>`).join("")}</div>`;
}

function lessonPage(lesson) {
  const reviewed = progress.completed.includes(lesson.id);
  const next = lessons[lesson.id + 1];
  return `
    <a class="back" href="#lessons/${lesson.chapter}">${icon("prev")} ${chapters[lesson.chapter].name}</a>
    ${heading(lesson.title, `${label(lesson)} · Chapter ${chapters[lesson.chapter].code}`)}
    <div class="reading">
      <article class="panel">
        <h2>Key concept</h2><p>${lesson.note}</p>
        ${lesson.figure ? `<figure><a href="${source(lesson)}" target="_blank" rel="noopener"><img src="assets/${lesson.figure[0]}" alt="${lesson.figure[1]}"></a><figcaption>Lecture slide ${lesson.page} · ${lesson.figure[1]}</figcaption></figure>` : ""}
        <section class="lecture-topics" aria-labelledby="lecture-topics">
          <h2 id="lecture-topics">What the lecture covers</h2>
          ${lectureTopics[lesson.id].map(([page, title, points]) => `
            <section class="lecture-topic">
              <div class="topic-heading">
                <h3>${title}</h3>
                <a href="${source(lesson, page)}" target="_blank" rel="noopener" aria-label="${title}, open PDF at slide ${page}">Slide ${page} ${icon("up")}</a>
              </div>
              ${points.length === 1 ? `<p>${points[0]}</p>` : `<ul>${points.map(point => `<li>${point}</li>`).join("")}</ul>`}
            </section>`).join("")}
        </section>
        <details><summary>Check your recall</summary><p>${lesson.question}</p><details><summary>Reveal answer</summary><p>${lesson.answer}</p></details></details>
        <div class="lesson-actions"><button class="button primary" data-action="review" data-id="${lesson.id}">${icon("check")} ${reviewed ? "Undo reviewed status" : "Mark as reviewed"}</button>
        ${next ? `<a class="button secondary" href="#lesson/${next.id}">Next lesson ${icon("arrow")}</a>` : '<a class="button secondary" href="#quiz">Practice quiz</a>'}</div>
      </article>
      <aside class="panel source-panel"><span class="tile blue">${icon("file")}</span><h2>Source slides</h2><p>${chapters[lesson.chapter].name} · ${label(lesson)}</p><a href="${source(lesson)}" target="_blank" rel="noopener">Open PDF at page ${lesson.page} ${icon("up")}</a></aside>
    </div>`;
}

function chapterSelect(id, value) {
  return `<label class="select-label" for="${id}">Chapter <select id="${id}"><option value="all">All chapters</option>${chapters.map((chapter, index) => `<option value="${index}" ${value === String(index) ? "selected" : ""}>${chapter.name}</option>`).join("")}</select></label>`;
}

function flashcards() {
  const items = group(deck.chapter);
  const item = items[deck.index];
  const known = progress.known.includes(item.id);
  return heading("Flashcards", "Answer from memory, then flip the card to check your recall.") + `
    <div class="study-width">${chapterSelect("deck-chapter", deck.chapter)}
      <div class="deck-status"><span>Card ${deck.index + 1} of ${items.length}</span><span>${items.filter(lesson => progress.known.includes(lesson.id)).length} learned</span></div>
      <button class="flashcard" data-action="flip" aria-pressed="${deck.revealed}">
        <span class="eyebrow">${deck.revealed ? "ANSWER" : label(item)}</span>
        <strong>${deck.revealed ? item.answer : item.question}</strong>
        <span class="flip-hint">${icon("flip")} ${deck.revealed ? "Show question" : "Reveal answer"}</span>
      </button>
      <div class="study-controls">
        <button class="button secondary" data-action="prev-card" ${deck.index === 0 ? "disabled" : ""}>${icon("prev")} Previous</button>
        <button class="button ${known ? "secondary" : "primary"}" data-action="know" aria-pressed="${known}" ${!deck.revealed && !known ? "disabled" : ""}>${icon("check")} ${known ? "Undo learned status" : "Mark as learned"}</button>
        <button class="button secondary" data-action="next-card" ${deck.index === items.length - 1 ? "disabled" : ""}>Next ${icon("next")}</button>
      </div>
      <a class="back" href="#lesson/${item.id}">Review this lesson ${icon("arrow")}</a>
    </div>`;
}

function quizPage() {
  const title = heading("Practice quiz", "Apply what you learned and revisit topics you missed.");
  if (!quiz.items.length) return title + `<section class="panel study-width quiz-start">
    <span class="tile amber">${icon("target")}</span><h2>Choose what to practice</h2>
    <p>Get feedback after each answer. Choose a chapter or practice the full module.</p>
    ${chapterSelect("quiz-chapter", quiz.chapter)}
    <button class="button primary" data-action="start-quiz">Start quiz ${icon("arrow")}</button>
  </section>`;

  if (quiz.finished) {
    const correct = quiz.responses.filter(result => result.correct).length;
    return title + `<section class="panel study-width"><h2>Quiz complete</h2><p>You answered <strong>${correct} of ${quiz.items.length}</strong> correctly.</p>
      <ul class="quiz-results">${quiz.responses.filter(result => !result.correct).map(({ item }) => `<li><a href="#lesson/${item.id}">${item.title} ${icon("arrow")}</a><p>${item.answer}</p></li>`).join("")}</ul>
      <button class="button primary" data-action="reset-quiz">Choose another quiz ${icon("arrow")}</button>
    </section>`;
  }

  const { item, options } = quiz.items[quiz.index];
  const result = quiz.responses[quiz.index];
  return title + `<section class="panel study-width">
    <div class="deck-status"><span>Question ${quiz.index + 1} of ${quiz.items.length}</span><span>${label(item)}</span></div>
    <progress value="${quiz.responses.length}" max="${quiz.items.length}" aria-label="Quiz progress"></progress>
    <h2 class="quiz-question">${item.question}</h2>
    <div class="quiz-options" role="group" aria-label="Answer choices">${options.map((option, index) => {
      const status = result && option === item.answer ? "correct" : result && index === quiz.selected ? "incorrect" : "";
      return `<button data-action="choose" data-id="${index}" aria-pressed="${quiz.selected === index}" ${result ? "disabled" : ""} class="${status}"><span>${"ABC"[index]}</span>${option}</button>`;
    }).join("")}</div>
    ${result ? `<div class="feedback" role="status"><strong>${result.correct ? "Correct" : "Review this concept"}</strong><p>${item.note}</p><a href="${source(item)}" target="_blank" rel="noopener">Source slide ${icon("up")}</a></div>` : ""}
    <div class="lesson-actions">${result ? `<button class="button primary" data-action="next-question">${quiz.index + 1 === quiz.items.length ? "See results" : "Next question"} ${icon("arrow")}</button>` : `<button class="button primary" data-action="check-answer" ${quiz.selected === null ? "disabled" : ""}>Check answer</button>`}
    <button class="button secondary" data-action="reset-quiz">Choose chapter</button></div>
  </section>`;
}

function shuffled(items) {
  const order = [...items];
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

function render(moveFocus = false) {
  const [route, param] = (location.hash.slice(1) || "overview").split("/");
  const chapter = ["0", "1", "2"].includes(param) ? param : "all";
  const lesson = route === "lesson" && /^\d+$/.test(param) ? lessons[Number(param)] : null;
  const active = lesson ? "lessons" : Object.hasOwn(navNames, route) ? route : "overview";
  let page;
  switch (active) {
    case "lessons": page = lesson ? lessonPage(lesson) : library(chapter, false); break;
    case "library": page = library(chapter, true); break;
    case "flashcards": page = flashcards(); break;
    case "quiz": page = quizPage(); break;
    default: page = overview();
  }
  main.innerHTML = page;
  document.querySelector("#breadcrumb").textContent = navNames[active];
  document.title = `${lesson ? lesson.title : navNames[active]} · Flight Deck`;
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  renderProgress();
  if (moveFocus) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}

main.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  const current = group(deck.chapter)[deck.index];
  let focusAction = action;
  switch (action) {
    case "review": {
      const lessonId = Number(id);
      progress.completed = progress.completed.includes(lessonId)
        ? progress.completed.filter(value => value !== lessonId)
        : [...progress.completed, lessonId];
      save();
      button.innerHTML = `${icon("check")} ${progress.completed.includes(lessonId) ? "Undo reviewed status" : "Mark as reviewed"}`;
      return;
    }
    case "flip": deck.revealed = !deck.revealed; break;
    case "prev-card": deck.index--; deck.revealed = false; focusAction = "flip"; break;
    case "next-card": deck.index++; deck.revealed = false; focusAction = "flip"; break;
    case "know":
      progress.known = progress.known.includes(current.id) ? progress.known.filter(id => id !== current.id) : [...progress.known, current.id];
      save();
      break;
    case "start-quiz":
      quiz.items = shuffled(group(quiz.chapter)).map(item => ({ item, options: shuffled([item.answer, ...item.distractors]) }));
      focusAction = "choose";
      break;
    case "choose": quiz.selected = Number(id); break;
    case "check-answer": {
      const { item, options } = quiz.items[quiz.index];
      quiz.responses.push({ item, correct: options[quiz.selected] === item.answer });
      focusAction = "next-question";
      break;
    }
    case "next-question":
      if (quiz.index + 1 === quiz.items.length) {
        quiz.finished = true;
        const score = Math.round(100 * quiz.responses.filter(result => result.correct).length / quiz.items.length);
        progress.best = Math.max(progress.best, score);
        save();
        focusAction = "reset-quiz";
      } else {
        quiz.index++;
        quiz.selected = null;
        focusAction = "choose";
      }
      break;
    case "reset-quiz":
      quiz = { chapter: quiz.chapter, items: [], index: 0, selected: null, responses: [], finished: false };
      focusAction = "start-quiz";
      break;
    default: return;
  }
  render();
  const selector = focusAction === "choose" && action === "choose"
    ? `[data-action="choose"][data-id="${id}"]`
    : `[data-action="${focusAction}"]`;
  main.querySelector(selector)?.focus({ preventScroll: true });
});

main.addEventListener("change", event => {
  if (event.target.id === "quiz-chapter") quiz.chapter = event.target.value;
  if (event.target.id === "deck-chapter") {
    deck = { chapter: event.target.value, index: 0, revealed: false };
    render();
    document.querySelector("#deck-chapter").focus();
  }
});

const searchDialog = document.querySelector("#search-dialog");
const searchInput = document.querySelector("#search-input");
const searchResults = document.querySelector("#search-results");

function search() {
  const terms = searchInput.value.trim().toLowerCase().split(/\s+/);
  const results = lessons.filter(item => {
    const topics = lectureTopics[item.id].flatMap(([, title, points]) => [title, ...points]);
    const haystack = [item.title, item.note, label(item), chapters[item.chapter].name, ...topics].join(" ").toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  searchResults.innerHTML = results.length ? results.map(item => `<a href="#lesson/${item.id}"><span>${item.title}</span><small>${label(item)}</small></a>`).join("") : '<p role="status">No matching lessons.</p>';
}

function openSearch() {
  searchInput.value = "";
  search();
  searchDialog.showModal();
  searchInput.focus();
}

document.querySelector("#search-open").addEventListener("click", openSearch);
searchInput.addEventListener("input", search);
searchResults.addEventListener("click", event => {
  if (!event.target.closest("a")) return;
  searchDialog.close();
  if (event.target.closest("a").hash === location.hash) main.focus();
});
document.addEventListener("keydown", event => {
  if (event.key !== "/" || searchDialog.open || event.altKey || event.ctrlKey || event.metaKey || event.target.closest("input, textarea, select, [contenteditable]")) return;
  event.preventDefault();
  openSearch();
});

window.addEventListener("hashchange", () => render(true));
render();
