import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
    if(products.length === 0) {
        return <p style={{ textAlign: "center" }}>상품이 없습니다.</p>;
    }

    return (
        <div className="product-grid">
            {products.map((item) => (
                <ProductCard key={item.id} {...item} />
            ))}
        </div>
    );
}

export default ProductGrid;

// ProductGrid.jsx
// 배열 받기
// 반복 렌더링
// 빈 배열 처리
// UI 담당
// “Category와 Search 페이지에서 상품 목록 렌더링 로직이 중복돼서
// ProductGrid라는 공통 컴포넌트로 분리했습니다.
// 페이지 컴포넌트는 데이터 필터링만 담당하고,
// UI 렌더링 책임은 ProductGrid가 가지도록 역할을 명확히 했습니다.”