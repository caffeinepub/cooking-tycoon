import { useGetBalance } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';

function MetricsPanel() {
  const { data: balance, isLoading } = useGetBalance();

  return (
    <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-2 rounded-xl shadow-lg">
      <img
        src="/assets/generated/coin-icon.dim_64x64.png"
        alt="Coins"
        className="w-6 h-6"
      />
      {isLoading ? (
        <Loader2 className="w-5 h-5 text-white animate-spin" />
      ) : (
        <span className="text-xl font-bold text-white">${balance ?? 0}</span>
      )}
    </div>
  );
}

export default MetricsPanel;
