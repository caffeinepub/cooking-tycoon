import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { usePrepareDish } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';

interface Dish {
  name: string;
  cost: number;
  salePrice: number;
  duration: number;
  emoji: string;
}

const DISHES: Dish[] = [
  { name: 'Burger', cost: 5, salePrice: 15, duration: 5000, emoji: '🍔' },
  { name: 'Pizza', cost: 8, salePrice: 20, duration: 7000, emoji: '🍕' },
  { name: 'Pasta', cost: 6, salePrice: 18, duration: 6000, emoji: '🍝' },
];

interface DishMenuProps {
  onStartCooking: (dishName: string, duration: number) => void;
}

function DishMenu({ onStartCooking }: DishMenuProps) {
  const { mutate: prepareDish, isPending } = usePrepareDish();
  const [preparingDish, setPreparingDish] = useState<string | null>(null);

  const handlePrepareDish = async (dish: Dish) => {
    setPreparingDish(dish.name);
    prepareDish(dish.name, {
      onSuccess: () => {
        onStartCooking(dish.name, dish.duration);
        setPreparingDish(null);
      },
      onError: () => {
        setPreparingDish(null);
      },
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {DISHES.map((dish) => (
        <Card
          key={dish.name}
          className="p-4 bg-gradient-to-br from-white to-orange-50 border-2 border-orange-200 rounded-xl hover:shadow-lg transition-all duration-200"
        >
          <div className="text-center space-y-3">
            <div className="text-5xl">{dish.emoji}</div>
            <h3 className="text-xl font-bold text-gray-800">{dish.name}</h3>
            <div className="space-y-1 text-sm">
              <p className="text-gray-600">
                Cost: <span className="font-semibold text-red-600">${dish.cost}</span>
              </p>
              <p className="text-gray-600">
                Sell: <span className="font-semibold text-green-600">${dish.salePrice}</span>
              </p>
              <p className="text-gray-600">
                Profit: <span className="font-semibold text-orange-600">${dish.salePrice - dish.cost}</span>
              </p>
              <p className="text-gray-500 text-xs">Time: {dish.duration / 1000}s</p>
            </div>
            <Button
              onClick={() => handlePrepareDish(dish)}
              disabled={isPending && preparingDish === dish.name}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold rounded-xl py-5 touch-manipulation min-h-[44px]"
            >
              {isPending && preparingDish === dish.name ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Preparing...
                </>
              ) : (
                'Cook This!'
              )}
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default DishMenu;
