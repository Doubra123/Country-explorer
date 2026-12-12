// 1. Settings

const BASE_URL = "https://api.restcountries.com/countries/v5";
const FIELDS =
  "names.common,names.official,codes.alpha_3,capitals,flag.url_svg,flag.description,region,subregion,population,languages,currencies,timezones";
const PAGE_SIZE = 100;
const NOT_AVAILABLE = "Not available";

// 2. Page elements
const grid = document.getElementById("country-grid");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const emptyEl = document.getElementById("empty");
const retryBtn = document.getElementById("retry");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");
const modal = document.getElementById("country-modal");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");

// 3. Data
let allCountries = [];

// 4. Functions
async function fetchAllCountries() {
  const countries = [];
  let offset = 0;
  let more = true;

  while (more) {
    const url = `${BASE_URL}?response_fields=${FIELDS}&limit=${PAGE_SIZE}&offset=${offset}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const json = await response.json();
    countries.push(...json.data.objects);
    more = json.data.meta.more;
    offset += PAGE_SIZE;
  }
  return countries;
}

function getCapital(country) {
  const capitals = country.capitals;
  if (!capitals || capitals.length === 0) return NOT_AVAILABLE;
  return capitals.map((c) => c.name).join(", ");
}

function getLanguages(country) {
  const languages = country.languages;
  if (!languages || languages.length === 0) return NOT_AVAILABLE;
  return languages.map((l) => l.name).join(", ");
}

function getCurrencies(country) {
  const currencies = country.currencies;
  if (!currencies || currencies.length === 0) return NOT_AVAILABLE;
  return currencies.map((c) => `${c.name} (${c.code})`).join(", ");
}

function getTimezones(country) {
  const zones = country.timezones;
  if (!zones || zones.length === 0) return NOT_AVAILABLE;
  return zones.join(", ");
}

function formatPopulation(value) {
  return typeof value === "number" ? value.toLocaleString() : NOT_AVAILABLE;
}

function createFlag(country) {
  if (country.flag && country.flag.url_svg) {
    const img = document.createElement("img");
    img.src = country.flag.url_svg;
    img.alt = country.flag.description || `Flag of ${country.names.common}`;
    img.loading = "lazy";
    return img;
  }
  const placeholder = document.createElement("div");
  placeholder.className = "no-flag";
  placeholder.textContent = "No flag available";
  return placeholder;
}

function createCard(country, index) {
  const card = document.createElement("article");
  card.className = "country-card";
  card.tabIndex = 0;
  card.dataset.index = index;

  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <h2>${country.names.common}</h2>
    <p><strong>Capital:</strong> ${getCapital(country)}</p>
    <p><strong>Region:</strong> ${country.region || NOT_AVAILABLE}</p>
    <p><strong>Population:</strong> ${formatPopulation(country.population)}</p>
  `;

  card.append(createFlag(country), body);
  return card;
}

function renderCountries(list) {
  grid.innerHTML = "";
  emptyEl.hidden = list.length > 0;
  list.forEach((country) => {
    grid.appendChild(createCard(country, allCountries.indexOf(country)));
  });
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const region = regionSelect.value;

  const results = allCountries.filter((country) => {
    const matchesName = country.names.common.toLowerCase().includes(query);
    const matchesRegion = region === "" || country.region === region;
    return matchesName && matchesRegion;
  });

  renderCountries(results);
}

function openModal(country) {
  modalContent.innerHTML = `
    <h2>${country.names.common}</h2>
    <p><strong>Official name:</strong> ${country.names.official || NOT_AVAILABLE}</p>
    <p><strong>Capital:</strong> ${getCapital(country)}</p>
    <p><strong>Population:</strong> ${formatPopulation(country.population)}</p>
    <p><strong>Region:</strong> ${country.region || NOT_AVAILABLE}</p>
    <p><strong>Subregion:</strong> ${country.subregion || NOT_AVAILABLE}</p>
    <p><strong>Languages:</strong> ${getLanguages(country)}</p>
    <p><strong>Currencies:</strong> ${getCurrencies(country)}</p>
    <p><strong>Time zones:</strong> ${getTimezones(country)}</p>
  `;
  modalContent.querySelector("h2").after(createFlag(country));
  modal.showModal();
}

async function loadCountries() {
  loadingEl.hidden = false;
  errorEl.hidden = true;
  emptyEl.hidden = true;
  grid.innerHTML = "";

  try {
    allCountries = await fetchAllCountries();
    renderCountries(allCountries);
  } catch (error) {
    console.error(error);
    errorEl.hidden = false;
  } finally {
    loadingEl.hidden = true;
  }
}

// 5. Start
retryBtn.addEventListener("click", loadCountries);
searchInput.addEventListener("input", applyFilters);
regionSelect.addEventListener("change", applyFilters);

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".country-card");
  if (!card) return;
  openModal(allCountries[card.dataset.index]);
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".country-card");
  if (!card) return;
  event.preventDefault();
  openModal(allCountries[card.dataset.index]);
});

modalClose.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

loadCountries();
