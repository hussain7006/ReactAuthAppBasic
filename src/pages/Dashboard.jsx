import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { tw } from '../config/theme';

/**
 * Dashboard Page Component (Protected)
 * - Displays welcome message with user info
 * - Shows logout button that clears auth and redirects to /login
 */
function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header / Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className={`text-2xl font-bold ${tw.text.primary}`}>
                لوحة التحكم
              </h1>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            مرحباً، {user?.name || 'مستخدم'}! 👋
          </h2>
          <p className="text-gray-600 text-lg">
            لقد قمت بتسجيل الدخول بنجاح إلى النظام المعرفي المساعد
          </p>
        </div>

        {/* User Info Card */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            معلومات المستخدم
          </h3>
          <div className="space-y-4" dir="rtl">
            <div className="flex items-center border-b pb-4">
              <span className="font-semibold text-gray-700 w-32">الاسم:</span>
              <span className="text-gray-600">{user?.name}</span>
            </div>
            <div className="flex items-center border-b pb-4">
              <span className="font-semibold text-gray-700 w-32">البريد الإلكتروني:</span>
              <span className="text-gray-600">{user?.email}</span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 w-32">معرف المستخدم:</span>
              <span className="text-gray-600">{user?.id}</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className={`${tw.gradient.primary} rounded-xl shadow-lg p-6 text-white`}>
            <h4 className="text-lg font-semibold mb-2">المشاريع</h4>
            <p className="text-3xl font-bold">12</p>
          </div>
          <div className={`${tw.gradient.secondary} rounded-xl shadow-lg p-6 text-white`}>
            <h4 className="text-lg font-semibold mb-2">المهام</h4>
            <p className="text-3xl font-bold">48</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <h4 className="text-lg font-semibold mb-2">المكتملة</h4>
            <p className="text-3xl font-bold">85%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;