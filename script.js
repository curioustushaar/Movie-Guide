const searchForm = document.querySelector("form");
const movieContainer = document.querySelector(".movie-container");
const inputBox = document.querySelector(".inputBox");



const getMovieInfo = async (movie) => {
    try{
  const myAPIKey = "7ab1d875";
  const url = `https://www.omdbapi.com/?apikey=${myAPIKey}&t=${movie}`;
  const response = await fetch(url);
  if(!response.ok){
    throw new Error("Unable to fetch movie data");
  }
  const data = await response.json();
  showMovieData(data);
}

catch(error){
    showErrorMessage("no Movie Found!!");
}
}




const showMovieData = (data) => {
  movieContainer.innerHTML = "";
  movieContainer.classList.remove('noBackground');

  const {
    Title,
    imdbRating,
    Genre,
    Released,
    Runtime,
    Actors,
    Plot,
    Poster,
  } = data;

  const movieElement = document.createElement("div");
  movieElement.classList.add("movie-info");

  
  const moviePosterElement = document.createElement("div");
  moviePosterElement.classList.add("movie-poster");
  moviePosterElement.innerHTML = `<img src="${Poster}" alt="${Title} Poster"/>`;

 
  const movieDetailsElement = document.createElement("div");
  movieDetailsElement.classList.add("movie-details");
  movieDetailsElement.innerHTML = `
    <h2>${Title}</h2>
    <p><strong>Rating: &#11088;</strong> ${imdbRating}</p>
    <p><strong>Released Date: </strong>${Released}</p>
    <p><strong>Duration: </strong>${Runtime}</p>
    <p><strong>Cast: </strong>${Actors}</p>
    <p><strong>Plot: </strong>${Plot}</p>
  `;

 
  const movieGenreElement = document.createElement("div");
  movieGenreElement.classList.add("movie-genre");
  Genre.split(",").forEach((element) => {
    const p = document.createElement("p");
    p.innerHTML = element.trim();
    movieGenreElement.appendChild(p);
  });

  movieDetailsElement.appendChild(movieGenreElement);

  
  movieElement.appendChild(moviePosterElement);
  movieElement.appendChild(movieDetailsElement);

  movieContainer.appendChild(movieElement);
};





const showErrorMessage = (message) => {
    movieContainer.innerHTML = `<h2>${message}</h2>`;
    movieContainer.classList.add('noBackground');
}


const handleFormSubmission = (e) => {
    e.preventDefault();
    const movieName = inputBox.value.trim();
    if (movieName !== "") {
        showErrorMessage("Fetching Movie Informatin...");
      getMovieInfo(movieName);
      inputBox.value = "";
    }
    else{
  showErrorMessage("Enter movie name to get movie information");
    }
}


searchForm.addEventListener("submit", handleFormSubmission);
