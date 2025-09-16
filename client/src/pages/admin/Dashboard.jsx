import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import {
  ShoppingCart,
  Users,
  Smartphone,
  Truck,
  Star,
  Tag,
  TrendingUp,
  DollarSign,
  Package,
  MessageSquare,
  Search,
  Bell,
  Settings,
  Menu,
  X,
  Plus,
  Eye,
  Edit,
  Trash2,
  Filter,
} from "lucide-react";

// Mock data
const salesData = [
  { month: "T1", revenue: 45000, orders: 120 },
  { month: "T2", revenue: 52000, orders: 145 },
  { month: "T3", revenue: 48000, orders: 130 },
  { month: "T4", revenue: 61000, orders: 170 },
  { month: "T5", revenue: 55000, orders: 155 },
  { month: "T6", revenue: 67000, orders: 190 },
];

const categoryData = [
  { name: "Điện thoại", value: 35, color: "#3B82F6" },
  { name: "Laptop", value: 25, color: "#10B981" },
  { name: "Tai nghe", value: 15, color: "#F59E0B" },
  { name: "Phụ kiện", value: 25, color: "#EF4444" },
];

const recentOrders = [
  {
    id: "#001",
    customer: "Nguyễn Văn A",
    product: "iPhone 15",
    amount: "25,000,000₫",
    status: "Đã giao",
  },
  {
    id: "#002",
    customer: "Trần Thị B",
    product: "MacBook Pro",
    amount: "45,000,000₫",
    status: "Đang giao",
  },
  {
    id: "#003",
    customer: "Lê Văn C",
    product: "Samsung Galaxy",
    amount: "20,000,000₫",
    status: "Chờ xử lý",
  },
];

const topProducts = [
  { name: "iPhone 15 Pro Max", sold: 85, revenue: "212,500,000₫" },
  { name: "MacBook Air M2", sold: 62, revenue: "186,000,000₫" },
  { name: "Samsung Galaxy S24", sold: 78, revenue: "156,000,000₫" },
];

export default function ElectronicsStoreDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Tổng quan", icon: TrendingUp },
    { id: "orders", label: "Đơn hàng", icon: ShoppingCart },
    { id: "products", label: "Sản phẩm", icon: Smartphone },
    { id: "users", label: "Khách hàng", icon: Users },
    { id: "delivery", label: "Giao hàng", icon: Truck },
    { id: "reviews", label: "Đánh giá", icon: MessageSquare },
    { id: "categories", label: "Danh mục", icon: Tag },
    { id: "brands", label: "Thương hiệu", icon: Package },
  ];

  const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p
            className={`text-sm mt-2 ${
              change >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {change >= 0 ? "+" : ""}
            {change}% so với tháng trước
          </p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          {Icon && <Icon className="w-6 h-6 text-white" />}
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Doanh thu tháng"
          value="67,000,000₫"
          change={12.5}
          icon={DollarSign}
          color="bg-blue-500"
        />
        <StatCard
          title="Đơn hàng mới"
          value="190"
          change={8.2}
          icon={ShoppingCart}
          color="bg-green-500"
        />
        <StatCard
          title="Sản phẩm bán"
          value="1,247"
          change={-2.4}
          icon={Package}
          color="bg-yellow-500"
        />
        <StatCard
          title="Khách hàng"
          value="856"
          change={15.3}
          icon={Users}
          color="bg-purple-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Doanh thu & Đơn hàng
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value, name) => [
                  name === "revenue" ? `${value.toLocaleString()}₫` : value,
                  name === "revenue" ? "Doanh thu" : "Đơn hàng",
                ]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                strokeWidth={3}
              />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#10B981"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Phân phối danh mục
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Đơn hàng gần đây
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 text-gray-600">Mã đơn</th>
                  <th className="text-left py-2 text-gray-600">Khách hàng</th>
                  <th className="text-left py-2 text-gray-600">Số tiền</th>
                  <th className="text-left py-2 text-gray-600">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100">
                    <td className="py-3 font-medium">{order.id}</td>
                    <td className="py-3">{order.customer}</td>
                    <td className="py-3 font-medium">{order.amount}</td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === "Đã giao"
                            ? "bg-green-100 text-green-800"
                            : order.status === "Đang giao"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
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

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Sản phẩm bán chạy
          </h3>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-600">
                    Đã bán: {product.sold} sản phẩm
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{product.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return renderDashboard();
      case "orders":
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Quản lý đơn hàng
              </h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Thêm đơn hàng
              </button>
            </div>
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Tìm kiếm đơn hàng..."
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Lọc
              </button>
            </div>
            <div className="text-center py-12 text-gray-500">
              <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Chức năng quản lý đơn hàng sẽ được phát triển ở đây</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-center py-12 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">
                Chức năng{" "}
                {menuItems.find((item) => item.id === activeTab)?.label}
              </h3>
              <p>
                Tính năng này sẽ được phát triển để quản lý{" "}
                {menuItems
                  .find((item) => item.id === activeTab)
                  ?.label.toLowerCase()}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transition-transform duration-300`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">ElectroStore</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeTab === item.id
                    ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900">
                {menuItems.find((item) => item.id === activeTab)?.label ||
                  "Dashboard"}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">A</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
