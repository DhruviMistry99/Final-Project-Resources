const moviesWrapper= document.querySelector(".movies-grid")
const namewrapper = document.querySelector(".resultsInfo");
const sortSelect = document.querySelector(".sortSelect")
const spinnerContainer = document.querySelector(".movies");
let currentMovie = [];

//function displayMovies(sortBy) {
  //  const moviesWrapper= document.querySelector(".movies-grid")
   //moviesWrapper.classList += ' movies__loading'
   //const movies = getMovies(sortBy);
   // moviesWrapper.classList.remove(' movies__loading') 
//}

async function getMovies(searchTerm) {
    namewrapper.textContent = `Showing: ${searchTerm}`;
   // namewrapper.innerHTML= `${searchTerm}`
   // document.querySelector(".movies").classList.add("movies__loading");
   //spinnerContainer.classList.add("movies__loading");
   spinnerContainer.classList += ' movies__loading';
    const response = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=296401e4`);
    const data = await response.json();
    currentMovie = data.Search ?? [];
    displayMovies(currentMovie);
    //getMovies(currentMovie)
    spinnerContainer.classList.remove("movies__loading");

}

function displayMovies(movies) {
    moviesWrapper.innerHTML = movies.map((movie) => {
        return `<div class="movie-card">
            <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}" />
            <h2 class="movie-card__title">${movie.Title}</h2>
            <p class="movie-card__year">${movie.Year}</p>
        </div>`
    }).slice(0,6).join('');
    document.querySelector(".movies").classList.remove("movies__loading");
}

//
//function onSearchChange(event) {
    //const searchTerm = event.target.value;
  //  getMovies(searchTerm);
//}

function onSearchSubmit(event) {
    event.preventDefault();
    //getMovies(document.querySelector("#searchInput").value);
    const searchTerm = document.querySelector("#searchInput").value.trim();
    if (searchTerm) getMovies(searchTerm);
}

getMovies("Marvel");

function sortMovies(event) {
    const sortBy = event.target.value;
    const sortedMovies = [...currentMovie];

    if (sortBy === 'a-z') {
        sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    }
    else if (sortBy === 'z-a') {
        sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    }
    else if (sortBy === 'oldest') {
        sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    }
    else if (sortBy === 'newest') {
        sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    }
    displayMovies(sortedMovies);

}