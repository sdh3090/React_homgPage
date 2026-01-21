import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Search() {
  const [params] = useSearchParams();
  const query = (params.get("q") || "").toLowerCase();

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query)
  );

  return (
    <div className="page">
      <h2>검색 결과: "{params.get("q") || ""}"</h2>

      {filtered.length === 0 ? (
        <p>검색 결과가 없습니다.</p>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;
