import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { useFilteredProducts } from "../hooks/useFilteredProducts";
import products from "../data/products";


function Search() {
  const [params] = useSearchParams();
  const raw = params.get("q") || "";

  // ✅ 공백/대소문자 정리 (아이폰 케이스 / iphone case / iPhone 모두 대응)
  const query = raw.trim().toLowerCase();

  const filteredProducts = useFilteredProducts(
    products,
    (p) => {
      if (!query) return false;

        const name = (p.name || "").toLowerCase();
        const category = (p.category || "").toLowerCase();
        
        return name.includes(query) || category.includes(query); // ✅ category도 검색
    }, [query]
  );

  return (
    <section className="products">
      {!query ? (
        <p>검색어를 입력하세요.</p>
      ) : (
        <>
          <h2>검색 결과: "{raw}" ({filteredProducts.length})</h2>

          <ProductGrid products={filteredProducts} />
        </>
      )}
    </section>
  );
}

export default Search;
