import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { tw } from '../config/theme';
import logo from '../assets/images/logo.png';


function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    // Mock login - in real app, you'd call an API
    const userData = {
      name: username,
      email: `${username}@example.com`,
      id: Date.now(),
    };

    // Save user to Zustand store and localStorage
    login(userData);
    
    // Redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className={`min-h-screen ${tw.bg.navy} flex items-center justify-center p-4 sm:p-6 md:p-8`}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 md:p-10" dir="rtl">
        {/* Logo */}
        <div className="flex justify-center mb-8 sm:mb-10 md:mb-12">
          <img 
            src={logo} 
            alt="ELM Logo" 
            className="h-10 sm:h-12 md:h-14"
          />
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">
          النظام المعرفي المساعد
        </h2>
        
        {/* Subtitle */}
        <p className="text-center text-gray-500 text-sm sm:text-base mb-6 sm:mb-8">
          قم بتسجيل الدخول باستخدام اسم المستخدم وكلمة المرور
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div className="mb-4 sm:mb-5">
            <input
              type="text"
              placeholder="اسم المستخدم"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border ${tw.border.gray} rounded-lg text-right text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-all`}
            />
          </div>

          {/* Password Field */}
          <div className="mb-4 sm:mb-5">
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border ${tw.border.gray} rounded-lg text-right text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-all`}
            />
          </div>

          {/* Forgot Password Link */}
          <div className="mb-5 sm:mb-6 text-right">
            <Link to="/forgot-password" className={`${tw.text.primary} text-xs sm:text-sm hover:underline transition-all`}>
              نسيت كلمة المرور؟
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full ${tw.button.primary} py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition duration-200 active:scale-95`}
          >
            تسجيل الدخول
          </button>

          {/* Signup Link */}
          <div className="mt-5 sm:mt-6 text-center">
            <Link to="/signup" className={`${tw.text.primary} text-sm sm:text-base hover:underline transition-all`}>
              أو التسجيل بحساب جديد
            </Link>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs sm:text-sm mt-6 sm:mt-8">
          علم 2024
        </p>
      </div>
    </div>
  );
}

export default Login;
