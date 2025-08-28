import React, { useState } from "react";
import "./App.css";

function App() {
  const [wishlist, setWishlist] = useState([
    { id: 1, name: "Hollow Port", desc: "Awesome yellow t-shirt", price: 39.11, stock: "IN STOCK", action: "Add to Cart", image: "/photo/react1.JPG" },
    { id: 2, name: "Circular Sienna", desc: "Awesome pink t-shirt", price: 24.89, stock: "IN STOCK", action: "Add to Cart", image: "/photo/react2.JPG" },
    { id: 3, name: "Realm Bone", desc: "Awesome black t-shirt", price: 22.0, stock: "OUT OF STOCK", action: "Contact Us", image: "/photo/react3.JPG" },
  ]);

  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    desc: "",
    price: "",
    stock: "IN STOCK",
    image: ""
  });

  const removeItem = (id) => setWishlist(wishlist.filter((item) => item.id !== id));
  const clearAll = () => setWishlist([]);

  const addProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) return;

    setWishlist([
      ...wishlist,
      {
        id: Date.now(),
        ...newProduct,
        price: parseFloat(newProduct.price),
        action: newProduct.stock === "IN STOCK" ? "Add to Cart" : "Contact Us",
      },
    ]);

    setNewProduct({ name: "", desc: "", price: "", stock: "IN STOCK", image: "" });
    setShowModal(false);
  };

  return (
    <div className={darkMode ? "wishlist-container dark" : "wishlist-container"}>
      <div className="wishlist-header">
        <h2>Your Wishlist</h2>
        <p>There are {wishlist.length} products in this list</p>

        <div className="header-actions">
          <button className="add-btn-header" onClick={() => setShowModal(true)}>➕ Add New</button>
          <button className="remove-all-btn" onClick={clearAll}>Remove All</button>
          <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>

      <table className="wishlist-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Stock Status</th>
            <th>Action</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          {wishlist.map((item) => (
            <tr key={item.id}>
              <td className="product-cell">
                <img src={item.image} alt={item.name} className="product-img"/>
                <div className="product-info">
                  <strong>{item.name}</strong>
                  <p className="desc">{item.desc}</p>
                </div>
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                <span className={`stock-badge ${item.stock === "IN STOCK" ? "in-stock" : "out-stock"}`}>
                  {item.stock}
                </span>
              </td>
              <td>
                <button className={`action-btn ${item.stock === "IN STOCK" ? "add-btn" : "contact-btn"}`}>
                  {item.action}
                </button>
              </td>
              <td>
                <button className="delete-btn" onClick={() => removeItem(item.id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add New Product</h3>
            <form onSubmit={addProduct}>
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Description"
                value={newProduct.desc}
                onChange={(e) => setNewProduct({ ...newProduct, desc: e.target.value })}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Image Path (e.g., /photo/react1.JPG)"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                required
              />
              <select
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
              >
                <option value="IN STOCK">IN STOCK</option>
                <option value="OUT OF STOCK">OUT OF STOCK</option>
              </select>
              <div className="modal-actions">
                <button type="submit" className="add-btn">Add</button>
                <button type="button" className="contact-btn" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
