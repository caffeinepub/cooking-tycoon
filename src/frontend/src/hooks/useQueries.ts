import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { toast } from 'sonner';

export function useStartRestaurant() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.startRestaurant();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['balance'] });
      toast.success('Welcome to your restaurant!');
    },
    onError: (error: Error) => {
      if (!error.message.includes('already exists')) {
        toast.error('Failed to start restaurant');
      }
    },
  });
}

export function useGetBalance() {
  const { actor, isFetching } = useActor();

  return useQuery<number>({
    queryKey: ['balance'],
    queryFn: async () => {
      if (!actor) return 0;
      const balance = await actor.getBalance();
      return Number(balance);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

export function usePrepareDish() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dishName: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.prepareDish(dishName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['balance'] });
    },
    onError: (error: Error) => {
      if (error.message.includes('Insufficient balance')) {
        toast.error('Not enough money to prepare this dish!');
      } else {
        toast.error('Failed to prepare dish');
      }
    },
  });
}

export function useServeDish() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dishName: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.serveDish(dishName);
    },
    onSuccess: (_, dishName) => {
      queryClient.invalidateQueries({ queryKey: ['balance'] });
      toast.success(`${dishName} served! 💰`);
    },
    onError: () => {
      toast.error('Failed to serve dish');
    },
  });
}

export function usePurchaseEquipment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (equipmentName: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.purchaseEquipment(equipmentName);
    },
    onSuccess: (_, equipmentName) => {
      queryClient.invalidateQueries({ queryKey: ['balance'] });
      toast.success(`${equipmentName} purchased! 🎉`);
    },
    onError: (error: Error) => {
      if (error.message.includes('Insufficient balance')) {
        toast.error('Not enough money for this upgrade!');
      } else {
        toast.error('Failed to purchase equipment');
      }
    },
  });
}
