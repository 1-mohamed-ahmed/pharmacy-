import { Link } from "react-router-dom";
import { Pill, ShieldCheck, HeartPulse, Truck } from "lucide-react";

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-green-600 text-white py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">About CarePlus Pharmacy</h1>

        <p className="max-w-2xl mx-auto text-green-50 text-lg">
          Your trusted online pharmacy for convenient and reliable healthcare
          shopping.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              CarePlus Pharmacy is an online pharmacy management system designed
              to make medicine shopping easier and more convenient.
            </p>

            <p className="text-gray-600 leading-8">
              Our platform provides a simple shopping experience where customers
              can explore products, manage their carts, and submit their orders.
            </p>

            <Link
              to="/medicines"
              className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Explore Medicines
            </Link>
          </div>

          <div className="bg-green-100 rounded-2xl p-12 flex justify-center">
            <Pill size={120} className="text-green-600" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose CarePlus?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <Feature
              icon={<HeartPulse size={32} />}
              title="Healthcare Focus"
              description="A platform designed around healthcare shopping needs."
            />

            <Feature
              icon={<ShieldCheck size={32} />}
              title="Customer Experience"
              description="A simple and organized shopping experience."
            />

            <Feature
              icon={<Truck size={32} />}
              title="Delivery"
              description="Convenient delivery information during checkout."
            />

            <Feature
              icon={<Pill size={32} />}
              title="Medicine Catalog"
              description="Browse products and explore their details."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="text-center p-6 rounded-xl bg-gray-50">
      <div className="text-green-600 flex justify-center mb-4">{icon}</div>

      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>

      <p className="text-gray-600 text-sm leading-6">{description}</p>
    </div>
  );
}

export default About;
