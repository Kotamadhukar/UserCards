import { useContext, useState } from "react";
import { UsersContext } from "../context/UsersContext.jsx";

function EditUserModal({ user, closeModal }) {
  const { updateUser } = useContext(UsersContext);

  // Form state
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    website: user.website,
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSave() {
    updateUser({ ...user, ...formData });
    closeModal();
  }

  return (
      <div className="fixed inset-0 bg-green/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg">
        <h2 className="text- lgmb-5 font-bold">Edit User</h2>
        <div className="space-y-5">
        <input  name="name" value={formData.name} onChange={handleChange} className="border border-solid border-black w-full px-2 py-2 rounded-md text-sm" placeholder="Nme"/>
        <input name="email" value={formData.email} onChange={handleChange} className="border border-solid border-black w-full px-2 py-2 rounded-md text-sm" placeholder="Email" />
        <input name="phone" value={formData.phone} onChange={handleChange} className="border border-solid border-black w-full px-2 py-2 rounded-md text-sm" placeholder="Phone" />
        <input name="website" value={formData.website} onChange={handleChange} className="border border-solid border-black w-full px-2 py-2 rounded-md text-sm" placeholder="Website" />
        </div>
        <div className="modal-actions mt-3 bg-white flex justify-center gap-3 ">
          <button className=" btn bg-green-100" onClick={closeModal}>Cancel</button>
          <button className=" btn bg-green-100" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}

export default EditUserModal;
