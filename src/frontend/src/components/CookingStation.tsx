import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import DishMenu from './DishMenu';
import { Progress } from '@/components/ui/progress';
import { CookingDish } from './GameBoard';
import { Clock } from 'lucide-react';

interface CookingStationProps {
  cookingDishes: CookingDish[];
  onDishComplete: (dishName: string) => void;
  onStartCooking: (dishName: string, duration: number) => void;
}

function CookingStation({ cookingDishes, onDishComplete, onStartCooking }: CookingStationProps) {
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      cookingDishes.forEach((dish) => {
        const elapsed = now - dish.startTime;
        if (elapsed >= dish.duration) {
          onDishComplete(dish.name);
        }
      });
    }, 100);

    return () => clearInterval(interval);
  }, [cookingDishes, onDishComplete]);

  const getProgress = (dish: CookingDish) => {
    const elapsed = Date.now() - dish.startTime;
    return Math.min((elapsed / dish.duration) * 100, 100);
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-orange-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-orange-500 to-red-500 p-3 rounded-xl">
            <img
              src="/assets/generated/cooking-pot-icon.dim_128x128.png"
              alt="Cooking Pot"
              className="w-8 h-8"
            />
          </div>
          <h2 className="text-2xl font-bold text-orange-600">Cooking Station</h2>
        </div>

        <DishMenu onStartCooking={onStartCooking} />

        {/* Active Cooking */}
        {cookingDishes.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-500" />
              Cooking Now
            </h3>
            {cookingDishes.map((dish, index) => (
              <Card
                key={`${dish.name}-${index}`}
                className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-orange-300 rounded-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{dish.name}</span>
                  <span className="text-sm text-gray-600">
                    {Math.ceil((dish.duration - (Date.now() - dish.startTime)) / 1000)}s
                  </span>
                </div>
                <Progress value={getProgress(dish)} className="h-2" />
              </Card>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default CookingStation;
