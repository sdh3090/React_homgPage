import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header({ onOpenCart }) {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const search = (e) => {
        e.preventDefault();
        const q = keyword.trim();
        if (!q) return;
        navigate(`/search?q=${encodeURIComponent(q)}`);
    };

    const { cartItems } = useCart();
    const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

    return (
        <header className="header">
            <nav className="nav">
                <h1 className="logo">
                    <Link to="/">HongCha</Link>
                </h1>

                <ul className="menu">
                    <li><Link to="/category/man">Man</Link></li>
                    <li><Link to="/category/woman">Woman</Link></li>
                    <li><Link to="/category/bags">Bags</Link></li>
                    <li><Link to="/category/ring">Ring</Link></li>
                </ul>

                <div className="icons">
                    <form className="search-form" onSubmit={search}>
                        <input 
                            type="text" 
                            placeholder="검색어를 입력하세요" 
                            name="keyword" 
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                        <button type="submit">🔍</button>
                    </form>

                    {/* ✅ 기존 Link -> 버튼으로 변경 (drawer 열기) */}
                    <button
                        type="button"
                        className="cart-btn"
                        onClick={() => onOpenCart?.()}  // ✅ 있으면 열기
                        aria-label="장바구니 열기"
                    >
                        🛒 <span className="cart-count">{cartCount}</span>
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Header;