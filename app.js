const moviesWrapper= document.querySelector(".movies-grid")
const namewrapper = document.querySelector(".resultsInfo");
const sortSelect = document.querySelector(".sortSelect")
let currentMovie = [];


async function getMovies(searchTerm) {
    namewrapper.innerHTML= `${searchTerm}`
    const response = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=296401e4`);
    const data = await response.json();
    currentMovie = data.Search;
    displayMovies(currentMovie);
    //getMovies(currentMovie)
}

function displayMovies(movies) {
    moviesWrapper.innerHTML = movies.map((movie) => {
        return `<div class="movie-card">
            <img src="${movie.Poster}" alt="${movie.Title}" />
            <h2>${movie.Title}</h2>
            <p>${movie.Year}</p>
        </div>`
    }).slice(0,6).join('');
    
}

function onSearchChange(event) {
    const searchTerm = event.target.value;
    getMovies(searchTerm);
}

function sortMovies(event) {
    const sortBy = event.target.value;
    const sortedMovies = [...currentMovie];

    if (sortBy === 'a-z') {
        sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    }
    else if (sortBy === 'z-a') {
        sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    }
    else if (sortBy === 'Oldest') {
        sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    }
    else if (sortBy === 'Newest') {
        sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    }
    displayMovies(sortedMovies);

}