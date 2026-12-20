import { useMutation }
  from "@tanstack/react-query";

import { queryClient }
  from "../../../../services/queryClient";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function useReceivePurchaseOrder() {
  return useMutation({
    mutationFn: async (id) => {
      console.log(
        "🚀 MUTATION RECEBER",
        id
      );

      return purchaseOrderService.receive(
        id
      );
    },

    onSuccess: (data) => {
      console.log(
        "✅ RECEIVE SUCCESS",
        data
      );

      queryClient.invalidateQueries({
        queryKey: [
          "purchase-orders",
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          "purchase-order",
        ],
      });
    },

    onError: (error) => {
      console.error(
        "❌ RECEIVE ERROR"
      );

      console.error(error);
    },
  });
}