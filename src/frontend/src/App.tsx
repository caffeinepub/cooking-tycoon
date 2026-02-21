import { useEffect, useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useStartRestaurant, useGetBalance } from './hooks/useQueries';
import GameBoard from './components/GameBoard';
import MetricsPanel from './components/MetricsPanel';
import UpgradeShop from './components/UpgradeShop';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ChefHat, Store } from 'lucide-react';
import { Toaster } from './components/ui/sonner';

function App() {
  const { login, loginStatus, identity } = useInternetIdentity();
  const { mutate: startRestaurant, isPending: isStarting } = useStartRestaurant();
  const { data: balance, isLoading: isLoadingBalance, error: balanceError } = useGetBalance();
  const [activeTab, setActiveTab] = useState('kitchen');

  const isAuthenticated = !!identity && loginStatus === 'success';
  const hasRestaurant = balance !== undefined && !balanceError;

  useEffect(() => {
    if (isAuthenticated && !hasRestaurant && !isLoadingBalance && balanceError) {
      startRestaurant();
    }
  }, [isAuthenticated, hasRestaurant, isLoadingBalance, balanceError, startRestaurant]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100">
        <div className="text-center space-y-6 p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl max-w-md mx-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-full">
              <ChefHat className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-orange-600">Cooking Tycoon</h1>
          <p className="text-lg text-gray-700">Build your restaurant empire!</p>
          <Button
            onClick={login}
            disabled={loginStatus === 'logging-in'}
            size="lg"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-lg py-6 rounded-2xl shadow-lg"
          >
            {loginStatus === 'logging-in' ? 'Connecting...' : 'Start Cooking!'}
          </Button>
        </div>
      </div>
    );
  }

  if (isStarting || (isLoadingBalance && !hasRestaurant)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100">
        <div className="text-center space-y-4">
          <div className="animate-bounce">
            <ChefHat className="w-16 h-16 text-orange-500 mx-auto" />
          </div>
          <p className="text-xl font-semibold text-orange-600">Setting up your kitchen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 p-2 rounded-xl">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-orange-600">Cooking Tycoon</h1>
            </div>
            <MetricsPanel />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-white/80 backdrop-blur-sm p-1 rounded-2xl shadow-lg">
            <TabsTrigger 
              value="kitchen" 
              className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white font-semibold text-base py-3"
            >
              <ChefHat className="w-5 h-5 mr-2" />
              Kitchen
            </TabsTrigger>
            <TabsTrigger 
              value="shop" 
              className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white font-semibold text-base py-3"
            >
              <Store className="w-5 h-5 mr-2" />
              Upgrades
            </TabsTrigger>
          </TabsList>

          <TabsContent value="kitchen" className="mt-0">
            <GameBoard />
          </TabsContent>

          <TabsContent value="shop" className="mt-0">
            <UpgradeShop />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 bg-white/80 backdrop-blur-sm border-t border-orange-200">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>
            © {new Date().getFullYear()} Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-700 font-semibold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
