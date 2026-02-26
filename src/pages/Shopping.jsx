import { useState, useEffect } from "react";

function Shopping() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Premium Shopping Hub</h1>
        <p className="lead text-muted">Powered by Google Cloud Integration API</p>
      </div>

      <div className="search-container mb-5">
        <div className="input-group">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search for premium products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-md-4 col-lg-3">
              <div className="card h-100 api-card">
                <div className="p-4 text-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="img-fluid"
                    style={{ height: "200px", objectFit: "contain" }}
                  />
                </div>
                <div className="card-body d-flex flex-col flex-column">
                  <h5 className="card-title text-truncate">{product.title}</h5>
                  <p className="card-text text-muted small" style={{ height: "3.2em", overflow: "hidden" }}>
                    {product.description}
                  </p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 font-bold">${product.price}</span>
                    <button className="btn btn-primary btn-sm rounded-pill px-3">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Shopping;
