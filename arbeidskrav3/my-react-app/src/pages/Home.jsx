import { useEffect, useState } from "react";
import { searchMovies } from "../api";
import MovieList from "../components/MovieList";

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchBond() {
            setLoading(true);
            const data = await searchMovies("James Bond");

            if (data.Search) {
                const bondMovies = data.Search.filter(m =>
                    m.Title.toLowerCase().includes("bond")
                );
                setMovies(bondMovies.slice(0, 10));
            }
            setLoading(false);
        }

        fetchBond();
    }, []);

    useEffect(() => {
        if (query.length < 3) {
            if (query.length === 0) {
                async function resetBond() {
                    const data = await searchMovies("James Bond");
                    if (data.Search) {
                        const bondMovies = data.Search.filter(m =>
                            m.Title.toLowerCase().includes("bond")
                        );
                        setMovies(bondMovies.slice(0, 10));
                    }
                }
                resetBond();
            }
            return;
        }

        async function doSearch() {
            setLoading(true);
            const data = await searchMovies(query);
            if (data.Search) {
                setMovies(data.Search);
            } else {
                setMovies([]);
            }
            setLoading(false);
        }

        const timer = setTimeout(doSearch, 400);
        return () => clearTimeout(timer);
    }, [query]);

    return (
        <section>
            <header>
                <h1>Filmsøk</h1>
                <form onSubmit={(e) => e.preventDefault()}>
                    <label htmlFor="search">Søk etter film</label>
                    <input
                        id="search"
                        type="search"
                        placeholder="Skriv minst 3 tegn..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </form>
            </header>

            {loading ? (
                <p>Laster...</p>
            ) : (
                <>
                    <h2>
                        {query.length >= 3
                            ? `Resultater for "${query}"`
                            : "James Bond-filmer"}
                    </h2>
                    <MovieList movies={movies} />
                </>
            )}
        </section>
    );
}
