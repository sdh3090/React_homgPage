import { Link } from "react-router-dom";

export default function ProductCard ({ id, img, name, price }) {
    return (
        <Link to={`/product/${id}`} className="product">
            <img src={img} alt={name} />
            <p className="product-name">{name}</p>
            <p className="product-price">{price.toLocaleString()}원</p>
        </Link>
    );
}