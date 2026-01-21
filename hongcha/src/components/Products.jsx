import products from "../data/products";
import ProductCard from "./ProductCard";

function Products() {
    return(
        <section className="products">
            <h2>Welcome to Web Market</h2>

            <div className="product-grid">
                {products.map((item) => (
                    <ProductCard 
                        key={item.id}
                        id={item.id}
                        img={item.img}
                        name={item.name}
                        price={item.price}
                    />
                ))}
            </div>
        </section>
    );
}

export default Products;