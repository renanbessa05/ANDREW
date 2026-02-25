import React, { useEffect } from 'react';

export default function Toast({ message, type, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    // To play the animation properly, we give it a tiny delay to add the 'show' class.
    const [show, setShow] = React.useState(false);
    useEffect(() => {
        const t = setTimeout(() => setShow(true), 10);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className={`toast ${type} ${show ? 'show' : ''}`}>
            {type === 'success' ? (
                <i className="ph-fill ph-check-circle" style={{ color: 'var(--success)', fontSize: '1.2rem' }}></i>
            ) : (
                <i className="ph-fill ph-warning-circle" style={{ color: 'var(--danger)', fontSize: '1.2rem' }}></i>
            )}
            <span>{message}</span>
        </div>
    );
}
