import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useMemo } from "react";

function Search() {
  const [params] = useSearchParams();
  const raw = params.get("q") || "";

  // ✅ 공백/대소문자 정리 (아이폰 케이스 / iphone case / iPhone 모두 대응)
  const query = raw.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!query) return [];
    return products.filter((p) => {
      const name = (p.name || "").toLowerCase();
      const category = (p.category || "").toLowerCase();
      return name.includes(query) || category.includes(query); // ✅ category도 검색
    });
  }, [query]);

  return (
    <section className="products">
      {!query ? (
        <p>검색어를 입력하세요.</p>
      ) : (
        <>
          <h2>검색 결과: "{raw}" ({filtered.length})</h2>

          <div className="product-grid">
            {filtered.length === 0 ? (
              <p>검색 결과가 없습니다.</p>
            ) : (
              filtered.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Search;
