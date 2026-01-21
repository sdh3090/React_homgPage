import { useParams } from "react-router-dom"
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Category() {
    const { type } = useParams();

    const filtered = products.filter((p) => p.category === type);

    return (
        <section className="products">
            <h2>{type} 카테고리</h2>

            <div className="product-grid">
                {filtered.length === 0 ? (
                    <p>등록된 상품이 없습니다.</p>
                ) : (
                    filtered.map((item) => (
                        <ProductCard 
                            key={item.id}
                            id={item.id}
                            img={item.img}
                            name={item.name}
                            price={item.price}
                        />
                    ))
                )}
            </div>
        </section>
    );

}