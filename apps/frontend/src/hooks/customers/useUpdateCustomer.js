import { useMutation } from "@tanstack/react-query";

import customerService
  from "../../services/customer.service";

import { queryClient }
  from "../../services/queryClient";

export function useUpdateCustomer() {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }) =>
      customerService.update(
        id,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });
    },
  });
}