import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../services/queryClient";
import warehouseService from "../../services/warehouse.service";

export function useCreateWarehouse() {
  return useMutation({
    mutationFn: warehouseService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["warehouses"],
      });
    },
  });
}
