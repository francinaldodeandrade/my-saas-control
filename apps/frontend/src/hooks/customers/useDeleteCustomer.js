import { useMutation } from "@tanstack/react-query";

import customerService
  from "../../services/customer.service";

import { queryClient }
  from "../../services/queryClient";

export function useDeleteCustomer() {
  return useMutation({
    mutationFn:
      customerService.remove,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });
    },
  });
}