import { generateMeta, type Movie } from "./movie-utils.js"

const SuperMovie: Movie = {
    Title: "Super",
    Year: "2010",
    Rated: "R",
    Released: "10 Jun 2011",
    Runtime: 96,
    Poster: "https://m.media-amazon.com/images/M/MV5BZTUzMDU3NWUtNjdlMy00MGQ3LTk2M2ItNWVhNTlhZjkyMDExXkEyXkFqcGc@._V1_SX300.jpg",
    Ratings: [
        { Source: "Internet Movie Database", Value: "6.7/10" }
    ],
    Metascore: 50,
    imdbRating: 6.7,
    Response: true,
};

console.log(generateMeta(SuperMovie))