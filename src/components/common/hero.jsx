import { ArrowRight, ShieldCheck, Truck } from "lucide-react";

function Hero() {
  return (
    <section className="bg-green-50">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Content */}
        <div>
          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Your Health, Our Priority
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Your Trusted Online
            <span className="text-green-600"> Pharmacy</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-7">
            Get your medicines delivered to your doorstep. Browse our wide range
            of healthcare products with confidence and convenience.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button className="bg-green-600 text-white px-7 py-3 rounded-full flex items-center gap-2 hover:bg-green-700 transition">
              Shop Now
              <ArrowRight size={18} />
            </button>

            <button className="border border-green-600 text-green-700 px-7 py-3 rounded-full hover:bg-green-100 transition">
              Learn More
            </button>
          </div>

          <div className="flex gap-8 mt-10">
            <div className="flex items-center gap-2">
              <Truck className="text-green-600" />
              <span className="text-sm text-gray-600">Fast Delivery</span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-600" />
              <span className="text-sm text-gray-600">Trusted Products</span>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d"
            alt="Healthcare"
            className="rounded-3xl shadow-xl w-full max-w-lg h-96 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
