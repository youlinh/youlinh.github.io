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
const shelf = document.querySelector("#shelf");
const thumbnails = shelf.querySelector(".thumbnails");
const fullScreen = document.querySelector("#fullscreen");
const desktop = () => !phone.matches;
const overview = () => document.body.classList.contains("overview");
const searchPlaceholder = search.placeholder;
const showingSlides = () => desktop() && !overview() && visibleCards.length > 0;
const choices = new Map();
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

function buildShelf() {
  if (choices.size) return;
  for (const card of cards) {
    const title = card.querySelector("h3").cloneNode(true);
    title.removeAttribute("id");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "game-choice";
    button.dataset.effect = card.dataset.effect;
    button.setAttribute("aria-controls", "sites");
    button.append(title);
    button.addEventListener("click", () => setPosition(visibleCards.indexOf(card)));
    choices.set(card, button);
    thumbnails.append(button);
  }
}

function updateShelf() {
  if (desktop()) buildShelf();
  shelf.hidden = !showingSlides() || visibleCards.length < 2;
  for (const [card, choice] of choices) choice.hidden = card.hidden;
}

function focusThumbnail() {
  if (shelf.hidden) return;
  const selected = choices.get(visibleCards[position]);
  for (const choice of choices.values()) {
    choice.setAttribute("aria-pressed", String(choice === selected));
    choice.tabIndex = choice === selected ? 0 : -1;
  }
  if (!selected) return;
  const padding = 7;
  const left = selected.offsetLeft - padding;
  const right = selected.offsetLeft + selected.offsetWidth + padding - thumbnails.clientWidth;
  const target = Math.min(left, Math.max(right, thumbnails.scrollLeft));
  // Repeated keys and viewport changes must not queue competing scrolls.
  if (Math.abs(target - thumbnails.scrollLeft) > 1) thumbnails.scrollLeft = target;
}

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
  thumbnails.scrollLeft = 0;
  updateShelf();
  setPosition(0);
}

function setPosition(index) {
  if (index < 0 || (visibleCards.length && index >= visibleCards.length)) return;
  position = index;
  window.setPoster?.(visibleCards[position]);
  focusThumbnail();
  current.textContent = position + 1;
  previous.disabled = position === 0;
  next.disabled = position + 1 >= visibleCards.length;
  hint.hidden = next.disabled;
}

function trackPosition() {
  if (desktop() || overview() || !visibleCards.length || !list.clientHeight) return;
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
  if (desktop()) return;
  clearTimeout(snapTimer);
  snapTimer = undefined;
  const card = visibleCards[position];
  swipe = !document.body.classList.contains("overview") && event.touches.length === 1 &&
    card?.offsetHeight <= list.clientHeight + 1 && Math.abs(card.offsetTop - list.scrollTop) < 2
    ? { start: event.touches[0], index: position } : null;
}, { passive: true });
list.addEventListener("touchend", event => {
  if (desktop()) return;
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
  if (desktop()) return;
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

function changeGame(delta) {
  const index = position + delta;
  if (!visibleCards[index]) return;
  if (desktop()) setPosition(index);
  else scrollList(visibleCards[index].offsetTop);
}

function syncLayout() {
  document.body.classList.toggle("desktop", desktop());
  search.placeholder = desktop() ? "搜索游戏" : searchPlaceholder;
  const label = overview() ? (desktop() ? "返回全屏封面" : "切回竖屏浏览") : "游戏总览";
  layout.setAttribute("aria-pressed", String(overview()));
  layout.setAttribute("aria-label", label);
  layout.title = label;
  updateShelf();
  window.setPoster?.(visibleCards[position]);
  focusThumbnail();
  if (visibleCards[position] && !showingSlides()) {
    const offset = overview() ? visibleCards[0].offsetTop : 0;
    scrollList(visibleCards[position].offsetTop - offset, false);
  }
}

function toggleOverview() {
  document.body.classList.toggle("overview");
  syncLayout();
  if (desktop()) {
    if (overview()) layout.focus({ preventScroll: true });
    else visibleCards[position]?.querySelector("a").focus({ preventScroll: true });
  }
}

document.querySelector(".brand").addEventListener("click", () => {
  list.scrollTop = 0;
  if (desktop()) {
    search.value = "";
    document.body.classList.remove("overview");
    selectCategory("all");
    syncLayout();
  }
});
previous.addEventListener("click", () => changeGame(-1));
next.addEventListener("click", () => changeGame(1));
layout.addEventListener("click", toggleOverview);
document.querySelector("#show-all").addEventListener("click", toggleOverview);
phone.addEventListener("change", () => {
  if (phone.matches && search.value) {
    document.body.classList.add("searching");
    findGame.setAttribute("aria-expanded", "true");
  }
  syncLayout();
});
window.addEventListener("resize", focusThumbnail);

function fullscreenLabel() {
  const on = Boolean(document.fullscreenElement);
  fullScreen.setAttribute("aria-pressed", String(on));
  fullScreen.title = on ? "退出全屏" : "全屏展示";
  fullScreen.setAttribute("aria-label", fullScreen.title);
}
fullScreen.hidden = !document.fullscreenEnabled;
fullScreen.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullScreen.hidden = true;
  }
});
document.addEventListener("fullscreenchange", fullscreenLabel);
fullscreenLabel();

document.addEventListener("keydown", event => {
  if (!desktop() || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target === search) {
    if (event.key === "Escape" && !search.value) search.blur();
    if (event.key === "Enter" && visibleCards.length) {
      event.preventDefault();
      visibleCards[position].querySelector("a").click();
    }
    return;
  }
  if (event.key === "/") {
    event.preventDefault();
    search.focus();
    search.select();
  } else if (event.key === "Escape" && overview()) {
    toggleOverview();
  } else if (showingSlides() && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const choiceFocused = thumbnails.contains(event.target);
    const gameFocused = list.contains(event.target);
    if (event.key === "Home" || event.key === "End") setPosition(event.key === "Home" ? 0 : visibleCards.length - 1);
    else changeGame(event.key === "ArrowRight" ? 1 : -1);
    if (choiceFocused) choices.get(visibleCards[position]).focus({ preventScroll: true });
    if (gameFocused) visibleCards[position].querySelector("a").focus({ preventScroll: true });
  } else if (showingSlides() && event.key === "Enter" &&
      (event.target === document.body || event.target === choices.get(visibleCards[position]))) {
    event.preventDefault();
    visibleCards[position].querySelector("a").click();
  }
});

// The trackpad can scroll the strip natively. A vertical mouse wheel over
// the main poster changes one game at a time, leaving browser zoom alone.
let wheelTime = 0;
let wheelDelta = 0;
list.addEventListener("wheel", event => {
  if (!showingSlides() || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const now = performance.now();
  if (now - wheelTime < 420) return;
  wheelDelta += event.deltaY * (event.deltaMode ? 40 : 1);
  if (Math.abs(wheelDelta) >= 60) {
    changeGame(Math.sign(wheelDelta));
    wheelTime = now;
    wheelDelta = 0;
  }
}, { passive: true });
thumbnails.addEventListener("wheel", event => {
  if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  event.preventDefault();
  thumbnails.scrollLeft += event.deltaY * (event.deltaMode ? 40 : 1);
}, { passive: false });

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

search.placeholder = desktop() ? "搜索游戏" : searchPlaceholder;
updateResults();
filters.hidden = false;
document.querySelector("#search").hidden = false;
document.querySelector(".mobile-tools").hidden = false;
