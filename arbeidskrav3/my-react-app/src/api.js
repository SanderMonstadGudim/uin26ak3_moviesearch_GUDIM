const API_KEY = import.meta.env.VITE_OMDB_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export async function searchMovies(title) {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${title}`);
    return res.json();
}

export async function getMovie(title) {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&t=${title}`);
    return res.json();
}
