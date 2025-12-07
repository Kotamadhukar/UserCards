import { useContext } from "react";
import { UsersContext } from "../context/UsersContext.jsx";

function DeleteModal({ user, closeModal }) {
  const { deleteUser } = useContext(UsersContext);

  return (
    <div className="modal-overlay bg-white mt-3">
      <div className="modal-box bg-white mt-10 p-5">
        <h2 className="font-bold text-2xl font-bold mb-10 px-3 py-3">Delete User</h2>
        <p className="bg-white text-xl font-semibold m-15 text-shadow-xs">Are you sure you want to delete {user.name}?</p>

        <div className="modal-actions">
          <button onClick={closeModal}>Cancel</button>
          <button onClick={() => { deleteUser(user.id); closeModal(); }}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
