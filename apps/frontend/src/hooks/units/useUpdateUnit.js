import { useMutation } from "@tanstack/react-query";

import unitService
  from "../../services/unit.service";

import { queryClient }
  from "../../services/queryClient";

export function useUpdateUnit() {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }) =>
      unitService.update(
        id,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["units"],
      });
    },
  });
}