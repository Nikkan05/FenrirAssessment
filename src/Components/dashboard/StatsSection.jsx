import StatCard from "./StatCard";

const StatsSection = () => {
  return (
    <div className="grid grid-cols-4 bg-white dark:bg-[#161b22] 
      rounded-lg border dark:border-gray-800 
      divide-x dark:divide-gray-800">

      <StatCard
        label="Critical Severity"
        count="86"
        change="+2%"
      />

      <StatCard
        label="High Severity"
        count="16"
        change="+0.9%"
      />

      <StatCard
        label="Medium Severity"
        count="+0.9%"
        down
      />

      <StatCard
        label="Low Severity"
        count="16"
        change="+0.9%"
      />
    </div>
  );
};

export default StatsSection;