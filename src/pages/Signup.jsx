import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { tw } from '../config/theme';

/**
 * Signup Page Component
 * - RTL Arabic design matching the Login page
 * - Collects name, email, and password
 * - Automatically logs in user after signup and redirects to /dashboard
 */
function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate fields
    if (!name || !email || !password) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    // Basic email validation
    if (!email.includes('@')) {
      alert('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }

    // Mock signup - in real app, you'd call an API
    const userData = {
      name,
      email,
      id: Date.now(),
    };

    // Save user to Zustand store and localStorage
    login(userData);
    
    // Redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className={`min-h-screen ${tw.bg.navy} flex items-center justify-center p-4`}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8" dir="rtl">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img 
            src="https://via.placeholder.com/120x60?text=ELM+Logo" 
            alt="ELM Logo" 
            className="h-16"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          إنشاء حساب جديد
        </h2>
        
        {/* Subtitle */}
        <p className="text-center text-gray-500 mb-8">
          قم بملء البيانات التالية لإنشاء حسابك
        </p>

        {/* Signup Form */}
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="الاسم الكامل"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-3 border ${tw.border.gray} rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]`}
            />
          </div>

          {/* Email Field */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 border ${tw.border.gray} rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]`}
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 border ${tw.border.gray} rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]`}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full ${tw.button.primary} py-3 rounded-lg font-semibold transition duration-200`}
          >
            إنشاء حساب
          </button>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <span className="text-gray-600">لديك حساب بالفعل؟ </span>
            <Link to="/login" className={`${tw.text.primary} hover:underline`}>
              تسجيل الدخول
            </Link>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-8">
          علم 2024
        </p>
      </div>
    </div>
  );
}

export default Signup;
