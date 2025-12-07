import { createContext, useState, useEffect } from "react";

export const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();

        const updated = data.map((u) => ({ ...u, liked: false }));
        setUsers(updated);
      } catch (e) {
        console.error("error fetching users:", e);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  function toggleLike(id) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, liked: !u.liked } : u
      )
    );
  }
  function updateUser(updatedUser) {
  setUsers((prev) =>
    prev.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    )
  );
}
function deleteUser(id) {
  setUsers(prev => prev.filter(u => u.id !== id));
}


  return (
          <div>
    <UsersContext.Provider value={{ users, loading, toggleLike, updateUser, deleteUser }}>
      {children}
    </UsersContext.Provider>
          </div>
  );
}
