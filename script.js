const API_KEY = "ac086a86dfdeff3cdc5de144a91b5ddf";
const IMG = "https://image.tmdb.org/t/p/w500";

let currentUser = localStorage.getItem("pelixUser") || null;
let favorites = currentUser ? JSON.parse(localStorage.getItem("pelixFavs_" + currentUser)) || [] : [];

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

function showHome() { showPage("homePage"); loadHome(); }
function showMovies() { showPage("moviesPage"); loadMovies(); }
function showSeries() { showPage("seriesPage"); loadSeries(); }
function showFavorites() { showPage("favoritesPage"); loadFavorites(); }

async function fetchAPI(url) {
  let res = await fetch(url);
  let data = await res.json();
  return data.results;
}

// ---------------- HOME ----------------
async function loadHome() {
  const home = document.getElementById("homePage");
  home.innerHTML = "";

  const rows = [
    { title: "Trending Movies", url: `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}` },
    { title: "Popular Movies", url: `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}` },
    { title: "Top Rated Movies", url: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}` },
    { title: "Trending Series", url: `https://api.themoviedb.org/3/trending/tv/week?api_key=${API_KEY}` },
    { title: "Popular Series", url: `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}` },
    { title: "Top Rated Series", url: `https://api.themoviedb.org/3/tv/top_rated?api_key=${API_KEY}` }
  ];

  for (const row of rows) {
    const items = await fetchAPI(row.url);
    home.innerHTML += createRow(row.title, items, row.title.includes("Series"));
  }
}

// ---------------- MOVIES ----------------
const movieCategories = [
  { title: "Trending", url: `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}` },
  { title: "Action", url: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28` },
  { title: "Comedy", url: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35` },
  { title: "Love", url: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=10749` },
  { title: "Science Fiction", url: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=878` },
  { title: "Thriller", url: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=53` },
  { title: "Horror", url: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27` }
];

async function loadMovies() {
  const page = document.getElementById("moviesPage");
  page.innerHTML = "";
  for (const cat of movieCategories) {
    const items = await fetchAPI(cat.url);
    page.innerHTML += createRow(cat.title, items, false);
  }
}

// ---------------- SERIES ----------------
const seriesCategories = [
  { title: "Trending", url: `https://api.themoviedb.org/3/trending/tv/week?api_key=${API_KEY}` },
  { title: "Action", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=10759` },
  { title: "Comedy", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=35` },
  { title: "Love", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=10749` },
  { title: "Sci-Fi", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=10765` },
  { title: "English", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_original_language=en` },
  { title: "Hindi", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_original_language=hi` },
  { title: "Telugu", url: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_original_language=te` }
];

async function loadSeries() {
  const page = document.getElementById("seriesPage");
  page.innerHTML = "";
  for (const cat of seriesCategories) {
    const items = await fetchAPI(cat.url);
    page.innerHTML += createRow(cat.title, items, true);
  }
}

// ---------------- FAVORITES ----------------
function toggleFavorite(id, title, poster) {
  currentUser = localStorage.getItem("pelixUser");
  if (!currentUser) { alert("Login first!"); return; }
  favorites = JSON.parse(localStorage.getItem("pelixFavs_" + currentUser)) || [];

  const exists = favorites.find(f => f.id === id);
  if (exists) favorites = favorites.filter(f => f.id !== id);
  else favorites.push({ id, title, poster });

  localStorage.setItem("pelixFavs_" + currentUser, JSON.stringify(favorites));
  loadFavorites();
  updateCardFavorites();
}

function loadFavorites() {
  const page = document.getElementById("favoritesPage");
  page.innerHTML = "<h2>Your Favorites</h2>";
  currentUser = localStorage.getItem("pelixUser");
  favorites = currentUser ? JSON.parse(localStorage.getItem("pelixFavs_" + currentUser)) || [] : [];

  if (!currentUser) { page.innerHTML += "<p>Login to see your favorites</p>"; return; }

  let row = `<div class="row-cards">`;
  favorites.forEach(item => {
    row += `<div class="card">
      <img src="${IMG + item.poster}">
      <div class="fav-btn" onclick="toggleFavorite(${item.id}, '${item.title}', '${item.poster}')">💛</div>
    </div>`;
  });
  row += "</div>";
  page.innerHTML += row;
}

// ---------------- UI COMPONENT ----------------
function createRow(title, items, isSeries) {
  let html = `<div class="category-row"><div class="row-title">${title}</div><div class="row-cards">`;
  currentUser = localStorage.getItem("pelixUser");
  favorites = currentUser ? JSON.parse(localStorage.getItem("pelixFavs_" + currentUser)) || [] : [];

  items.forEach(item => {
    const poster = item.poster_path || item.backdrop_path || '';
    const rating = item.vote_average ? item.vote_average.toFixed(1) : '-';
    const isFav = favorites.find(f => f.id === item.id);

    html += `<div class="card">
      <img src="${poster ? IMG + poster : 'placeholder.png'}" alt="${item.title || item.name}">
      <div class="rating">⭐ ${rating}</div>
      <div class="fav-btn ${isFav ? 'liked' : 'unliked'}" onclick="toggleFavorite(${item.id}, '${item.title || item.name}', '${poster}')">
        ${isFav ? '❤️' : '🤍'}
      </div>
      <button class="trailer-btn" onclick="window.open('https://www.youtube.com/results?search_query=${encodeURIComponent((item.title || item.name) + ' trailer')}', '_blank')">Trailer</button>
    </div>`;
  });

  html += `</div></div>`;
  return html;
}


// ---------------- SEARCH ----------------
async function searchMovies() {
  const q = document.getElementById("searchInput").value.trim();
  if (!q) { loadMovies(); return; }
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${q}`;
  const results = await fetchAPI(url);
  document.getElementById("moviesPage").innerHTML = createRow("Search Results", results, false);
}

// Update card favorite icons when favorites change
function updateCardFavorites() {
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    const btn = card.querySelector(".fav-btn");
    const onclickAttr = btn.getAttribute("onclick");
    const id = parseInt(onclickAttr.match(/(\d+)/)[1]);
    const isFav = favorites.find(f => f.id === id);

    btn.innerText = isFav ? '❤️' : '🤍';
    btn.classList.toggle('liked', isFav);
    btn.classList.toggle('unliked', !isFav);
  });
}

// Search function for movies & series
async function performSearch() {
  const q = document.getElementById("searchInput").value.trim();
  if (!q) return;

  const movieUrl = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${q}`;
  const seriesUrl = `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${q}`;

  const movies = await fetchAPI(movieUrl);
  const series = await fetchAPI(seriesUrl);

  const page = document.getElementById("moviesPage");
  showPage("moviesPage");
  page.innerHTML = '';
  if (movies.length) page.innerHTML += createRow("Movie Results", movies, false);
  if (series.length) page.innerHTML += createRow("Series Results", series, true);
}
document.getElementById("searchBtn").addEventListener("click", () => {
  performSearch();
});

document.getElementById("searchInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") performSearch();
});
window.onload = () => {
  showHome();
};

const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("overlay");

// Toggle open/close
function toggleSidebar() {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("active");
}

// Always close
function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
}

// Run correct section + close drawer
function selectMenu(section) {
  if (section === "home") showHome();
  if (section === "movies") showMovies();
  if (section === "series") showSeries();
  if (section === "favorites") showFavorites();

  // CLOSE SIDEBAR ALWAYS
  closeSidebar();
}