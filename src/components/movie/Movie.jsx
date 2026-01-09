import {useParams, Link} from "react-router-dom";
import getMovies from "../../services/getMovie.js";

const Movie = () => {
    const {id} = useParams()
    const {isLoading, error, data:movie} = getMovies(`&i=${id}`);
    if(isLoading){
        return <div className="loading"></div>
    }
    if(error.show){
        return <div className="page-error">
            <h1>{error.msg}</h1>
            <Link to="/" className="btn">back</Link>
        </div>
    }
    console.log("Movie is movie komponento: ", movie)
    const {Poster: poster, Title: title, Plot:plot, Year: year} = movie;
    return (
        <section className="single-movie">
            <img src={poster} alt={title}/>
            <p>{plot}</p>
            <h4>{year}</h4>
            <Link to="/" className="btn">back</Link>
        </section>
    )
}

export default Movie