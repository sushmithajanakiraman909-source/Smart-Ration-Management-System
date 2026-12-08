
import { useEffect, useState } from 'react';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [stockValues, setStockValues] = useState({});

  const [newProduct, setNewProduct] = useState({
    product_name: '',
    quantity: '',
    unit: 'kg',
    price: ''
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch('http://localhost:5000/api/products');
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error('Unable to load products');
      }

      setProducts(result.data);

      const stockData = {};
      result.data.forEach((product) => {
        stockData[product.id] = product.quantity;
      });

      setStockValues(stockData);
      setError('');
    } catch (err) {
      setError('Unable to connect to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newProduct)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to add product');
      }

      setMessage('Product added successfully!');

      setNewProduct({
        product_name: '',
        quantity: '',
        unit: 'kg',
        price: ''
      });

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateStock = async (productId) => {
    setMessage('');
    setError('');

    const quantity = Number(stockValues[productId]);

    if (!Number.isInteger(quantity) || quantity < 0) {
      setError('Please enter a valid stock quantity.');
      return;
    }

    try {
      setUpdatingId(productId);

      const response = await fetch(
        `http://localhost:5000/api/products/${productId}/stock`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ quantity })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to update stock');
      }

      setMessage('Stock updated successfully!');
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const totalProducts = products.length;

  const lowStock = products.filter(
    (p) => Number(p.quantity) > 0 && Number(p.quantity) <= 100
  ).length;

  const outOfStock = products.filter(
    (p) => Number(p.quantity) === 0
  ).length;

  return (
    <div style={{
      padding: '30px',
      fontFamily: 'Arial, sans-serif',
      background: '#f5f8f5',
      minHeight: '100vh'
    }}>

      <h1 style={{ color: '#176b3a' }}>
        Smart Ration Admin Dashboard
      </h1>

      <p>Manage ration shop products and stock.</p>

      <hr />

      <h2>Dashboard Overview</h2>

      <div style={{
        display: 'flex',
        gap: '25px',
        flexWrap: 'wrap',
        marginBottom: '30px'
      }}>
        <div style={cardStyle}>
          <h2>{totalProducts}</h2>
          <p>Total Products</p>
        </div>

        <div style={cardStyle}>
          <h2>{lowStock}</h2>
          <p>Low Stock Products</p>
        </div>

        <div style={cardStyle}>
          <h2>{outOfStock}</h2>
          <p>Out of Stock Products</p>
        </div>
      </div>

      <hr />

      <h2>Add New Product</h2>

      <form onSubmit={handleAddProduct} style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        background: 'white',
        padding: '20px',
        borderRadius: '10px'
      }}>
        <input
          type="text"
          placeholder="Product Name"
          value={newProduct.product_name}
          required
          onChange={(e) => setNewProduct({
            ...newProduct,
            product_name: e.target.value
          })}
        />

        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
          value={newProduct.price}
          required
          onChange={(e) => setNewProduct({
            ...newProduct,
            price: e.target.value
          })}
        />

        <input
          type="number"
          min="0"
          step="1"
          placeholder="Quantity"
          value={newProduct.quantity}
          required
          onChange={(e) => setNewProduct({
            ...newProduct,
            quantity: e.target.value
          })}
        />

        <select
          value={newProduct.unit}
          onChange={(e) => setNewProduct({
            ...newProduct,
            unit: e.target.value
          })}
        >
          <option value="kg">kg</option>
          <option value="litre">litre</option>
          <option value="packet">packet</option>
        </select>

        <button type="submit" style={buttonStyle}>
          Add Product
        </button>
      </form>

      {message && (
        <p style={{ color: 'green' }}>{message}</p>
      )}

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      <h2>Product Stock Details</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            background: 'white'
          }}>
            <thead>
              <tr style={{ background: '#e4f1e7' }}>
                <th style={cellStyle}>Product</th>
                <th style={cellStyle}>Current Stock</th>
                <th style={cellStyle}>Price</th>
                <th style={cellStyle}>Shop</th>
                <th style={cellStyle}>Status</th>
                <th style={cellStyle}>Update Stock</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => {
                const quantity = Number(product.quantity || 0);

                return (
                  <tr key={product.id}>
                    <td style={cellStyle}>
                      {product.product_name}
                    </td>

                    <td style={cellStyle}>
                      {quantity} {product.unit}
                    </td>

                    <td style={cellStyle}>
                      ₹{Number(product.price).toFixed(2)}
                    </td>

                    <td style={cellStyle}>
                      {product.shop_name || 'Not assigned'}
                    </td>

                    <td style={cellStyle}>
                      {quantity === 0
                        ? 'Out of Stock'
                        : quantity <= 100
                        ? 'Low Stock'
                        : 'Available'}
                    </td>

                    <td style={cellStyle}>
                      <div style={{
                        display: 'flex',
                        gap: '8px',
                        flexWrap: 'wrap'
                      }}>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={stockValues[product.id] ?? ''}
                          style={{ width: '90px', padding: '7px' }}
                          onChange={(e) => setStockValues({
                            ...stockValues,
                            [product.id]: e.target.value
                          })}
                        />

                        <button
                          type="button"
                          style={buttonStyle}
                          disabled={updatingId === product.id}
                          onClick={() => handleUpdateStock(product.id)}
                        >
                          {updatingId === product.id
                            ? 'Updating...'
                            : 'Update'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p style={{ color: '#777', marginTop: '25px' }}>
        Demo data only. Not official government ration records.
      </p>
    </div>
  );
}

const cardStyle = {
  background: 'white',
  padding: '20px 30px',
  borderRadius: '10px',
  minWidth: '150px'
};

const buttonStyle = {
  background: '#176b3a',
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '6px',
  cursor: 'pointer'
};

const cellStyle = {
  padding: '14px',
  border: '1px solid #ddd',
  textAlign: 'left'
};

export default AdminDashboard;
