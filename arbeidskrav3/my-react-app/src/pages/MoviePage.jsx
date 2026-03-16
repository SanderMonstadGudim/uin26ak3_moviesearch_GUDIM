import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovie } from "../api";

export default function MoviePage() {
    const { movie } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        const decoded = decodeURIComponent(movie);
        getMovie(decoded).then((d) => setData(d));
    }, [movie]);

    if (!data) return <p>Laster film...</p>;

    if (data.Response === "False") {
        return (
            <section>
                <p>Fant ikke filmen.</p>
                <Link to="/">Tilbake</Link>
            </section>
        );
    }

    return (
        <article>
            <nav>
                <Link to="/">← Tilbake til søk</Link>
            </nav>

            <h1>{data.Title}</h1>

            <section>
                {data.Poster && data.Poster !== "N/A" ? (
                    <img src={data.Poster} alt={data.Title} width="250" />
                ) : (
                    <figure>
                        <figcaption>Ingen plakat tilgjengelig</figcaption>
                    </figure>
                )}

                <section>
                    <p>{data.Plot || "Ingen beskrivelse tilgjengelig."}</p>
                    <ul>
                        <li>År: {data.Year}</li>
                        <li>Regissør: {data.Director}</li>
                        <li>Sjanger: {data.Genre}</li>
                        <li>Skuespillere: {data.Actors}</li>
                        <li>IMDB-poeng: {data.imdbRating}</li>
                    </ul>
                </section>
            </section>
        </article>
    );
}
