import React from "react";

const LeftPanel = () => {
  return (
    <div className="flex flex-col justify-between h-full min-h-screen p-8 lg:p-20 text-white">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-[#0e9e9e] rounded-full"></div>
        <h3 className="text-2xl font-bold tracking-tight">aps</h3>
      </div>

      <div className="flex flex-col gap-8 max-w-xl">
        <h1 className="text-4xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
          Expert level <span className="text-[#0e9e9e]">Cybersecurity</span> <br />
          in <span className="text-[#0e9e9e]">hours</span> not weeks.
        </h1>

        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-gray-200">What's included</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-[#0e9e9e] font-bold mt-0.5">✓</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Effortlessly spider and map targets to uncover hidden security flaws
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0e9e9e] font-bold mt-0.5">✓</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Deliver high-quality, validated findings in hours, not weeks.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0e9e9e] font-bold mt-0.5">✓</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Generate professional, enterprise-grade security reports automatically.
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2 text-sm font-bold">
          <span className="text-[#0e9e9e] text-lg">★</span>
          <span>Trustpilot</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <p>Rated <span className="text-white font-bold">4.5/5.0</span></p>
          <span className="text-gray-600">(100k+ reviews)</span>
        </div>
      </div>
    </div>
  );
};

export default LeftPanel;