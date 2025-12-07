import { useContext } from "react";
import { UsersContext } from "./context/UsersContext.jsx";
import UserCard from "./components/UserCard.jsx";
import "./App.css";

function App() {
  const { users, loading } = useContext(UsersContext);

  if (loading) return <h2>Loading users...</h2>;

  return (
    <div className="min-h-screen bg-slate-60">
      <h1 className="text-3xl font-bold text-center py-8">User Profiles</h1>

      <div className="card-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;
