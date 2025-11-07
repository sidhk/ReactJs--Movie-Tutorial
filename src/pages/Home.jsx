import MovieCard from "../components/MovieCard"
import { useState,useEffect } from "react"
import '../css/Home.css'
import { searchMovies, getPopularMovies } from "../services/api";
import Pagination from "../components/Pagination"
import { useLocation } from "react-router-dom";

function Home(){

    // const location = useLocation();
    
    // useEffect(() => {
    //     setSearchQuery("");
    // }, [location.pathname]);

    const [searchQuery, setSearchQuery] =  useState("");
    const [movies , setMovies] = useState([]);
    
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [isSearching, setIsSearching] = useState(false);

    useEffect(()=>{
        const loadPopularMovies = async() => {
            try{
                const data = await getPopularMovies(page) 
                setMovies(data.results)
                setTotalPages(data.total_pages);
            }catch(error){
                console.log(error)
                setError("Failed to load movies...")
            }
            finally{
                setLoading(false)
            }
        }
         loadPopularMovies()
    },[page]);



    
      const handleSearch = async (e) => { 
        e.preventDefault()
        if(!searchQuery.trim()) return 
        if(loading) return 
        
        setIsSearching(true)
        setLoading(true)

        try{
            const data = await searchMovies(searchQuery,page)
            setMovies(data.results)
            setTotalPages(data.total_pages)

        }catch(error){
                console.log(error)
                setError("Failed to search the movies...")

        }finally{
           setLoading(false)
        }
        //setSearchQuery("")

    }
    return <div className="home">
          <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="Search the movies.." className="search-input" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)}/>
            <button type="submit" className="search-button">Search </button>
          </form>

          { isSearching && <div className="search-text">Searching:<i>{searchQuery}</i></div> }

          { error && <div className="error-message">{error}</div> }
          { loading ? (<div className="loading">Loading... </div>)
          : ( <div className="movies-grid">
                { movies.map((movie) => 
                    <MovieCard movie={movie} key={movie.id}/> 
                )}
                </div>
                )}
               
                {!loading && (
                     <div className="pagination-wrapper">
                        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
                    </div>
                )}
            </div>
}
export default Home