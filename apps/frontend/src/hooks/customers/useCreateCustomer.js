import { useMutation } from "@tanstack/react-query";

import customerService
  from "../../services/customer.service";

import { queryClient }
  from "../../services/queryClient";

export function useCreateCustomer() {
  return useMutation({
    mutationFn:
      customerService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });
    },
  });
}