import MovieItem from "./MovieItem";

export default function MovieList({ movies }) {
    return (
        <section>
            {movies && movies.length > 0 ? (
                <ul>
                    {movies.map((m) => (
                        <li key={m.imdbID}>
                            <MovieItem movie={m} />
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Fant ingen filmer...</p>
            )}
        </section>
    );
}
