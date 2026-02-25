import React, { useState } from 'react';

export default function OrderPanel({
    products,
    activeOrder,
    onStartOrder,
    onAddItem,
    onFinalizeOrder
}) {
    const [selectedProductId, setSelectedProductId] = useState('');
    const [quantity, setQuantity] = useState(1);

    const handleAddItem = () => {
        if (!selectedProductId || quantity < 1) return;
        const product = products.find(p => p.id === parseInt(selectedProductId));
        if (!product) return;

        onAddItem(product, parseInt(quantity));
        setSelectedProductId('');
        setQuantity(1);
    };

    const calculateTotal = () => {
        if (!activeOrder) return 0;
        return activeOrder.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    };

    return (
        <section className="panel order-panel">
            <div className="panel-header">
                <h2><i className="ph ph-shopping-cart"></i> Pedido Atual</h2>
                <span className={`badge ${activeOrder ? 'status-aberto' : ''}`}>
                    {activeOrder ? 'Aberto' : 'Nenhum'}
                </span>
            </div>

            {!activeOrder ? (
                <div className="empty-state fade-in">
                    <i className="ph ph-receipt"></i>
                    <p>Nenhum pedido em andamento.</p>
                    <button className="btn btn-primary" onClick={onStartOrder}>
                        Iniciar Novo Pedido
                    </button>
                </div>
            ) : (
                <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div className="add-to-order-section">
                        <div className="form-group">
                            <label htmlFor="order-product-select">Selecionar Produto</label>
                            <select
                                id="order-product-select"
                                value={selectedProductId}
                                onChange={(e) => setSelectedProductId(e.target.value)}
                            >
                                <option value="">Escolha um produto...</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id}>
                                        {p.name} - R$ {p.price.toFixed(2)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group row-group">
                            <div className="input-wrap">
                                <label htmlFor="order-quantity">Quantidade</label>
                                <input
                                    type="number"
                                    id="order-quantity"
                                    value={quantity}
                                    min="1"
                                    onChange={(e) => setQuantity(e.target.value)}
                                />
                            </div>
                            <button className="btn btn-secondary" onClick={handleAddItem}>
                                <i className="ph ph-plus"></i> Adicionar
                            </button>
                        </div>
                    </div>

                    <div className="order-items-container list-container">
                        <h3>Itens do Pedido</h3>
                        <ul className="item-list">
                            {activeOrder.items.length === 0 ? (
                                <li className="list-item" style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>
                                    Adicione produtos ao pedido.
                                </li>
                            ) : (
                                activeOrder.items.map((item, idx) => (
                                    <li key={idx} className="list-item fade-in">
                                        <div className="item-info">
                                            <span className="item-title">{item.name} x{item.quantity}</span>
                                            <span className="item-meta">Subtotal: R$ {(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>

                    <div className="order-summary">
                        <div className="summary-row total">
                            <span>Total Estimado</span>
                            <span>
                                R$ {calculateTotal().toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </div>
                        <button
                            className="btn btn-success"
                            onClick={() => onFinalizeOrder(calculateTotal())}
                            disabled={activeOrder.items.length === 0}
                        >
                            <i className="ph ph-check-circle"></i> Finalizar Pedido
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
