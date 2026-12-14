import { Package, ShoppingBag, Users, DollarSign } from "lucide-react";

function Dashboard() {
  const stats = [
    {
      title: "Total Products",
      value: "120",
      icon: Package,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Orders",
      value: "85",
      icon: ShoppingBag,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Customers",
      value: "240",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Total Revenue",
      value: "25,400 EGP",
      icon: DollarSign,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const recentOrders = [
    {
      id: "#ORD-001",
      customer: "Ahmed Mohamed",
      date: "Dec 14, 2026",
      amount: "350 EGP",
      status: "Delivered",
    },
    {
      id: "#ORD-002",
      customer: "Sara Ali",
      date: "Dec 13, 2026",
      amount: "520 EGP",
      status: "Pending",
    },
    {
      id: "#ORD-003",
      customer: "Omar Hassan",
      date: "Dec 13, 2026",
      amount: "180 EGP",
      status: "Processing",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>

          <p className="text-gray-500 mt-2">
            Welcome back! Here's what's happening with your pharmacy.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">{item.title}</p>

                    <h2 className="text-2xl font-bold text-gray-800 mt-3">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`p-4 rounded-xl ${item.color}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm mt-10 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>

            <ShoppingBag className="text-green-600" size={22} />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-4">Order ID</th>
                  <th className="py-4">Customer</th>
                  <th className="py-4">Date</th>
                  <th className="py-4">Amount</th>
                  <th className="py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b last:border-0 text-gray-700"
                  >
                    <td className="py-4 font-medium">{order.id}</td>
                    <td className="py-4">{order.customer}</td>
                    <td className="py-4">{order.date}</td>
                    <td className="py-4 font-medium">{order.amount}</td>

                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : order.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
