import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import stockMovementService
  from "../../../../services/stockMovement.service";

export function useCreateStockMovement() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: (data) =>
      stockMovementService.create(
        data
      ),

    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: [
          "stock-movements",
        ],
      }),
  });
}