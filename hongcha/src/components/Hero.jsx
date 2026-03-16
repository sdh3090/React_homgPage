import { useState, useEffect } from "react";
import "./Hero.css";

function Hero() {
    const slides = [
        "/img/iPhone-case.png",
        "/img/prada-key-ring-back.png",
        "/img/prada-key-ring.png"
    ];

    const [current, setCurrent] = useState(0);

    // 4초마다 슬라이드 전환
    useEffect(() => {
        const interval = setInterval(() => {
        setCurrent(prev => (prev + 1) % slides.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [slides.length


        
    ]);

    return (
        <section className="hero">
            {slides.map((img, index) => (
                <div
                    key={index}
                    className={index === current ? "hero-slide active" : "hero-slide"}
                >
                    <img src={img} alt="" />
                </div>
            ))}

            <div className="hero-text">
                <h1>신규 상품 및 행사상품</h1>
                <div className="hero-buttons">
                    <button>여성 제품</button>
                    <button>남성 제품</button>
                </div>
            </div>
        </section>
    );
}

export default Hero;