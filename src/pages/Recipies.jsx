import { useState, useEffect } from "react";

function Recipies() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("Chicken");
  const [loading, setLoading] = useState(false);

  const getRecipes = async (query) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getRecipes("Chicken");
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-success">Cooking Master</h1>
        <p className="lead text-muted">Discover delicious recipes for every occasion</p>
      </div>

      <div className="search-container mb-5">
        <div className="input-group">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search for ingredients or dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && getRecipes(search)}
          />
          <button
            onClick={() => getRecipes(search)}
            className="btn btn-success px-4 ms-2 rounded-pill shadow-sm"
          >
            Find Recipes
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-grow text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {recipes.length > 0 ? (
            recipes.map((item) => (
              <div key={item.idMeal} className="col-md-6 col-lg-4">
                <div className="card h-100 api-card shadow-sm border-0">
                  <div className="position-relative overflow-hidden" style={{ height: "250px" }}>
                    <img
                      src={item.strMealThumb}
                      alt={item.strMeal}
                      className="card-img-top w-100 h-100"
                      style={{ objectFit: "cover" }}
                    />
                    <div className="position-absolute bottom-0 start-0 p-3 bg-dark bg-opacity-50 text-white w-100">
                      <span className="badge bg-success rounded-pill">{item.strCategory}</span>
                    </div>
                  </div>
                  <div className="card-body bg-white">
                    <h5 className="card-title fw-bold text-dark">{item.strMeal}</h5>
                    <p className="text-muted small mb-3">Origin: {item.strArea}</p>

                    <div className="d-flex flex-wrap gap-1 mb-4">
                      <span className="badge bg-light text-success border border-success small" style={{ fontSize: "0.7rem" }}>{item.strTags ? item.strTags.split(',')[0] : 'Delicious'}</span>
                    </div>

                    <button
                      className="btn btn-outline-success w-100 rounded-pill fw-bold"
                      onClick={() => window.open(`https://www.google.com/search?q=${item.strMeal}+recipe`, '_blank')}
                    >
                      View Full Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center w-100 py-5">
              <h3 className="text-muted">No recipes found. Try searching for something else!</h3>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Recipies;
