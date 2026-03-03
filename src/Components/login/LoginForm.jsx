import React from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // This immediately sends the user to the dashboard route defined in App.jsx
    navigate("/dashboard");
  };

  return (
    <div className="bg-white rounded-4xl p-8 lg:p-10 shadow-2xl max-w-105 w-full text-gray-900">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-1 text-slate-900">Sign up</h2>
        <p className="text-sm text-slate-500">
          Already have an account?{" "}
          <span className="text-[#0e9e9e] hover:underline font-bold cursor-pointer">Log in</span>
        </p>
      </div>

      <form className="space-y-3.5" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="First name*"
          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#0e9e9e]/20 focus:border-[#0e9e9e] outline-none transition-all text-sm"
          required
        />
        <input
          type="text"
          placeholder="Last name*"
          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#0e9e9e]/20 focus:border-[#0e9e9e] outline-none transition-all text-sm"
          required
        />
        <input
          type="email"
          placeholder="Email address*"
          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#0e9e9e]/20 focus:border-[#0e9e9e] outline-none transition-all text-sm"
          required
        />
        <div className="relative">
          <input
            type="password"
            placeholder="Password (8+ characters)*"
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#0e9e9e]/20 focus:border-[#0e9e9e] outline-none transition-all text-sm"
            required
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg opacity-60">👁</span>
        </div>

        <div className="flex items-start gap-2 py-1">
          <input type="checkbox" className="mt-1 w-4 h-4 accent-[#0e9e9e] rounded" required />
          <label className="text-[10px] leading-tight text-slate-500">
            I agree to Aps's <span className="text-[#0e9e9e] underline">Terms & Conditions</span> and acknowledge the <span className="text-[#0e9e9e] underline">Privacy Policy</span>
          </label>
        </div>

        <button 
          type="submit"
          className="w-full bg-[#0e9e9e] hover:bg-[#0c8a8a] text-white font-bold py-3.5 rounded-full transition-all shadow-lg shadow-[#0e9e9e]/20"
        >
          Create account
        </button>
      </form>

      <div className="flex items-center gap-2 mt-8">
        <button type="button" className="flex-1 flex justify-center py-2.5 border border-slate-100 rounded-full hover:bg-slate-50 bg-black">
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" className="h-5 invert" alt="Apple" />
        </button>
        <button type="button" className="flex-1 flex justify-center py-2.5 border border-slate-100 rounded-full hover:bg-slate-50 bg-[#F1F3F4]">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" className="h-5" alt="Google" />
        </button>
        <button type="button" className="flex-1 flex justify-center py-2.5 border border-slate-100 rounded-full hover:bg-blue-50 bg-[#1877F2]">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg" className="h-5 invert" alt="Facebook" />
        </button>
      </div>
    </div>
  );
};

export default LoginForm;