import { FC } from "react";
import { useUsers } from "../hooks/useUsers";

const UserList: FC = () => {
  const { data, isLoading, isError, error } = useUsers();

  if (isLoading) {
    return <div className="text-blue-600 font-semibold">Loading users...</div>;
  }

  if (isError) {
    return (
      <div className="text-red-600">
        Error: {error.message}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <div className="text-gray-600">No users found.</div>;
  }

  return (
    <ul className="space-y-2 mt-4">
      {data.map((user) => (
        <li
          key={user.id}
          className="border rounded p-2 flex flex-col sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <div className="font-semibold">{user.name}</div>
            <div className="text-sm text-gray-600">{user.email}</div>
          </div>
          <span className="text-xs text-gray-400 mt-1 sm:mt-0">
            id: {user.id}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default UserList;