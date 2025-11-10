let movies = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("movies.json")
    .then(res => res.json())
    .then(data => {
      movies = data;
    });

  document.getElementById("searchBtn").addEventListener("click", searchMovie);
});

function searchMovie() {
  const movieName = document.getElementById("movieInput").value.trim().toLowerCase();
  const container = document.getElementById("movieContainer");

  if (movieName === "") {
    container.innerHTML = "<p>Please enter a movie title!</p>";
    return;
  }

  const foundMovie = movies.find(m => m.title.toLowerCase() === movieName);

  if (!foundMovie) {
    container.innerHTML = `<p>Movie not found! Try another title.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="movie-card">
      <img src="${foundMovie.poster}" alt="Poster">
      <h2>${foundMovie.title}</h2>
      <p><strong>Year:</strong> ${foundMovie.year}</p>
      <p><strong>Plot:</strong> ${foundMovie.plot}</p>
    </div>
  `;
}
