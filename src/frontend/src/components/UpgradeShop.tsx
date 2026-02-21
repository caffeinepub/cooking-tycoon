import { Card } from '@/components/ui/card';
import UpgradeCard from './UpgradeCard';
import { Store } from 'lucide-react';

interface Equipment {
  name: string;
  cost: number;
  efficiency: number;
  description: string;
  icon: string;
}

const AVAILABLE_EQUIPMENT: Equipment[] = [
  {
    name: 'Fryer',
    cost: 50,
    efficiency: 2,
    description: 'Cook dishes 2x faster with this professional fryer',
    icon: '🍳',
  },
  {
    name: 'Oven',
    cost: 100,
    efficiency: 3,
    description: 'Premium oven that cooks dishes 3x faster',
    icon: '🔥',
  },
  {
    name: 'Mixer',
    cost: 75,
    efficiency: 2,
    description: 'Speed up preparation with an industrial mixer',
    icon: '🥄',
  },
];

function UpgradeShop() {
  return (
    <div className="space-y-6">
      <Card className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-orange-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
            <Store className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-purple-600">Upgrade Shop</h2>
            <p className="text-gray-600">Invest in better equipment to boost your restaurant</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AVAILABLE_EQUIPMENT.map((equipment) => (
            <UpgradeCard key={equipment.name} equipment={equipment} />
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-lg border-2 border-purple-200">
        <h3 className="text-lg font-bold text-purple-600 mb-3">💡 Pro Tips</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-purple-500 font-bold">•</span>
            <span>Upgrades permanently improve your cooking efficiency</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 font-bold">•</span>
            <span>Higher efficiency means faster cooking times</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 font-bold">•</span>
            <span>Save up for the Oven - it's the best value!</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

export default UpgradeShop;
