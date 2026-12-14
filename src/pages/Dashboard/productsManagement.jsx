import { useState, useEffect } from "react";
import { Plus, Trash2, Search, Pencil, X } from "lucide-react";
import { medicines as initialMedicines } from "../../data/medicines";

function ProductsManagement() {
  const [products, setProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem("adminProducts");

      if (!savedProducts) return initialMedicines;

      const parsedProducts = JSON.parse(savedProducts);

      return Array.isArray(parsedProducts) ? parsedProducts : initialMedicines;
    } catch {
      return initialMedicines;
    }
  });

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Vitamins",
    price: "",
    rating: "5",
    image: "",
    stock: "",
  });

  const [error, setError] = useState("");

  // Save products in localStorage
  useEffect(() => {
    localStorage.setItem("adminProducts", JSON.stringify(products));
  }, [products]);

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      category: "Vitamins",
      price: "",
      rating: "5",
      image: "",
      stock: "",
    });

    setEditingId(null);
    setError("");
  };

  // Validate product data
  const validateProduct = () => {
    const name = formData.name.trim();
    const image = formData.image.trim();
    const price = Number(formData.price);
    const rating = Number(formData.rating);
    const stock = Number(formData.stock);

    if (!name || !image) {
      setError("Please fill in all required fields.");
      return null;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Price must be greater than zero.");
      return null;
    }

    if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
      setError("Rating must be between 0 and 5.");
      return null;
    }
    if (formData.stock === "" || !Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a valid non-negative number.");
      return null;
    }

    return {
      name,
      category: formData.category,
      price,
      rating,
      image,
      stock,
    };
  };

  // Add or update product
  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = validateProduct();

    if (!productData) return;

    if (editingId !== null) {
      // Update existing product
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingId ? { ...product, ...productData } : product,
        ),
      );
    } else {
      // Add new product
      const newProduct = {
        id: Date.now(),
        ...productData,
      };

      setProducts((prev) => [...prev, newProduct]);
    }

    resetForm();
  };

  // Edit product
  const editProduct = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      rating: String(product.rating),
      image: product.image,
      stock: String(product.stock ?? 0),
    });

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete product
  const deleteProduct = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    setProducts((prev) => prev.filter((product) => product.id !== id));

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Products Management
        </h1>

        <p className="text-gray-500 mt-2">Add and manage pharmacy products.</p>

        {/* Add / Edit Product Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm p-6 mt-8"
        >
          <h2 className="text-xl font-bold mb-6">
            {editingId !== null ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Product Name"
              maxLength={100}
              required
              className="border rounded-lg p-3 outline-none focus:border-green-600"
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border rounded-lg p-3 outline-none focus:border-green-600"
            >
              <option value="Vitamins">Vitamins</option>
              <option value="Supplements">Supplements</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Personal Care">Personal Care</option>
            </select>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Price (EGP)"
              min="0.01"
              step="0.01"
              required
              className="border rounded-lg p-3 outline-none focus:border-green-600"
            />

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Stock Quantity"
              min="0"
              step="1"
              required
              className="border rounded-lg p-3 outline-none focus:border-green-600"
            />

            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="Rating"
              min="0"
              max="5"
              step="0.1"
              required
              className="border rounded-lg p-3 outline-none focus:border-green-600"
            />

            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Image URL"
              maxLength={2048}
              required
              className="border rounded-lg p-3 outline-none focus:border-green-600 md:col-span-2"
            />
          </div>

          {error && <p className="text-red-500 mt-4">{error}</p>}

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              type="submit"
              className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition"
            >
              {editingId !== null ? (
                <>
                  <Pencil size={20} />
                  Save Changes
                </>
              ) : (
                <>
                  <Plus size={20} />
                  Add Product
                </>
              )}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center gap-2 bg-gray-200 text-gray-700 px-5 py-3 rounded-lg hover:bg-gray-300 transition"
              >
                <X size={20} />
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Products List */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <h2 className="text-xl font-bold">All Products</h2>

            <div className="flex items-center border rounded-lg px-3 py-2">
              <Search size={18} className="text-gray-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="outline-none ml-2"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-4">Product</th>
                  <th className="py-4">Category</th>
                  <th className="py-4">Price</th>
                  <th className="py-4">Rating</th>
                  <th className="py-4">Action</th>
                  <th className="py-4">Stock</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b last:border-0">
                    <td className="py-4 font-medium">{product.name}</td>

                    <td className="py-4">{product.category}</td>

                    <td className="py-4">{product.price} EGP</td>

                    <td className="py-4">{product.rating}</td>

                    <td className="py-4">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => editProduct(product)}
                          aria-label={`Edit ${product.name}`}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <Pencil size={19} />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    </td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          (product.stock ?? 0) === 0
                            ? "bg-red-100 text-red-700"
                            : product.stock <= 5
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {product.stock ?? 0}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredProducts.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                No products found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductsManagement;
