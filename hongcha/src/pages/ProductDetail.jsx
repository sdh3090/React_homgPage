import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail( {onOpenCart} ) {
  const { id } = useParams();
  const { addToCart } = useCart();

  // URL의 id는 문자열 → 숫자로 변환
  const product = products.find((item) => item.id === Number(id));

  // 없는 상품 접근 시
  if (!product) {
    return <p>상품을 찾을 수 없습니다.</p>;
  }

  const handleAdd = () => {
    addToCart(product);
    onOpenCart?.(); // ✅ 담고 drawer 열기
  };

  return (
    <section className="product-detail">
      <img src={product.img} alt={product.name} />

      <div className="info">
        <h2>{product.name}</h2>
        <p className="price">{product.price.toLocaleString()}원</p>
        <p className="desc">상품 상세 설명이 여기에 들어갑니다.</p>

        <button onClick={handleAdd}>장바구니 담기</button>
      </div>
    </section>
  );
}