import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { usePurchaseEquipment, useGetBalance } from '../hooks/useQueries';
import { Loader2, Zap } from 'lucide-react';
import { useState } from 'react';

interface Equipment {
  name: string;
  cost: number;
  efficiency: number;
  description: string;
  icon: string;
}

interface UpgradeCardProps {
  equipment: Equipment;
}

function UpgradeCard({ equipment }: UpgradeCardProps) {
  const { mutate: purchaseEquipment, isPending } = usePurchaseEquipment();
  const { data: balance } = useGetBalance();
  const [isPurchasing, setIsPurchasing] = useState(false);

  const canAfford = (balance ?? 0) >= equipment.cost;

  const handlePurchase = () => {
    setIsPurchasing(true);
    purchaseEquipment(equipment.name, {
      onSettled: () => {
        setIsPurchasing(false);
      },
    });
  };

  return (
    <Card className="p-5 bg-gradient-to-br from-white to-purple-50 border-2 border-purple-200 rounded-xl hover:shadow-xl transition-all duration-200">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="text-5xl">{equipment.icon}</div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            ${equipment.cost}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-1">{equipment.name}</h3>
          <p className="text-sm text-gray-600 mb-3">{equipment.description}</p>
          
          <div className="flex items-center gap-2 text-sm">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-gray-700">
              Efficiency: <span className="font-bold text-purple-600">{equipment.efficiency}x</span>
            </span>
          </div>
        </div>

        <Button
          onClick={handlePurchase}
          disabled={!canAfford || isPending || isPurchasing}
          className={`w-full font-semibold rounded-xl py-5 touch-manipulation min-h-[44px] ${
            canAfford
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isPending && isPurchasing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Purchasing...
            </>
          ) : canAfford ? (
            'Purchase'
          ) : (
            'Not Enough Money'
          )}
        </Button>
      </div>
    </Card>
  );
}

export default UpgradeCard;
