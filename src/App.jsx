import React, { useState } from 'react';
import Header from './components/Header';
import ProductsPanel from './components/ProductsPanel';
import OrderPanel from './components/OrderPanel';
import HistoryPanel from './components/HistoryPanel';
import Toast from './components/Toast';

export default function App() {
  const [products, setProducts] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [ordersHistory, setOrdersHistory] = useState([]);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const handleAddProduct = (product) => {
    setProducts(prev => [...prev, product]);
    addToast('Produto cadastrado com sucesso!');
  };

  const handleStartOrder = () => {
    setActiveOrder({
      id: Date.now(),
      items: []
    });
    addToast('Novo pedido iniciado!');
  };

  const handleAddItemToOrder = (product, quantity) => {
    setActiveOrder(prev => {
      // Check if product already exists in the order
      const existingItemIndex = prev.items.findIndex(item => item.id === product.id);
      let newItems = [...prev.items];

      if (existingItemIndex >= 0) {
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems.push({
          ...product,
          quantity
        });
      }

      return {
        ...prev,
        items: newItems
      };
    });
    addToast(`${quantity}x ${product.name} adicionado ao pedido.`);
  };

  const handleFinalizeOrder = (total) => {
    const newOrder = {
      ...activeOrder,
      total,
      date: new Date().toISOString(),
      itemsCount: activeOrder.items.reduce((acc, item) => acc + item.quantity, 0)
    };

    setOrdersHistory(prev => [...prev, newOrder]);
    setActiveOrder(null);
    addToast('Pedido finalizado com sucesso!', 'success');
  };

  return (
    <>
      <div className="app-container">
        <Header />

        <main className="dashboard-grid">
          <ProductsPanel
            products={products}
            onAddProduct={handleAddProduct}
          />
          <OrderPanel
            products={products}
            activeOrder={activeOrder}
            onStartOrder={handleStartOrder}
            onAddItem={handleAddItemToOrder}
            onFinalizeOrder={handleFinalizeOrder}
          />
          <HistoryPanel
            orders={ordersHistory}
          />
        </main>
      </div>

      <div className="toast-container">
        {toasts.map(t => (
          <Toast
            key={t.id}
            message={t.message}
            type={t.type}
            onClose={() => setToasts(prev => prev.filter(toast => toast.id !== t.id))}
          />
        ))}
      </div>
    </>
  );
}
