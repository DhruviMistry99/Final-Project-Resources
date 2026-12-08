const movieswrapper = document.querySelector(".movies-grid");

async function getMovies(searchTerm) {
    const promise = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=296401e4`);

    const data = await promise.json();
    renderMovies(data.Search);
}

function onSearchChange(event) {
    const searchTerm = event.target.value;
    getMovies(searchTerm);
}

function renderMovies(movies) {
    movieswrapper.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}" />
            <h2 class="movie-card__title">${movie.Title}</h2>
            <p class="movie-card__year">${movie.Year}</p>
        </div>
    `).join('');
}

