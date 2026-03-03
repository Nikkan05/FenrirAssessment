const steps = [
  "Spidering",
  "Mapping",
  "Testing",
  "Validating",
  "Reporting"
];

const ScanSteps = () => {
  return (
    <div className="flex gap-10 items-center">
      {steps.map((step, index) => (
        <div key={step} className="text-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center
            ${index === 0
              ? "bg-teal-500 text-white"
              : "bg-gray-700 text-gray-400"}`}>
            {index + 1}
          </div>
          <p className="text-sm mt-2">{step}</p>
        </div>
      ))}
    </div>
  );
};

export default ScanSteps;