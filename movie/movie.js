let spinner = document.getElementById("spinner");
let displaySearchedResult = (searchResult) => {
    let {
        "#TITLE": title,
        "#YEAR": year,
        "#IMG_POSTER": poster,
        "#IMDB_ID": imdbId
    } = searchResult;

    let col = document.createElement("div");
    col.classList.add("col-6", "mb-4");

    let card = document.createElement("div");
    card.classList.add("card", "h-100");

    let link = document.createElement("a");
    link.href = `https://www.imdb.com/title/${imdbId}/`;
    link.target = "_blank";

    let img = document.createElement("img");
    img.src = poster;
    img.classList.add("card-img-top");
    img.alt = title;

    link.appendChild(img);

    let cardBody = document.createElement("div");
    cardBody.classList.add("card-body", "text-center");

    let cardTitle = document.createElement("h5");
    cardTitle.textContent = title;

    let cardYear = document.createElement("p");
    cardYear.textContent = year;

    cardBody.append(cardTitle, cardYear);
    card.append(link, cardBody);
    col.append(card);
    movieResult.append(col);
};

let displayResult = (data) => {
    movieResult.textContent = "";

    if (!data.description || data.description.length === 0) {
        movieResult.textContent = "No movies found";
        return;
    }

    data.description.forEach(movie => {
        displaySearchedResult(movie);
    });
};

let displaySearch = (event) => {
    if (event.key === "Enter") {




        let searchValue = inputSearch.value.trim().toLowerCase();
        if (searchValue === "") return;

        let url = `https://imdb.iamidiotareyoutoo.com/search?q=${searchValue}`;


        spinner.classList.remove("d-none");

        fetch(url)
            .then(res => res.json())
            .then(data => {
                displayResult(data);

                spinner.classList.add("d-none");
            })
            .catch(err => {
                console.error(err);
                spinner.classList.add("d-none");
            });
    }
};

inputSearch.addEventListener("keydown", displaySearch);