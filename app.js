const games = [
  {
    name: "2048",
    category: "Puzzle",
    description: "Slide, combine, and chase the next number.",
    url: "https://www.crazygames.com/game/2048",
    art: "numbers",
    symbol: "2048"
  },
  {
    name: "Eggy Car",
    category: "Cozy",
    description: "Take the scenic route and keep your egg safe.",
    url: "https://www.crazygames.com/game/eggys-car",
    art: "sunny",
    symbol: "☼"
  },
  {
    name: "Shell Shockers",
    category: "Action",
    description: "Egg-shaped action in a lively arena.",
    url: "https://www.crazygames.com/game/shell-shockers",
    art: "electric",
    symbol: "✳"
  },
  {
    name: "Word Wipe",
    category: "Puzzle",
    description: "Spot words, clear the board, beat the clock.",
    url: "https://www.crazygames.com/game/word-wipe",
    art: "letters",
    symbol: "Aa"
  },
  {
    name: "Little Alchemy 2",
    category: "Cozy",
    description: "Mix simple things to discover something new.",
    url: "https://www.crazygames.com/game/little-alchemy-2",
    art: "alchemy",
    symbol: "✧"
  },
  {
    name: "Tag",
    category: "Action",
    description: "Dash around and don't be the one who's it.",
    url: "https://www.crazygames.com/game/tag",
    art: "tag",
    symbol: "↗"
  },
  {
    name: "Subway Surfers: Miami",
    category: "Action",
    description: "Dodge obstacles and dash through the Miami streets.",
    url: "https://browlu27.github.io/gamessite.github.io/projects/subway-surfers-unity/miami.html",
    art: "miami",
    symbol: "〰"
  },
  {
    name: "Moto X3M",
    category: "Action",
    description: "Race through wild tracks packed with stunts.",
    url: "https://www.crazygames.com/game/moto-x3m",
    art: "electric",
    symbol: "M"
  },
  {
    name: "Drift Boss",
    category: "Action",
    description: "Time every turn and stay on the winding track.",
    url: "https://www.crazygames.com/game/drift-boss",
    art: "sunny",
    symbol: "↗"
  },
  {
    name: "Stickman Hook",
    category: "Action",
    description: "Swing, release, and fly through each level.",
    url: "https://www.crazygames.com/game/stickman-hook",
    art: "tag",
    symbol: "↗"
  },
  {
    name: "Fireboy and Watergirl",
    category: "Puzzle",
    description: "Team up to solve puzzles in the Forest Temple.",
    url: "https://www.crazygames.com/game/fireboy-and-watergirl-forest-temple",
    art: "alchemy",
    symbol: "◇"
  },
  {
    name: "PAC-MAN",
    category: "Action",
    description: "Navigate the maze, collect dots, and watch for ghosts.",
    url: "https://www.crazygames.com/game/pacman",
    art: "sunny",
    symbol: "◒"
  },
  {
    name: "Vex 3",
    category: "Action",
    description: "Run, jump, and dodge your way through the course.",
    url: "https://www.crazygames.com/game/vex-3",
    art: "miami",
    symbol: "V3"
  },
  {
    name: "Chess Classic",
    category: "Puzzle",
    description: "Set up a board and plan your next move.",
    url: "https://www.crazygames.com/game/chess-classic",
    art: "letters",
    symbol: "♞"
  },
  {
    name: "Solitaire Classic",
    category: "Puzzle",
    description: "Sort the cards and clear the table.",
    url: "https://www.crazygames.com/game/solitaire-classic",
    art: "alchemy",
    symbol: "A♠"
  },
  {
    name: "Mahjong Classic",
    category: "Puzzle",
    description: "Match open tiles and clear the board.",
    url: "https://www.crazygames.com/game/mahjong-classic",
    art: "letters",
    symbol: "▦"
  },
  {
    name: "Bubble Shooter",
    category: "Cozy",
    description: "Match bubbles and clear a colorful board.",
    url: "https://www.crazygames.com/game/bubble-shooter",
    art: "miami",
    symbol: "◉"
  },
  {
    name: "Merge Fruit",
    category: "Cozy",
    description: "Drop and merge fruit to make bigger combos.",
    url: "https://www.crazygames.com/game/merge-fruit",
    art: "sunny",
    symbol: "●"
  },
  {
    name: "Agar.io",
    category: "Action",
    description: "Grow your cell and navigate a busy arena.",
    url: "https://agar.io/",
    art: "electric",
    symbol: "●"
  },
  {
    name: "Slither.io",
    category: "Action",
    description: "Guide your snake, collect glowing orbs, and grow.",
    url: "https://slither.io/",
    art: "tag",
    symbol: "〰"
  }
];

const gameGrid = document.querySelector("#game-grid");
const gameSearch = document.querySelector("#game-search");
const gameResults = document.querySelector("#game-results");
const filterButtons = [...document.querySelectorAll("[data-game-filter]")];
let activeCategory = "all";

function renderGames() {
  const query = gameSearch.value.trim().toLowerCase();
  const visibleGames = games.filter((game) => {
    const matchesCategory = activeCategory === "all" || game.category === activeCategory;
    const matchesSearch = `${game.name} ${game.description} ${game.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  gameResults.textContent = `${visibleGames.length} ${visibleGames.length === 1 ? "game" : "games"} to explore`;
  gameGrid.innerHTML = visibleGames.length
    ? visibleGames.map((game) => `
      <a class="game-card" href="${game.url}" target="_blank" rel="noopener noreferrer" aria-label="Play ${game.name} on its website">
        <span class="game-art art-${game.art}" aria-hidden="true"><span class="art-mark">${game.symbol}</span><span class="art-decoration"></span></span>
        <span class="game-card-info">
          <span class="game-card-topline"><span class="game-category category-${game.category.toLowerCase()}">${game.category}</span><span class="game-open" aria-hidden="true">↗</span></span>
          <strong>${game.name}</strong>
          <span class="game-description">${game.description}</span>
        </span>
      </a>`).join("")
    : `<div class="empty-state"><span>◌</span><strong>No games found</strong><p>Try another title or category.</p></div>`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.gameFilter;
    filterButtons.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderGames();
  });
});

gameSearch.addEventListener("input", renderGames);

document.querySelector("#surprise-button").addEventListener("click", () => {
  const query = gameSearch.value.trim().toLowerCase();
  const choices = games.filter((game) => {
    const matchesCategory = activeCategory === "all" || game.category === activeCategory;
    return matchesCategory && `${game.name} ${game.description} ${game.category}`.toLowerCase().includes(query);
  });
  const pool = choices.length ? choices : games;
  const choice = pool[Math.floor(Math.random() * pool.length)];
  window.open(choice.url, "_blank", "noopener,noreferrer");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    gameSearch.focus();
  }
});

const cursorOrb = document.querySelector("#cursor-orb");
const cursorToggle = document.querySelector("#cursor-toggle");
const cursorMenu = document.querySelector("#cursor-menu");
const cursorPresets = {
  mint: { color: "#83e7c1", shape: "M4 2v22l6-6 4 10 4-2-4-10h8z", glow: "rgba(131,231,193,.45)" },
  violet: { color: "#a99cff", shape: "M16 1l4.4 9 9.6 1.4-7 6.8 1.7 9.7-8.7-4.6-8.7 4.6 1.7-9.7-7-6.8 9.6-1.4z", glow: "rgba(169,156,255,.5)" },
  rose: { color: "#ff91b4", shape: "M16 29S2 20 2 10a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 10-12 19-12 19z", glow: "rgba(255,145,180,.5)" },
  solar: { color: "#ffc46b", shape: "M16 1l3.2 9 8.2-5-3 9.1 9.2 1.9-9.2 2 3 9-8.2-5-3.2 9-3.2-9-8.2 5 3-9-9.2-2 9.2-1.9-3-9.1 8.2 5z", glow: "rgba(255,196,107,.5)" },
  ice: { color: "#8edfff", shape: "M16 1L30 16 16 31 2 16z", glow: "rgba(142,223,255,.5)" },
  lime: { color: "#d0f36b", shape: "M2 2h10v5h6V2h12v10h-5v6h5v12H18v-5h-6v5H2V18h5v-6H2z", glow: "rgba(208,243,107,.45)" },
  coral: { color: "#ff806d", shape: "M2 2l27 13-11 3-6 11z", glow: "rgba(255,128,109,.5)" },
  classic: { color: "#f0efff", shape: "M4 2v22l6-6 4 10 4-2-4-10h8z", glow: "rgba(240,239,255,.4)" }
};

function selectCursor(name) {
  const preset = cursorPresets[name];
  if (!preset) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="${preset.shape}" fill="${preset.color}" stroke="#0b0c13" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const cursor = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 4 2`;
  document.documentElement.style.setProperty("--cursor-default", `${cursor}, auto`);
  document.documentElement.style.setProperty("--cursor-pointer", `${cursor}, pointer`);
  document.documentElement.style.setProperty("--cursor-accent", preset.color);
  document.documentElement.style.setProperty("--cursor-glow", preset.glow);
  document.querySelectorAll(".cursor-option").forEach((option) => {
    const selected = option.dataset.cursor === name;
    option.classList.toggle("is-selected", selected);
    option.setAttribute("aria-pressed", String(selected));
  });
}

cursorToggle.addEventListener("click", () => {
  const isOpen = cursorMenu.hidden;
  cursorMenu.hidden = !isOpen;
  cursorToggle.setAttribute("aria-expanded", String(isOpen));
});

cursorMenu.addEventListener("click", (event) => {
  const option = event.target.closest("[data-cursor]");
  if (option) selectCursor(option.dataset.cursor);
});

document.addEventListener("click", (event) => {
  if (!cursorMenu.hidden && !cursorMenu.contains(event.target) && !cursorToggle.contains(event.target)) {
    cursorMenu.hidden = true;
    cursorToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !cursorMenu.hidden) {
    cursorMenu.hidden = true;
    cursorToggle.setAttribute("aria-expanded", "false");
    cursorToggle.focus();
  }
});

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("pointermove", (event) => {
    cursorOrb.style.left = `${event.clientX}px`;
    cursorOrb.style.top = `${event.clientY}px`;
    cursorOrb.classList.add("is-visible");
    cursorOrb.classList.toggle("is-interactive", Boolean(event.target.closest("a, button, input")));
  }, { passive: true });
  document.addEventListener("pointerdown", () => cursorOrb.classList.add("is-pressed"));
  document.addEventListener("pointerup", () => cursorOrb.classList.remove("is-pressed"));
  document.addEventListener("pointerleave", () => cursorOrb.classList.remove("is-visible"));
}

document.querySelector("#game-total").textContent = String(games.length);
selectCursor("mint");
renderGames();
