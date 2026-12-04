const movieswrapper = document.querySelector(".movies");

async function getMovies(searchTerm) {
    const promise = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=296401e4`);

    const data = await promise.json();
    console.log (data);
}

function onSearchChange(event) {
    const searchTerm = event.target.value;
    getMovies(searchTerm);
}

function renderMovies() {
    movieswrapper.innerHTML = "best"
}

renderMovies();