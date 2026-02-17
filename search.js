let path = new URLSearchParams(window.location.search)
let filmId = path.get('id')
let filmDetail = document.querySelector(".movie__info")

function getFilm(id) {
    fetch(`https://www.omdbapi.com/?apikey=eb158e67&i=${id}`)
        .then((res) => res.json())
        .then((data) => filInfo(data));
}

function filInfo({Poster, Title, Actors}){
    filmDetail.innerHTML = `
        <img src="${Poster}" alt=""/>
        <h2>${Title}</h2>
        <h3>${Actors}</h3>
    `;
}

getFilm(filmId)
