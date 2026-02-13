import "./index.css";
import AddUser from "./components/addUser";
import UserList from "./components/userList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-10">
      <div className="w-full max-w-md mx-2">
        <h1 className="text-2xl font-bold mb-4 text-center">Users Manager</h1>

        <AddUser />
        <div className="mt-6">
          <UserList />
        </div>
      </div>
    </div>
  );
}

export default App;