import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser, CreateUserDto, User } from "../services/user.service";

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation<User, Error, CreateUserDto>({
    mutationFn: createUser,
    onSuccess: () => {
    
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};