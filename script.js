const games = [
  { title: "Subway Surfers", category: "runner", tag: "Arcade", icon: "🚇", link: "https://poki.com/en/g/subway-surfers" },
  { title: "Temple Run 2", category: "runner", tag: "Adventure", icon: "🗿", link: "https://poki.com/en/g/temple-run-2" },
  { title: "Moto X3M", category: "racing", tag: "Bike", icon: "🏍️", link: "https://poki.com/en/g/moto-x3m" },
  { title: "Drift Hunters", category: "racing", tag: "Car", icon: "🏎️", link: "https://poki.com/en/g/drift-hunters" },
  { title: "Slope", category: "skill", tag: "Arcade", icon: "⛰️", link: "https://poki.com/en/g/slope" },
  { title: "Geometry Dash", category: "skill", tag: "Music", icon: "🎵", link: "https://poki.com/en/g/geometry-dash" },
  { title: "Happy Wheels", category: "action", tag: "Ragdoll", icon: "🛞", link: "https://poki.com/en/g/happy-wheels" },
  { title: "1v1.LOL", category: "action", tag: "Shooter", icon: "🎯", link: "https://poki.com/en/g/1v1-lol" },
  { title: "Stickman Hook", category: "action", tag: "Swing", icon: "🪢", link: "https://poki.com/en/g/stickman-hook" },
  { title: "Vex", category: "platformer", tag: "Speedrun", icon: "⚡", link: "https://poki.com/en/g/vex" },
  { title: "Super Mario Bros. Crossover", category: "platformer", tag: "Classic", icon: "🍄", link: "https://poki.com/en/g/super-mario-bros-crossover" },
  { title: "Basket Random", category: "sports", tag: "Basketball", icon: "🏀", link: "https://poki.com/en/g/basket-random" },
  { title: "Tiny Fishing", category: "casual", tag: "Relax", icon: "🎣", link: "https://poki.com/en/g/tiny-fishing" },
  { title: "Cookie Clicker", category: "idle", tag: "Clicker", icon: "🍪", link: "https://poki.com/en/g/cookie-clicker" },
  { title: "BitLife", category: "simulation", tag: "Life", icon: "🧬", link: "https://poki.com/en/g/bitlife" },
  { title: "Jelly Truck", category: "physics", tag: "Driving", icon: "🍮", link: "https://poki.com/en/g/jelly-truck" },
  { title: "Moto X3M 2", category: "racing", tag: "Bike", icon: "🏍️", link: "https://poki.com/en/g/moto-x3m-2" },
  { title: "Paper.io 2", category: "strategy", tag: "Territory", icon: "🧩", link: "https://poki.com/en/g/paper-io-2" },
  { title: "Hole.io", category: "action", tag: "Black Hole", icon: "🕳️", link: "https://poki.com/en/g/hole-io" },
  { title: "Bonk.io", category: "multiplayer", tag: "Physics", icon: "🌐", link: "https://poki.com/en/g/bonk-io" }
];

const defaultFilters = ["all", "action", "runner", "racing", "skill", "platformer", "sports", "casual", "simulation", "physics", "strategy", "idle", "multiplayer"];
let activeFilter = "all";
let searchTerm = "";

const gameGrid = document.getElementById("gameGrid");
const filterBar = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const gameCount = document.getElementById("gameCount");

function renderFilters() {
  filterBar.innerHTML = defaultFilters
    .map((filter) => {
      const label = filter === "all" ? "All" : filter.charAt(0).toUpperCase() + filter.slice(1);
      return `
        <button class="filter-btn ${activeFilter === filter ? "active" : ""}" data-filter="${filter}">
          ${label}
        </button>
      `;
    })
    .join("");
}

function getFilteredGames() {
  return games.filter((game) => {
    const matchesFilter = activeFilter === "all" || game.category === activeFilter;
    const normalized = searchTerm.toLowerCase();
    const matchesSearch =
      game.title.toLowerCase().includes(normalized) ||
      game.tag.toLowerCase().includes(normalized) ||
      game.category.toLowerCase().includes(normalized);
    return matchesFilter && matchesSearch;
  });
}

function renderGames() {
  const visibleGames = getFilteredGames();
  gameCount.textContent = visibleGames.length;

  if (!visibleGames.length) {
    gameGrid.innerHTML = `
      <div class="game-card">
        <h3>No games found</h3>
        <p class="game-meta">Try a different search or choose another category.</p>
      </div>
    `;
    return;
  }

  gameGrid.innerHTML = visibleGames
    .map(
      (game) => `
        <article class="game-card">
          <div class="game-icon">${game.icon}</div>
          <h3>${game.title}</h3>
          <p class="game-meta">${game.tag} • ${game.category}</p>
          <a href="${game.link}" target="_blank" rel="noopener noreferrer">Play now →</a>
        </article>
      `
    )
    .join("");
}

filterBar.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderFilters();
  renderGames();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderGames();
});

renderFilters();
renderGames();
