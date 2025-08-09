import React, { useState } from 'react';

const EmployeeCard = ({ employee, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(employee);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSave = () => {
    onUpdate(formData);
    setEditing(false);
  };

  return (
    <div className="border p-4 rounded shadow">
      {editing ? (
        <div>
          <input name="name" value={formData.name} onChange={handleChange} className="border p-1 mb-1 block w-full"/>
          <input name="position" value={formData.position} onChange={handleChange} className="border p-1 mb-1 block w-full"/>
          <input name="department" value={formData.department} onChange={handleChange} className="border p-1 mb-2 block w-full"/>
          <button onClick={handleSave} className="bg-green-500 text-white px-2 py-1 rounded mr-2">Save</button>
          <button onClick={() => setEditing(false)} className="text-gray-600">Cancel</button>
        </div>
      ) : (
        <div>
          <h2 className="text-lg font-semibold">{employee.name}</h2>
          <p>{employee.position} - {employee.department}</p>
          <div className="mt-2">
            <button onClick={() => setEditing(true)} className="text-blue-600 mr-4">Edit</button>
            <button onClick={() => onDelete(employee.id)} className="text-red-600">Delete</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeCard;
