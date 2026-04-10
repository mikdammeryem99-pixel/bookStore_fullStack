import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartPage() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="container">
      <h1>Mon panier</h1>

      {cart.length === 0 ? (
        <p>Panier vide</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Livre</th>
              <th>Auteur</th>
              <th>Prix</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {cart.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.author}</td>
                <td>{item.price} €</td>
                <td>
                  <button
                    className="btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: 20, textAlign: "right" }}>
  <h3>
    Total: {cart.reduce((acc, item) => acc + item.price, 0)} €
  </h3>
</div>
    </div>
  );
}

export default CartPage;