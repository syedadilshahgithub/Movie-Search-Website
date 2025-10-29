const apiKey = "9568ddd4"; // 🔑 teri API key

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const movieContainer = document.getElementById("movieContainer");

searchBtn.addEventListener("click", searchMovies);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchMovies();
});

// 🔥 Default movies to show on load
const defaultMovies = [
  "The Dark Knight", "Inception", "Avengers: Endgame", "Titanic", "Interstellar", "Avatar",
  "Joker", "Iron Man", "Spider-Man: No Way Home", "Black Panther", "Doctor Strange",
  "Captain America: Civil War", "The Batman", "Guardians of the Galaxy", "Thor: Ragnarok",
  "Avengers: Infinity War", "The Shawshank Redemption", "The Godfather", "Forrest Gump",
  "The Matrix", "Fight Club", "Pulp Fiction", "The Lion King", "Gladiator", "Frozen",
  "Deadpool", "Logan", "Wonder Woman", "Aquaman", "Man of Steel", "Shazam", "The Flash",
  "The Amazing Spider-Man", "Venom", "Ant-Man", "Captain Marvel", "Eternals", "Shang-Chi",
  "Dune", "Mission Impossible: Fallout", "Top Gun: Maverick", "John Wick", "John Wick: Chapter 4",
  "Fast & Furious 7", "Fast X", "Transformers", "The Hunger Games", "Harry Potter", "The Hobbit",
  "The Lord of the Rings", "Star Wars"
];

window.addEventListener("DOMContentLoaded", () => {
  showDefaultMovies();
});

async function showDefaultMovies() {
 movieContainer.innerHTML = `<p style="text-align:center;">🎞️ Loading popular movies...</p>`;
  
  let html = "";

  for (const title of defaultMovies) {
    const res = await fetch(`https://www.omdbapi.com/?t=${title}&apikey=${apiKey}`);
    const data = await res.json();

    if (data.Response === "True") {
      html += `
        <div class="movie-card">
          <img src="${data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/300x450?text=No+Image"}" alt="${data.Title}">
          <div class="movie-info">
            <h3>${data.Title}</h3>
            <p>${data.Year}</p>
          </div>
        </div>
      `;
    }
  }

  movieContainer.innerHTML = html;
}

async function searchMovies() {
  const query = searchInput.value.trim();
  if (!query) {
    showDefaultMovies(); // Agar empty search ho to wapas default dikhaye
    return;
  }

  movieContainer.innerHTML = `<p style="text-align:center;">🔎 Searching...</p>`;

  try {
    const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`);
    const data = await res.json();

    if (data.Response === "True") {
      movieContainer.innerHTML = data.Search.map(movie => `
        <div class="movie-card">
          <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}" alt="${movie.Title}">
          <div class="movie-info">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
          </div>
        </div>
      `).join('');
    } else {
      movieContainer.innerHTML = `<p style="text-align:center;">❌ No movies found for "${query}"</p>`;
    }
  } catch (error) {
    movieContainer.innerHTML = `<p style="text-align:center;color:red;">⚠️ Error fetching movies!</p>`;
  }
}
