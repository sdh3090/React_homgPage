import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

export default function CartDrawer({ open, onClose}) {
    const { cartItems, removeFromCart, totalPrice } = useCart();

    // ESC 키로 drawer 닫기
    useEffect(() => {
        const onKeyDown = (e) => {
            if(e.key === "Escape") onClose();
        };

        if (open) window.addEventListener("keydown", onKeyDown);

        return () => window.removeEventListener("keydown", onKeyDown);
    },[open, onClose]);

    return (
        <>
            {/* {배경 어둡게(오버레이)} */}
            <div className={`drawer-overlay ${open ? "open" : ""}`} 
            onClick={onClose}
            />

            {/* 오른쪽 패널 */}
            <aside className={`drawer ${open ? "open" : ""}`}>
                <div className="drawer-header">
                    <h3>선택 상품 ({cartItems.length})</h3>
                    <button className="drawer-close" onClick={onClose}>x</button>
                </div>

                <div className="drawer-body">
                    {cartItems.length === 0 ? (
                        <p className="drawer-empty">장바구니가 비어있습니다.</p>
                    ) : (
                        cartItems.map((item) => (
                            <div className="drawer-item" key={item.id}>
                                <img src={item.img} alt={item.name} />
                                <div className="drawer-item-info">
                                    <p className="drawer-item-name">{item.name}</p>
                                    <p className="drawer-item-price">{item.price.toLocaleString()}원</p>
                                    <p className="drawer-item-qty">수량 : {item.qty}</p>

                                    <button className="drawer-remove" onClick={() => removeFromCart(item.id)}>
                                        제거
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="drawer-footer">
                    <div className="drawer-total">
                        <span>소계</span>
                        <b>{totalPrice.toLocaleString()}원</b>
                    </div>

                    <div className="drawer-actions">
                        <Link to="/cart" className="drawer-btn light" onClick={onClose} >
                            장바구니 이동
                        </Link>
                        <button className="drawer-btn dark" onClick={() => alert("체크아웃은 다음 단계!")}>
                            체크아웃 진행
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}