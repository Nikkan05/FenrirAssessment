import ScanSteps from "./ScanSteps";

const ScanProgressCard = () => {
  return (
    <div className="bg-white dark:bg-[#161b22] rounded-lg border dark:border-gray-800 p-6">

      <div className="flex items-center gap-10">

        {/* Progress Circle */}
        <div className="w-28 h-28 rounded-full border-8 border-teal-500/20 
        flex items-center justify-center text-2xl font-bold text-teal-500">
          0%
        </div>

        {/* Steps */}
        <ScanSteps />
      </div>

      <div className="grid grid-cols-6 mt-6 text-sm text-gray-400">
        <div>
          <p>Scan Type</p>
          <p className="font-semibold text-white">Grey Box</p>
        </div>
        <div>
          <p>Targets</p>
          <p className="font-semibold text-white">google.com</p>
        </div>
        <div>
          <p>Started At</p>
          <p className="font-semibold text-white">Nov 22, 09:00AM</p>
        </div>
        <div>
          <p>Credentials</p>
          <p className="font-semibold text-white">2 Active</p>
        </div>
        <div>
          <p>Files</p>
          <p className="font-semibold text-white">Control.pdf</p>
        </div>
        <div>
          <p>Checklists</p>
          <p className="font-semibold text-teal-500">40/350</p>
        </div>
      </div>

    </div>
  );
};

export default ScanProgressCard;