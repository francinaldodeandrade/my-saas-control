import { useMutation } from "@tanstack/react-query";

import supplierService
  from "../../services/supplier.service";

import { queryClient }
  from "../../services/queryClient";

export function useUpdateSupplier() {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }) =>
      supplierService.update(
        id,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["suppliers"],
      });
    },
  });
}