import React from 'react';

export default function HistoryPanel({ orders }) {
    return (
        <section className="panel history-panel">
            <div className="panel-header">
                <h2><i className="ph ph-list-dashes"></i> Histórico de Pedidos</h2>
            </div>
            <div className="list-container">
                <ul className="item-list">
                    {orders.length === 0 ? (
                        <li className="list-item" style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>
                            Nenhum pedido finalizado.
                        </li>
                    ) : (
                        orders.slice().reverse().map(order => (
                            <li key={order.id} className="list-item fade-in">
                                <div className="item-info">
                                    <span className="item-title">Pedido #{order.id}</span>
                                    <span className="item-meta">
                                        {order.itemsCount} itens • {new Date(order.date).toLocaleString()}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                                    <span className="badge status-finalizado">Finalizado</span>
                                    <span className="item-price">
                                        R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </section>
    );
}
