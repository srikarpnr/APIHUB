import { useState, useEffect } from "react";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("Avengers");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const getMovies = (query, pageNum = 1, append = false) => {
    setLoading(true);
    fetch(`https://www.omdbapi.com/?s=${query}&page=${pageNum}&apikey=9c7bbd6d`)
      .then(res => res.json())
      .then(data => {
        if (data.Search) {
          if (append) {
            setMovies(prev => [...prev, ...data.Search]);
          } else {
            setMovies(data.Search);
          }
          setTotalResults(parseInt(data.totalResults) || 0);
        } else if (!append) {
          setMovies([]);
          setTotalResults(0);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching movies:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    getMovies("Avengers");
  }, []);

  const handleSearch = () => {
    setPage(1);
    getMovies(search, 1, false);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    getMovies(search, nextPage, true);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Movie Explorer</h1>
        <p className="lead text-muted">Discover your next favorite movie from our database</p>
      </div>

      <div className="search-container mb-5">
        <div className="input-group shadow rounded-pill overflow-hidden">
          <input
            type="text"
            className="form-control border-0 px-4 py-3"
            placeholder="Search Movie (e.g. Marvel, Batman...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button
            onClick={handleSearch}
            className="btn btn-primary px-4 fw-bold"
          >
            Search
          </button>
        </div>
      </div>

      <div className="row g-4">
        {movies.length > 0 ? (
          movies.map((item, index) => (
            <div key={`${item.imdbID}-${index}`} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 api-card shadow-sm border-0">
                <div className="position-relative overflow-hidden" style={{ height: "400px" }}>
                  <img
                    src={item.Poster !== "N/A" ? item.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
                    alt={item.Title}
                    className="card-img-top w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="position-absolute top-0 end-0 m-2">
                    <span className="badge bg-primary rounded-pill shadow">{item.Year}</span>
                  </div>
                </div>
                <div className="card-body bg-white text-center">
                  <h5 className="card-title text-dark fw-bold mb-0 text-truncate">{item.Title}</h5>
                  <p className="card-text text-muted small mt-2">{item.Type.toUpperCase()}</p>
                  <button
                    className="btn btn-outline-primary btn-sm rounded-pill mt-2"
                    onClick={() => window.open(`https://www.imdb.com/title/${item.imdbID}`, '_blank')}
                  >
                    View on IMDB
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : !loading && (
          <div className="text-center w-100 py-5">
            <h3 className="text-muted">No movies found. Try another search!</h3>
          </div>
        )}
      </div>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {!loading && movies.length > 0 && movies.length < totalResults && (
        <div className="text-center mt-5">
          <button
            className="btn btn-primary btn-lg rounded-pill px-5 shadow"
            onClick={handleLoadMore}
          >
            Load More Movies
          </button>
        </div>
      )}
    </div>
  );
}

export default Movies;
