import { Heart, Brain, Baby, Sparkles, Stethoscope, Pill } from "lucide-react";

const categories = [
  { name: "Vitamins", icon: Sparkles },
  { name: "Heart Care", icon: Heart },
  { name: "Baby Care", icon: Baby },
  { name: "Personal Care", icon: Stethoscope },
  { name: "Pain Relief", icon: Brain },
  { name: "Medicines", icon: Pill },
];

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Shop By Category</h2>

          <p className="text-gray-500 mt-2">
            Find everything you need for your health.
          </p>
        </div>

        <button className="text-green-600 font-semibold">View All →</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
            >
              <div className="bg-green-50 p-4 rounded-full">
                <Icon size={28} className="text-green-600" />
              </div>

              <h3 className="font-semibold text-gray-700 text-sm">
                {category.name}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
