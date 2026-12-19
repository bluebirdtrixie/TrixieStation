import { searchPlayers } from "./search.mjs";

const players = [
  { name: "Aster", rank: "Diamond II", winRate: 0.64, kd: 1.82 },
  { name: "Northstar", rank: "Diamond I", winRate: 0.61, kd: 1.75 },
  { name: "Morrow", rank: "Platinum III", winRate: 0.58, kd: 1.32 },
  { name: "Solstice", rank: "Platinum II", winRate: 0.57, kd: 1.26 },
  { name: "Riven", rank: "Gold I", winRate: 0.55, kd: 1.18 },
  { name: "Kepler", rank: "Diamond III", winRate: 0.63, kd: 1.61 },
];

const form = document.querySelector("#player-search");
const input = document.querySelector("#player-query");
const searchMessage = document.querySelector("#search-message");
const searchList = document.querySelector("#search-list");
const profileAvatar = document.querySelector("#profile-avatar");
const profileName = document.querySelector("#profile-name");
const profileRank = document.querySelector("#profile-rank");
const profileWinRate = document.querySelector("#profile-win-rate");
const profileKd = document.querySelector("#profile-kd");

function showProfile(player) {
  profileAvatar.textContent = player.name.slice(0, 1).toUpperCase();
  profileName.textContent = player.name;
  profileRank.textContent = player.rank;
  profileWinRate.textContent = `${Math.round(player.winRate * 100)}%`;
  profileKd.textContent = player.kd.toFixed(2);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = input.value.trim();
  searchList.replaceChildren();

  if (!query) {
    searchMessage.textContent = "Masukkan nama pemain untuk mulai mencari.";
    return;
  }

  const matches = searchPlayers(players, query);
  if (matches.length === 0) {
    searchMessage.textContent = `Tidak ada hasil untuk “${query}”. Coba nama lain.`;
    return;
  }

  searchMessage.textContent = `${matches.length} pemain ditemukan. Pilih nama untuk melihat ringkasan.`;
  for (const player of matches) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.className = "search-result";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");

    const name = document.createElement("span");
    name.textContent = player.name;
    const rank = document.createElement("span");
    rank.textContent = player.rank;
    button.append(name, rank);

    button.addEventListener("click", () => {
      showProfile(player);
      searchMessage.textContent = `${player.name} dipilih. Ringkasan profil diperbarui.`;
      for (const result of searchList.querySelectorAll("button")) {
        result.setAttribute("aria-pressed", String(result === button));
      }
    });

    item.append(button);
    searchList.append(item);
  }
});
