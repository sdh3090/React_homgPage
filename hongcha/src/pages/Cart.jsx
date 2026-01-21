import { useCart } from "../context/CartContext";

export default function Cart() {
    const { cartItems, removeFromCart, changeQty, cleanCart, totalPrice } = useCart();

    if(cartItems.length === 0){
        return (
            <section className="page">
                <h2>장바구니</h2>
                <p>장바구니가 비어있습니다.</p>
            </section>
        );
    }

    return (
        <section className="page">
            <h2>장바구니</h2>

            <div className="cart-List">
                {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                        <img src={item.img} alt={item.name} />

                        <div className="cart-info">
                            <p className="cart-name">{item.name}</p>
                            <p className="cart-price">{item.price.toLocaleString()}원</p>
                        </div>

                        <div className="cart-qty">
                            <button onClick={() => changeQty(item.id, item.qty -1)}>-</button>
                            <span>{item.qty}</span>
                            <button onClick={() => changeQty(item.id, item.qty +1)}>+</button>
                        </div>

                        <button className="cart-remove" onClick={() => removeFromCart(item.id)}>
                            삭제
                        </button>
                    </div>
                ))}
            </div>

            <div className="cart-summary">
                <p>총액 : <b>{totalPrice.toLocaleString()}원</b></p>
                <button onClick={cleanCart}>전체 비우기</button>
            </div>
        </section>
    );
}