import { useMutation }
  from "@tanstack/react-query";

import {
  queryClient,
} from "../../../../services/queryClient";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function useUpdatePurchaseOrder() {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }) =>
      purchaseOrderService.update(
        id,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "purchase-orders",
        ],
      });
    },
  });
}