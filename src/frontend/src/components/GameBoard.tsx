import { useState } from 'react';
import CookingStation from './CookingStation';
import ServingArea from './ServingArea';
import { Card } from '@/components/ui/card';

export interface CookingDish {
  name: string;
  startTime: number;
  duration: number;
}

function GameBoard() {
  const [cookingDishes, setCookingDishes] = useState<CookingDish[]>([]);
  const [completedDishes, setCompletedDishes] = useState<string[]>([]);

  const handleDishComplete = (dishName: string) => {
    setCookingDishes((prev) => prev.filter((d) => d.name !== dishName));
    setCompletedDishes((prev) => [...prev, dishName]);
  };

  const handleDishServed = (dishName: string) => {
    setCompletedDishes((prev) => prev.filter((d) => d !== dishName));
  };

  const handleStartCooking = (dishName: string, duration: number) => {
    setCookingDishes((prev) => [
      ...prev,
      { name: dishName, startTime: Date.now(), duration },
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Kitchen Background */}
      <Card className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-orange-300">
        <div
          className="w-full h-64 sm:h-80 md:h-96 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/generated/kitchen-bg.dim_1200x800.png)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
              Your Kitchen
            </h2>
            <p className="text-white/90 drop-shadow-md">
              Prepare delicious dishes and serve customers!
            </p>
          </div>
        </div>
      </Card>

      {/* Cooking Station */}
      <CookingStation
        cookingDishes={cookingDishes}
        onDishComplete={handleDishComplete}
        onStartCooking={handleStartCooking}
      />

      {/* Serving Area */}
      <ServingArea
        completedDishes={completedDishes}
        onDishServed={handleDishServed}
      />

      {/* Instructions */}
      <Card className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-orange-200">
        <h3 className="text-lg font-bold text-orange-600 mb-3">How to Play</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">1.</span>
            <span>Select a dish from the cooking station and start preparing it</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">2.</span>
            <span>Wait for the dish to finish cooking (watch the progress bar)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">3.</span>
            <span>Serve completed dishes to earn money</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">4.</span>
            <span>Use your earnings to buy upgrades in the shop</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

export default GameBoard;
