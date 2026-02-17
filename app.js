const elForm = document.querySelector(".form");
const elInput = document.querySelector(".search");
const elList = document.querySelector(".movies__wrapper");

const az = document.querySelector(".az");
const za = document.querySelector(".za");
const yearDesc = document.querySelector(".descyear");
const yearAsc = document.querySelector(".ascyear");

let movies = [];

elForm.addEventListener("submit", (e) => {
    e.preventDefault();

    fetch(`https://www.omdbapi.com/?apikey=eb158e67&s=${elInput.value}`)
        .then(res => res.json())
        .then(data => {

            if (!data.Search) {
                elList.innerHTML = "Film topilmadi";
                movies = [];
                return;
            }

            movies = data.Search;
            renderFilm(movies, elList);
        })
        .catch(err => {
            console.log(err);
            elList.innerHTML = "Xatolik yuz berdi";
        });
});


az.addEventListener("click", () => {
    if (!movies.length) return;

    let sorted = [...movies];

    sorted.sort((a, b) =>
        a.Title.localeCompare(b.Title)
    );

    renderFilm(sorted, elList);
});


za.addEventListener("click", () => {
    if (!movies.length) return;

    let sorted = [...movies];

    sorted.sort((a, b) =>
        b.Title.localeCompare(a.Title)
    );

    renderFilm(sorted, elList);
});


yearDesc.addEventListener("click", () => {
    if (!movies.length) return;

    let sorted = [...movies];

    sorted.sort((a, b) =>
        parseInt(b.Year) - parseInt(a.Year)
    );

    renderFilm(sorted, elList);
});


yearAsc.addEventListener("click", () => {
    if (!movies.length) return;

    let sorted = [...movies];

    sorted.sort((a, b) =>
        parseInt(a.Year) - parseInt(b.Year)
    );

    renderFilm(sorted, elList);
});


function renderFilm(arr, parent) {

    parent.innerHTML = "";

    arr.forEach(({Poster, Title, imdbID, Year}) => {

        if (Poster === "N/A") {
            Poster = "./movie not.jpg";
        }

        parent.innerHTML += `
            <li onclick="changeLocation('${imdbID}')" class="movies__item">
                <img src="${Poster}" alt="" class="movies__img">
                <h3 class="movies__title">${Title}</h3>
                <p>Year: ${Year}</p>
            </li>
        `;
    });
}


function changeLocation(id) {
    window.location.href = `./info.html?id=${id}`;
}
