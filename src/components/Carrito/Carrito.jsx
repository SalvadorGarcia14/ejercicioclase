import { useState } from "react";
import Button from "react-bootstrap/Button";
import "./Carrito.css";

function Carrito({
  abierto,
  onCerrar,
  items,
  setItems,
  metodoPago,
  setMetodoPago,
}) {
  const [confirmado, setConfirmado] = useState(false);

  const total = items.reduce(
    (acc, item) => acc + item.price * item.cantidad,
    0
  );

  const descuento =
    metodoPago === "transferencia" ? total * 0.2 : 0;

  const totalFinal = total - descuento;

  const cambiarCantidad = (id, delta) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, cantidad: i.cantidad + delta }
            : i
        )
        .filter((i) => i.cantidad > 0)
    );
  };

  const confirmarCompra = () => {
    if (items.length === 0) return;
    setConfirmado(true);
  };

  const volver = () => {
    setConfirmado(false);
    setItems([]);
    setMetodoPago("tarjeta");
  };

  return (
    <aside className={`carrito ${abierto ? "activo" : ""}`}>
      <div className="carrito-header">
        <h3>📜 Carrito Arcano</h3>
        <button onClick={onCerrar}>✕</button>
      </div>

      <div className="carrito-body">
        {!confirmado ? (
          <>
            {items.length === 0 && (
              <p className="carrito-vacio">
                El grimorio está vacío
              </p>
            )}

            {items.map((item) => (
              <div key={item.id} className="carrito-item">
                <div>
                  <strong>{item.title}</strong>
                  <p>${item.price.toFixed(2)}</p>
                </div>

                <div className="cantidad-controls">
                  <button onClick={() => cambiarCantidad(item.id, -1)}>
                    −
                  </button>
                  <span>{item.cantidad}</span>
                  <button onClick={() => cambiarCantidad(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className="resumen-compra">
            <h4>✨ Gracias por tu compra ✨</h4>

            <ul>
              {items.map((i) => (
                <li key={i.id}>
                  📖 {i.title} × {i.cantidad}
                </li>
              ))}
            </ul>

            <h3>Total: ${totalFinal.toFixed(2)}</h3>

            <Button onClick={volver} variant="outline-light">
              Volver
            </Button>
          </div>
        )}
      </div>

      {!confirmado && (
        <div className="carrito-footer">
          <label>
            <input
              type="radio"
              checked={metodoPago === "tarjeta"}
              onChange={() => setMetodoPago("tarjeta")}
            />
            Tarjeta
          </label>

          <label>
            <input
              type="radio"
              checked={metodoPago === "transferencia"}
              onChange={() => setMetodoPago("transferencia")}
            />
            Transferencia (-20%)
          </label>

          <hr />

          <p>Total: ${total.toFixed(2)}</p>
          {descuento > 0 && (
            <p className="descuento">
              Descuento: -${descuento.toFixed(2)}
            </p>
          )}

          <h4>Total final: ${totalFinal.toFixed(2)}</h4>

          <Button
            className="w-100 mt-2"
            variant="success"
            onClick={confirmarCompra}
          >
            Confirmar compra
          </Button>
        </div>
      )}
    </aside>
  );
}

export default Carrito;
