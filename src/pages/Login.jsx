import React from "react";
import LeftPanel from "../Components/login/LeftPanel";
import LoginForm from "../Components/login/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#020617] overflow-hidden relative">
      <div className="absolute -bottom-24 -right-24 w-125 h-125 bg-[#ff4d2a]/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full lg:w-[58%] z-10">
        <LeftPanel />
      </div>

      <div className="w-full lg:w-[42%] flex items-center justify-center p-4 lg:p-8 z-10">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;