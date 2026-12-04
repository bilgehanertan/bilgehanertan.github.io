import { highlightSearchTerm } from "./highlight-search-term.js";

const input = document.getElementById("bibsearch");
const ITEMS = ".pub-year .bibliography > li";
const items = [...document.querySelectorAll(ITEMS)];
const years = [...document.querySelectorAll(".pub-year")];
const empty = document.getElementById("bibsearch-empty");

const filter = (raw) => {
  const term = raw.trim().toLowerCase();
  for (const item of items) item.hidden = term !== "" && !item.textContent.toLowerCase().includes(term);
  for (const year of years) year.hidden = !year.querySelector(".bibliography > li:not([hidden])");
  if (empty) empty.hidden = items.some((item) => !item.hidden);
  highlightSearchTerm({ search: term, selector: ITEMS });
};

// A hash that is not an element id (e.g. /publications/#privacy) sets the filter;
// an element id or an empty hash clears it, so the linked paper is visible.
const fromHash = () => {
  const hash = decodeURIComponent(location.hash.slice(1));
  const target = hash ? document.getElementById(hash) : null;
  const term = hash && !target ? hash : "";
  if (input.value === term) return;
  input.value = term;
  filter(term);
  target?.scrollIntoView();
};

let timer;
input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => filter(input.value), 150);
});
window.addEventListener("hashchange", fromHash);
fromHash();
