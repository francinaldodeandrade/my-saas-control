import { useMutation } from "@tanstack/react-query";

import unitService
  from "../../services/unit.service";

import { queryClient }
  from "../../services/queryClient";

export function useCreateUnit() {
  return useMutation({
    mutationFn:
      unitService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["units"],
      });
    },
  });
}