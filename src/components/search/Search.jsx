import {useGlobalContext} from "../../context.jsx";

const Search = () => {
    const {query, setQuery, error} = useGlobalContext();
    return(
        <form  className="search-form">
            <h2>Search movies</h2>
            <input
                type="text"
                className="form-input"
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
            />
            {error.show && <div className="error">{error.msg}</div>}
        </form>
    )
}

export default Search;