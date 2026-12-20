import { useMutation }
  from "@tanstack/react-query";

import { queryClient }
  from "../../../../services/queryClient";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function useApprovePurchaseOrder() {
  return useMutation({
    mutationFn:
      purchaseOrderService.approve,

    onSuccess: () => {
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
      console.error(error);

      alert(
        "Erro ao aprovar o pedido."
      );
    },
  });
}
