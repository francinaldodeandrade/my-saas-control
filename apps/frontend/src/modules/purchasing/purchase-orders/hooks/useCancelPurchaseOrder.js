import { useMutation }
  from "@tanstack/react-query";

import { queryClient }
  from "../../../../services/queryClient";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function useCancelPurchaseOrder() {
  return useMutation({
    mutationFn:
      purchaseOrderService.remove,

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
        "Erro ao cancelar o pedido."
      );
    },
  });
}
