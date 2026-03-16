import { useParams } from "react-router-dom"
import ProductGrid from "../components/ProductGrid";
import { useFilteredProducts } from "../hooks/useFilteredProducts";
import products from "../data/products";

export default function Category() {
    const { type } = useParams();

    const filteredProducts = useFilteredProducts(
        products,
        (p) => p.category === type,
        [type]
    );

    return (
        <section className="products">
            <h2>{type} 카테고리</h2>

            <ProductGrid products={filteredProducts} />
        </section>
    );

}

// Category.jsx
// URL 파라미터 읽기
// 상품 필터링
// 데이터 준비 담당