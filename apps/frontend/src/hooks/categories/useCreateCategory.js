import { useMutation } from "@tanstack/react-query";

import categoryService
  from "../../services/category.service";

import { queryClient }
  from "../../services/queryClient";

export function useCreateCategory() {
  return useMutation({
    mutationFn:
      categoryService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
  });
}