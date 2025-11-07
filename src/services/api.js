
const API_KEY = process.env.TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

const PF_API_KEY = "?api_key=";

const PF_MOVIE_POP_URL = "/movie/popular";
const PF_MOVIE_SEARCH_URL = "/search/movie";
const PF_SEARCH_QUERY = "&query=";
const PF_PAGE = "&page=";

export  const getPopularMovies = async (page = 1) => {
    const response = await fetch(`${BASE_URL}${PF_MOVIE_POP_URL}${PF_API_KEY}${API_KEY}${PF_PAGE}${page}`);
    const data = await response.json()
    return data
};


export const searchMovies = async (query, page = 1) => {
    const response = await fetch(
        `${BASE_URL}${PF_MOVIE_SEARCH_URL}${PF_API_KEY}${API_KEY}${PF_SEARCH_QUERY}${encodeURIComponent(query)}${PF_PAGE}${page}`);
    const data = await response.json()
    return data
};