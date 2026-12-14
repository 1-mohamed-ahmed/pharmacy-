import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { medicines } from "../../data/medicines";
import { useCart } from "../../context/useCart";

function MedicineDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const medicine = medicines.find((item) => item.id === Number(id));

  if (!medicine) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Medicine Not Found</h2>
        <Link to="/medicines" className="text-blue-600 mt-4">
          Back to Medicines
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link
        to="/medicines"
        className="flex items-center gap-2 text-gray-600 mb-8"
      >
        <ArrowLeft size={20} />
        Back to Medicines
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-gray-100 rounded-2xl p-8">
          <img
            src={medicine.image}
            alt={medicine.name}
            className="w-full h-96 object-contain rounded-xl"
          />
        </div>

        <div>
          <p className="text-blue-600 font-medium mb-3">{medicine.category}</p>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {medicine.name}
          </h1>

          <div className="flex items-center gap-2 mb-6">
            <Star className="text-yellow-400 fill-yellow-400" size={20} />
            <span>{medicine.rating}</span>
          </div>

          <p className="text-3xl font-bold text-blue-600 mb-6">
            {medicine.price} EGP
          </p>

          <p className="text-gray-600 leading-7 mb-8">
            Product details and information will be displayed here.
          </p>

          <button
            onClick={() => addToCart(medicine)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl flex items-center gap-3"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default MedicineDetails;
