import { FC, FormEvent, useState } from "react";
import { useCreateUser } from "../hooks/useCreateUser";

const AddUser: FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const { mutate, isPending, isError, error } = useCreateUser();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    mutate(
      { name, email },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
        },
      }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 border rounded p-4 bg-white shadow-sm"
    >
      <h2 className="font-semibold text-lg">Add User</h2>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Name</label>
        <input
          className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Email</label>
        <input
          className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="john@example.com"
        />
      </div>

      {isError && (
        <div className="text-sm text-red-600">
          Error: {error?.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white text-sm rounded px-3 py-1 disabled:bg-blue-300"
      >
        {isPending ? "Adding..." : "Add User"}
      </button>
    </form>
  );
};

export default AddUser;