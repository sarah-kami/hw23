import { useQuery } from "@tanstack/react-query";
import { getUsers, User } from "../services/user.service";

export const useUsers = () => {
  return useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: getUsers,
  });
};