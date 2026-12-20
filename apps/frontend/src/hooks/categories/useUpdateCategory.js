import { useMutation } from "@tanstack/react-query";

import categoryService
  from "../../services/category.service";

import { queryClient }
  from "../../services/queryClient";

export function useUpdateCategory() {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }) =>
      categoryService.update(
        id,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
  });
}