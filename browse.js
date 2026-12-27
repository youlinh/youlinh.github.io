const cards = [...document.querySelectorAll("#sites > li")];
const filters = document.querySelector("#filters");
const buttons = [...filters.querySelectorAll("button")];
const search = document.querySelector("#site-search");
const count = document.querySelector("#game-count");
const empty = document.querySelector("#empty");
const list = document.querySelector("#sites");
const findGame = document.querySelector("#find-game");
const layout = document.querySelector("#layout");
const feedBar = document.querySelector(".feed-bar");
const previous = document.querySelector("#previous-game");
const next = document.querySelector("#next-game");
const current = document.querySelector("#current-game");
const total = document.querySelector("#total-games");
const hint = document.querySelector(".swipe-hint");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let category = "all";
let visibleCards = [];
let position = 0;
let snapTimer;
let swipe;

function normalize(text) {
  return text.normalize("NFKC").toLowerCase();
}

const catalog = cards.map((card) => {
  const text = card.cloneNode(true);
  text.querySelectorAll("rt").forEach((reading) => reading.remove());
  return {
    card,
    content: normalize(`${text.textContent} ${card.dataset.keywords}`),
  };
});

function updateResults() {
  const query = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  visibleCards = [];

  for (const { card, content } of catalog) {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesQuery = query.every((word) => content.includes(word));
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visibleCards.push(card);
  }

  count.textContent = total.textContent = visibleCards.length;
  empty.hidden = visibleCards.length !== 0;
  list.hidden = !empty.hidden;
  feedBar.hidden = visibleCards.length < 2;
  list.scrollTop = 0;
  setPosition(0);
}

function setPosition(index) {
  position = index;
  window.setPoster?.(visibleCards[position]);
  current.textContent = position + 1;
  previous.disabled = position === 0;
  next.disabled = position + 1 >= visibleCards.length;
  hint.hidden = next.disabled;
}

function trackPosition() {
  if (document.body.classList.contains("overview") || !visibleCards.length || !list.clientHeight) return;
  const middle = list.scrollTop + list.clientHeight / 2;
  const index = visibleCards.findIndex(card => card.offsetTop + card.offsetHeight > middle);
  if (index !== -1 && index !== position) setPosition(index);
  if (snapTimer) settleSwipe();
}

function scrollList(top, smooth = true) {
  list.scrollTo({
    top,
    behavior: smooth && !reduceMotion.matches ? "smooth" : "instant",
  });
}

// A touch can end without a native snap. Wait out momentum before aligning,
// and keep the full scroll range available for cards taller than the screen.
function settleSwipe() {
  clearTimeout(snapTimer);
  snapTimer = setTimeout(() => {
    snapTimer = undefined;
    const card = visibleCards[position];
    if (!card || document.body.classList.contains("overview")) return;
    const start = card.offsetTop;
    const end = start + Math.max(0, card.offsetHeight - list.clientHeight);
    const top = Math.max(start, Math.min(list.scrollTop, end));
    if (Math.abs(top - list.scrollTop) > 1) scrollList(top);
  }, 150);
}

list.addEventListener("touchstart", event => {
  clearTimeout(snapTimer);
  snapTimer = undefined;
  const card = visibleCards[position];
  swipe = !document.body.classList.contains("overview") && event.touches.length === 1 &&
    card?.offsetHeight <= list.clientHeight + 1 && Math.abs(card.offsetTop - list.scrollTop) < 2
    ? { start: event.touches[0], index: position } : null;
}, { passive: true });
list.addEventListener("touchend", event => {
  const origin = swipe;
  swipe = null;
  settleSwipe();
  if (!origin || event.touches.length || event.changedTouches.length !== 1) return;
  const end = event.changedTouches[0];
  const distance = origin.start.clientY - end.clientY;
  // On a full-height poster a comfortable thumb swipe may cover less than
  // half the screen. Finish that gesture on the next poster, not the first.
  if (Math.abs(distance) < Math.min(110, list.clientHeight * .2) ||
      Math.abs(distance) < Math.abs(end.clientX - origin.start.clientX)) return;
  const target = visibleCards[origin.index + Math.sign(distance)];
  if (target) requestAnimationFrame(() => scrollList(target.offsetTop));
}, { passive: true });
list.addEventListener("touchcancel", () => {
  swipe = null;
  settleSwipe();
}, { passive: true });
list.addEventListener("scroll", trackPosition, { passive: true });

// A fling can consume the next click. Keep stationary taps on the fixed
// controls responsive without overriding native scrolling or game links.
for (const button of document.querySelectorAll(".mobile-tools button, .filters button, .feed-bar button")) {
  let start;
  button.addEventListener("touchstart", event => {
    start = event.touches.length === 1 && findGame.offsetWidth ? event.touches[0] : null;
  }, { passive: true });
  button.addEventListener("touchend", event => {
    if (!start || !event.cancelable || event.touches.length || event.changedTouches.length !== 1) return;
    const end = event.changedTouches[0];
    if (end.identifier !== start.identifier || Math.hypot(end.clientX - start.clientX, end.clientY - start.clientY) > 10) return;
    event.preventDefault();
    button.click();
  });
}

document.querySelector(".brand").addEventListener("click", () => { list.scrollTop = 0; });
previous.addEventListener("click", () => scrollList(visibleCards[position - 1].offsetTop));
next.addEventListener("click", () => scrollList(visibleCards[position + 1].offsetTop));
layout.addEventListener("click", () => {
  const overview = document.body.classList.toggle("overview");
  window.setPoster?.(visibleCards[position]);
  layout.setAttribute("aria-pressed", String(overview));
  layout.setAttribute("aria-label", overview ? "切回竖屏浏览" : "游戏总览");
  if (visibleCards[position]) scrollList(visibleCards[position].offsetTop, false);
});

findGame.addEventListener("click", () => {
  const open = document.body.classList.toggle("searching");
  findGame.setAttribute("aria-expanded", String(open));
  findGame.setAttribute("aria-label", open ? "关闭搜索" : "找游戏");
  if (open) {
    search.focus();
  } else if (search.value) {
    search.value = "";
    updateResults();
  }
});

function selectCategory(value) {
  category = value;
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }
  updateResults();
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.filter);
    if (filters.scrollWidth > filters.clientWidth) {
      button.scrollIntoView({ block: "nearest", inline: "center" });
    }
  });
}
search.addEventListener("input", updateResults);
search.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing && findGame.offsetWidth) search.blur();
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  search.value = "";
  selectCategory("all");
  if (search.offsetWidth) search.focus();
  else findGame.focus();
});

updateResults();
filters.hidden = false;
document.querySelector("#search").hidden = false;
document.querySelector(".mobile-tools").hidden = false;
