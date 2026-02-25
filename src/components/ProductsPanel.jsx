import React, { useState } from 'react';

export default function ProductsPanel({ products, onAddProduct }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const handleAdd = () => {
        if (!name.trim()) return;
        const priceVal = parseFloat(price);
        if (isNaN(priceVal) || priceVal <= 0) return;

        onAddProduct({
            id: Date.now(),
            name: name.trim(),
            price: priceVal
        });

        setName('');
        setPrice('');
    };

    return (
        <section className="panel products-panel">
            <div className="panel-header">
                <h2><i className="ph ph-package"></i> Produtos</h2>
            </div>

            <div className="form-group">
                <label htmlFor="product-name">Nome do Produto</label>
                <input
                    type="text"
                    id="product-name"
                    placeholder="Ex: Teclado Mecânico"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            <div className="form-group">
                <label htmlFor="product-price">Preço (R$)</label>
                <input
                    type="number"
                    id="product-price"
                    step="0.01"
                    placeholder="0.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
            </div>
            <button className="btn btn-primary" onClick={handleAdd}>
                <i className="ph ph-plus"></i> Cadastrar Produto
            </button>

            <div className="list-container">
                <h3>Produtos Cadastrados</h3>
                <ul className="item-list">
                    {products.length === 0 ? (
                        <li className="list-item" style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>
                            Nenhum produto cadastrado.
                        </li>
                    ) : (
                        products.map(p => (
                            <li key={p.id} className="list-item fade-in">
                                <div className="item-info">
                                    <span className="item-title">{p.name}</span>
                                    <span className="item-meta">ID: {p.id}</span>
                                </div>
                                <span className="item-price">
                                    R$ {p.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </section>
    );
}
