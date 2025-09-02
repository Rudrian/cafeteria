import "./Cards.css";
import { cafeteria } from "./data/Produtos";

export default function Cards() {
    return (
        <section className="cards-section">
            <h1 className="cards-title">Cafeteria</h1>
            <main className="cards-container">
                {cafeteria.map((product, index) => (
                    <div key={index} className="card">
                        <div className="card-image-wrapper">
                            <img 
                                className="card-image" 
                                src={product.image} 
                                alt={product.title} 
                            />
                        </div>
                        <div className="card-content">
                            <h3 className="card-title">{product.title}</h3>
                            <p className="card-description">{product.description}</p>
                        </div>
                        <button className="card-button">
                            Comprar: {product.price}
                        </button>
                    </div>
                ))}
            </main>
        </section>
    );
}
