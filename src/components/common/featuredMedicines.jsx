// importing necessary libraries and components
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../../context/useCart";
import { medicines } from "../../data/medicines";

function FeaturedMedicines() {
  const { addToCart } = useCart();

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Featured Medicines
          </h2>

          <p className="text-gray-500 mt-2">
            Our most popular healthcare products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {medicines.map((medicine) => (
            <div
              key={medicine.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="h-52 bg-gray-100">
                <img
                  src={medicine.image}
                  alt={medicine.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
                <p className="text-sm text-green-600 mb-2">
                  {medicine.category}
                </p>

                <h3 className="font-bold text-gray-800 text-lg">
                  {medicine.name}
                </h3>

                <div className="flex items-center gap-1 mt-3">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-gray-600">
                    {medicine.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-xl font-bold text-green-600">
                    {medicine.price} EGP
                  </span>

                  <button
                    onClick={() => addToCart(medicine)}
                    className="bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedMedicines;
