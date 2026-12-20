import { useMutation } from "@tanstack/react-query";

import { queryClient }
  from "../../../../services/queryClient";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function useCreatePurchaseOrder() {
  return useMutation({
    mutationFn:
      purchaseOrderService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "purchase-orders",
        ],
      });
    },
  });
}
