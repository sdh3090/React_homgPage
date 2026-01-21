import { Link } from "react-router-dom";
import { formatPrice } from "../utils/format";

export default function ProductCard ({ id, img, name, price }) {
    return (
        <Link to={`/product/${id}`} className="product">
            <img src={img} alt={name} />
            <p className="product-name">{name}</p>
            <p className="product-price">{formatPrice(price)}원</p>
        </Link>
    );
}