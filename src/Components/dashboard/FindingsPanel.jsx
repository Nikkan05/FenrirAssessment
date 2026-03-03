import FindingCard from "./FindingCard";

const FindingsPanel = () => {
  return (
    <div className="bg-white dark:bg-[#161b22] rounded-lg border dark:border-gray-800 p-6 space-y-4">
      <p className="font-semibold mb-4">Finding Log</p>

      <FindingCard
        level="Critical"
        title="SQL Injection in Authentication Endpoint"
        path="/api/users/profile"
      />

      <FindingCard
        level="High"
        title="Unauthorized Access to User Metadata"
        path="/api/auth/login"
      />

      <FindingCard
        level="Medium"
        title="Broken Authentication Rate Limiting"
        path="/api/search"
      />
    </div>
  );
};

export default FindingsPanel;