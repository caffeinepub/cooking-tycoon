import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useServeDish } from '../hooks/useQueries';
import { Loader2, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';

interface ServingAreaProps {
  completedDishes: string[];
  onDishServed: (dishName: string) => void;
}

const DISH_EMOJIS: Record<string, string> = {
  Burger: '🍔',
  Pizza: '🍕',
  Pasta: '🍝',
};

function ServingArea({ completedDishes, onDishServed }: ServingAreaProps) {
  const { mutate: serveDish, isPending } = useServeDish();
  const [servingDish, setServingDish] = useState<string | null>(null);

  const handleServeDish = (dishName: string) => {
    setServingDish(dishName);
    serveDish(dishName, {
      onSuccess: () => {
        onDishServed(dishName);
        setServingDish(null);
      },
      onError: () => {
        setServingDish(null);
      },
    });
  };

  if (completedDishes.length === 0) {
    return (
      <Card className="p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-orange-200 text-center">
        <div className="text-gray-400 space-y-3">
          <UtensilsCrossed className="w-12 h-12 mx-auto" />
          <p className="text-lg font-semibold">No dishes ready to serve</p>
          <p className="text-sm">Start cooking to prepare dishes for customers!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-orange-200">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
          <UtensilsCrossed className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-green-600">Ready to Serve</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {completedDishes.map((dishName, index) => (
          <Card
            key={`${dishName}-${index}`}
            className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl animate-in fade-in duration-300"
          >
            <div className="text-center space-y-3">
              <div className="text-5xl animate-bounce">{DISH_EMOJIS[dishName] || '🍽️'}</div>
              <h3 className="text-xl font-bold text-gray-800">{dishName}</h3>
              <Button
                onClick={() => handleServeDish(dishName)}
                disabled={isPending && servingDish === dishName}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl py-5 touch-manipulation min-h-[44px]"
              >
                {isPending && servingDish === dishName ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Serving...
                  </>
                ) : (
                  'Serve to Customer'
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}

export default ServingArea;
