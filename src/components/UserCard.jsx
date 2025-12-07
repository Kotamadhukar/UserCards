import { useContext, useState } from "react";
import { UsersContext } from "../context/UsersContext.jsx";
import EditUserModal from "./EditUserModal.jsx";
import DeleteModal from "./DeleteModal.jsx";


function UserCard({ user }) {
  const { toggleLike } = useContext(UsersContext);

  
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.name}`;
//   https://api.dicebear.com/9.x/avataaars/svg?seed=Felix

  return (
    <div className="user-card bg-white rounded-xl shadow p-10 m-auto">
        <div className="user"></div>
      <img src={avatarUrl} alt={user.name} className="avatar" />

      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.website}</p>

      <div className="actions">
        <button className="like-btn" onClick={() => toggleLike(user.id)}>
          {user.liked ? "❤️" : "🤍"}
        </button>

        <button className="edit-btn" onClick={() => setIsEditOpen(true)}>
          ✏️
        </button>

        <button className="delete-btn" onClick={() => setIsDeleteOpen(true)}>
          🗑️
        </button>
      </div>

      {isEditOpen && (
        <EditUserModal user={user} closeModal={() => setIsEditOpen(false)} />
      )}

      {isDeleteOpen && (
        <DeleteModal user={user} closeModal={() => setIsDeleteOpen(false)} />
      )}
    </div>
  );
}

export default UserCard;
