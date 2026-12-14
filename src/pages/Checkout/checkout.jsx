import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";

function Checkout() {
  const { cartItems, totalPrice } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    governorate: "",
    city: "",
    area: "",
    street: "",
    buildingNumber: "",
    floor: "",
    apartment: "",
    deliveryDate: "",
    deliveryTime: "",
    paymentMethod: "cash",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Please enter your full name";
    }

    if (!/^01[0125][0-9]{8}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid Egyptian phone number";
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const requiredFields = [
      "governorate",
      "city",
      "area",
      "street",
      "buildingNumber",
      "floor",
      "apartment",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field].trim()) {
        newErrors[field] = "This field is required";
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setSubmitted(true);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart Is Empty</h2>

        <Link
          to="/medicines"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Browse Medicines
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          Checkout Information Validated!
        </h2>

        <p className="text-gray-600 text-center">
          This is a demo checkout. No real order has been created.
        </p>

        <p className="text-gray-600">
          Payment Method:{" "}
          {formData.paymentMethod === "cash"
            ? "Cash on Delivery"
            : "Online Payment"}
        </p>

        <Link
          to="/medicines"
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-10">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Customer Information */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm"
        >
          {/* Personal Information */}
          <h3 className="text-lg font-bold mb-4 text-blue-700">
            Personal Information
          </h3>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            <div>
              <label className="block mb-2 font-medium">Full Name *</label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                maxLength={100}
                autoComplete="name"
                required
                className="w-full border rounded-xl p-3"
              />

              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-medium">Phone Number *</label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                maxLength={11}
                autoComplete="tel"
                required
                className="w-full border rounded-xl p-3"
              />

              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">Email Address</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                autoComplete="email"
                className="w-full border rounded-xl p-3"
              />

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Delivery Address */}
          <h3 className="text-lg font-bold mb-4 text-blue-700">
            Delivery Address
          </h3>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {[
              ["governorate", "Governorate"],
              ["city", "City"],
              ["area", "Area / District"],
              ["street", "Street Name"],
              ["buildingNumber", "Building Number"],
              ["floor", "Floor"],
              ["apartment", "Apartment Number"],
            ].map(([name, label]) => (
              <div key={name}>
                <label className="block mb-2 font-medium">{label} *</label>

                <input
                  type="text"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  maxLength={150}
                  required
                  autoComplete="off"
                  className="w-full border rounded-xl p-3"
                />

                {errors[name] && (
                  <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
                )}
              </div>
            ))}
          </div>

          {/* Delivery Preferences */}
          <h3 className="text-lg font-bold mb-4 text-blue-700">
            Delivery Preferences
          </h3>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            <div>
              <label className="block mb-2 font-medium">
                Preferred Delivery Date
              </label>

              <input
                type="date"
                name="deliveryDate"
                value={formData.deliveryDate}
                onChange={handleChange}
                min={new Date().toLocaleDateString("en-CA")}
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Preferred Delivery Time
              </label>

              <select
                name="deliveryTime"
                value={formData.deliveryTime}
                onChange={handleChange}
                className="w-full border rounded-xl p-3"
              >
                <option value="">Select Time</option>
                <option value="morning">Morning (9 AM - 12 PM)</option>
                <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                <option value="evening">Evening (5 PM - 10 PM)</option>
              </select>
            </div>
          </div>

          {/* Payment Method */}
          <h3 className="text-lg font-bold mb-4 text-blue-700">
            Payment Method
          </h3>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <label
              className={`border rounded-xl p-5 cursor-pointer transition ${
                formData.paymentMethod === "cash"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={formData.paymentMethod === "cash"}
                onChange={handleChange}
                className="mr-2"
              />

              <span className="font-semibold">Cash on Delivery</span>

              <p className="text-sm text-gray-500 mt-2">
                Pay when your order arrives.
              </p>
            </label>

            <label
              className={`border rounded-xl p-5 cursor-pointer transition ${
                formData.paymentMethod === "online"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="online"
                checked={formData.paymentMethod === "online"}
                onChange={handleChange}
                className="mr-2"
              />

              <span className="font-semibold">Online Payment</span>

              <p className="text-sm text-gray-500 mt-2">Pay securely online.</p>
            </label>
          </div>

          {/* Additional Notes */}
          <h3 className="text-lg font-bold mb-4 text-blue-700">
            Additional Notes
          </h3>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            maxLength={500}
            rows="4"
            placeholder="Any special delivery instructions..."
            className="w-full border rounded-xl p-3 mb-6"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Confirm Information
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-gray-50 p-8 rounded-2xl h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 text-sm">
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span className="font-semibold">
                  {item.price * item.quantity} EGP
                </span>
              </div>
            ))}
          </div>

          <div className="border-t mt-6 pt-6 flex justify-between font-bold text-lg">
            <span>Total</span>

            <span className="text-blue-600">{totalPrice} EGP</span>
          </div>

          <p className="text-gray-500 text-sm mt-4">
            Delivery fees and final prices will be calculated by the server when
            the backend is implemented.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
