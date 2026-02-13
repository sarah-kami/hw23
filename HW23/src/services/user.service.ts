import axios from "axios";

const API_URL = "https://698f688adcc9a4df204a8e64.mockapi.io/users/users";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
}

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get<User[]>(API_URL);
  return res.data;
};

export const createUser = async (data: CreateUserDto): Promise<User> => {
  const res = await axios.post<User>(API_URL, data);
  return res.data;
};