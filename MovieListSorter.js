// Preloaded movie list
let movies = [
  "Star Wars",
  "Transformer",
  "Pirates of the Caribbean",
  "Spiderman",
  "Avengers"
];

function addMovie() {
  const movieInput = document.getElementById("movieInput");
  const movie = movieInput.value.trim();
  if (movie !== "") {
    movies.push(movie);
    movieInput.value = "";
    alert(`"${movie}" added!`);
  } else {
    alert("Please enter a movie title.");
  }
}

function displayList() {
  const sortedMovies = [...movies].sort();
  const displayArea = document.getElementById("movieList");
  displayArea.textContent = sortedMovies.join("\n");
}

function resetList() {
  movies = [];
  document.getElementById("movieList").textContent = "";
  document.getElementById("movieInput").value = "";
  alert("Movie list has been reset.");
}