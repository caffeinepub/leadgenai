import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export type CheckoutSession = {
  id: string;
  url: string;
};

export interface ShoppingItem {
  name: string;
  description: string;
  amount: number;
  quantity: number;
}

export function useCreateCheckoutSession() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (items: ShoppingItem[]): Promise<CheckoutSession> => {
      if (!actor) throw new Error("Actor not available");
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/payment-success`;
      const cancelUrl = `${baseUrl}/payment-failure`;

      // Map frontend ShoppingItem to backend Candid type
      const mappedItems = items.map((item) => ({
        currency: "usd",
        productName: item.name,
        productDescription: item.description,
        priceInCents: BigInt(item.amount),
        quantity: BigInt(item.quantity),
      }));

      const result = await actor.createCheckoutSession(
        mappedItems,
        successUrl,
        cancelUrl,
      );
      const session = JSON.parse(result) as CheckoutSession;
      if (!session?.url) throw new Error("Stripe session missing url");
      return session;
    },
  });
}
