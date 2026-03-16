import { Link } from "react-router-dom";

export default function MovieItem({ movie }) {
    // enkoder tittelen så mellomrom og spesialtegn fungerer i URL
    const slug = encodeURIComponent(movie.Title);

    return (
        <article>
            <Link to={`/${slug}`}>
                {movie.Poster && movie.Poster !== "N/A" ? (
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        width="120"
                        onError={(e) => { e.target.style.display = "none"; }}
                    />
                ) : (
                    <figure>
                        <figcaption>Mangler bilde</figcaption>
                    </figure>
                )}
                <h3>{movie.Title}</h3>
                <time dateTime={movie.Year}>{movie.Year}</time>
            </Link>
        </article>
    );
}
